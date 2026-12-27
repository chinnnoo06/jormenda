/// <reference types="jest" />
import { WarningDetectionService } from "./WarningDetection.service"
import { WeekDay } from "../../types/enums/common.enums"
import { AccountType } from "../../types/enums/user/user.enums"
import { WarningKey, WarningSeverity } from "../../types/enums/legal/warning.enums"
import { WorkdayKind } from "../../types/enums/workdayType.enums"
import { LactationModality, WorkerConditionType } from "../../types/enums/user/worker.enums"
import { TProjectionRules, TScheduleRules, TWarningDay, TWarningDefinition, TWarningHit, TWarningThresholds, TWarningWeekRules } from "../../types/legal/warning.types"
import { TWeekLimits, TWorkdayTypeLimits } from "../../types/workday/workdayCalculation.types"

const H = 60

const workdayTypes: TWorkdayTypeLimits = {
    [WorkdayKind.DAY]: { id: 1, maxDailyMinutes: 480 },
    [WorkdayKind.NIGHT]: { id: 2, maxDailyMinutes: 420 },
    [WorkdayKind.MIXED]: { id: 3, maxDailyMinutes: 450 },
}

const projectionRules: TProjectionRules = {
    nightStartMinute: 20 * H,
    nightEndMinute: 6 * H,
    nightWorkdayMinMinutes: 210,
    minorReducedDayMaxAge: 16,
    minorReducedDailyMaxMinutes: 6 * H,
}

const weekRules: TWarningWeekRules = {
    overtimeMaxDaysPerWeek: 4,
    dailyOvertimeMaxMinutes: 4 * H,
    dailyTotalMaxMinutes: 12 * H,
    adultAge: 18,
    minorReducedDayMaxAge: 16,
    restDayWorkedExtraSalaries: 2,
}

// 2027: 46 h ordinarias, 9 h dobles, 4 h triples
const limits2027: TWeekLimits = {
    weeklyOrdinaryMaxMinutes: 46 * H,
    weeklyDoubleOvertimeMaxMinutes: 9 * H,
    weeklyTripleOvertimeMaxMinutes: 4 * H,
}

const thresholds: TWarningThresholds = {
    [WarningKey.DAILY_LIMIT_NEAR]: 60,
    [WarningKey.WEEKLY_LIMIT_NEAR]: 120,
    [WarningKey.DOUBLE_OVERTIME_NEAR]: 120,
    [WarningKey.INCOMPLETE_DAY]: 15,
    [WarningKey.OVERTIME_DAYS_EXCEEDED]: 15,
    [WarningKey.MINOR_OVERTIME]: 15,
    [WarningKey.PREGNANCY_OVERTIME]: 15,
    [WarningKey.LACTATION_OVERTIME]: 15,
    [WarningKey.LACTATION_REDUCED_HOUR]: 15,
}

// Semana del lunes 4 al domingo 10 de enero de 2027
const DATES = ["2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08", "2027-01-09", "2027-01-10"]

const day = (index: number, worked: number, ordinary: number, double = 0, triple = 0, extra: Partial<TWarningDay> = {}): TWarningDay => ({
    localDate: DATES[index],
    workedMinutes: worked,
    maxDailyMinutes: worked > 0 ? 480 : null,
    ordinaryMinutes: ordinary,
    doubleOvertimeMinutes: double,
    tripleOvertimeMinutes: triple,
    lateNightMinutes: 0,
    age: 30,
    isRestDayWorked: false,
    needsReview: false,
    isOpen: false,
    ...extra,
})

const detectWeek = (days: TWarningDay[], includeProgress = true) =>
    WarningDetectionService.detectWeek({ days, limits: limits2027, rules: weekRules, includeProgress, thresholds })

const keysOf = (hits: { key: WarningKey }[]) => hits.map(hit => hit.key).sort()

const findHit = (hits: TWarningHit[], key: WarningKey) => {
    const hit = hits.find(hit => hit.key === key)
    if (!hit) throw new Error(`Falta el aviso ${key}`)
    return hit
}

