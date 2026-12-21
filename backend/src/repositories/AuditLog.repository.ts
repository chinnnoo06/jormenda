import { CreationAttributes, Op, Transaction } from "sequelize"
import AuditLog from "../models/AuditLog"
import { AuditEntity } from "../types/enums/auditLog.enums"
import { TAuditLogQuery } from "../types/auditLog.types"

export class AuditLogRepository {

    static async create(data: CreationAttributes<AuditLog>, transaction: Transaction) {
        return AuditLog.create(data, { transaction })
    }

    static async getAuditLogsQuery(companyId: number, entities: AuditEntity[], limit: number, cursor?: number): Promise<TAuditLogQuery[]> {
        const auditLogs = await AuditLog.findAll({
            where: {
                companyId,
                entity: entities,
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: ['id', 'entity', 'entityId', 'action', 'oldValue', 'newValue', 'reason', 'actorType', 'actorId', 'createdAt'],
            order: [['id', 'DESC']],
            limit
        })

        return auditLogs.map(auditLog => auditLog.get({ plain: true })) as TAuditLogQuery[]
    }

    static async countAuditLogs(companyId: number, entities: AuditEntity[]) {
        return AuditLog.count({
            where: { companyId, entity: entities }
        })
    }

}
