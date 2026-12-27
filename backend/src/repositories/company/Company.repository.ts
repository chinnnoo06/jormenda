import { CreationAttributes, Op, Transaction, WhereOptions, literal } from "sequelize"
import Company from "../../models/company/Company"
import Industry from "../../models/catalog/Industry"
import State from "../../models/catalog/State"
import { ServiceStatus, ValidationStatus } from "../../types/enums/company/company.enums"
import Admin from "../../models/user/admin/Admin"
import Owner from "../../models/user/owner/Owner"
import ServicePeriod from "../../models/company/ServicePeriod"
import Plan from "../../models/company/Plan"
import { unaccentILike } from "../../utils/search"
import { TCompaniesFilter, TCompanyInListQuery, TCompanyForAdminQuery, TCompanyForOwnerQuery, TSameRfcCompany } from "../../types/company/company.types"

export class CompanyRepository {

    static async create(data: CreationAttributes<Company>, transaction?: Transaction) {
        return Company.create(data, { transaction })
    }

    static async findById(id: Company['id']) {
        return Company.findByPk(id)
    }

    static async lockById(id: Company['id'], transaction: Transaction) {
        return Company.findByPk(id, {
            attributes: ['id'],
            transaction,
            lock: transaction.LOCK.UPDATE
        })
    }

    static async findSameRfc(rfc: Company['rfc'], excludeId: Company['id']): Promise<TSameRfcCompany[]> {
        const companies = await Company.findAll({
            where: { rfc, id: { [Op.ne]: excludeId } },
            attributes: ['id', 'legalName', 'tradeName', 'validationStatus', 'isSuspended', 'createdAt'],
            include: [{
                model: Owner,
                as: 'owner',
                attributes: ['fullName', 'email']
            }],
            order: [['createdAt', 'ASC']]
        })

        return companies.map(company => company.get({ plain: true }) as unknown as TSameRfcCompany)
    }

    static async approve(id: Company['id'], adminId: number, transaction: Transaction) {
        const [affectedRows] = await Company.update(
            { validationStatus: ValidationStatus.APPROVED, rejectionReason: null, validatedById: adminId, validatedAt: new Date() },
            { where: { id, validationStatus: ValidationStatus.PENDING }, transaction }
        )
        return affectedRows
    }

    static async reject(id: Company['id'], reason: string, adminId: number, transaction: Transaction) {
        const [affectedRows] = await Company.update(
            { validationStatus: ValidationStatus.REJECTED, rejectionReason: reason, validatedById: adminId, validatedAt: new Date() },
            { where: { id, validationStatus: ValidationStatus.PENDING }, transaction }
        )
        return affectedRows
    }

    static async suspend(id: Company['id'], reason: string, transaction: Transaction) {
        const [affectedRows] = await Company.update(
            { isSuspended: true, suspensionReason: reason },
            { where: { id, validationStatus: ValidationStatus.APPROVED, isSuspended: false }, transaction }
        )
        return affectedRows
    }

    static async reactivate(id: Company['id'], transaction: Transaction) {
        const [affectedRows] = await Company.update(
            { isSuspended: false, suspensionReason: null },
            { where: { id, isSuspended: true }, transaction }
        )
        return affectedRows
    }

    static async getCompanyForAdminQuery(id: Company['id']): Promise<TCompanyForAdminQuery | null> {
        const company = await Company.findByPk(id, {
            attributes: { exclude: ['industryId', 'stateId', 'validatedById', 'updatedAt'] },
            include: [{
                model: Industry,
                as: 'industry',
                attributes: ['id', 'name']
            }, {
                model: State,
                as: 'state',
                attributes: ['id', 'name']
            }, {
                model: Admin,
                as: 'validatedBy',
                attributes: ['id', 'name', 'email']
            }, {
                model: Owner,
                as: 'owner',
                attributes: ['id', 'fullName', 'email', 'phone', 'avatar', 'isVerified', 'lastAccessAt', 'createdAt']
            }, {
                model: ServicePeriod,
                as: 'servicePeriods',
                attributes: ['id', 'months', 'startDate', 'endDate', 'endedEarlyOn', 'amountCents', 'note', 'voidedAt', 'voidReason', 'createdAt'],
                include: [{
                    model: Plan,
                    as: 'plan',
                    attributes: ['id', 'name']
                }],
                separate: true,
                order: [['startDate', 'DESC']]
            }]
        })

        return company ? company.get({ plain: true }) as unknown as TCompanyForAdminQuery : null
    }

