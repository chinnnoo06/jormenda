import PrivacyNotice from "../models/legal/PrivacyNotice"
import TermsOfService from "../models/legal/TermsOfService"
import AnnualRule from "../models/legal/AnnualRule"
import Warning from "../models/legal/Warning"
import RecordObligationRule from "../models/legal/RecordObligationRule"
import { TLegalDocumentQuery } from "../types/legal/legal.types"
import { TLegalWarningQuery } from "../types/legal/warning.types"
import { WarningLevel } from "../types/enums/legal/warning.enums"
import { Op } from "sequelize"

export class LegalRepository {

    static async findRecordObligationRule(activeWorkers: number) {
        return RecordObligationRule.findOne({
            where: {
                minWorkers: { [Op.lte]: activeWorkers },
                [Op.or]: [
                    { maxWorkers: null },
                    { maxWorkers: { [Op.gte]: activeWorkers } }
                ]
            },
            attributes: ['requiredFrom', 'legalSource']
        })
    }

    static async findAllAnnualRules() {
        return AnnualRule.findAll({
            order: [['year', 'DESC']]
        })
    }

    static async findAllPrivacyNotices() {
        return PrivacyNotice.findAll({
            attributes: ['id', 'audience', 'publishedAt'],
            order: [['publishedAt', 'DESC']]
        })
    }

    static async findAllTermsOfService() {
        return TermsOfService.findAll({
            attributes: ['id', 'publishedAt'],
            order: [['publishedAt', 'DESC']]
        })
    }

    static async findAllWarnings() {
        return Warning.findAll({
            attributes: ['key', 'severity', 'workerTemplate', 'ownerTemplate', 'legalSource', 'thresholdMinutes', 'isActive']
        })
    }

    // Avisos con fundamento legal: generales, de condición y los del giro de la empresa (no los de otros giros)
    static async getLegalWarningsQuery(industryId: Warning['industryId']): Promise<TLegalWarningQuery[]> {
        const warnings = await Warning.findAll({
            where: {
                isActive: true,
                description: { [Op.ne]: null },
                legalSource: { [Op.ne]: null },
                [Op.or]: [{ level: { [Op.ne]: WarningLevel.INDUSTRY } }, { industryId }]
            },
            attributes: ['key', 'level', 'condition', 'severity', 'description', 'legalSource'],
            order: [['id', 'ASC']]
        })

        return warnings.map(warning => warning.get({ plain: true })) as TLegalWarningQuery[]
    }

    static async getPrivacyNoticeQuery(id: PrivacyNotice['id']): Promise<TLegalDocumentQuery | null> {
        const privacyNotice = await PrivacyNotice.findByPk(id, {
            attributes: ['id', 'version', 'content', 'publishedAt']
        })

        return privacyNotice ? privacyNotice.get({ plain: true }) as TLegalDocumentQuery : null
    }

    static async getTermsOfServiceQuery(id: TermsOfService['id']): Promise<TLegalDocumentQuery | null> {
        const termsOfService = await TermsOfService.findByPk(id, {
            attributes: ['id', 'version', 'content', 'publishedAt']
        })

        return termsOfService ? termsOfService.get({ plain: true }) as TLegalDocumentQuery : null
    }

}
