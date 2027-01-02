import { catalogRepository } from "../repositories/Catalog.repository";
import { SettingRepository } from "../repositories/Setting.repository";
import { CompanyRepository } from "../repositories/company/Company.repository";
import { SettingKey } from "../types/enums/setting.enums";
import { MexicoTimeZone } from "../types/enums/company/company.enums";
import { todayInTimeZone } from "../utils/date";
import { ServicePeriodService } from "./company/ServicePeriod.service";
import { PricingService } from "./company/Pricing.service";
import { HttpError } from "../utils/error";
import { TPricingQuoteDto } from "../types/company/servicePeriod/servicePeriod.dtos";
import { TPricingSettings } from "../types/company/pricing/pricing.types";

// Quedan lugares de fundadora y no ha pasado la fecha límite (en la hora de la Ciudad de México)
const isFounderOfferOpen = (pricing: TPricingSettings, foundersCount: number) =>
    pricing.founderSpots - foundersCount > 0 && todayInTimeZone(MexicoTimeZone.MEXICO_CITY) <= pricing.founderDeadline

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

    // Lo que necesita la tabla de precios de la landing y de "Mi plan"
    static async getCatalogPricing() {
        const [tiers, pricing, trial, foundersCount] = await Promise.all([
            catalogRepository.getPricingTiersQuery(),
            ServicePeriodService.getPricingSettings(),
            SettingRepository.getValues([SettingKey.TRIAL_DAYS, SettingKey.TRIAL_WORKER_LIMIT, SettingKey.TRIAL_READ_ONLY_DAYS]),
            CompanyRepository.countFounders()
        ])

        const spotsLeft = Math.max(pricing.founderSpots - foundersCount, 0)

        return {
            tiers,
            annualMonthsPaid: pricing.annualMonthsPaid,
            vatPercent: pricing.vatPercent,
            trial: {
                days: trial[SettingKey.TRIAL_DAYS],
                workerLimit: trial[SettingKey.TRIAL_WORKER_LIMIT],
                readOnlyDays: trial[SettingKey.TRIAL_READ_ONLY_DAYS]
            },
            founder: {
                spots: pricing.founderSpots,
                spotsLeft,
                discountPercent: pricing.founderDiscountPercent,
                months: pricing.founderMonths,
                growthPercent: pricing.founderGrowthPercent,
                growthMax: pricing.founderGrowthMax,
                growthMonths: pricing.founderGrowthMonths,
                deadline: pricing.founderDeadline,
                isOpen: isFounderOfferOpen(pricing, foundersCount)
            }
        }
    }

    // Cotización pública (la calculadora de la landing): las mismas funciones de precio que el registro de un periodo,
    // sin empresa: el precio normal y, mientras la oferta siga abierta, cuánto pagaría como fundadora empezando hoy.
    // Sin fechas ni ampliación (dependen de la empresa: eso lo da la cotización del dueño)
    static async quotePricing({ seats, billingCycle, months }: TPricingQuoteDto) {
        const [tiers, pricing, foundersCount] = await Promise.all([
            catalogRepository.getPricingTiersQuery(),
            ServicePeriodService.getPricingSettings(),
            CompanyRepository.countFounders()
        ])

        const tierCharges = PricingService.tierCharges(seats, tiers)

        if (tierCharges === null) {
            throw new HttpError(400, `Para más de ${tiers[tiers.length - 1]?.maxWorkers ?? 0} lugares el precio se acuerda con nosotros: escríbenos por WhatsApp`)
        }

        const monthlyPriceCents = tierCharges.reduce((sum, tierCharge) => sum + tierCharge.amountCents, 0)

        const charge = (discountPercent: number, discountedMonths: number) => {
            const amountCents = PricingService.periodAmount({ monthlyPriceCents, months, billingCycle, annualMonthsPaid: pricing.annualMonthsPaid, discountPercent, discountedMonths })
            return { amountCents, ...PricingService.vat(amountCents, pricing.vatPercent) }
        }

        const founderMonths = Math.min(months, pricing.founderMonths)

        return {
            seats,
            billingCycle,
            months,
            monthlyPriceCents,
            tiers: tierCharges.map(({ minWorkers, maxWorkers, seats, baseCents, perWorkerCents, amountCents }) => ({ minWorkers, maxWorkers, seats, baseCents, perWorkerCents, amountCents })),
            vatPercent: pricing.vatPercent,
            ...charge(0, 0),
            founder: isFounderOfferOpen(pricing, foundersCount)
                ? { discountPercent: pricing.founderDiscountPercent, discountedMonths: founderMonths, ...charge(pricing.founderDiscountPercent, founderMonths) }
                : null
        }
    }

}
