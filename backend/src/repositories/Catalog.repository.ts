import Industry from "../models/catalog/Industry"
import CorrectionReason from "../models/catalog/CorrectionReason"
import IncidentType from "../models/catalog/IncidentType"
import State from "../models/catalog/State"
import WorkdayType from "../models/catalog/WorkdayType"
import PricingTier from "../models/company/PricingTier"
import { TPricingTier } from "../types/company/pricing/pricing.types"
import { TCorrectionReasonQuery, TIncidentTypeQuery, TIndustryQuery, TStateQuery } from "../types/catalog.types"

export const catalogRepository = {
    async getStatesQuery(): Promise<TStateQuery[]> {
        const states = await State.findAll({
            attributes: ['id', 'name', 'defaultTimeZone'],
            order: [['name', 'ASC']]
        })
        return states.map(state => state.get({ plain: true })) as unknown as TStateQuery[]
    },

    async getActiveIndustriesQuery(): Promise<TIndustryQuery[]> {
        const industries = await Industry.findAll({
            where: { isActive: true },
            attributes: ['id', 'name'],
            order: [['name', 'ASC']]
        })
        return industries.map(industry => industry.get({ plain: true })) as unknown as TIndustryQuery[]
    },

    async getActiveCorrectionReasonsQuery(): Promise<TCorrectionReasonQuery[]> {
        const reasons = await CorrectionReason.findAll({
            where: { isActive: true },
            attributes: ['id', 'name'],
            order: [['id', 'ASC']]
        })
        return reasons.map(reason => reason.get({ plain: true })) as unknown as TCorrectionReasonQuery[]
    },

    async findCorrectionReasonById(id: CorrectionReason['id']) {
        return CorrectionReason.findByPk(id)
    },

    async getActiveIncidentTypesQuery(): Promise<TIncidentTypeQuery[]> {
        const types = await IncidentType.findAll({
            where: { isActive: true },
            attributes: ['id', 'name'],
            order: [['id', 'ASC']]
        })
        return types.map(type => type.get({ plain: true })) as unknown as TIncidentTypeQuery[]
    },

    async getPricingTiersQuery(): Promise<TPricingTier[]> {
        const tiers = await PricingTier.findAll({
            attributes: ['minWorkers', 'maxWorkers', 'baseCents', 'perWorkerCents'],
            order: [['minWorkers', 'ASC']]
        })
        return tiers.map(tier => tier.get({ plain: true })) as TPricingTier[]
    },

    async findIncidentTypeById(id: IncidentType['id']) {
        return IncidentType.findByPk(id)
    },

    async findAllWorkdayTypes() {
        return WorkdayType.findAll()
    },

    async findStateById(id: State['id']) {
        return State.findByPk(id)
    },

    async findWorkdayTypeById(id: WorkdayType['id']) {
        return WorkdayType.findByPk(id)
    },

    async findIndustryById(id: Industry['id']) {
        return Industry.findByPk(id)
    },
}
