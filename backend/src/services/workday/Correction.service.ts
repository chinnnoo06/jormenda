import { randomUUID } from "crypto";
import { Transaction } from "sequelize";
import db from "../../config/db";
import Company from "../../models/company/Company";
import Worker from "../../models/user/worker/Worker";
import Correction from "../../models/workday/Correction";
import TimeRecord from "../../models/workday/TimeRecord";
import { catalogRepository } from "../../repositories/Catalog.repository";
import { SettingRepository } from "../../repositories/Setting.repository";
import { AuditLogRepository } from "../../repositories/AuditLog.repository";
import { CorrectionRepository } from "../../repositories/workday/Correction.repository";
import { TimeRecordRepository } from "../../repositories/workday/TimeRecord.repository";
import { AuditAction, AuditEntity } from "../../types/enums/auditLog.enums";
import { CorrectionKind, CorrectionResponse, CorrectionSource, CorrectionStatus } from "../../types/enums/workday/correction.enums";
import { SettingKey } from "../../types/enums/setting.enums";
import { TimeRecordOrigin, TimeRecordStatus, TimeRecordType } from "../../types/enums/workday/timeRecord.enums";
import { AccountType } from "../../types/enums/user/user.enums";
import { TCreateCorrectionDto } from "../../types/workday/correction/correction.dtos";
import { TCorrectionsFilter, TCorrectionTarget } from "../../types/workday/correction/correction.types";
import { TSequenceChange } from "../../types/workday/timeRecord/timeRecord.types";
import { addDays, dateInTimeZone, daysBetween, formatDateOnlyLong, todayInTimeZone } from "../../utils/date";
import { HttpError } from "../../utils/error";
import { DailySummaryService } from "./DailySummary.service";
import { TimeRecordService } from "./TimeRecord.service";
import { NotificationService } from "../Notification.service";

export class CorrectionService {

    // --- Trabajador ---

