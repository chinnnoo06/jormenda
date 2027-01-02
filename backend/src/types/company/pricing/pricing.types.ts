import { BillingCycle } from "../../enums/company/company.enums"

export type TPricingTier = {
    minWorkers: number
    maxWorkers: number
    baseCents: number | null
    perWorkerCents: number | null
}

// Lo que se cobra al mes en un tramo: sus lugares y su monto
export type TPricingTierCharge = TPricingTier & {
    seats: number
    amountCents: number
}

export type TPricingSettings = {
    annualMonthsPaid: number
    founderSpots: number
    founderDiscountPercent: number
    founderMonths: number
    founderGrowthPercent: number
    founderGrowthMax: number
    founderGrowthMonths: number
    founderDeadline: string
    vatPercent: number
}

export type TPeriodAmountInput = {
    monthlyPriceCents: number
    months: number
    billingCycle: BillingCycle
    annualMonthsPaid: number
    discountPercent: number
    // Meses del periodo que caen dentro de la ventana del descuento de fundadora
    discountedMonths: number
}

export type TFounderGrowthInput = {
    seats: number
    founderSince: string | null
    today: string
    growthPercent: number
    growthMax: number
    growthMonths: number
}
