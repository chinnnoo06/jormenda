import { CreationAttributes, Op, Transaction } from "sequelize"
import CompanyWeekStart from "../../models/company/CompanyWeekStart"

export class CompanyWeekStartRepository {

    static async create(data: CreationAttributes<CompanyWeekStart>, transaction?: Transaction) {
        return CompanyWeekStart.create(data, { transaction })
    }

    static async findEffectiveOn(companyId: CompanyWeekStart['companyId'], date: string, transaction?: Transaction) {
        return CompanyWeekStart.findOne({
            where: { companyId, effectiveFrom: { [Op.lte]: date } },
            attributes: ['id', 'weekStartDay', 'effectiveFrom'],
            order: [['effectiveFrom', 'DESC']],
            transaction
        })
    }

    static async findScheduledAfter(companyId: CompanyWeekStart['companyId'], date: string, transaction?: Transaction) {
        return CompanyWeekStart.findOne({
            where: { companyId, effectiveFrom: { [Op.gt]: date } },
            attributes: ['id', 'weekStartDay', 'effectiveFrom'],
            order: [['effectiveFrom', 'ASC']],
            transaction
        })
    }

    static async findAllByCompanyId(companyId: CompanyWeekStart['companyId'], transaction?: Transaction) {
        return CompanyWeekStart.findAll({
            where: { companyId },
            attributes: ['weekStartDay', 'effectiveFrom'],
            order: [['effectiveFrom', 'ASC']],
            transaction
        })
    }

}
