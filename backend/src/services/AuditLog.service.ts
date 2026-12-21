import { AuditLogRepository } from "../repositories/AuditLog.repository";
import { AdminRepository } from "../repositories/user/admin/Admin.repository";
import { OwnerRepository } from "../repositories/user/owner/Owner.repository";
import { WorkerRepository } from "../repositories/user/worker/Worker.repository";
import { WorkerConditionRepository } from "../repositories/user/worker/WorkerCondition.repository";
import { CorrectionRepository } from "../repositories/workday/Correction.repository";
import { IncidentRepository } from "../repositories/workday/Incident.repository";
import { WeeklySalaryRepository } from "../repositories/workday/WeeklySalary.repository";
import { AuditEntity } from "../types/enums/auditLog.enums";
import { AccountType } from "../types/enums/user/user.enums";

// El admin solo ve lo de la empresa y sus periodos. Las entradas de trabajadores (datos personales,
// embarazo y lactancia, salarios, correcciones) son solo del dueño
const ADMIN_AUDIT_ENTITIES = [AuditEntity.COMPANY, AuditEntity.SERVICE_PERIOD]

// El dueño ve todo lo de su empresa, salvo lo interno del admin: periodos anulados y notas de pago
// (los periodos anulados tampoco aparecen en "Mi plan")
const OWNER_AUDIT_ENTITIES = Object.values(AuditEntity).filter(entity => entity !== AuditEntity.SERVICE_PERIOD)

export class AuditLogService {

    // --- Admin ---

    static async getAuditLogsForAdmin(companyId: number, limit: number, cursor?: number) {
        const { auditLogs, actorNames, hasMore, nextCursor, totalCount } = await AuditLogService.getAuditLogsPage(companyId, ADMIN_AUDIT_ENTITIES, limit, cursor)

        const mappedAuditLogs = auditLogs.map(({ actorType, actorId, ...auditLog }) => ({
            ...auditLog,
            actor: { type: actorType, name: actorNames.get(`${actorType}:${actorId}`) ?? null }
        }))

        return { auditLogs: mappedAuditLogs, hasMore, nextCursor, totalCount }
    }

    // --- Dueño ---

    static async getAuditLogsForOwner(companyId: number, limit: number, cursor?: number) {
        const { auditLogs, actorNames, hasMore, nextCursor, totalCount } = await AuditLogService.getAuditLogsPage(companyId, OWNER_AUDIT_ENTITIES, limit, cursor)

        const [conditions, corrections, salaries, incidents] = await Promise.all([
            WorkerConditionRepository.findWorkerIdsByIds(
                auditLogs.filter(log => log.entity === AuditEntity.WORKER_CONDITION).map(log => log.entityId)
            ),
            CorrectionRepository.findWorkerIdsByIds(
                auditLogs.filter(log => log.entity === AuditEntity.CORRECTION).map(log => log.entityId)
            ),
            WeeklySalaryRepository.findWorkerIdsByIds(
                auditLogs.filter(log => log.entity === AuditEntity.WEEKLY_SALARY).map(log => log.entityId)
            ),
            IncidentRepository.findWorkerIdsByIds(
                auditLogs.filter(log => log.entity === AuditEntity.INCIDENT).map(log => log.entityId)
            )
        ])
        const conditionWorkerIds = new Map(conditions.map(condition => [condition.id, condition.workerId]))
        const correctionWorkerIds = new Map(corrections.map(correction => [correction.id, correction.workerId]))
        const salaryWorkerIds = new Map(salaries.map(salary => [salary.id, salary.workerId]))
        const incidentWorkerIds = new Map(incidents.map(incident => [incident.id, incident.workerId]))

        const workerIdOf = (entity: AuditEntity, entityId: number) => {
            if (entity === AuditEntity.WORKER) return entityId
            if (entity === AuditEntity.WORKER_CONDITION) return conditionWorkerIds.get(entityId) ?? null
            if (entity === AuditEntity.CORRECTION) return correctionWorkerIds.get(entityId) ?? null
            if (entity === AuditEntity.WEEKLY_SALARY) return salaryWorkerIds.get(entityId) ?? null
            if (entity === AuditEntity.INCIDENT) return incidentWorkerIds.get(entityId) ?? null
            return null
        }

        const workers = await WorkerRepository.findNamesByIds(
            [...new Set(auditLogs.map(log => workerIdOf(log.entity, log.entityId)).filter(id => id !== null))]
        )
        const workersById = new Map<number, { publicId: string, fullName: string }>(workers.map(worker => [worker.id, { publicId: worker.publicId, fullName: worker.fullName }]))

        const mappedAuditLogs = auditLogs.map(({ entityId, actorType, actorId, ...auditLog }) => {
            const workerId = workerIdOf(auditLog.entity, entityId)

            return {
                ...auditLog,
                worker: workerId !== null ? workersById.get(workerId) ?? null : null,
                actor: { type: actorType, name: actorNames.get(`${actorType}:${actorId}`) ?? null }
            }
        })

        return { auditLogs: mappedAuditLogs, hasMore, nextCursor, totalCount }
    }

    private static async getAuditLogsPage(companyId: number, entities: AuditEntity[], limit: number, cursor?: number) {
        const [auditLogsList, totalCount] = await Promise.all([
            AuditLogRepository.getAuditLogsQuery(companyId, entities, limit + 1, cursor),
            AuditLogRepository.countAuditLogs(companyId, entities)
        ])

        const hasMore = auditLogsList.length > limit

        const auditLogs = auditLogsList.slice(0, limit)

        const nextCursor: number | null = hasMore ? auditLogs[auditLogs.length - 1].id : null

        const idsOf = (type: AccountType) => [...new Set(auditLogs.filter(log => log.actorType === type).map(log => log.actorId))]

        const [admins, owners, workers] = await Promise.all([
            AdminRepository.findNamesByIds(idsOf(AccountType.ADMIN)),
            OwnerRepository.findNamesByIds(idsOf(AccountType.OWNER)),
            WorkerRepository.findNamesByIds(idsOf(AccountType.WORKER))
        ])

        const actorNames = new Map<string, string>([
            ...admins.map(admin => [`${AccountType.ADMIN}:${admin.id}`, admin.name] as [string, string]),
            ...owners.map(owner => [`${AccountType.OWNER}:${owner.id}`, owner.fullName] as [string, string]),
            ...workers.map(worker => [`${AccountType.WORKER}:${worker.id}`, worker.fullName] as [string, string])
        ])

        return { auditLogs, actorNames, hasMore, nextCursor, totalCount }
    }

}
