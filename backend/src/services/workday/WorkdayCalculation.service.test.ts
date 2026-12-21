/// <reference types="jest" />
import { WorkdayCalculationService } from "./WorkdayCalculation.service"
import { TimeRecordType } from "../../types/enums/workday/timeRecord.enums"
import { WeekDay } from "../../types/enums/common.enums"
import { WorkdayKind } from "../../types/enums/workdayType.enums"
import { TCalcTimeRecord, TClassifyDayInput, TDayRules, TWeekDayInput, TWeekRules, TWorkdayTypeLimits } from "../../types/workday/workdayCalculation.types"

// Cifras del seed (AnnualRule, iguales cada año) y del catálogo WorkdayType
const rules: TDayRules = {
    nightStartMinute: 20 * 60,
    nightEndMinute: 6 * 60,
    nightWorkdayMinMinutes: 210,
    adultAge: 18,
    minorReducedDayMaxAge: 16,
    minorReducedDailyMaxMinutes: 6 * 60,
    minorNightStartMinute: 22 * 60,
    paidBreakMaxMinutes: 60,
    paidBreakToleranceMinutes: 5,
}

const workdayTypes: TWorkdayTypeLimits = {
    [WorkdayKind.DAY]: { id: 1, maxDailyMinutes: 480 },
    [WorkdayKind.NIGHT]: { id: 2, maxDailyMinutes: 420 },
    [WorkdayKind.MIXED]: { id: 3, maxDailyMinutes: 450 },
}

const CDMX = "America/Mexico_City" // UTC−6 todo el año
const MONDAY = "2027-01-04"
const ADULT = { birthDate: "1990-05-10", restDay: WeekDay.SUNDAY }

const { CLOCK_IN, BREAK_START, BREAK_END, CLOCK_OUT } = TimeRecordType

// Marca a una hora local de la CDMX: at("2027-01-04", "08:00")
const at = (date: string, time: string, offset = "-06:00") => new Date(`${date}T${time}:00${offset}`)

const mark = (type: TimeRecordType, serverTime: Date, extra: Partial<TCalcTimeRecord> = {}): TCalcTimeRecord =>
    ({ type, serverTime, correctedTime: null, timeZone: CDMX, ...extra })

const classify = (records: TCalcTimeRecord[], overrides: Partial<TClassifyDayInput> = {}) =>
    WorkdayCalculationService.classifyDay({
        localDate: MONDAY,
        records,
        now: at("2027-01-05", "23:59"), // jornadas cerradas: "ahora" no influye
        worker: ADULT,
        rules,
        workdayTypes,
        ...overrides,
    })