describe("projectDailyLimit", () => {

    const project = (worked: number, night: number, nowMinute: number, extra = {}) =>
        WarningDetectionService.projectDailyLimit({
            day: { workedMinutes: worked, nightMinutes: night, maxDailyMinutes: 480, workdayKind: WorkdayKind.DAY, age: 30, isOpen: true, ...extra },
            nowMinute,
            rules: projectionRules,
            workdayTypes,
        })

    test("jornada cerrada: su límite y lo que le faltaba", () => {
        expect(project(400, 0, 0, { isOpen: false })).toEqual({ kind: WorkdayKind.DAY, limit: 480, minutesLeft: 80 })
    })

    test("diurna que llega a su límite antes de las 20:00", () => {
        expect(project(6 * H, 0, 14 * H)).toEqual({ kind: WorkdayKind.DAY, limit: 480, minutesLeft: 120 })
    })

    test("entra a la franja nocturna antes del límite: pasa a mixta (7.5 h)", () => {
        // Entró a las 13:00; a las 19:30 lleva 6.5 h. A las 20:00 lleva 7 h y empieza a contar como mixta
        expect(project(390, 0, 19 * H + 30)).toEqual({ kind: WorkdayKind.MIXED, limit: 450, minutesLeft: 60 })
    })

    test("mixta que se vuelve nocturna (7 h) al juntar 3.5 h en la franja", () => {
        // Entró a las 21:00; a las 23:00 lleva 2 h, todas nocturnas
        expect(project(120, 120, 23 * H)).toEqual({ kind: WorkdayKind.NIGHT, limit: 420, minutesLeft: 300 })
    })

    test("menor de 16: el límite de 6 h", () => {
        expect(project(5 * H, 0, 13 * H, { age: 15, maxDailyMinutes: 360 })).toEqual({ kind: WorkdayKind.DAY, limit: 360, minutesLeft: 60 })
    })

    test("ya pasó su límite: 0 minutos", () => {
        expect(project(500, 0, 17 * H)).toEqual({ kind: WorkdayKind.DAY, limit: 480, minutesLeft: 0 })
    })
})

describe("detectLiveDay", () => {

    const live = (worked: number, extra = {}) =>
        WarningDetectionService.detectLiveDay({
            day: { localDate: DATES[0], workedMinutes: worked, nightMinutes: 0, maxDailyMinutes: 480, workdayKind: WorkdayKind.DAY, age: 30, isOpen: true, isRestDayWorked: false, ...extra },
            nowMinute: 15 * H,
            rules: projectionRules,
            workdayTypes,
            thresholds,
        })

    test("le faltan 50 min: aviso de que se acerca", () => {
        const [hit, ...rest] = live(430)
        expect(rest).toHaveLength(0)
        expect(hit).toMatchObject({ key: WarningKey.DAILY_LIMIT_NEAR, values: { remaining: "50 min", limit: "8 h" } })
    })

    test("le faltan 2 h: nada", () => {
        expect(live(360)).toEqual([])
    })

    test("llegó a su límite", () => {
        expect(keysOf(live(480))).toEqual([WarningKey.DAILY_LIMIT_REACHED])
    })

    test("jornada cerrada o descanso trabajado: nada", () => {
        expect(live(470, { isOpen: false })).toEqual([])
        expect(live(470, { isRestDayWorked: true })).toEqual([])
    })

    test("sin umbral (aviso inactivo): solo el de límite alcanzado", () => {
        const hits = WarningDetectionService.detectLiveDay({
            day: { localDate: DATES[0], workedMinutes: 470, nightMinutes: 0, maxDailyMinutes: 480, workdayKind: WorkdayKind.DAY, age: 30, isOpen: true, isRestDayWorked: false },
            nowMinute: 15 * H, rules: projectionRules, workdayTypes, thresholds: {},
        })
        expect(hits).toEqual([])
    })
})

