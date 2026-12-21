import db from "../../../config/db";
import Company from "../../../models/company/Company";
import Worker from "../../../models/user/worker/Worker";
import WorkerCondition from "../../../models/user/worker/WorkerCondition";
import { WorkerConditionRepository } from "../../../repositories/user/worker/WorkerCondition.repository";
import { AuditLogRepository } from "../../../repositories/AuditLog.repository";
import { AuditAction, AuditEntity } from "../../../types/enums/auditLog.enums";
import { AccountType } from "../../../types/enums/user/user.enums";
import { WorkerConditionType } from "../../../types/enums/user/worker.enums";
import { TEndWorkerConditionDto, TWorkerConditionDto } from "../../../types/user/worker/workerCondition.dtos";
import { formatDateOnlyLong, todayInTimeZone } from "../../../utils/date";
import { HttpError } from "../../../utils/error";
import { Transaction } from "sequelize";

export class WorkerConditionService {

    static async getWorkerConditions(workerId: Worker['id'], company: Company) {
        const conditions = await WorkerConditionRepository.getConditionsQuery(workerId)

        const today = todayInTimeZone(company.timeZone)

        const mappedConditions = conditions.map(condition => ({
            ...condition,
            isCurrent: condition.startDate <= today && (condition.endDate === null || condition.endDate >= today)
        }))

        return { conditions: mappedConditions }
    }

    static async createWorkerCondition(worker: Worker, data: TWorkerConditionDto, ownerId: number) {
        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            const endDate = data.endDate || null

            await WorkerConditionService.assertNoOverlap(worker.id, data.startDate, endDate, undefined, t)

            const condition = await WorkerConditionRepository.create({
                workerId: worker.id,
                type: data.type,
                modality: data.type === WorkerConditionType.LACTATION ? data.modality : null,
                startDate: data.startDate,
                endDate
            }, t)

            await AuditLogRepository.create({
                companyId: worker.companyId,
                entity: AuditEntity.WORKER_CONDITION,
                entityId: condition.id,
                action: AuditAction.START_WORKER_CONDITION,
                newValue: { workerId: worker.id, type: condition.type, modality: condition.modality, startDate: condition.startDate, endDate: condition.endDate },
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async endWorkerCondition(worker: Worker, data: TEndWorkerConditionDto, company: Company, ownerId: number) {
        const today = todayInTimeZone(company.timeZone)

        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            const condition = await WorkerConditionRepository.findCurrent(worker.id, today, t)

            if (!condition) throw new HttpError(404, "El trabajador no tiene una condición vigente")

            if (data.endDate < condition.startDate) {
                throw new HttpError(400, `La fecha de fin no puede ser anterior al inicio (${formatDateOnlyLong(condition.startDate)})`)
            }

            await WorkerConditionService.assertNoOverlap(worker.id, condition.startDate, data.endDate, condition.id, t)

            const oldEndDate = condition.endDate

            condition.endDate = data.endDate
            await condition.save({ transaction: t })

            await AuditLogRepository.create({
                companyId: worker.companyId,
                entity: AuditEntity.WORKER_CONDITION,
                entityId: condition.id,
                action: AuditAction.END_WORKER_CONDITION,
                oldValue: { endDate: oldEndDate },
                newValue: { endDate: condition.endDate },
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async updateCurrentWorkerCondition(worker: Worker, data: TWorkerConditionDto, company: Company, ownerId: number) {
        const today = todayInTimeZone(company.timeZone)

        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            const condition = await WorkerConditionRepository.findCurrent(worker.id, today, t)

            if (!condition) throw new HttpError(404, "El trabajador no tiene una condición vigente")

            const newValues: Pick<WorkerCondition, 'type' | 'modality' | 'startDate' | 'endDate'> = {
                type: data.type,
                modality: data.type === WorkerConditionType.LACTATION ? data.modality ?? null : null,
                startDate: data.startDate,
                endDate: data.endDate || null
            }

            await WorkerConditionService.assertNoOverlap(worker.id, newValues.startDate, newValues.endDate, condition.id, t)

            const oldValue: Record<string, unknown> = {}
            const newValue: Record<string, unknown> = {}

            for (const field of ['type', 'modality', 'startDate', 'endDate'] as const) {
                if (condition[field] !== newValues[field]) {
                    oldValue[field] = condition[field]
                    newValue[field] = newValues[field]
                }
            }

            if (Object.keys(newValue).length === 0) {
                await t.commit()
                return
            }

            condition.type = newValues.type
            condition.modality = newValues.modality
            condition.startDate = newValues.startDate
            condition.endDate = newValues.endDate
            await condition.save({ transaction: t })

            await AuditLogRepository.create({
                companyId: worker.companyId,
                entity: AuditEntity.WORKER_CONDITION,
                entityId: condition.id,
                action: AuditAction.UPDATE_WORKER_CONDITION,
                oldValue,
                newValue,
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    // Dos condiciones nunca comparten un día: el cálculo no sabría cuál usar
    private static async assertNoOverlap(workerId: Worker['id'], startDate: string, endDate: string | null, excludeId: WorkerCondition['id'] | undefined, t: Transaction) {
        const overlapping = await WorkerConditionRepository.findOverlapping(workerId, startDate, endDate, excludeId, t)

        if (!overlapping) return

        const period = overlapping.endDate
            ? `del ${formatDateOnlyLong(overlapping.startDate)} al ${formatDateOnlyLong(overlapping.endDate)}`
            : `desde el ${formatDateOnlyLong(overlapping.startDate)}, sin fecha de fin`

        throw new HttpError(409, `Se encima con otra condición del trabajador (${period}). Ajusta las fechas o termina primero la otra.`)
    }

}