describe("classifyDay", () => {

    describe("minutos y tipo real", () => {

        test("diurna con comida de 1 h (jornada continua): el descanso cuenta como trabajado", () => {
            const day = classify([
                mark(CLOCK_IN, at(MONDAY, "08:00")),
                mark(BREAK_START, at(MONDAY, "13:00")),
                mark(BREAK_END, at(MONDAY, "14:00")),
                mark(CLOCK_OUT, at(MONDAY, "17:00")),
            ])

            expect(day).toMatchObject({
                workedMinutes: 540, breakMinutes: 60, paidBreakMinutes: 60, nightMinutes: 0,
                workdayKind: WorkdayKind.DAY, workdayTypeId: 1, maxDailyMinutes: 480, isOpen: false,
            })
        })

        test("descanso de 65 min (dentro de la tolerancia de 5): todavía se paga", () => {
            const day = classify([
                mark(CLOCK_IN, at(MONDAY, "08:00")),
                mark(BREAK_START, at(MONDAY, "13:00")),
                mark(BREAK_END, at(MONDAY, "14:05")),
                mark(CLOCK_OUT, at(MONDAY, "17:00")),
            ])

            expect(day).toMatchObject({ workedMinutes: 540, breakMinutes: 65, paidBreakMinutes: 65 })
        })

        test("descanso de 66 min (pasa la tolerancia, jornada discontinua): todo el descanso se resta", () => {
            const day = classify([
                mark(CLOCK_IN, at(MONDAY, "08:00")),
                mark(BREAK_START, at(MONDAY, "13:00")),
                mark(BREAK_END, at(MONDAY, "14:06")),
                mark(CLOCK_OUT, at(MONDAY, "17:00")),
            ])

            expect(day).toMatchObject({ workedMinutes: 474, breakMinutes: 66, paidBreakMinutes: 0 })
        })

        test("los descansos se suman por jornada: 2 de 20 min se pagan; en otra jornada del día, 70 min no", () => {
            const day = classify([
                mark(CLOCK_IN, at(MONDAY, "06:00")),
                mark(BREAK_START, at(MONDAY, "08:00")), mark(BREAK_END, at(MONDAY, "08:20")),
                mark(BREAK_START, at(MONDAY, "10:00")), mark(BREAK_END, at(MONDAY, "10:20")),
                mark(CLOCK_OUT, at(MONDAY, "12:00")),
                mark(CLOCK_IN, at(MONDAY, "13:00")),
                mark(BREAK_START, at(MONDAY, "14:00")), mark(BREAK_END, at(MONDAY, "15:10")),
                mark(CLOCK_OUT, at(MONDAY, "16:00")),
            ])

            expect(day).toMatchObject({ workedMinutes: 360 + 110, breakMinutes: 110, paidBreakMinutes: 40 })
        })

        test("nocturna que cruza la medianoche: 22:00–06:00 con descanso de 30 min", () => {
            const day = classify([
                mark(CLOCK_IN, at(MONDAY, "22:00")),
                mark(BREAK_START, at("2027-01-05", "02:00")),
                mark(BREAK_END, at("2027-01-05", "02:30")),
                mark(CLOCK_OUT, at("2027-01-05", "06:00")),
            ])

            expect(day).toMatchObject({
                workedMinutes: 480, breakMinutes: 30, paidBreakMinutes: 30, nightMinutes: 480,
                workdayKind: WorkdayKind.NIGHT, workdayTypeId: 2, maxDailyMinutes: 420,
            })
        })

        test("mixta: 14:00–22:00 (2 h en la franja nocturna)", () => {
            const day = classify([mark(CLOCK_IN, at(MONDAY, "14:00")), mark(CLOCK_OUT, at(MONDAY, "22:00"))])

            expect(day).toMatchObject({ workedMinutes: 480, nightMinutes: 120, workdayKind: WorkdayKind.MIXED, maxDailyMinutes: 450 })
        })

        test("umbral: 209 min nocturnos es mixta y 210 es nocturna", () => {
            const mixed = classify([mark(CLOCK_IN, at(MONDAY, "15:00")), mark(CLOCK_OUT, at(MONDAY, "23:29"))])
            const night = classify([mark(CLOCK_IN, at(MONDAY, "15:00")), mark(CLOCK_OUT, at(MONDAY, "23:30"))])

            expect(mixed).toMatchObject({ nightMinutes: 209, workdayKind: WorkdayKind.MIXED })
            expect(night).toMatchObject({ nightMinutes: 210, workdayKind: WorkdayKind.NIGHT })
        })

        test("termina antes de las 06:00: lo trabajado de madrugada es nocturno", () => {
            const day = classify([mark(CLOCK_IN, at(MONDAY, "04:00")), mark(CLOCK_OUT, at(MONDAY, "12:00"))])

            expect(day).toMatchObject({ workedMinutes: 480, nightMinutes: 120, workdayKind: WorkdayKind.MIXED })
        })

        test("varias jornadas en el mismo día se suman (el tiempo entre jornadas no cuenta)", () => {
            const day = classify([
                mark(CLOCK_IN, at(MONDAY, "06:00")), mark(CLOCK_OUT, at(MONDAY, "10:00")),
                mark(CLOCK_IN, at(MONDAY, "14:00")), mark(CLOCK_OUT, at(MONDAY, "18:00")),
                mark(CLOCK_IN, at(MONDAY, "20:00")), mark(CLOCK_OUT, at(MONDAY, "22:00")),
            ])

            expect(day).toMatchObject({
                workedMinutes: 600, breakMinutes: 0, nightMinutes: 120,
                workdayKind: WorkdayKind.MIXED, maxDailyMinutes: 450,
            })
        })

        test("usa la hora corregida cuando la hay", () => {
            const day = classify([
                mark(CLOCK_IN, at(MONDAY, "08:00")),
                mark(CLOCK_OUT, at(MONDAY, "14:00"), { correctedTime: at(MONDAY, "16:00") }),
            ])

            expect(day.workedMinutes).toBe(480)
        })

        test("los segundos sueltos se redondean hacia abajo una sola vez", () => {
            const day = classify([
                mark(CLOCK_IN, new Date("2027-01-04T14:00:40Z")),
                mark(CLOCK_OUT, new Date("2027-01-04T15:00:20Z")),
            ])

            expect(day.workedMinutes).toBe(59)
        })

        test("sin marcas: todo en cero y diurna", () => {
            expect(classify([])).toMatchObject({
                workedMinutes: 0, breakMinutes: 0, nightMinutes: 0,
                workdayKind: WorkdayKind.DAY, isOpen: false, isRestDayWorked: false,
            })
        })
    })

    describe("jornada abierta", () => {

        test("trabajando: cuenta hasta ahora", () => {
            const day = classify([mark(CLOCK_IN, at(MONDAY, "08:00"))], { now: at(MONDAY, "11:30") })

            expect(day).toMatchObject({ workedMinutes: 210, breakMinutes: 0, isOpen: true })
        })

        test("en descanso: el descanso cuenta hasta ahora (y mientras no pase de 1 h, como trabajado)", () => {
            const day = classify(
                [mark(CLOCK_IN, at(MONDAY, "06:00")), mark(BREAK_START, at(MONDAY, "12:00"))],
                { now: at(MONDAY, "12:45") },
            )

            expect(day).toMatchObject({ workedMinutes: 405, breakMinutes: 45, paidBreakMinutes: 45, isOpen: true })
        })
    })

    describe("zona horaria de las marcas", () => {

        test("la franja nocturna se mide en la zona de cada marca, no en la del servidor", () => {
            // Mismos instantes: 14:00–22:00 en la CDMX son 12:00–20:00 en Tijuana (UTC−8 en enero)
            const records = [mark(CLOCK_IN, at(MONDAY, "14:00")), mark(CLOCK_OUT, at(MONDAY, "22:00"))]
            const tijuana = records.map(record => ({ ...record, timeZone: "America/Tijuana" }))

            expect(classify(records).nightMinutes).toBe(120)
            expect(classify(tijuana)).toMatchObject({ nightMinutes: 0, workdayKind: WorkdayKind.DAY })
        })

        test("cambio de horario a media jornada (Tijuana, 14-mar-2027): cuenta el tiempo real", () => {
            // 22:00 PST del sábado a 06:00 PDT del domingo: el reloj se adelanta 1 h a las 02:00 → 7 h reales
            const records: TCalcTimeRecord[] = [
                mark(CLOCK_IN, at("2027-03-13", "22:00", "-08:00"), { timeZone: "America/Tijuana" }),
                mark(CLOCK_OUT, at("2027-03-14", "06:00", "-07:00"), { timeZone: "America/Tijuana" }),
            ]

            expect(classify(records, { localDate: "2027-03-13" })).toMatchObject({
                workedMinutes: 420, nightMinutes: 420, workdayKind: WorkdayKind.NIGHT,
            })
        })
    })

    describe("menores", () => {
        const eightHours = [mark(CLOCK_IN, at(MONDAY, "08:00")), mark(CLOCK_OUT, at(MONDAY, "16:00"))]

        test("15 años: límite de 6 h aunque la jornada sea diurna", () => {
            const day = classify(eightHours, { worker: { birthDate: "2011-06-01", restDay: WeekDay.SUNDAY } })

            expect(day).toMatchObject({ age: 15, isMinor: true, maxDailyMinutes: 360, workdayTypeId: 1 })
        })

        test("17 años: límite normal de su tipo, pero sigue siendo menor", () => {
            const day = classify(eightHours, { worker: { birthDate: "2009-06-01", restDay: WeekDay.SUNDAY } })

            expect(day).toMatchObject({ age: 17, isMinor: true, maxDailyMinutes: 480 })
        })

        test("la edad es la de ese día: cumple 18 justo ese día → ya no es menor", () => {
            const birthday = classify(eightHours, { worker: { birthDate: "2009-01-04", restDay: WeekDay.SUNDAY } })
            const dayBefore = classify(eightHours, { worker: { birthDate: "2009-01-05", restDay: WeekDay.SUNDAY } })

            expect(birthday).toMatchObject({ age: 18, isMinor: false })
            expect(dayBefore).toMatchObject({ age: 17, isMinor: true })
        })

        test("minutos desde las 22:00 (aviso de menores)", () => {
            const day = classify([mark(CLOCK_IN, at(MONDAY, "18:00")), mark(CLOCK_OUT, at(MONDAY, "23:30"))])

            expect(day).toMatchObject({ nightMinutes: 210, lateNightMinutes: 90 })
        })
    })

    describe("día de descanso y domingo", () => {
        const shift = (date: string) => [mark(CLOCK_IN, at(date, "08:00")), mark(CLOCK_OUT, at(date, "12:00"))]

        test("trabajó en su día de descanso", () => {
            const day = classify(shift(MONDAY), { worker: { ...ADULT, restDay: WeekDay.MONDAY } })

            expect(day).toMatchObject({ isRestDayWorked: true, isSunday: false })
        })

        test("domingo trabajado que no es su día de descanso", () => {
            const day = classify(shift("2027-01-10"), { localDate: "2027-01-10", worker: { ...ADULT, restDay: WeekDay.MONDAY } })

            expect(day).toMatchObject({ isRestDayWorked: false, isSunday: true })
        })
    })
})

