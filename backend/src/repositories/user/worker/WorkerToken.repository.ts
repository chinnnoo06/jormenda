import { CreationAttributes, Op, Transaction } from "sequelize"
import WorkerToken from "../../../models/user/worker/WorkerToken"

export class WorkerTokenRepository {

    static async create(data: CreationAttributes<WorkerToken>, transaction?: Transaction) {
        return WorkerToken.create(data, { transaction })
    }

    static async findByHash(tokenHash: WorkerToken['tokenHash'], type: WorkerToken['type']) {
        return WorkerToken.findOne({
            where: { tokenHash, type }
        })
    }

    static async markAsUsed(id: WorkerToken['id'], transaction: Transaction) {
        const [affectedRows] = await WorkerToken.update(
            { usedAt: new Date() },
            { where: { id, usedAt: null, revokedAt: null }, transaction }
        )
        return affectedRows
    }

    static async revokePending(workerId: WorkerToken['workerId'], type: WorkerToken['type'], transaction: Transaction) {
        return WorkerToken.update(
            { revokedAt: new Date() },
            { where: { workerId, type, usedAt: null, revokedAt: null }, transaction }
        )
    }

    static async findByTokenHash(tokenHash: WorkerToken['tokenHash'], transaction?: Transaction) {
        return WorkerToken.findOne({
            where: { tokenHash },
            attributes: ['id'],
            transaction
        })
    }

    static async deleteExpiredBefore(date: Date) {
        return WorkerToken.destroy({ where: { expiresAt: { [Op.lt]: date } } })
    }
}
