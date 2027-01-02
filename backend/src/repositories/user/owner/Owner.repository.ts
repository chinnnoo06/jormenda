import { CreationAttributes, Op, Transaction, literal } from "sequelize"
import Owner from "../../../models/user/owner/Owner"
import Company from "../../../models/company/Company"
import PrivacyNotice from "../../../models/legal/PrivacyNotice"
import TermsOfService from "../../../models/legal/TermsOfService"
import { TOwnerLegalAcceptancesQuery, TOwnerMeQuery, TOwnerProfileQuery } from "../../../types/user/owner/owner.types"
import { TOwnerSessionQuery } from "../../../types/user/user.types"

export class OwnerRepository {

    static async create(data: CreationAttributes<Owner>, transaction?: Transaction) {
        return Owner.create(data, { transaction })
    }

    static async markAsVerified(id: Owner['id'], transaction: Transaction) {
        return Owner.update(
            { isVerified: true },
            { where: { id }, transaction }
        )
    }

    static async resetPassword(id: Owner['id'], passwordHash: Owner['password'], transaction: Transaction) {
        await Owner.update(
            { password: passwordHash, isVerified: true },
            { where: { id }, transaction }
        )
        await Owner.increment('tokenVersion', { where: { id }, transaction })
    }

    static async acceptLegal(id: Owner['id'], privacyNoticeId: Owner['privacyNoticeId'], termsOfServiceId: Owner['termsOfServiceId']) {
        const now = new Date()
        return Owner.update(
            { privacyNoticeId, privacyAcceptedAt: now, termsOfServiceId, termsAcceptedAt: now },
            { where: { id } }
        )
    }

    static async revokeSessionsByCompanyId(companyId: Owner['companyId'], transaction: Transaction) {
        return Owner.increment('tokenVersion', { where: { companyId }, transaction })
    }

    static async findById(id: Owner['id'], transaction?: Transaction) {
        return Owner.findByPk(id, { transaction })
    }

    static async findByIdForUpdate(id: Owner['id'], transaction: Transaction) {
        return Owner.findByPk(id, {
            transaction,
            lock: transaction.LOCK.UPDATE
        })
    }

    static async getSessionByIdQuery(id: Owner['id']): Promise<TOwnerSessionQuery | null> {
        const owner = await Owner.findByPk(id, {
            attributes: ['id', 'isActive', 'tokenVersion', 'companyId', 'privacyNoticeId', 'termsOfServiceId']
        })

        if (!owner) return null

        return owner.get({ plain: true }) as unknown as TOwnerSessionQuery
    }

    static async findByCompanyId(companyId: Owner['companyId']) {
        return Owner.findOne({
            where: { companyId },
            attributes: ['id', 'fullName', 'email']
        })
    }

    static async findNamesByIds(ids: Owner['id'][]) {
        if (ids.length === 0) return []

        return Owner.findAll({
            where: { id: ids },
            attributes: ['id', 'fullName']
        })
    }

    static async findEmailRecipientsByIds(ids: Owner['id'][]) {
        if (ids.length === 0) return []

        return Owner.findAll({
            where: { id: ids },
            attributes: ['id', 'fullName', 'email', 'isActive']
        })
    }

    // Dueños activos y verificados que no han aceptado alguna de las versiones vigentes
    static async findWithPendingLegal(privacyNoticeId: Owner['privacyNoticeId'], termsOfServiceId: Owner['termsOfServiceId']) {
        return Owner.findAll({
            where: {
                isActive: true,
                isVerified: true,
                [Op.or]: [
                    { privacyNoticeId: { [Op.ne]: privacyNoticeId } },
                    { termsOfServiceId: { [Op.ne]: termsOfServiceId } }
                ]
            },
            attributes: ['id', 'companyId']
        })
    }

    static async getMeQuery(id: Owner['id']): Promise<TOwnerMeQuery | null> {
        const owner = await Owner.findByPk(id, {
            attributes: ['fullName', 'email', 'avatar'],
            include: [{
                model: Company,
                as: 'company',
                attributes: ['id', 'legalName', 'tradeName', 'logo', 'validationStatus', 'rejectionReason', 'isSuspended', 'suspensionReason', 'timeZone', 'trialEndsAt']
            }]
        })

        return owner ? owner.get({ plain: true }) as unknown as TOwnerMeQuery : null
    }

    static async getOwnerProfileQuery(id: Owner['id']): Promise<TOwnerProfileQuery | null> {
        const owner = await Owner.findByPk(id, {
            attributes: ['fullName', 'email', 'pendingEmail', 'phone', 'avatar']
        })

        return owner ? owner.get({ plain: true }) as unknown as TOwnerProfileQuery : null
    }

    static async getLegalAcceptancesQuery(id: Owner['id']): Promise<TOwnerLegalAcceptancesQuery | null> {
        const owner = await Owner.findByPk(id, {
            attributes: ['privacyAcceptedAt', 'termsAcceptedAt'],
            include: [
                { model: PrivacyNotice, as: 'privacyNotice', attributes: ['version'] },
                { model: TermsOfService, as: 'termsOfService', attributes: ['version'] }
            ]
        })

        return owner ? owner.get({ plain: true }) as unknown as TOwnerLegalAcceptancesQuery : null
    }

    static async findByEmail(email: Owner['email'], transaction?: Transaction) {
        return Owner.findOne({
            where: { email: email.toLowerCase() },
            transaction
        })
    }

    // Cambio de correo que nunca se confirmó: sin un enlace email_change vigente, el correo pendiente ya no sirve
    static async clearStalePendingEmails() {
        const [affectedRows] = await Owner.update({ pendingEmail: null }, {
            where: {
                pendingEmail: { [Op.ne]: null },
                [Op.and]: literal(`NOT EXISTS (
                    SELECT 1 FROM "OwnerToken" t
                    WHERE t."ownerId" = "Owner"."id" AND t."type" = 'email_change'
                      AND t."usedAt" IS NULL AND t."revokedAt" IS NULL AND t."expiresAt" > NOW()
                )`)
            }
        })
        return affectedRows
    }
}
