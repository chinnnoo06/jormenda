import { BillingCycle } from "../../types/enums/company/company.enums"
import { TFounderGrowthInput, TPeriodAmountInput, TPricingTier, TPricingTierCharge } from "../../types/company/pricing/pricing.types"
import { addDays, addMonths } from "../../utils/date"
import { roundCents } from "../../utils/money"

// Funciones puras del precio: reciben los tramos y las cifras de Setting, no consultan nada
export class PricingService {

    // Desglose mensual por tramo (solo los tramos que alcanzan los lugares); null si pasa del último tramo
    static tierCharges(seats: number, tiers: TPricingTier[]): TPricingTierCharge[] | null {
        const sorted = [...tiers].sort((a, b) => a.minWorkers - b.minWorkers)
        const last = sorted[sorted.length - 1]

        if (!last || seats > last.maxWorkers) return null

        const charges: TPricingTierCharge[] = []

        for (const tier of sorted) {
            if (seats < tier.minWorkers) break

            const tierSeats = Math.min(seats, tier.maxWorkers) - tier.minWorkers + 1
            const amountCents = (tier.baseCents ?? 0) + (tier.perWorkerCents ?? 0) * tierSeats

            charges.push({ ...tier, seats: tierSeats, amountCents })
        }

        return charges
    }

    // Precio mensual de lista por tramos; null si pasa del último tramo (el precio lo captura el admin)
    static monthlyPrice(seats: number, tiers: TPricingTier[]): number | null {
        const charges = PricingService.tierCharges(seats, tiers)

        return charges ? charges.reduce((sum, charge) => sum + charge.amountCents, 0) : null
    }

    // Los meses con descuento de fundadora pagan el mensual con descuento (sin acumular el anual); los demás,
    // el mensual o, si es anual, el mensual × meses pagados ÷ 12. Un solo redondeo al final
    static periodAmount({ monthlyPriceCents, months, billingCycle, annualMonthsPaid, discountPercent, discountedMonths }: TPeriodAmountInput) {
        const regularMonthly = billingCycle === BillingCycle.ANNUAL
            ? monthlyPriceCents * annualMonthsPaid / 12
            : monthlyPriceCents

        const discounted = Math.min(discountedMonths, months)

        return roundCents(
            discounted * monthlyPriceCents * (100 - discountPercent) / 100
            + (months - discounted) * regularMonthly
        )
    }

    // IVA sobre el subtotal, con un solo redondeo
    static vat(amountCents: number, vatPercent: number) {
        const vatCents = roundCents(amountCents * vatPercent / 100)

        return { vatCents, totalCents: amountCents + vatCents }
    }

    // Meses del periodo que empiezan antes de que termine la ventana del descuento
    static founderDiscountedMonths(founderSince: string | null, startDate: string, months: number, founderMonths: number) {
        if (!founderSince) return 0

        const founderEnd = addMonths(founderSince, founderMonths)
        let count = 0

        while (count < months && addMonths(startDate, count) < founderEnd) count++

        return count
    }

    static founderGrowthBonus({ seats, founderSince, today, growthPercent, growthMax, growthMonths }: TFounderGrowthInput) {
        if (!founderSince || today >= addMonths(founderSince, growthMonths)) return 0

        return Math.min(Math.floor(seats * growthPercent / 100), growthMax)
    }

    // Meses completos o empezados de hoy al fin del periodo (una ampliación cobra el mes empezado completo)
    static remainingMonths(today: string, endDate: string) {
        let months = 1

        while (addDays(addMonths(today, months), -1) < endDate) months++

        return months
    }

}