    static async createCorrectionRequest(workerId: Worker['id'], company: Company, data: TCreateCorrectionDto) {
        const [reasonName, days] = await Promise.all([
            CorrectionService.getActiveReasonName(data.reasonId),
            SettingRepository.getValue(SettingKey.CORRECTION_REQUEST_DAYS)
        ])

        const isVoid = data.kind === CorrectionKind.VOID_WORKDAY
        const time = data.time ? new Date(data.time) : null
        const endTime = CorrectionService.endTimeOf(data)
        const today = todayInTimeZone(company.timeZone)

        const t = await db.transaction()

        try {
            await Worker.findByPk(workerId, { attributes: ['id'], transaction: t, lock: t.LOCK.UPDATE })

            const target = await CorrectionService.resolveTarget(workerId, company, data, t)

            if (target.localDate > today) throw new HttpError(400, "No puedes corregir una jornada futura")
            if (daysBetween(target.localDate, today) > days) {
                throw new HttpError(400, `Solo puedes pedir correcciones de los últimos ${days} días. Para una jornada anterior, habla con tu patrón.`)
            }

            if (isVoid) {
                await CorrectionService.findVoidableWorkday(target, "Esa jornada ya tiene una solicitud pendiente", t)
            } else {
                if (!time) throw new HttpError(400, "La hora es obligatoria")

                CorrectionService.assertTime(target, time, endTime)

                if (target.previousTime && target.previousTime.getTime() === time.getTime()) throw new HttpError(400, "Esa ya es la hora de la marca")

                if (target.record && await CorrectionRepository.existsPendingForRecord(target.record.id, t)) {
                    throw new HttpError(409, "Esa marca ya tiene una solicitud pendiente")
                }

                if (await CorrectionRepository.existsPendingVoidOnDate(workerId, target.localDate, t)) {
                    throw new HttpError(409, "Ya pediste anular una jornada de ese día. Espera a que tu patrón la resuelva.")
                }

                await TimeRecordService.assertValidSequence(workerId, CorrectionService.sequenceChanges(target, time, endTime), t)
            }

            const correction = await CorrectionRepository.create({
                companyId: company.id,
                workerId,
                timeRecordId: target.record?.id ?? null,
                kind: target.kind,
                source: CorrectionSource.WORKER_REQUEST,
                recordType: target.recordType,
                localDate: target.localDate,
                timeZone: target.timeZone,
                previousTime: target.previousTime,
                requestedTime: time,
                requestedEndTime: endTime,
                reasonId: data.reasonId,
                note: data.note || null,
                status: CorrectionStatus.PENDING
            }, t)

            await NotificationService.notifyCorrectionRequested(correction, t)

            await t.commit()
            return `Solicitud enviada (motivo: ${reasonName}). Tu patrón la revisará.`
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async respondToCorrection(correction: Correction, workerId: Worker['id'], response: CorrectionResponse, comment?: string) {
        const t = await db.transaction()

        try {
            const status = response === CorrectionResponse.DISPUTE ? CorrectionStatus.DISPUTED : CorrectionStatus.ACCEPTED

            const affectedRows = await CorrectionRepository.respond(correction.id, status, comment || null, t)
            if (affectedRows === 0) throw new HttpError(409, "Esta corrección ya no espera tu respuesta")

            const recordIds = correction.kind === CorrectionKind.VOID_WORKDAY
                ? await CorrectionService.voidedWorkdayIds(correction, t)
                : [correction.timeRecordId, correction.endTimeRecordId].filter(id => id !== null)

            if (status === CorrectionStatus.DISPUTED && recordIds.length > 0) {
                await TimeRecordRepository.markDisputed(recordIds, t)

                await AuditLogRepository.create({
                    companyId: correction.companyId,
                    entity: AuditEntity.CORRECTION,
                    entityId: correction.id,
                    action: AuditAction.DISPUTE_CORRECTION,
                    reason: comment || null,
                    actorType: AccountType.WORKER,
                    actorId: workerId
                }, t)
            }

            if (status === CorrectionStatus.DISPUTED) await NotificationService.notifyCorrectionDisputed(correction, t)

            await t.commit()
            return status === CorrectionStatus.DISPUTED
                ? "Registramos tu desacuerdo. La marca queda señalada como impugnada."
                : "Corrección aceptada"
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    // --- Dueño ---

    // Corrección directa: se aplica de inmediato y el trabajador puede aceptarla o impugnarla. Sin plazo.
    // Corregir a la misma hora solo se permite para confirmar una marca "a revisar" (cierre automático)
    static async createOwnerCorrection(ownerId: number, worker: Worker, company: Company, data: TCreateCorrectionDto) {
        const reasonName = await CorrectionService.getActiveReasonName(data.reasonId)

        if (data.kind === CorrectionKind.VOID_WORKDAY) return CorrectionService.createOwnerVoid(ownerId, worker, company, data, reasonName)
        if (!data.time) throw new HttpError(400, "La hora es obligatoria")

        const time = new Date(data.time)
        const endTime = CorrectionService.endTimeOf(data)

        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            const target = await CorrectionService.resolveTarget(worker.id, company, data, t)

            CorrectionService.assertTime(target, time, endTime)

            const isConfirmation = target.record?.status === TimeRecordStatus.NEEDS_REVIEW
            if (target.previousTime && target.previousTime.getTime() === time.getTime() && !isConfirmation) {
                throw new HttpError(400, "Esa ya es la hora de la marca")
            }

            if (target.record && await CorrectionRepository.existsPendingForRecord(target.record.id, t)) {
                throw new HttpError(409, "Esa marca tiene una solicitud pendiente del trabajador. Resuélvela primero.")
            }

            if (await CorrectionRepository.existsPendingVoidOnDate(worker.id, target.localDate, t)) {
                throw new HttpError(409, "El trabajador pidió anular una jornada de ese día. Resuelve primero esa solicitud.")
            }

            await TimeRecordService.assertValidSequence(worker.id, CorrectionService.sequenceChanges(target, time, endTime), t)

            const correction = await CorrectionRepository.create({
                companyId: company.id,
                workerId: worker.id,
                timeRecordId: target.record?.id ?? null,
                kind: target.kind,
                source: CorrectionSource.OWNER_CORRECTION,
                recordType: target.recordType,
                localDate: target.localDate,
                timeZone: target.timeZone,
                previousTime: target.previousTime,
                appliedTime: time,
                appliedEndTime: endTime,
                reasonId: data.reasonId,
                note: data.note || null,
                status: CorrectionStatus.AWAITING_RESPONSE,
                resolvedByOwnerId: ownerId,
                resolvedAt: new Date()
            }, t)

            await CorrectionService.applyCorrection(correction, target, time, endTime, ownerId, reasonName, t)

            await NotificationService.notifyOwnerCorrection(correction, t)

            await t.commit()
            return "Corrección aplicada. El trabajador puede aceptarla o impugnarla."
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    // Anular la jornada: se aplica de inmediato, igual que las demás correcciones del dueño
    private static async createOwnerVoid(ownerId: number, worker: Worker, company: Company, data: TCreateCorrectionDto, reasonName: string) {
        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            const target = await CorrectionService.resolveTarget(worker.id, company, data, t)
            const records = await CorrectionService.findVoidableWorkday(target, "Esa jornada tiene una solicitud pendiente del trabajador. Resuélvela primero.", t)

            const correction = await CorrectionRepository.create({
                companyId: company.id,
                workerId: worker.id,
                timeRecordId: records[0].id,
                kind: target.kind,
                source: CorrectionSource.OWNER_CORRECTION,
                recordType: target.recordType,
                localDate: target.localDate,
                timeZone: target.timeZone,
                previousTime: target.previousTime,
                reasonId: data.reasonId,
                note: data.note || null,
                status: CorrectionStatus.AWAITING_RESPONSE,
                resolvedByOwnerId: ownerId,
                resolvedAt: new Date()
            }, t)

            await CorrectionService.applyVoid(correction, target, records, ownerId, reasonName, t)

            await NotificationService.notifyOwnerCorrection(correction, t)

            await t.commit()
            return "Jornada anulada. El trabajador puede aceptarlo o impugnarlo."
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async approveCorrection(correction: Correction, ownerId: number, company: Company, appliedTime?: string, appliedEndTime?: string) {
        const reasonName = await CorrectionService.getActiveReasonName(correction.reasonId, false)

        if (correction.kind === CorrectionKind.VOID_WORKDAY) {
            if (appliedTime || appliedEndTime) throw new HttpError(400, "Anular una jornada no lleva hora")
            return CorrectionService.approveVoid(correction, ownerId, company, reasonName)
        }

        const t = await db.transaction()

        try {
            await Worker.findByPk(correction.workerId, { attributes: ['id'], transaction: t, lock: t.LOCK.UPDATE })
            await correction.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (correction.status !== CorrectionStatus.PENDING) throw new HttpError(409, "Esta solicitud ya se resolvió")

            const requestedTime = correction.requestedTime
            const time = appliedTime ? new Date(appliedTime) : requestedTime
            if (!time || !requestedTime) throw new HttpError(400, "Indica la hora que quedará")

            const isWorkday = correction.kind === CorrectionKind.ADD_WORKDAY
            if (appliedEndTime && !isWorkday) throw new HttpError(400, "Solo una jornada completa lleva hora de salida")

            const requestedEndTime = correction.requestedEndTime
            const endTime = isWorkday ? (appliedEndTime ? new Date(appliedEndTime) : requestedEndTime) : null

            // La marca pudo cambiar desde que se pidió: se vuelve a leer y a validar
            const target = await CorrectionService.resolveTarget(correction.workerId, company, {
                kind: correction.kind,
                timeRecordId: correction.timeRecordId ?? undefined,
                recordType: correction.recordType,
                localDate: correction.localDate
            }, t)

            CorrectionService.assertTime(target, time, endTime)

            if (target.previousTime && target.previousTime.getTime() === time.getTime()) throw new HttpError(400, "Esa ya es la hora de la marca")

            await TimeRecordService.assertValidSequence(correction.workerId, CorrectionService.sequenceChanges(target, time, endTime), t)

            const isAsRequested = time.getTime() === requestedTime.getTime() && endTime?.getTime() === requestedEndTime?.getTime()

            correction.set({
                previousTime: target.previousTime,
                appliedTime: time,
                appliedEndTime: endTime,
                status: isAsRequested ? CorrectionStatus.APPROVED : CorrectionStatus.AWAITING_RESPONSE,
                resolvedByOwnerId: ownerId,
                resolvedAt: new Date()
            })
            await correction.save({ transaction: t })

            await CorrectionService.applyCorrection(correction, target, time, endTime, ownerId, reasonName, t)

            // Con otra hora, el trabajador tiene que aceptarla o impugnarla
            if (isAsRequested) await NotificationService.notifyCorrectionResolved(correction, t)
            else await NotificationService.notifyOwnerCorrection(correction, t)

            await t.commit()
            return isAsRequested
                ? "Solicitud aprobada"
                : "Solicitud aprobada con otra hora. El trabajador puede aceptarla o impugnarla."
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    private static async approveVoid(correction: Correction, ownerId: number, company: Company, reasonName: string) {
        const t = await db.transaction()

        try {
            await Worker.findByPk(correction.workerId, { attributes: ['id'], transaction: t, lock: t.LOCK.UPDATE })
            await correction.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (correction.status !== CorrectionStatus.PENDING) throw new HttpError(409, "Esta solicitud ya se resolvió")

            const target = await CorrectionService.resolveTarget(correction.workerId, company, {
                kind: correction.kind,
                timeRecordId: correction.timeRecordId ?? undefined
            }, t)
            const records = await CorrectionService.findVoidableWorkday(target, "Esa jornada tiene otra solicitud pendiente. Resuélvela primero.", t, correction.id)

            correction.set({
                previousTime: target.previousTime,
                status: CorrectionStatus.APPROVED,
                resolvedByOwnerId: ownerId,
                resolvedAt: new Date()
            })
            await correction.save({ transaction: t })

            await CorrectionService.applyVoid(correction, target, records, ownerId, reasonName, t)

            await NotificationService.notifyCorrectionResolved(correction, t)

            await t.commit()
            return "Solicitud aprobada. La jornada quedó anulada."
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async rejectCorrection(correction: Correction, ownerId: number, reason: string) {
        const t = await db.transaction()

        try {
            const affectedRows = await CorrectionRepository.reject(correction.id, ownerId, reason, t)

            if (affectedRows === 0) throw new HttpError(409, "Esta solicitud ya se resolvió")

            await NotificationService.notifyCorrectionResolved(correction, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    // --- Listas ---

    static async getCorrections(filter: TCorrectionsFilter, limit: number, cursor?: number) {
        const [correctionsList, totalCount] = await Promise.all([
            CorrectionRepository.getCorrectionsQuery(filter, limit + 1, cursor),
            CorrectionRepository.countCorrections(filter)
        ])

        const hasMore = correctionsList.length > limit

        const corrections = correctionsList.slice(0, limit)

        const nextCursor: number | null = hasMore ? corrections[corrections.length - 1].id : null

        const mappedCorrections = corrections.map(({ id, ...correction }) => correction)

        return {
            corrections: mappedCorrections,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    static async getPendingCount(companyId: Company['id']) {
        return CorrectionRepository.countCorrections({ companyId, status: CorrectionStatus.PENDING })
    }

    // --- Apoyo ---

    private static async resolveTarget(workerId: Worker['id'], company: Company, data: Pick<TCreateCorrectionDto, 'kind' | 'timeRecordId' | 'recordType' | 'localDate'>, t: Transaction): Promise<TCorrectionTarget> {
        if (data.kind === CorrectionKind.CHANGE_TIME || data.kind === CorrectionKind.VOID_WORKDAY) {
            if (!data.timeRecordId) throw new HttpError(400, "Indica la marca a corregir")

            const record = await TimeRecordRepository.findEntityById(data.timeRecordId, t)

            if (!record || record.workerId !== workerId) throw new HttpError(404, "Marca no encontrada")
            if (record.voidedAt) throw new HttpError(409, "Esa jornada está anulada. Si falta, agrégala como jornada completa.")
            if (data.kind === CorrectionKind.VOID_WORKDAY && record.type !== TimeRecordType.CLOCK_IN) {
                throw new HttpError(400, "Para anular una jornada, elige su entrada")
            }

            return {
                kind: data.kind,
                record,
                recordType: record.type,
                localDate: record.localDate,
                timeZone: record.timeZone,
                previousTime: record.correctedTime ?? record.serverTime
            }
        }

        const recordType = data.kind === CorrectionKind.ADD_WORKDAY ? TimeRecordType.CLOCK_IN : data.recordType
        if (!recordType || !data.localDate) throw new HttpError(400, "Indica el tipo de marca y el día de la jornada")

        const dayRecords = await TimeRecordRepository.findByWorkerAndDateRange(workerId, data.localDate, data.localDate, t)

        return {
            kind: data.kind,
            record: null,
            recordType,
            localDate: data.localDate,
            timeZone: dayRecords[0]?.timeZone ?? company.timeZone,
            previousTime: null
        }
    }

    private static assertTime(target: TCorrectionTarget, time: Date, endTime: Date | null) {
        CorrectionService.assertRecordTime(target, target.recordType, time)

        if (target.kind !== CorrectionKind.ADD_WORKDAY) return

        if (!endTime) throw new HttpError(400, "Indica la hora de salida")
        if (endTime <= time) throw new HttpError(400, "La salida tiene que ser después de la entrada")

        CorrectionService.assertRecordTime(target, TimeRecordType.CLOCK_OUT, endTime)
    }

    private static assertRecordTime(target: TCorrectionTarget, type: TimeRecordType, time: Date) {
        if (time > new Date()) throw new HttpError(400, "La hora no puede ser futura")

        const day = dateInTimeZone(time, target.timeZone)
        const longDate = formatDateOnlyLong(target.localDate)

        if (type === TimeRecordType.CLOCK_IN) {
            if (day !== target.localDate) throw new HttpError(400, `La entrada tiene que ser del ${longDate}`)
        } else if (day !== target.localDate && day !== addDays(target.localDate, 1)) {
            throw new HttpError(400, `La hora tiene que ser del ${longDate} o del día siguiente (jornada que cruza la medianoche)`)
        }
    }

    private static endTimeOf(data: TCreateCorrectionDto) {
        return data.kind === CorrectionKind.ADD_WORKDAY && data.endTime ? new Date(data.endTime) : null
    }

    private static sequenceChanges(target: TCorrectionTarget, time: Date, endTime: Date | null): TSequenceChange[] {
        const changes: TSequenceChange[] = [{ recordId: target.record?.id ?? null, type: target.recordType, localDate: target.localDate, time }]

        if (endTime) changes.push({ recordId: null, type: TimeRecordType.CLOCK_OUT, localDate: target.localDate, time: endTime })

        return changes
    }

    private static async applyCorrection(correction: Correction, target: TCorrectionTarget, time: Date, endTime: Date | null, ownerId: number, reasonName: string, t: Transaction) {
        if (target.record) {
            target.record.correctedTime = time
            if (target.record.status === TimeRecordStatus.NEEDS_REVIEW) target.record.status = TimeRecordStatus.OK
            await target.record.save({ transaction: t })
        } else {
            correction.timeRecordId = await CorrectionService.createCorrectedRecord(correction, target, target.recordType, time, t)
            if (endTime) correction.endTimeRecordId = await CorrectionService.createCorrectedRecord(correction, target, TimeRecordType.CLOCK_OUT, endTime, t)
            await correction.save({ transaction: t })
        }

        const endTimeValues = (value: Date | null) => endTime ? { endTime: value } : {}

        await AuditLogRepository.create({
            companyId: correction.companyId,
            entity: AuditEntity.CORRECTION,
            entityId: correction.id,
            action: AuditAction.APPLY_CORRECTION,
            oldValue: { recordType: target.recordType, localDate: target.localDate, timeZone: target.timeZone, time: target.previousTime, ...endTimeValues(null) },
            newValue: { recordType: target.recordType, localDate: target.localDate, timeZone: target.timeZone, time, ...endTimeValues(endTime) },
            reason: correction.note ? `${reasonName}: ${correction.note}` : reasonName,
            actorType: AccountType.OWNER,
            actorId: ownerId
        }, t)

        await DailySummaryService.recalculateFrom(correction.workerId, correction.companyId, target.localDate, t)
    }

    // La jornada de una entrada: de la entrada hasta su salida (o hasta la última marca si sigue abierta).
    // Ninguna de sus marcas puede tener una solicitud pendiente (salvo la que se está aprobando)
    private static async findVoidableWorkday(target: TCorrectionTarget, pendingMessage: string, t: Transaction, exceptCorrectionId?: Correction['id']) {
        const clockIn = target.record
        if (!clockIn) throw new HttpError(400, "Indica la jornada a anular")

        const dayRecords = await TimeRecordRepository.findByWorkerAndLocalDate(clockIn.workerId, target.localDate, t)

        const start = dayRecords.findIndex(record => record.id === clockIn.id)
        const rest = dayRecords.slice(start)
        const end = rest.findIndex(record => record.type === TimeRecordType.CLOCK_OUT)
        const records = end === -1 ? rest : rest.slice(0, end + 1)

        if (await CorrectionRepository.existsPendingForRecords(records.map(record => record.id), exceptCorrectionId, t)) {
            throw new HttpError(409, pendingMessage)
        }

        return records
    }

    private static async applyVoid(correction: Correction, target: TCorrectionTarget, records: TimeRecord[], ownerId: number, reasonName: string, t: Transaction) {
        const affectedRows = await TimeRecordRepository.voidRecords(records.map(record => record.id), t)
        if (affectedRows !== records.length) throw new HttpError(409, "La jornada cambió mientras se anulaba. Vuelve a intentarlo.")

        await AuditLogRepository.create({
            companyId: correction.companyId,
            entity: AuditEntity.CORRECTION,
            entityId: correction.id,
            action: AuditAction.APPLY_CORRECTION,
            oldValue: { localDate: target.localDate, timeZone: target.timeZone, records: records.map(record => ({ id: record.id, type: record.type, time: record.correctedTime ?? record.serverTime })) },
            newValue: { localDate: target.localDate, timeZone: target.timeZone, isVoided: true },
            reason: correction.note ? `${reasonName}: ${correction.note}` : reasonName,
            actorType: AccountType.OWNER,
            actorId: ownerId
        }, t)

        await DailySummaryService.recalculateFrom(correction.workerId, correction.companyId, target.localDate, t)
    }

    // Las marcas que anuló la corrección: el mismo UPDATE les puso el mismo voidedAt
    private static async voidedWorkdayIds(correction: Correction, t: Transaction) {
        if (!correction.timeRecordId) return []

        const clockIn = await TimeRecordRepository.findEntityById(correction.timeRecordId, t)
        if (!clockIn?.voidedAt) return []

        return TimeRecordRepository.findIdsVoidedAt(correction.workerId, clockIn.localDate, clockIn.voidedAt, t)
    }

    private static async createCorrectedRecord(correction: Correction, target: TCorrectionTarget, type: TimeRecordType, time: Date, t: Transaction) {
        const now = new Date()
        const record = await TimeRecordRepository.create({
            id: randomUUID(),
            workerId: correction.workerId,
            companyId: correction.companyId,
            type,
            serverTime: now,
            deviceTime: now,
            correctedTime: time,
            timeZone: target.timeZone,
            localDate: target.localDate,
            origin: correction.source === CorrectionSource.WORKER_REQUEST ? TimeRecordOrigin.WORKER_REQUEST : TimeRecordOrigin.OWNER_CORRECTION,
            status: TimeRecordStatus.OK
        }, t)

        return record.id
    }

    private static async getActiveReasonName(reasonId: number, requireActive = true) {
        const reason = await catalogRepository.findCorrectionReasonById(reasonId)

        if (!reason || (requireActive && !reason.isActive)) throw new HttpError(400, "El motivo no es válido")

        return reason.name
    }

}
