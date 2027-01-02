import { CreationAttributes, Op, Transaction } from "sequelize"
import ServicePeriod from "../../models/company/ServicePeriod"
import { TServicePeriodQuery, TUpcomingServicePeriod } from "../../types/company/servicePeriod/servicePeriod.types"

// Todas las consultas que calculan el servicio ignoran los periodos anulados (voidedAt). Solo el detalle
// del admin los trae, para mostrarlos marcados con su motivo
export class ServicePeriodRepository {

    static async create(data: CreationAttributes<ServicePeriod>, transaction?: Transaction) {
        return ServicePeriod.create(data, { transaction })
    }

    static async findById(id: ServicePeriod['id'], companyId: ServicePeriod['companyId']) {
        return ServicePeriod.findOne({ where: { id, companyId } })
    }

    static async findCurrent(companyId: number, today: string, coveredSince: string, transaction?: Transaction) {
        return ServicePeriod.findOne({
            where: {
                companyId,
                voidedAt: null,
                startDate: { [Op.lte]: today },
                [Op.or]: [
                    { endedEarlyOn: null, endDate: { [Op.gte]: coveredSince } },
                    { endedEarlyOn: { [Op.gte]: coveredSince } }
                ]
            },
            order: [['startDate', 'DESC']],
            transaction
        })
    }

    static async findLast(companyId: number, transaction?: Transaction) {
        return ServicePeriod.findOne({
            where: { companyId, voidedAt: null },
            order: [['startDate', 'DESC']],
            transaction
        })
    }

    static async existsStartingAfter(companyId: number, date: string, transaction?: Transaction) {
        const count = await ServicePeriod.count({
            where: { companyId, voidedAt: null, startDate: { [Op.gt]: date } },
            transaction
        })
        return count > 0
    }

    static async findStartingAfter(companyId: number, date: string, transaction?: Transaction): Promise<TUpcomingServicePeriod[]> {
        const periods = await ServicePeriod.findAll({
            where: { companyId, voidedAt: null, startDate: { [Op.gt]: date } },
            attributes: ['startDate', 'seats'],
            order: [['startDate', 'ASC']],
            transaction
        })

        return periods.map(period => period.get({ plain: true })) as TUpcomingServicePeriod[]
    }

    // Solo los pagados: una cortesía no cuenta para fundadoras
    static async countPaidByCompanyId(companyId: number, transaction?: Transaction) {
        return ServicePeriod.count({ where: { companyId, voidedAt: null, isComplimentary: false }, transaction })
    }

    // Al anular una ampliación, el periodo que cortó vuelve a cubrir hasta su fin original
    static async restoreEndedEarly(companyId: number, endedEarlyOn: string, transaction: Transaction) {
        const [affectedRows] = await ServicePeriod.update(
            { endedEarlyOn: null },
            { where: { companyId, voidedAt: null, endedEarlyOn }, transaction }
        )
        return affectedRows
    }

    static async endEarly(id: ServicePeriod['id'], endedEarlyOn: string, transaction: Transaction) {
        const [affectedRows] = await ServicePeriod.update(
            { endedEarlyOn },
            { where: { id, endedEarlyOn: null }, transaction }
        )
        return affectedRows
    }

    static async void(id: ServicePeriod['id'], voidedById: number, voidReason: string, transaction: Transaction) {
        const [affectedRows] = await ServicePeriod.update(
            { voidedAt: new Date(), voidedById, voidReason },
            { where: { id, voidedAt: null }, transaction }
        )
        return affectedRows
    }

    static async getPeriodDatesByCompanyIds(companyIds: number[]) {
        if (companyIds.length === 0) return []

        const periods = await ServicePeriod.findAll({
            where: { companyId: companyIds, voidedAt: null },
            attributes: ['companyId', 'startDate', 'endDate', 'endedEarlyOn']
        })

        return periods.map(period => period.get({ plain: true }))
    }

    static async getServicePeriodsQuery(companyId: ServicePeriod['companyId']): Promise<TServicePeriodQuery[]> {
        const periods = await ServicePeriod.findAll({
            where: { companyId, voidedAt: null },
            attributes: ['type', 'seats', 'billingCycle', 'months', 'startDate', 'endDate', 'endedEarlyOn', 'monthlyPriceCents', 'discountPercent', 'amountCents', 'vatPercent', 'vatCents', 'totalCents', 'isComplimentary'],
            order: [['startDate', 'DESC']]
        })

        return periods.map(period => period.get({ plain: true })) as TServicePeriodQuery[]
    }

}
