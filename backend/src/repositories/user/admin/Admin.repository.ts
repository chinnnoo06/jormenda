import { CreationAttributes, Op, Transaction, literal } from "sequelize"
import Admin from "../../../models/user/admin/Admin"
import { TSessionQuery } from "../../../types/user/user.types"
import { TAdminMeQuery, TAdminProfileQuery } from "../../../types/user/admin.types"

export class AdminRepository {

    static async register(data: CreationAttributes<Admin>,) {
        return Admin.create(data)
    }

    static async findById(id: Admin['id']) {
        return Admin.findByPk(id)
    }

    static async getSessionByIdQuery(id: Admin['id']): Promise<TSessionQuery | null> {
        const admin = await Admin.findByPk(id, {
            attributes: ['id', 'isActive', 'tokenVersion']
        })

        if (!admin) return null

        return admin.get({ plain: true }) as unknown as TSessionQuery
    }

    static async getMeQuery(id: Admin['id']): Promise<TAdminMeQuery | null> {
        const admin = await Admin.findByPk(id, {
            attributes: ['id', 'name', 'email']
        })

        return admin ? admin.get({ plain: true }) as unknown as TAdminMeQuery : null
    }

    static async getAdminProfileQuery(id: Admin['id']): Promise<TAdminProfileQuery | null> {
        const admin = await Admin.findByPk(id, {
            attributes: ['name', 'email', 'pendingEmail', 'lastAccessAt']
        })

        return admin ? admin.get({ plain: true }) as unknown as TAdminProfileQuery : null
    }

    static async findNamesByIds(ids: Admin['id'][]) {
        if (ids.length === 0) return []

        return Admin.findAll({
            where: { id: ids },
            attributes: ['id', 'name']
        })
    }

    static async findByEmail(email: Admin["email"], transaction?: Transaction) {
        return Admin.findOne({
            where: { email: email.toLowerCase() },
            transaction
        })
    }

    static async findByIdForUpdate(id: Admin['id'], transaction: Transaction) {
        return Admin.findByPk(id, {
            transaction,
            lock: transaction.LOCK.UPDATE
        })
    }

    static async resetPassword(id: Admin['id'], passwordHash: Admin['password'], transaction: Transaction) {
        await Admin.update(
            { password: passwordHash },
            { where: { id }, transaction }
        )
        await Admin.increment('tokenVersion', { where: { id }, transaction })
    }

    // Cambio de correo que nunca se confirmó: sin un enlace email_change vigente, el correo pendiente ya no sirve
    static async clearStalePendingEmails() {
        const [affectedRows] = await Admin.update({ pendingEmail: null }, {
            where: {
                pendingEmail: { [Op.ne]: null },
                [Op.and]: literal(`NOT EXISTS (
                    SELECT 1 FROM "AdminToken" t
                    WHERE t."adminId" = "Admin"."id" AND t."type" = 'email_change'
                      AND t."usedAt" IS NULL AND t."revokedAt" IS NULL AND t."expiresAt" > NOW()
                )`)
            }
        })
        return affectedRows
    }
}