describe("detectWeek", () => {

    test("ejemplo del CLAUDE.md: 46 ordinarias, 9 dobles y 5 triples en 5 días", () => {
        const hits = detectWeek([
            day(0, 12 * H, 8 * H, 4 * H),
            day(1, 12 * H, 8 * H, 4 * H),
            day(2, 11 * H, 8 * H, 1 * H, 2 * H),
            day(3, 9 * H, 8 * H, 0, 1 * H),
            day(4, 8 * H, 8 * H),
            day(5, 8 * H, 6 * H, 0, 2 * H),
        ])

        // El aviso fuerte reemplaza al de dobles; 4 h de extra en un día no pasa el máximo
        expect(keysOf(hits)).toEqual([
            WarningKey.ALLOWED_OVERTIME_EXCEEDED,
            WarningKey.OVERTIME_DAYS_EXCEEDED,
            WarningKey.WEEKLY_LIMIT_REACHED,
        ].sort())

        expect(findHit(hits, WarningKey.ALLOWED_OVERTIME_EXCEEDED).values).toEqual({ overtime: "14 h", limit: "13 h" })
        expect(findHit(hits, WarningKey.OVERTIME_DAYS_EXCEEDED).values).toEqual({ days: "5", limit: "4" })
    })

    test("46 h exactas: llegó al tope y el sábado de 6 h es día incompleto", () => {
        const hits = detectWeek([0, 1, 2, 3, 4].map(index => day(index, 8 * H, 8 * H)).concat(day(5, 6 * H, 6 * H)))

        expect(keysOf(hits)).toEqual([WarningKey.INCOMPLETE_DAY, WarningKey.WEEKLY_LIMIT_REACHED].sort())
        expect(findHit(hits, WarningKey.INCOMPLETE_DAY).localDate).toBe(DATES[5])
    })

    test("le faltan 60 min para el tope semanal", () => {
        const hits = detectWeek([0, 1, 2, 3, 4].map(index => day(index, 8 * H, 8 * H)).concat(day(5, 5 * H, 5 * H, 0, 0, { isOpen: true })))

        expect(keysOf(hits)).toEqual([WarningKey.WEEKLY_LIMIT_NEAR])
        expect(hits[0].values).toEqual({ remaining: "1 h", limit: "46 h" })
    })

    test("sin includeProgress (semana cerrada) no salen los de avance", () => {
        const hits = detectWeek([0, 1, 2, 3, 4].map(index => day(index, 8 * H, 8 * H)).concat(day(5, 6 * H, 6 * H)), false)
        expect(keysOf(hits)).toEqual([WarningKey.INCOMPLETE_DAY])
    })

    test("día incompleto con tolerancia: 15 min menos no avisa, 16 sí", () => {
        expect(keysOf(detectWeek([day(0, 8 * H - 15, 8 * H - 15)], false))).toEqual([])
        expect(keysOf(detectWeek([day(0, 8 * H - 16, 8 * H - 16)], false))).toEqual([WarningKey.INCOMPLETE_DAY])
    })

    test("día incompleto con jornada reducida por lactancia: se compara contra el límite menos la reducción", () => {
        expect(keysOf(detectWeek([day(0, 7 * H, 7 * H, 0, 0, { dailyReductionMinutes: 60 })], false))).toEqual([])

        const hits = detectWeek([day(0, 6 * H, 6 * H, 0, 0, { dailyReductionMinutes: 60 })], false)
        expect(keysOf(hits)).toEqual([WarningKey.INCOMPLETE_DAY])
        expect(hits[0].values).toMatchObject({ limit: "7 h" })
    })

    test("8 h de extra: se acerca al tope de dobles", () => {
        const hits = detectWeek([day(0, 12 * H, 8 * H, 4 * H), day(1, 12 * H, 8 * H, 4 * H)])
        const near = findHit(hits, WarningKey.DOUBLE_OVERTIME_NEAR)

        expect(near.values).toEqual({ overtime: "8 h", remaining: "1 h", limit: "9 h" })
    })

    test("justo en el tope de dobles (9 h): todavía es aviso de que se acerca", () => {
        const hits = detectWeek([day(0, 12 * H, 8 * H, 4 * H), day(1, 12 * H, 8 * H, 4 * H), day(2, 9 * H, 8 * H, 1 * H)])

        expect(keysOf(hits)).toContain(WarningKey.DOUBLE_OVERTIME_NEAR)
        expect(keysOf(hits)).not.toContain(WarningKey.DOUBLE_OVERTIME_EXCEEDED)
    })

    test("10 h de extra: pasó el tope de dobles, sin el aviso fuerte", () => {
        const hits = detectWeek([day(0, 12 * H, 8 * H, 4 * H), day(1, 12 * H, 8 * H, 4 * H), day(2, 10 * H, 8 * H, 1 * H, 1 * H)], false)
        expect(keysOf(hits)).toEqual([WarningKey.DOUBLE_OVERTIME_EXCEEDED])
    })

    test("13 h en un día: más de 4 h de extra y más de 12 h", () => {
        const hits = detectWeek([day(0, 13 * H, 8 * H, 5 * H)], false)
        expect(keysOf(hits)).toEqual([WarningKey.DAILY_OVERTIME_EXCEEDED, WarningKey.DAILY_TOTAL_EXCEEDED].sort())
        expect(findHit(hits, WarningKey.DAILY_TOTAL_EXCEEDED).values).toMatchObject({ worked: "13 h", limit: "12 h" })
    })

    test("descanso trabajado de 10 h: su aviso y el de pasar su límite, sin horas extra", () => {
        const hits = detectWeek([day(6, 10 * H, 0, 0, 0, { isRestDayWorked: true })], false)

        expect(keysOf(hits)).toEqual([WarningKey.REST_DAY_WORKED, WarningKey.REST_DAY_WORKED_OVER_LIMIT].sort())
        expect(findHit(hits, WarningKey.REST_DAY_WORKED).values).toMatchObject({ extraSalaries: "2", extraCost: "" })
    })

    test("descanso trabajado con salario capturado: el costo de los salarios adicionales", () => {
        const hits = WarningDetectionService.detectWeek({
            days: [day(6, 8 * H, 0, 0, 0, { isRestDayWorked: true })],
            limits: limits2027, rules: weekRules, includeProgress: false, thresholds, dailySalaryCents: 50000
        })

        expect(findHit(hits, WarningKey.REST_DAY_WORKED).values).toMatchObject({ extraCost: " ($1,000.00)" })
    })

    test("día a revisar: su aviso y no cuenta como incompleto", () => {
        const hits = detectWeek([day(0, 5 * H, 5 * H, 0, 0, { needsReview: true })], false)
        expect(keysOf(hits)).toEqual([WarningKey.NEEDS_REVIEW])
    })

    test("la jornada abierta no cuenta como día incompleto", () => {
        expect(detectWeek([day(0, 5 * H, 5 * H, 0, 0, { isOpen: true })], false)).toEqual([])
    })

    test("menor de 15 el domingo: extra, domingo, después de las 22:00 y más de 6 h", () => {
        const hits = detectWeek([
            day(6, 7 * H, 6 * H, 0, 1 * H, { age: 15, maxDailyMinutes: 360, lateNightMinutes: 30 }),
        ], false)

        expect(keysOf(hits)).toEqual([
            WarningKey.MINOR_LATE_NIGHT,
            WarningKey.MINOR_OVERTIME,
            WarningKey.MINOR_SUNDAY,
            WarningKey.MINOR_UNDER_16_DAILY_LIMIT,
        ].sort())
        expect(findHit(hits, WarningKey.MINOR_LATE_NIGHT).values).toMatchObject({ lateNight: "30 min" })
    })

    test("la extra de un menor no cuenta para el tope de dobles (sí para el aviso fuerte)", () => {
        const minor = { age: 17 }
        const hits = detectWeek([
            day(0, 12 * H, 8 * H, 0, 4 * H, minor),
            day(1, 12 * H, 8 * H, 0, 4 * H, minor),
            day(2, 11 * H, 8 * H, 0, 3 * H, minor),
        ], false)

        expect(keysOf(hits)).not.toContain(WarningKey.DOUBLE_OVERTIME_EXCEEDED)
        expect(keysOf(hits)).not.toContain(WarningKey.ALLOWED_OVERTIME_EXCEEDED)
        expect(keysOf(hits).filter(key => key === WarningKey.MINOR_OVERTIME)).toHaveLength(3)
    })

    test("tolerancia de extra: hasta 15 min en un día no cuentan como día con extra ni avisan al menor", () => {
        const adultWeek = detectWeek([
            day(0, 8 * H + 15, 8 * H, 15),
            day(1, 8 * H + 15, 8 * H, 15),
            day(2, 8 * H + 15, 8 * H, 15),
            day(3, 9 * H, 8 * H, H),
            day(4, 9 * H, 8 * H, H),
        ], false)
        expect(keysOf(adultWeek)).not.toContain(WarningKey.OVERTIME_DAYS_EXCEEDED)

        const minor = { age: 17 }
        expect(keysOf(detectWeek([day(0, 8 * H + 15, 8 * H, 0, 15, minor)], false))).not.toContain(WarningKey.MINOR_OVERTIME)
        expect(keysOf(detectWeek([day(0, 8 * H + 16, 8 * H, 0, 16, minor)], false))).toContain(WarningKey.MINOR_OVERTIME)
    })
})

