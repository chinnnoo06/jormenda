import db from "../../config/db";
import Incident from "../../models/workday/Incident";
import Worker from "../../models/user/worker/Worker";
import { catalogRepository } from "../../repositories/Catalog.repository";
import { IncidentRepository } from "../../repositories/workday/Incident.repository";
import { TimeRecordRepository } from "../../repositories/workday/TimeRecord.repository";
import { AuditLogRepository } from "../../repositories/AuditLog.repository";
import { NotificationService } from "../Notification.service";
import { AuditAction, AuditEntity } from "../../types/enums/auditLog.enums";
import { AccountType } from "../../types/enums/user/user.enums";
import { TCreateIncidentDto, TGetIncidentsQueryParams } from "../../types/workday/incident/incident.dtos";
import { formatDateOnlyLong } from "../../utils/date";
import { HttpError } from "../../utils/error";

export class IncidentService {

    // --- Dueño ---

    static async getIncidentsForOwner(workerId: Worker['id'], { from, to }: TGetIncidentsQueryParams) {
        const incidents = await IncidentRepository.getIncidentsForOwnerQuery(workerId, from, to)

        return { from, to, incidents }
    }

    static async createIncident(worker: Worker, data: TCreateIncidentDto, ownerId: number) {
        const incidentType = await catalogRepository.findIncidentTypeById(data.incidentTypeId)

        if (!incidentType || !incidentType.isActive) throw new HttpError(400, "El tipo de incidencia no es válido")

        const t = await db.transaction()

        let incident: Incident

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (data.startDate < worker.hireDate) {
                throw new HttpError(400, `La incidencia no puede empezar antes de la fecha de alta del trabajador (${formatDateOnlyLong(worker.hireDate)})`)
            }

            if (worker.terminationDate && data.endDate > worker.terminationDate) {
                throw new HttpError(400, `La incidencia no puede terminar después de la fecha de baja del trabajador (${formatDateOnlyLong(worker.terminationDate)})`)
            }

            // Dos incidencias vigentes nunca comparten un día: el día tendría dos justificaciones
            const overlapping = await IncidentRepository.findOverlapping(worker.id, data.startDate, data.endDate, t)

            if (overlapping) {
                throw new HttpError(409, `Se encima con otra incidencia del trabajador (${overlapping.incidentType?.name}, ${IncidentService.formatPeriod(overlapping.startDate, overlapping.endDate)}). Anúlala primero o ajusta las fechas.`)
            }

            incident = await IncidentRepository.create({
                companyId: worker.companyId,
                workerId: worker.id,
                incidentTypeId: incidentType.id,
                startDate: data.startDate,
                endDate: data.endDate,
                note: data.note || null,
                registeredById: ownerId
            }, t)

            await AuditLogRepository.create({
                companyId: worker.companyId,
                entity: AuditEntity.INCIDENT,
                entityId: incident.id,
                action: AuditAction.CREATE_INCIDENT,
                newValue: { incidentType: incidentType.name, startDate: incident.startDate, endDate: incident.endDate, note: incident.note },
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await NotificationService.notifyIncidentRegistered(incident, incidentType.name, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }

        // Se permite registrarla en días con marcas (p. ej. una comisión), pero se avisa
        const datesWithRecords = await TimeRecordRepository.findLocalDatesWithRecords(worker.id, incident.startDate, incident.endDate)

        const warning = datesWithRecords.length === 0
            ? null
            : datesWithRecords.length === 1
                ? `El trabajador tiene marcas el ${formatDateOnlyLong(datesWithRecords[0])}. La incidencia se registró igual.`
                : `El trabajador tiene marcas en ${datesWithRecords.length} días del periodo (el primero, el ${formatDateOnlyLong(datesWithRecords[0])}). La incidencia se registró igual.`

        return { warning }
    }

    static async voidIncident(incident: Incident, reason: string, ownerId: number) {
        const incidentType = await catalogRepository.findIncidentTypeById(incident.incidentTypeId)

        const t = await db.transaction()

        try {
            const affectedRows = await IncidentRepository.void(incident.id, ownerId, reason, t)

            if (affectedRows === 0) throw new HttpError(409, "La incidencia ya estaba anulada")

            await AuditLogRepository.create({
                companyId: incident.companyId,
                entity: AuditEntity.INCIDENT,
                entityId: incident.id,
                action: AuditAction.VOID_INCIDENT,
                oldValue: { isVoided: false },
                newValue: { isVoided: true },
                reason,
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await NotificationService.notifyIncidentVoided(incident, incidentType?.name ?? null, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    // --- Trabajador ---

    static async getIncidentsForWorker(workerId: Worker['id'], { from, to }: TGetIncidentsQueryParams) {
        const incidents = await IncidentRepository.getActiveIncidentsQuery(workerId, from, to)

        return { from, to, incidents }
    }

    private static formatPeriod(startDate: string, endDate: string) {
        return startDate === endDate
            ? `el ${formatDateOnlyLong(startDate)}`
            : `del ${formatDateOnlyLong(startDate)} al ${formatDateOnlyLong(endDate)}`
    }

}
