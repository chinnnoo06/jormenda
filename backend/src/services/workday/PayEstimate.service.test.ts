/// <reference types="jest" />
import { PayEstimateService } from "./PayEstimate.service"
import { TPayDay, TPayRules } from "../../types/workday/weeklySalary/weeklySalary.types"

// Cifras del seed (AnnualRule)
const rules: TPayRules = {
    doubleOvertimeMultiplier: 2,
    tripleOvertimeMultiplier: 3,
    minorOvertimeMultiplier: 3,
    adultAge: 18,
    sundayPremiumPercent: 25,
    workdaysPerRestDay: 6,
    restDayWorkedExtraSalaries: 2
}

const DAILY = 50_000

// Semana de lunes 2027-01-04 a domingo 2027-01-10
const DATES = ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08', '2027-01-09', '2027-01-10']

const day = (index: number, overrides: Partial<TPayDay> = {}): TPayDay => ({
    localDate: DATES[index],
    workedMinutes: 480,
    doubleOvertimeMinutes: 0,
    tripleOvertimeMinutes: 0,
    maxDailyMinutes: 480,
    age: 30,
    isRestDayWorked: false,
    ...overrides
})

// Con salario capturado siempre hay líneas
const estimate = (days: TPayDay[], dailySalaryCents = DAILY) => {
    const result = PayEstimateService.estimate({ days, rules, dailySalaryCents })
    if (!result.lines) throw new Error("Sin líneas")
    return { ...result, lines: result.lines }
}

describe("PayEstimateService.estimate", () => {

    it("sin salario capturado no calcula nada", () => {
        const result = PayEstimateService.estimate({ days: [day(0)], rules, dailySalaryCents: null })

        expect(result.dailySalaryCents).toBeNull()
        expect(result.lines).toBeNull()
        expect(result.totalCents).toBeNull()
        expect(result.legend).toContain("Estimado bruto")
    })

    it("46 h exactas (8 h lun-vie + 6 h sáb): $3,500", () => {
        const result = estimate([0, 1, 2, 3, 4].map(index => day(index)).concat(day(5, { workedMinutes: 360 })))

        expect(result.lines.ordinary).toEqual({ days: 6, amountCents: 300_000 })
        expect(result.lines.rest.amountCents).toBe(50_000)
        expect(result.totalCents).toBe(350_000)
    })

    it("55 h con un día nocturno (9 h de extra dobles): $4,678.57", () => {
        const result = estimate([
            day(0, { workedMinutes: 540, doubleOvertimeMinutes: 60 }),
            day(1, { workedMinutes: 540, doubleOvertimeMinutes: 60 }),
            day(2, { workedMinutes: 600, doubleOvertimeMinutes: 180, maxDailyMinutes: 420 }),
            day(3, { workedMinutes: 540, doubleOvertimeMinutes: 60 }),
            day(4, { workedMinutes: 540, doubleOvertimeMinutes: 60 }),
            day(5, { workedMinutes: 540, doubleOvertimeMinutes: 120 })
        ])

        expect(result.lines.ordinary.amountCents).toBe(300_000)
        expect(result.lines.doubleOvertime).toEqual({ minutes: 540, amountCents: 117_857 })
        expect(result.lines.rest.amountCents).toBe(50_000)
        expect(result.totalCents).toBe(467_857)
    })

    it("46 h + domingo de descanso trabajado: $4,625 (sin extra ese día)", () => {
        const result = estimate([
            ...[0, 1, 2, 3, 4].map(index => day(index)),
            day(5, { workedMinutes: 360 }),
            day(6, { isRestDayWorked: true })
        ])

        expect(result.lines.ordinary.days).toBe(6)
        expect(result.lines.restDayWorked).toEqual({ days: 1, amountCents: 100_000 })
        expect(result.lines.sundayPremium).toEqual({ days: 1, amountCents: 12_500 })
        expect(result.totalCents).toBe(462_500)
    })

    it("descanso trabajado de 12 h: pago fijo, sin extra", () => {
        const result = estimate([day(6, { workedMinutes: 720, doubleOvertimeMinutes: 240, isRestDayWorked: true })])

        expect(result.lines.doubleOvertime.amountCents).toBe(0)
        expect(result.lines.ordinary.amountCents).toBe(0)
        expect(result.lines.restDayWorked.amountCents).toBe(100_000)
    })

    it("4 días trabajados: descanso proporcional 4/6", () => {
        const result = estimate([0, 1, 2, 3].map(index => day(index)))

        expect(result.lines.rest).toEqual({ workedDays: 4, workdaysPerRestDay: 6, amountCents: 33_333 })
        expect(result.totalCents).toBe(233_333)
    })

    it("domingo trabajado que no es su descanso: solo prima dominical encima del día", () => {
        const result = estimate([day(6)])

        expect(result.lines.ordinary.amountCents).toBe(50_000)
        expect(result.lines.sundayPremium.amountCents).toBe(12_500)
        expect(result.lines.restDayWorked.amountCents).toBe(0)
    })

    it("extra triple de un adulto se paga × 3", () => {
        const result = estimate([day(0, { workedMinutes: 540, tripleOvertimeMinutes: 60 })])

        expect(result.lines.tripleOvertime).toEqual({ minutes: 60, amountCents: 18_750 })
    })

    it("menor de 18: toda su extra se paga triple", () => {
        const result = estimate([day(0, { workedMinutes: 540, doubleOvertimeMinutes: 60, age: 17 })])

        expect(result.lines.doubleOvertime.amountCents).toBe(0)
        expect(result.lines.tripleOvertime).toEqual({ minutes: 60, amountCents: 18_750 })
    })

    it("un solo redondeo al final: el total no suma los redondeos de cada línea", () => {
        const result = estimate([
            day(0, { workedMinutes: 540, doubleOvertimeMinutes: 1, maxDailyMinutes: 420 }),
            day(1, { workedMinutes: 540, tripleOvertimeMinutes: 1, maxDailyMinutes: 420 })
        ], 33_333)

        const raw = 33_333 * 2 + 33_333 * 2 / 6 + 33_333 / 420 * 2 + 33_333 / 420 * 3
        expect(result.totalCents).toBe(Math.round(raw))
    })

    it("días sin minutos no cuentan", () => {
        const result = estimate([day(0), day(1, { workedMinutes: 0, maxDailyMinutes: null })])

        expect(result.lines.ordinary.days).toBe(1)
    })
})