describe("detectConditionDays", () => {

    const detect = (days: TWarningDay[], conditions: Parameters<typeof WarningDetectionService.detectConditionDays>[0]['conditions']) =>
        WarningDetectionService.detectConditionDays({ days, conditions, rules: { lactationDailyReductionMinutes: 60 }, thresholds })

    const pregnancy = { type: WorkerConditionType.PREGNANCY, modality: null, startDate: "2027-01-06", endDate: null }

    test("embarazo: extra y después de las 22:00 solo en los días vigentes", () => {
        const hits = detect([
            day(0, 10 * H, 8 * H, 2 * H, 0, { lateNightMinutes: 30 }),
            day(2, 10 * H, 8 * H, 2 * H, 0, { lateNightMinutes: 30 }),
        ], [pregnancy])

        expect(keysOf(hits)).toEqual([WarningKey.PREGNANCY_LATE_NIGHT, WarningKey.PREGNANCY_OVERTIME])
        expect(hits.every(hit => hit.localDate === "2027-01-06")).toBe(true)
        expect(findHit(hits, WarningKey.PREGNANCY_OVERTIME).values).toMatchObject({ overtime: "2 h" })
    })

    test("embarazo: hasta 15 min de extra en un día no avisan", () => {
        expect(detect([day(2, 8 * H + 15, 8 * H, 15)], [pregnancy])).toEqual([])
        expect(keysOf(detect([day(2, 8 * H + 16, 8 * H, 16)], [pregnancy]))).toEqual([WarningKey.PREGNANCY_OVERTIME])
    })

    test("lactancia con jornada reducida: más de su límite menos una hora", () => {
        const lactation = { type: WorkerConditionType.LACTATION, modality: LactationModality.REDUCED_HOUR, startDate: "2027-01-01", endDate: "2027-01-05" }

        const hits = detect([day(0, 7 * H + 30, 7 * H + 30), day(1, 7 * H, 7 * H), day(2, 9 * H, 8 * H, H)], [lactation])

        expect(keysOf(hits)).toEqual([WarningKey.LACTATION_REDUCED_HOUR])
        expect(hits[0].values).toMatchObject({ worked: "7 h 30 min", limit: "7 h" })
    })

    test("lactancia con jornada reducida: hasta 15 min de más no avisan", () => {
        const lactation = { type: WorkerConditionType.LACTATION, modality: LactationModality.REDUCED_HOUR, startDate: "2027-01-01", endDate: null }

        expect(detect([day(0, 7 * H + 15, 7 * H + 15)], [lactation])).toEqual([])
        expect(keysOf(detect([day(0, 7 * H + 16, 7 * H + 16)], [lactation]))).toEqual([WarningKey.LACTATION_REDUCED_HOUR])
    })

    test("lactancia con dos descansos: sin aviso de jornada reducida", () => {
        const lactation = { type: WorkerConditionType.LACTATION, modality: LactationModality.TWO_BREAKS, startDate: "2027-01-01", endDate: null }

        expect(detect([day(0, 8 * H, 8 * H)], [lactation])).toEqual([])
        expect(keysOf(detect([day(0, 9 * H, 8 * H, H)], [lactation]))).toEqual([WarningKey.LACTATION_OVERTIME])
    })
})