    static async getCompanyForOwnerQuery(id: Company['id']): Promise<TCompanyForOwnerQuery | null> {
        const company = await Company.findByPk(id, {
            attributes: { exclude: ['id', 'industryId', 'stateId', 'validatedById', 'validatedAt', 'updatedAt'] },
            include: [{
                model: Industry,
                as: 'industry',
                attributes: ['id', 'name']
            }, {
                model: State,
                as: 'state',
                attributes: ['id', 'name']
            }]
        })

        return company ? company.get({ plain: true }) as unknown as TCompanyForOwnerQuery : null
    }

    static async getCompaniesQuery(limit: number, filter: TCompaniesFilter, cursor?: number): Promise<TCompanyInListQuery[]> {
        const companies = await Company.findAll({
            where: {
                [Op.and]: [
                    companiesFilterWhere(filter),
                    companiesSearchWhere(filter.search),
                    ...(cursor ? [{ id: { [Op.lt]: cursor } }] : [])
                ]
            },
            attributes: ['id', 'personType', 'legalName', 'tradeName', 'rfc', 'logo', 'timeZone', 'validationStatus', 'isSuspended', 'createdAt'],
            include: [{
                model: Industry,
                as: 'industry',
                attributes: ['id', 'name']
            }, {
                model: State,
                as: 'state',
                attributes: ['id', 'name']
            }],
            order: [['id', 'DESC']],
            limit
        })

        return companies.map(company => company.get({ plain: true })) as unknown as TCompanyInListQuery[]
    }

    static async countCompanies(filter: TCompaniesFilter) {
        return Company.count({
            where: { [Op.and]: [companiesFilterWhere(filter), companiesSearchWhere(filter.search)] }
        })
    }


    static async findApprovedWithOwner() {
        return Company.findAll({
            where: { validationStatus: ValidationStatus.APPROVED, isSuspended: false },
            attributes: ['id', 'timeZone'],
            include: [{ model: Owner, as: 'owner', attributes: ['id', 'isActive'] }]
        })
    }
}

const companiesSearchWhere = (search?: string): WhereOptions<Company> => {
    if (!search) return {}

    return {
        [Op.or]: [
            unaccentILike('Company.legalName', search),
            unaccentILike('Company.tradeName', search),
            unaccentILike('Company.rfc', search)
        ]
    }
}

const companiesFilterWhere = (filter: TCompaniesFilter): WhereOptions<Company> => {
    if (filter.validationStatus) return { validationStatus: filter.validationStatus }

    if (!filter.serviceStatus) return {}

    if (filter.serviceStatus === ServiceStatus.SUSPENDED) {
        return { validationStatus: ValidationStatus.APPROVED, isSuspended: true }
    }

    const expiringSoonDays = Number(filter.settings.expiringSoonDays)
    const graceDays = Number(filter.settings.graceDays)

    const daysLeft = `(
        (SELECT MAX(COALESCE(sp."endedEarlyOn", sp."endDate")) FROM "ServicePeriod" sp
         WHERE sp."companyId" = "Company"."id" AND sp."voidedAt" IS NULL)
        - (NOW() AT TIME ZONE "Company"."timeZone")::date
    )`

    const conditions: Record<Exclude<ServiceStatus, ServiceStatus.SUSPENDED>, string> = {
        [ServiceStatus.ACTIVE]: `${daysLeft} > ${expiringSoonDays}`,
        [ServiceStatus.EXPIRING_SOON]: `${daysLeft} BETWEEN 0 AND ${expiringSoonDays}`,
        [ServiceStatus.GRACE]: `${daysLeft} BETWEEN ${-graceDays} AND -1`,
        // Sin periodos válidos (el admin anuló todos) daysLeft es NULL: también cuenta como vencida
        [ServiceStatus.EXPIRED]: `(${daysLeft} IS NULL OR ${daysLeft} < ${-graceDays})`,
    }

    return {
        validationStatus: ValidationStatus.APPROVED,
        isSuspended: false,
        [Op.and]: literal(conditions[filter.serviceStatus])
    }

}
