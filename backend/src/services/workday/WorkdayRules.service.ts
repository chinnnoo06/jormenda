import { catalogRepository } from "../../repositories/Catalog.repository"
import { LegalRepository } from "../../repositories/Legal.repository"
import { WorkdayKind } from "../../types/enums/workdayType.enums"
import { TWorkdayRules, TWorkdayRulesCache, TWorkdayTypeLimits } from "../../types/workday/workdayCalculation.types"

const CACHE_TTL_MS = 10 * 60 * 1000

let cache: TWorkdayRulesCache | null = null

export class WorkdayRulesService {

    static async getAnnualRule(year: number) {
        const { annualRules } = await WorkdayRulesService.getRules()
        const rule = annualRules.find(rule => rule.year <= year)

        if (!rule) throw new Error(`No hay reglas anuales para el año ${year} (falta correr el seed)`)

        return rule
    }

    static async getWorkdayTypes() {
        const { workdayTypes } = await WorkdayRulesService.getRules()
        return workdayTypes
    }

    private static async getRules() {
        if (!cache || Date.now() - cache.loadedAt > CACHE_TTL_MS) {
            const rules = WorkdayRulesService.loadRules()

            cache = { rules, loadedAt: Date.now() }

            // Si falla, la siguiente petición vuelve a intentar
            rules.catch(() => {
                if (cache?.rules === rules) cache = null
            })
        }

        return cache.rules
    }

    private static async loadRules(): Promise<TWorkdayRules> {
        const [annualRules, workdayTypeRows] = await Promise.all([
            LegalRepository.findAllAnnualRules(),
            catalogRepository.findAllWorkdayTypes()
        ])

        const workdayTypes = {} as TWorkdayTypeLimits

        for (const kind of Object.values(WorkdayKind)) {
            const row = workdayTypeRows.find(workdayType => workdayType.kind === kind)

            if (!row) throw new Error(`Falta el tipo de jornada "${kind}" en el catálogo (falta correr el seed)`)

            workdayTypes[kind] = { id: row.id, maxDailyMinutes: row.maxDailyMinutes }
        }

        return { annualRules, workdayTypes }
    }

}