describe("detectConsecutiveWorkdays", () => {

    test("7 días seguidos hasta hoy", () => {
        const hits = WarningDetectionService.detectConsecutiveWorkdays(DATES, "2027-01-10", 7)
        expect(hits).toEqual([{ key: WarningKey.CONSECUTIVE_WORKDAYS, localDate: null, values: { days: "7" } }])
    })

    test("hoy todavía no trabaja: cuenta la racha hasta ayer", () => {
        const hits = WarningDetectionService.detectConsecutiveWorkdays(DATES, "2027-01-11", 7)
        expect(hits[0].values).toEqual({ days: "7" })
    })

    test("6 días o un hueco: nada", () => {
        expect(WarningDetectionService.detectConsecutiveWorkdays(DATES.slice(1), "2027-01-10", 7)).toEqual([])
        expect(WarningDetectionService.detectConsecutiveWorkdays(DATES.filter(date => date !== "2027-01-07"), "2027-01-10", 7)).toEqual([])
    })
})

describe("detectFrequentRestDayWorked", () => {

    test("3 semanas seguidas", () => {
        expect(WarningDetectionService.detectFrequentRestDayWorked([true, true, true, false], 3)[0].values).toEqual({ weeks: "3" })
    })

    test("la racha se corta con una semana en que descansó", () => {
        expect(WarningDetectionService.detectFrequentRestDayWorked([true, false, true, true], 3)).toEqual([])
    })
})

