import { CreationAttributes, Op, Transaction, WhereOptions } from "sequelize"
import Invitation from "../../models/company/Invitation"
import Company from "../../models/company/Company"
import Admin from "../../models/user/admin/Admin"
import { TInvitationQuery } from "../../types/company/invitation/invitation.types"
import { InvitationStatus } from "../../types/enums/company/invitation.enums"
import { unaccentILike } from "../../utils/search"

const getStatusWhere = (now: Date, status?: InvitationStatus): WhereOptions<Invitation> => {
    switch (status) {
        case InvitationStatus.PENDING:
            return { usedAt: null, revokedAt: null, expiresAt: { [Op.gt]: now } }
        case InvitationStatus.USED:
            return { usedAt: { [Op.ne]: null } }
        case InvitationStatus.REVOKED:
            return { revokedAt: { [Op.ne]: null } }
        case InvitationStatus.EXPIRED:
            return { usedAt: null, revokedAt: null, expiresAt: { [Op.lte]: now } }
        default:
            return {}
    }
}

// Busca en la nota y en el nombre de la empresa que la usó (requiere el include de Company con as: 'company').
const getSearchWhere = (search?: string): WhereOptions<Invitation> => {
    if (!search) return {}
    return {
        [Op.or]: [
            unaccentILike('Invitation.recipientNote', search),
            unaccentILike('company.legalName', search),
            unaccentILike('company.tradeName', search)
        ]
    }
}

export class InvitationRepository {

    static async create(data: CreationAttributes<Invitation>) {
        return Invitation.create(data)
    }

    static async findById(id: Invitation['id']) {
        return Invitation.findByPk(id)
    }

    static async findByTokenHash(tokenHash: Invitation['tokenHash'], transaction?: Transaction) {
        return Invitation.findOne({
            where: { tokenHash },
            transaction
        })
    }

    static async findByIdForUpdate(id: Invitation['id'], transaction: Transaction) {
        return Invitation.findByPk(id, {
            transaction,
            lock: transaction.LOCK.UPDATE
        })
    }

    static async findPendingByTokenHash(tokenHash: Invitation['tokenHash'], now: Date) {
        return Invitation.findOne({
            where: { tokenHash, usedAt: null, revokedAt: null, expiresAt: { [Op.gt]: now } }
        })
    }

    static async revoke(id: Invitation['id']) {
        const [affectedRows] = await Invitation.update(
            { revokedAt: new Date() },
            { where: { id, usedAt: null, revokedAt: null } }
        )
        return affectedRows
    }

    static async getInvitationsQuery(limit: number, now: Date, cursor?: number, status?: InvitationStatus, search?: string): Promise<TInvitationQuery[]> {
        const invitations = await Invitation.findAll({
            where: {
                ...getStatusWhere(now, status),
                ...getSearchWhere(search),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: { exclude: ['companyId', 'createdById', 'tokenHash', 'updatedAt'] },
            include: [{
                model: Company,
                as: 'company',
                attributes: ['id', 'legalName', 'tradeName', 'logo']
            }, {
                model: Admin,
                as: 'createdBy',
                attributes: ['id', 'name', 'email']
            }],
            order: [['id', 'DESC']],
            limit
        })

        return invitations.map(invitation => invitation.get({ plain: true })) as unknown as TInvitationQuery[]
    }

    static async countInvitations(now: Date, status?: InvitationStatus, search?: string) {
        return Invitation.count({
            where: { ...getStatusWhere(now, status), ...getSearchWhere(search) },
            include: search ? [{ model: Company, as: 'company', attributes: [] }] : []
        })
    }

}
