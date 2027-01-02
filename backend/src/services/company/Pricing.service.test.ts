/// <reference types="jest" />
import { PricingService } from "./Pricing.service"
import { BillingCycle } from "../../types/enums/company/company.enums"
import { TPricingTier } from "../../types/company/pricing/pricing.types"

// Tramos del seed
const TIERS: TPricingTier[] = [
    { minWorkers: 1, maxWorkers: 10, baseCents: 29_900, perWorkerCents: null },
    { minWorkers: 11, maxWorkers: 50, baseCents: null, perWorkerCents: 2_700 },
    { minWorkers: 51, maxWorkers: 250, baseCents: null, perWorkerCents: 2_300 },
    { minWorkers: 251, maxWorkers: 500, baseCents: null, perWorkerCents: 2_000 }
]

describe("monthlyPrice", () => {
    it.each([
        [1, 29_900],
        [10, 29_900],
        [11, 32_600],
        [50, 137_900],
        [80, 206_900],
        [250, 597_900],
        [310, 717_900],
        [500, 1_097_900]
    ])("%i lugares → %i centavos", (seats, expected) => {
        expect(PricingService.monthlyPrice(seats, TIERS)).toBe(expected)
    })

    it("más de 500 lugares no tiene precio de lista", () => {
        expect(PricingService.monthlyPrice(501, TIERS)).toBeNull()
    })
})

describe("tierCharges", () => {
    it("reparte los lugares entre los tramos que alcanzan", () => {
        expect(PricingService.tierCharges(80, TIERS)?.map(({ seats, amountCents }) => [seats, amountCents])).toEqual([
            [10, 29_900],
            [40, 108_000],
            [30, 69_000]
        ])
    })

    it("con pocos lugares solo trae el primer tramo", () => {
        expect(PricingService.tierCharges(5, TIERS)?.map(({ seats, amountCents }) => [seats, amountCents])).toEqual([[5, 29_900]])
    })

    it("más de 500 lugares no tiene desglose", () => {
        expect(PricingService.tierCharges(501, TIERS)).toBeNull()
    })
})

describe("periodAmount", () => {
    const base = { monthlyPriceCents: 137_900, annualMonthsPaid: 10, discountPercent: 0, discountedMonths: 0 }

    it("mensual: precio × meses", () => {
        expect(PricingService.periodAmount({ ...base, months: 3, billingCycle: BillingCycle.MONTHLY })).toBe(413_700)
    })

    it("anual: paga 10 meses por año", () => {
        expect(PricingService.periodAmount({ ...base, months: 12, billingCycle: BillingCycle.ANNUAL })).toBe(1_379_000)
        expect(PricingService.periodAmount({ ...base, months: 24, billingCycle: BillingCycle.ANNUAL })).toBe(2_758_000)
    })

    it("fundadora: 20 % en todos los meses, sin los meses gratis del anual", () => {
        const founder = { ...base, discountPercent: 20 }
        expect(PricingService.periodAmount({ ...founder, months: 1, discountedMonths: 1, billingCycle: BillingCycle.MONTHLY })).toBe(110_320)
        expect(PricingService.periodAmount({ ...founder, months: 12, discountedMonths: 12, billingCycle: BillingCycle.ANNUAL })).toBe(1_323_840)
    })

    it("fundadora: solo los meses dentro de la ventana llevan descuento", () => {
        expect(PricingService.periodAmount({ ...base, discountPercent: 20, months: 12, discountedMonths: 4, billingCycle: BillingCycle.ANNUAL }))
            .toBe(Math.round(4 * 137_900 * 0.8 + 8 * 137_900 * 10 / 12))
    })

    it("ampliación: la diferencia de mensualidades por los meses que faltan", () => {
        const difference = 206_900 - 137_900
        expect(PricingService.periodAmount({ ...base, monthlyPriceCents: difference, months: 5, billingCycle: BillingCycle.MONTHLY })).toBe(345_000)
        expect(PricingService.periodAmount({ ...base, monthlyPriceCents: difference, months: 6, billingCycle: BillingCycle.ANNUAL })).toBe(345_000)
    })
})

describe("founderDiscountedMonths", () => {
    it("sin fundadora no hay meses con descuento", () => {
        expect(PricingService.founderDiscountedMonths(null, "2027-02-01", 12, 24)).toBe(0)
    })

    it("cuenta los meses que empiezan antes de que terminen los 24", () => {
        expect(PricingService.founderDiscountedMonths("2027-02-01", "2027-02-01", 12, 24)).toBe(12)
        expect(PricingService.founderDiscountedMonths("2027-02-01", "2028-10-01", 12, 24)).toBe(4)
        expect(PricingService.founderDiscountedMonths("2027-02-01", "2029-02-01", 1, 24)).toBe(0)
    })
})

describe("founderGrowthBonus", () => {
    const base = { founderSince: "2027-02-01", growthPercent: 20, growthMax: 50, growthMonths: 12 }

    it("20 % de los lugares, máximo 50, durante 12 meses", () => {
        expect(PricingService.founderGrowthBonus({ ...base, seats: 30, today: "2027-06-01" })).toBe(6)
        expect(PricingService.founderGrowthBonus({ ...base, seats: 400, today: "2027-06-01" })).toBe(50)
        expect(PricingService.founderGrowthBonus({ ...base, seats: 30, today: "2028-02-01" })).toBe(0)
        expect(PricingService.founderGrowthBonus({ ...base, founderSince: null, seats: 30, today: "2027-06-01" })).toBe(0)
    })
})

describe("remainingMonths", () => {
    it("cuenta el mes empezado como completo", () => {
        expect(PricingService.remainingMonths("2027-03-15", "2027-03-31")).toBe(1)
        expect(PricingService.remainingMonths("2027-03-15", "2027-04-14")).toBe(1)
        expect(PricingService.remainingMonths("2027-03-15", "2027-04-15")).toBe(2)
        expect(PricingService.remainingMonths("2027-03-15", "2028-01-31")).toBe(11)
    })
})

describe("vat", () => {
    it("suma el IVA al subtotal con un solo redondeo", () => {
        expect(PricingService.vat(29_900, 16)).toEqual({ vatCents: 4_784, totalCents: 34_684 })
        expect(PricingService.vat(110_320, 16)).toEqual({ vatCents: 17_651, totalCents: 127_971 })
    })

    it("sin tasa o sin subtotal no hay IVA", () => {
        expect(PricingService.vat(29_900, 0)).toEqual({ vatCents: 0, totalCents: 29_900 })
        expect(PricingService.vat(0, 16)).toEqual({ vatCents: 0, totalCents: 0 })
    })
})