describe("calculateWeek", () => {
    const H = 60

    // AnnualRule 2027 (seed): 46 h de ordinarias, 9 h de dobles; el resto igual cada año
    const rules2027: TWeekRules = {
        weeklyOrdinaryMaxMinutes: 46 * H,
        weeklyDoubleOvertimeMaxMinutes: 9 * H,
        weeklyTripleOvertimeMaxMinutes: 4 * H,
        overtimeMaxDaysPerWeek: 4,
        dailyOvertimeMaxMinutes: 4 * H,
        dailyTotalMaxMinutes: 12 * H,
    }

    // Semana del lunes 4 al domingo 10 de enero de 2027
    const DATES = ["2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08", "2027-01-09", "2027-01-10"]

    // Día diurno de un adulto (límite 8 h) con `hours` trabajadas
    const day = (index: number, hours: number, extra: Partial<TWeekDayInput> = {}): TWeekDayInput => ({
        localDate: DATES[index],
        workedMinutes: hours * H,
        maxDailyMinutes: 8 * H,
        isRestDayWorked: false,
        isMinor: false,
        needsReview: false,
        ...extra,
    })

    const week = (days: TWeekDayInput[], weekLengthDays = 7) =>
        WorkdayCalculationService.calculateWeek({ days, rules: rules2027, weekLengthDays })

    // [ordinarias, dobles, triples] de cada día, en horas
    const split = (result: ReturnType<typeof week>) =>
        result.days.map(d => [d.ordinaryMinutes / H, d.doubleOvertimeMinutes / H, d.tripleOvertimeMinutes / H])

    test("46 h exactas (8 h lun–vie + 6 h el sábado): sin extra", () => {
        const result = week([day(0, 8), day(1, 8), day(2, 8), day(3, 8), day(4, 8), day(5, 6)])

        expect(result.totals).toMatchObject({ ordinaryMinutes: 46 * H, doubleOvertimeMinutes: 0, tripleOvertimeMinutes: 0 })
        expect(result).toMatchObject({ overtimeDays: 0, exceedsDoubleOvertime: false, exceedsAllowedOvertime: false, exceedsOvertimeDays: false })
    })

    test("ejemplo del CLAUDE.md: 46 ordinarias, 9 dobles y 5 triples (aviso fuerte y 5 días con extra)", () => {
        const result = week([day(0, 12), day(1, 12), day(2, 11), day(3, 9), day(4, 8), day(5, 8)])

        expect(split(result)).toEqual([
            [8, 4, 0],  // lun
            [8, 4, 0],  // mar
            [8, 1, 2],  // mié: se llena el tope de dobles
            [8, 0, 1],  // jue
            [8, 0, 0],  // vie
            [6, 0, 2],  // sáb: solo caben 6 de las 46 ordinarias
        ])
        expect(result.totals).toMatchObject({ ordinaryMinutes: 46 * H, doubleOvertimeMinutes: 9 * H, tripleOvertimeMinutes: 5 * H })
        expect(result).toMatchObject({
            overtimeDays: 5,
            exceedsDoubleOvertime: true,
            exceedsAllowedOvertime: true,   // 14 h de extra > 9 + 4
            exceedsOvertimeDays: true,
        })
        // 12 h en un día y 4 h de extra son el máximo exacto, no lo pasan
        expect(result.days.some(d => d.exceedsDailyTotal || d.exceedsDailyOvertime)).toBe(false)
    })

    test("ejemplo del CLAUDE.md: 55 h con un día nocturno → 46 ordinarias y 9 dobles justas", () => {
        const result = week([
            day(0, 9),
            day(1, 9),
            day(2, 10, { maxDailyMinutes: 7 * H }), // mié nocturno: límite de 7 h
            day(3, 9),
            day(4, 9),
            day(5, 9),                              // sáb: el tope de 46 h solo deja 7 ordinarias
        ])

        expect(split(result)).toEqual([[8, 1, 0], [8, 1, 0], [7, 3, 0], [8, 1, 0], [8, 1, 0], [7, 2, 0]])
        expect(result.totals).toMatchObject({ ordinaryMinutes: 46 * H, doubleOvertimeMinutes: 9 * H, tripleOvertimeMinutes: 0 })
        expect(result).toMatchObject({
            overtimeDays: 6,
            exceedsDoubleOvertime: false,   // justo en el tope
            exceedsAllowedOvertime: false,
            exceedsOvertimeDays: true,
        })
    })

    test("domingo de descanso trabajado: sus horas no cuentan para ordinarias ni extra", () => {
        const result = week([
            day(0, 8), day(1, 8), day(2, 8), day(3, 8), day(4, 8), day(5, 6),
            day(6, 8, { isRestDayWorked: true }),
        ])

        expect(result.days[6]).toMatchObject({ ordinaryMinutes: 0, doubleOvertimeMinutes: 0, tripleOvertimeMinutes: 0, isRestDayWorked: true })
        expect(result.totals).toMatchObject({ workedMinutes: 54 * H, ordinaryMinutes: 46 * H, doubleOvertimeMinutes: 0, restDayWorkedMinutes: 8 * H })
        expect(result.overtimeDays).toBe(0)
    })

    test("descanso trabajado de 13 h: sin extra, pero con aviso de límite diario y de 12 h", () => {
        const result = week([day(6, 13, { isRestDayWorked: true })])

        expect(result.days[0]).toMatchObject({
            ordinaryMinutes: 0, doubleOvertimeMinutes: 0, tripleOvertimeMinutes: 0,
            exceedsDailyLimit: true, exceedsDailyTotal: true, exceedsDailyOvertime: false,
        })
    })

    test("más de 4 h de extra y más de 12 h en un día", () => {
        const result = week([day(0, 13)])

        expect(result.days[0]).toMatchObject({ ordinaryMinutes: 8 * H, doubleOvertimeMinutes: 5 * H, exceedsDailyOvertime: true, exceedsDailyTotal: true })
    })

    test("menor de edad: toda su extra es triple desde la primera hora y se marca", () => {
        const result = week([day(0, 9, { isMinor: true }), day(1, 8, { isMinor: true })])

        expect(split(result)).toEqual([[8, 0, 1], [8, 0, 0]])
        expect(result.days[0].hasMinorOvertime).toBe(true)
        expect(result.days[1].hasMinorOvertime).toBe(false)
        expect(result.exceedsDoubleOvertime).toBe(false)
    })

    test("día a revisar: cuenta sus ordinarias pero no genera extra", () => {
        const result = week([day(0, 14, { needsReview: true }), day(1, 10)])

        expect(split(result)).toEqual([[8, 0, 0], [8, 2, 0]])
        expect(result.days[0].needsReview).toBe(true)
        expect(result.overtimeDays).toBe(1)
    })

    test("semana corta de 3 días: topes × 3/7 redondeados hacia abajo", () => {
        const result = week([day(0, 8), day(1, 8), day(2, 8)], 3)

        // 2760 × 3/7 = 1182.86 → 1182; 540 × 3/7 = 231.43 → 231; 240 × 3/7 = 102.86 → 102
        expect(result.limits).toEqual({ weeklyOrdinaryMaxMinutes: 1182, weeklyDoubleOvertimeMaxMinutes: 231, weeklyTripleOvertimeMaxMinutes: 102 })
        expect(result.days.map(d => [d.ordinaryMinutes, d.doubleOvertimeMinutes, d.tripleOvertimeMinutes])).toEqual([
            [480, 0, 0],
            [480, 0, 0],
            [222, 231, 27], // solo caben 222 ordinarias; de las 258 de extra, 231 dobles y 27 triples
        ])
        expect(result.exceedsDoubleOvertime).toBe(true)
        expect(result.exceedsAllowedOvertime).toBe(false) // 258 ≤ 231 + 102
    })

    test("sin días: todo en cero", () => {
        const result = week([])

        expect(result.totals).toEqual({ workedMinutes: 0, ordinaryMinutes: 0, doubleOvertimeMinutes: 0, tripleOvertimeMinutes: 0, restDayWorkedMinutes: 0 })
        expect(result.overtimeDays).toBe(0)
    })

    test("semana de 0 u 8 días: error", () => {
        expect(() => week([], 0)).toThrow()
        expect(() => week([], 8)).toThrow()
    })
})

