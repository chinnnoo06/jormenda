import { catalogRepository } from "../repositories/Catalog.repository";

export class CatalogService {

    static async getCatalogCompanyForm() {
        const [states, industries] = await Promise.all([
            catalogRepository.getStatesQuery(),
            catalogRepository.getActiveIndustriesQuery()
        ])

        return { states, industries }
    }

    static async getCatalogCorrectionForm() {
        const reasons = await catalogRepository.getActiveCorrectionReasonsQuery()

        return { reasons }
    }

    static async getCatalogIncidentForm() {
        const types = await catalogRepository.getActiveIncidentTypesQuery()

        return { types }
    }

    static async getCatalogPlans() {
        const plans = await catalogRepository.getActivePlansQuery()

        return { plans }
    }

}