describe("detectBaseSchedule", () => {

    const scheduleRules = (weeklyHours: number): TScheduleRules => ({
        nightStartMinute: 20 * H,
        nightEndMinute: 6 * H,
        nightWorkdayMinMinutes: 210,
        weeklyOrdinaryMaxMinutes: weeklyHours * H,
        workdaysPerRestDay: 6,
    })

    const detect = (startTime: string, endTime: string, year: number, weeklyHours: number) =>
        WarningDetectionService.detectBaseSchedule({ startTime, endTime, year, rules: scheduleRules(weeklyHours), workdayTypes })

    test("8 h × 6 días en 2027: 2 h extra por semana (ejemplo de los requerimientos)", () => {
        expect(detect("08:00:00", "16:00:00", 2027, 46)[0].values).toEqual({
            daily: "8 h", days: "6", weekly: "48 h", overtime: "2 h", year: "2027",
        })
    })

    test("el mismo horario en 2030: 8 h extra", () => {
        expect(detect("08:00", "16:00", 2030, 40)[0].values.overtime).toBe("8 h")
    })

    test("7 h × 6 días en 2027: cabe, nada", () => {
        expect(detect("08:00", "15:00", 2027, 46)).toEqual([])
    })

    test("nocturno 22:00–06:00: límite de 7 h al día, 6 h extra por semana", () => {
        expect(detect("22:00", "06:00", 2027, 46)[0].values).toMatchObject({ daily: "8 h", overtime: "6 h" })
    })
})