describe("resolveWeek", () => {
    const { MONDAY: MON, THURSDAY: THU, SUNDAY: SUN } = WeekDay

    test("semana normal de lunes a domingo, desde cualquier día de la semana", () => {
        const rows = [{ weekStartDay: MON, effectiveFrom: "2026-01-01" }]
        const expected = { startDate: "2027-01-04", endDate: "2027-01-10", lengthDays: 7 }

        expect(WorkdayCalculationService.resolveWeek("2027-01-04", rows)).toEqual(expected) // lunes
        expect(WorkdayCalculationService.resolveWeek("2027-01-07", rows)).toEqual(expected) // jueves
        expect(WorkdayCalculationService.resolveWeek("2027-01-10", rows)).toEqual(expected) // domingo
    })

    test("semana que empieza en domingo", () => {
        const rows = [{ weekStartDay: SUN, effectiveFrom: "2026-01-01" }]

        expect(WorkdayCalculationService.resolveWeek("2027-01-07", rows)).toEqual({ startDate: "2027-01-03", endDate: "2027-01-09", lengthDays: 7 })
    })

    test("cambio de año: la semana del lunes 27-dic-2027 empieza en 2027 (usa sus reglas)", () => {
        const rows = [{ weekStartDay: MON, effectiveFrom: "2026-01-01" }]
        const week = WorkdayCalculationService.resolveWeek("2028-01-02", rows)

        expect(week).toEqual({ startDate: "2027-12-27", endDate: "2028-01-02", lengthDays: 7 })
        expect(Number(week.startDate.slice(0, 4))).toBe(2027)
    })

    describe("cambio de lunes a jueves (programado para el jueves 17-dic-2026)", () => {
        // Se pidió el miércoles 9: la semana en curso (lun 7–dom 13) termina igual; lun 14–mié 16 es la semana corta
        const rows = [
            { weekStartDay: MON, effectiveFrom: "2026-01-01" },
            { weekStartDay: THU, effectiveFrom: "2026-12-17" },
        ]

        test("la semana en curso no cambia", () => {
            expect(WorkdayCalculationService.resolveWeek("2026-12-09", rows)).toEqual({ startDate: "2026-12-07", endDate: "2026-12-13", lengthDays: 7 })
        })

        test("tramo de transición de 3 días (lunes a miércoles)", () => {
            const expected = { startDate: "2026-12-14", endDate: "2026-12-16", lengthDays: 3 }

            expect(WorkdayCalculationService.resolveWeek("2026-12-14", rows)).toEqual(expected)
            expect(WorkdayCalculationService.resolveWeek("2026-12-16", rows)).toEqual(expected)
        })

        test("desde el jueves en que entra en vigor, semanas de jueves a miércoles", () => {
            const expected = { startDate: "2026-12-17", endDate: "2026-12-23", lengthDays: 7 }

            expect(WorkdayCalculationService.resolveWeek("2026-12-17", rows)).toEqual(expected)
            expect(WorkdayCalculationService.resolveWeek("2026-12-23", rows)).toEqual(expected)
            expect(WorkdayCalculationService.resolveWeek("2026-12-24", rows).startDate).toBe("2026-12-24")
        })
    })

    test("primera fila creada a media semana (registro de la empresa): la semana es la de calendario", () => {
        const rows = [{ weekStartDay: MON, effectiveFrom: "2027-01-06" }] // se registró un miércoles

        expect(WorkdayCalculationService.resolveWeek("2027-01-07", rows)).toEqual({ startDate: "2027-01-04", endDate: "2027-01-10", lengthDays: 7 })
        // Un día de esa semana anterior al registro: la misma semana completa (no se corta en la primera fila)
        expect(WorkdayCalculationService.resolveWeek("2027-01-04", rows)).toEqual({ startDate: "2027-01-04", endDate: "2027-01-10", lengthDays: 7 })
        expect(WorkdayCalculationService.resolveWeek("2027-01-05", rows)).toEqual({ startDate: "2027-01-04", endDate: "2027-01-10", lengthDays: 7 })
    })

    test("sin historial: error", () => {
        expect(() => WorkdayCalculationService.resolveWeek("2027-01-07", [])).toThrow()
    })
})