describe("render", () => {

    const definitions: TWarningDefinition[] = [
        {
            key: WarningKey.DAILY_LIMIT_NEAR, severity: WarningSeverity.INFO, thresholdMinutes: 60, isActive: true, legalSource: "Art. 61 LFT",
            workerTemplate: "Te faltan {remaining} ({limit}).", ownerTemplate: "Le faltan {remaining} ({limit}).",
        },
        {
            key: WarningKey.REST_DAY_WORKED, severity: WarningSeverity.INFO, thresholdMinutes: null, isActive: true, legalSource: "Art. 73 LFT",
            workerTemplate: null, ownerTemplate: "Trabajó su descanso ({date}).",
        },
        {
            key: WarningKey.ALLOWED_OVERTIME_EXCEEDED, severity: WarningSeverity.CRITICAL, thresholdMinutes: null, isActive: true, legalSource: "Art. 68 LFT",
            workerTemplate: "Exceso: {overtime}.", ownerTemplate: "Exceso: {overtime}.",
        },
        {
            key: WarningKey.WEEKLY_LIMIT_NEAR, severity: WarningSeverity.INFO, thresholdMinutes: 120, isActive: false, legalSource: null,
            workerTemplate: "Semana", ownerTemplate: "Semana",
        },
    ]

    const hits: TWarningHit[] = [
        { key: WarningKey.DAILY_LIMIT_NEAR, localDate: DATES[0], values: { remaining: "50 min", limit: "8 h" } },
        { key: WarningKey.REST_DAY_WORKED, localDate: DATES[6], values: { date: "domingo, 10 de enero" } },
        { key: WarningKey.ALLOWED_OVERTIME_EXCEEDED, localDate: null, values: { overtime: "14 h" } },
        { key: WarningKey.WEEKLY_LIMIT_NEAR, localDate: null, values: {} },
    ]

    test("trabajador: su plantilla, sin los avisos solo del dueño ni los inactivos; los graves primero", () => {
        expect(WarningDetectionService.render(hits, definitions, AccountType.WORKER)).toEqual([
            { key: WarningKey.ALLOWED_OVERTIME_EXCEEDED, severity: WarningSeverity.CRITICAL, message: "Exceso: 14 h.", legalSource: "Art. 68 LFT", localDate: null },
            { key: WarningKey.DAILY_LIMIT_NEAR, severity: WarningSeverity.INFO, message: "Te faltan 50 min (8 h).", legalSource: "Art. 61 LFT", localDate: DATES[0] },
        ])
    })

    test("dueño: también los suyos", () => {
        const messages = WarningDetectionService.render(hits, definitions, AccountType.OWNER).map(warning => warning.message)
        expect(messages).toEqual(["Exceso: 14 h.", "Le faltan 50 min (8 h).", "Trabajó su descanso (domingo, 10 de enero)."])
    })

    test("thresholdsFrom: solo los activos con umbral", () => {
        expect(WarningDetectionService.thresholdsFrom(definitions)).toEqual({ [WarningKey.DAILY_LIMIT_NEAR]: 60 })
    })
})

describe("detectMissingRecordDays", () => {
    const day = (localDate: string, workedMinutes = 0, isOpen = false) => ({ localDate, workedMinutes, isOpen })
    const week = [
        day("2027-01-04", 480), day("2027-01-05"), day("2027-01-06"), day("2027-01-07"),
        day("2027-01-08"), day("2027-01-09"), day("2027-01-10"),
    ]
    const datesOf = (hits: TWarningHit[]) => hits.map(hit => hit.localDate)

    test("solo días ya terminados, sin marcas, sin incidencia y desde el alta", () => {
        const hits = WarningDetectionService.detectMissingRecordDays({
            days: week, today: "2027-01-08", hireDate: "2027-01-05", terminationDate: null,
            restDay: WeekDay.SUNDAY, incidents: [{ startDate: "2027-01-06", endDate: "2027-01-06" }]
        })
        expect(datesOf(hits)).toEqual(["2027-01-05", "2027-01-07"])
        expect(hits[0]).toMatchObject({ key: WarningKey.MISSING_RECORD_DAY, values: { date: expect.any(String) } })
    })

    test("sin el día de descanso, la jornada abierta ni los días después de la baja", () => {
        const days = week.map(item => item.localDate === "2027-01-05" ? day("2027-01-05", 0, true) : item)
        const hits = WarningDetectionService.detectMissingRecordDays({
            days, today: "2027-01-11", hireDate: "2026-01-01", terminationDate: "2027-01-09",
            restDay: WeekDay.WEDNESDAY, incidents: []
        })
        expect(datesOf(hits)).toEqual(["2027-01-07", "2027-01-08", "2027-01-09"])
    })
})
