import { LegalRepository } from "../../repositories/Legal.repository"
import Company from "../../models/company/Company"
import { WorkdayKind } from "../../types/enums/workdayType.enums"
import { TLiveWarningsInput, TPanelWarningsInput, TProjectDailyLimitInput, TRecordObligation, TWarningDay, TWarningDefinition, TWarningHit, TWarningsCache, TWeekWarningsInput } from "../../types/legal/warning.types"
import { RecordObligationReason } from "../../types/enums/legal/legal.enums"
import { catalogRepository } from "../../repositories/Catalog.repository"
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository"
import { HttpError } from "../../utils/error"
import { AccountType } from "../../types/enums/user/user.enums"
import { WarningKey } from "../../types/enums/legal/warning.enums"
import { formatDateOnlyLong, todayInTimeZone } from "../../utils/date"
import { TWorkerWeek } from "../../types/workday/workdayCalculation.types"
import { WorkdayRulesService } from "../workday/WorkdayRules.service"
import { WarningDetectionService } from "./WarningDetection.service"
import { SettingRepository } from "../../repositories/Setting.repository"
import { SettingKey } from "../../types/enums/setting.enums"

const CACHE_TTL_MS = 10 * 60 * 1000

export const LEGAL_WARNINGS_DISCLAIMER = "Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón."

const RECORD_OBLIGATION_NOTE = "Calculado con tu giro y tus trabajadores activos en Jormenda. La ley cuenta a los trabajadores por centro de trabajo y no incluye al personal de confianza ni a directivos; confírmalo con tu asesor."

const RECORD_EXEMPT_REMINDER = "Aun así debes respetar los límites de jornada, los descansos y el pago de horas extra, y puedes llevar el registro de forma voluntaria."

const PANEL_DAY_KEYS = new Set<WarningKey>([
    WarningKey.DAILY_TOTAL_EXCEEDED,
    WarningKey.REST_DAY_WORKED,
    WarningKey.REST_DAY_WORKED_OVER_LIMIT,
    WarningKey.NEEDS_REVIEW,
    WarningKey.MINOR_SUNDAY,
    WarningKey.MINOR_LATE_NIGHT,
    WarningKey.MINOR_UNDER_16_DAILY_LIMIT,
])

let cache: TWarningsCache | null = null

export class WarningService {

    // Catálogo para el dueño: qué vigila cada aviso y su artículo, más las cifras del año en curso (en la zona de la
    // empresa). Se lee poco: va directo a la base, sin la caché de las plantillas
    static async getLegalWarnings(company: Company) {
        const year = Number(todayInTimeZone(company.timeZone).slice(0, 4))

        const [warnings, rules, workdayTypes, recordObligation, correctionRequestDays, definitions] = await Promise.all([
            LegalRepository.getLegalWarningsQuery(company.industryId),
            WorkdayRulesService.getAnnualRule(year),
            WorkdayRulesService.getWorkdayTypes(),
            WarningService.getRecordObligation(company),
            SettingRepository.getValue(SettingKey.CORRECTION_REQUEST_DAYS),
            WarningService.getDefinitions()
        ])

        const thresholds = WarningDetectionService.thresholdsFrom(definitions)

        return {
            disclaimer: LEGAL_WARNINGS_DISCLAIMER,
            year,
            limits: {
                dailyOrdinaryMaxMinutes: {
                    day: workdayTypes[WorkdayKind.DAY].maxDailyMinutes,
                    mixed: workdayTypes[WorkdayKind.MIXED].maxDailyMinutes,
                    night: workdayTypes[WorkdayKind.NIGHT].maxDailyMinutes
                },
                weeklyOrdinaryMaxMinutes: rules.weeklyOrdinaryMaxMinutes,
                weeklyDoubleOvertimeMaxMinutes: rules.weeklyDoubleOvertimeMaxMinutes,
                weeklyTripleOvertimeMaxMinutes: rules.weeklyTripleOvertimeMaxMinutes,
                dailyOvertimeMaxMinutes: rules.dailyOvertimeMaxMinutes,
                dailyTotalMaxMinutes: rules.dailyTotalMaxMinutes,
                overtimeMaxDaysPerWeek: rules.overtimeMaxDaysPerWeek,
                workdaysPerRestDay: rules.workdaysPerRestDay
            },
            // Cifras para explicar cómo se calcula (tarjetas «Cómo se calcula» y «Decisiones de Jormenda»)
            rules: {
                nightStartMinute: rules.nightStartMinute,
                nightEndMinute: rules.nightEndMinute,
                nightWorkdayMinMinutes: rules.nightWorkdayMinMinutes,
                doubleOvertimeMultiplier: rules.doubleOvertimeMultiplier,
                tripleOvertimeMultiplier: rules.tripleOvertimeMultiplier,
                sundayPremiumPercent: rules.sundayPremiumPercent,
                restDayWorkedExtraSalaries: rules.restDayWorkedExtraSalaries,
                paidBreakMaxMinutes: Number(rules.paidBreakMaxMinutes),
                paidBreakToleranceMinutes: Number(rules.paidBreakToleranceMinutes),
                adultAge: rules.adultAge,
                minorReducedDayMaxAge: rules.minorReducedDayMaxAge,
                minorReducedDailyMaxMinutes: rules.minorReducedDailyMaxMinutes,
                minorNightStartMinute: rules.minorNightStartMinute,
                minorOvertimeMultiplier: rules.minorOvertimeMultiplier,
                lactationDailyReductionMinutes: rules.lactationDailyReductionMinutes,
                correctionRequestDays,
                overtimeWarningToleranceMinutes: thresholds[WarningKey.OVERTIME_DAYS_EXCEEDED] ?? null
            },
            warnings,
            recordObligation
        }
    }

    // ¿Le aplica el registro electrónico de jornada? Primero el giro (trabajos especiales exentos) y luego el tamaño
    private static async getRecordObligation(company: Company): Promise<TRecordObligation> {
        const [industry, activeWorkers] = await Promise.all([
            catalogRepository.findIndustryById(company.industryId),
            WorkerRepository.countActiveByCompanyId(company.id)
        ])

        const workersText = activeWorkers === 1 ? "1 trabajador" : `${activeWorkers} trabajadores`

        if (industry?.isRecordExempt) {
            return {
                isRequired: false,
                reason: RecordObligationReason.INDUSTRY,
                requiredFrom: null,
                activeWorkers,
                message: `Por tu giro (${industry.name}), tu empresa está exenta del registro electrónico de jornada. ${RECORD_EXEMPT_REMINDER}`,
                legalSource: "Disposiciones del registro electrónico de jornada (STPS, DOF 16-dic-2026), disposición Quinta",
                note: RECORD_OBLIGATION_NOTE
            }
        }

        // Sin trabajadores activos se toma el primer rango (1 a 10)
        const rule = await LegalRepository.findRecordObligationRule(Math.max(activeWorkers, 1))

        if (!rule) throw new HttpError(500, "Faltan las reglas del registro obligatorio (seed)")

        const today = todayInTimeZone(company.timeZone)
        const isRequired = rule.requiredFrom !== null && rule.requiredFrom <= today

        const message = rule.requiredFrom === null
            ? `Con ${workersText}, tu empresa está exenta del registro electrónico de jornada. ${RECORD_EXEMPT_REMINDER}`
            : isRequired
                ? `Con ${workersText}, el registro electrónico de jornada es obligatorio para tu empresa desde el ${formatDateOnlyLong(rule.requiredFrom)}.`
                : `Con ${workersText}, el registro electrónico de jornada será obligatorio para tu empresa desde el ${formatDateOnlyLong(rule.requiredFrom)}.`

        return {
            isRequired,
            reason: RecordObligationReason.SIZE,
            requiredFrom: rule.requiredFrom,
            activeWorkers,
            message,
            legalSource: rule.legalSource,
            note: RECORD_OBLIGATION_NOTE
        }
    }

    // Jornada en vivo (/today): los avisos del día que se muestra y los de la semana, sin los de otros días
    static async getLiveWarnings({ workerWeek, localDate, nowMinute, audience }: TLiveWarningsInput) {
        const [definitions, workdayTypes] = await Promise.all([
            WarningService.getDefinitions(),
            WorkdayRulesService.getWorkdayTypes()
        ])

        const thresholds = WarningDetectionService.thresholdsFrom(definitions)
        const { days, result, rules } = workerWeek
        const day = days.find(item => item.localDate === localDate)

        const weekHits = WarningDetectionService.detectWeek({
            days: WarningService.warningDaysFromWeek(workerWeek),
            limits: result.limits,
            rules,
            includeProgress: true,
            thresholds
        }).filter(hit => hit.localDate === null || hit.localDate === localDate)

        const dayHits = day
            ? WarningDetectionService.detectLiveDay({ day, nowMinute, rules, workdayTypes, thresholds })
            : []

        return WarningDetectionService.render([...dayHits, ...weekHits], definitions, audience)
    }

    // El límite del día con el tipo proyectado, el mismo que usan los avisos en vivo, para que /today los muestre iguales.
    // Con la jornada cerrada (o sin marcas), el tipo real
    static async projectDailyLimit({ day, rules, nowMinute }: Omit<TProjectDailyLimitInput, 'workdayTypes'>) {
        const workdayTypes = await WorkdayRulesService.getWorkdayTypes()

        const { kind, limit } = WarningDetectionService.projectDailyLimit({ day, nowMinute, rules, workdayTypes })
        return { workdayKind: kind, maxDailyMinutes: limit }
    }

    // Resumen de una semana (/summary): los avisos de todos sus días. `extraHits` = los que necesitan historial
    // de otras semanas (días seguidos, descanso trabajado frecuente), que arma quien tiene las consultas
    static async getWeekWarnings({ days, limits, rules, includeProgress, audience, extraHits = [], dailySalaryCents = null }: TWeekWarningsInput) {
        const definitions = await WarningService.getDefinitions()
        const thresholds = WarningDetectionService.thresholdsFrom(definitions)

        const hits = WarningDetectionService.detectWeek({ days, limits, rules, includeProgress, thresholds, dailySalaryCents })

        return WarningDetectionService.render([...extraHits, ...hits], definitions, audience)
    }

    // Panel de "ahora" del dueño: solo lo que sale del día sin calcular la semana de cada trabajador (límite
    // diario, 12 h, descanso trabajado, a revisar y menores). Las horas extra dependen de la semana: van en /summary
    static async getPanelWarnings(items: TPanelWarningsInput[]) {
        const [definitions, workdayTypes] = await Promise.all([
            WarningService.getDefinitions(),
            WorkdayRulesService.getWorkdayTypes()
        ])

        const thresholds = WarningDetectionService.thresholdsFrom(definitions)

        return items.map(({ day, rules, nowMinute }) => {
            const warningDay: TWarningDay = {
                localDate: day.localDate,
                workedMinutes: day.workedMinutes,
                maxDailyMinutes: day.maxDailyMinutes,
                ordinaryMinutes: Math.min(day.workedMinutes, day.maxDailyMinutes),
                doubleOvertimeMinutes: 0,
                tripleOvertimeMinutes: 0,
                lateNightMinutes: day.lateNightMinutes,
                age: day.age,
                isRestDayWorked: day.isRestDayWorked,
                needsReview: day.needsReview,
                isOpen: day.isOpen
            }

            const dayHits = WarningDetectionService.detectWeek({ days: [warningDay], limits: rules, rules, includeProgress: false, thresholds })
                .filter(hit => PANEL_DAY_KEYS.has(hit.key))

            const liveHits = WarningDetectionService.detectLiveDay({ day, nowMinute, rules, workdayTypes, thresholds })

            return WarningDetectionService.render([...liveHits, ...dayHits], definitions, AccountType.OWNER)
        })
    }

    // Alta o edición de un trabajador: su horario pactado contra el tope semanal del año en curso
    static async getBaseScheduleWarnings(startTime: string | null, endTime: string | null, timeZone: string) {
        if (!startTime || !endTime) return []

        const today = todayInTimeZone(timeZone)
        const year = Number(today.slice(0, 4))

        // En diciembre también se avisa con las reglas del año siguiente: el tope semanal baja el 1 de enero
        const years = Number(today.slice(5, 7)) === 12 ? [year, year + 1] : [year]

        const [definitions, workdayTypes, ...rulesByYear] = await Promise.all([
            WarningService.getDefinitions(),
            WorkdayRulesService.getWorkdayTypes(),
            ...years.map(item => WorkdayRulesService.getAnnualRule(item))
        ])

        const hits: TWarningHit[] = []
        years.forEach((item, index) => {
            const [hit] = WarningDetectionService.detectBaseSchedule({ startTime, endTime, year: item, rules: rulesByYear[index], workdayTypes })
            if (hit && hits.at(-1)?.values.overtime !== hit.values.overtime) hits.push(hit)
        })

        return WarningDetectionService.render(hits, definitions, AccountType.OWNER)
    }

    static warningDaysFromWeek({ days, result }: TWorkerWeek): TWarningDay[] {
        return days.map((day, index) => ({
            localDate: day.localDate,
            workedMinutes: day.workedMinutes,
            maxDailyMinutes: day.maxDailyMinutes,
            ordinaryMinutes: result.days[index].ordinaryMinutes,
            doubleOvertimeMinutes: result.days[index].doubleOvertimeMinutes,
            tripleOvertimeMinutes: result.days[index].tripleOvertimeMinutes,
            lateNightMinutes: day.lateNightMinutes,
            age: day.age,
            isRestDayWorked: day.isRestDayWorked,
            needsReview: day.needsReview,
            isOpen: day.isOpen
        }))
    }

    static async getThresholds() {
        return WarningDetectionService.thresholdsFrom(await WarningService.getDefinitions())
    }

    private static async getDefinitions(): Promise<TWarningDefinition[]> {
        if (!cache || Date.now() - cache.loadedAt > CACHE_TTL_MS) {
            const definitions = LegalRepository.findAllWarnings().then(rows => rows.map(row => row.get({ plain: true }) as TWarningDefinition))

            cache = { definitions, loadedAt: Date.now() }

            // Si falla, la siguiente petición vuelve a intentar
            definitions.catch(() => {
                if (cache?.definitions === definitions) cache = null
            })
        }

        return cache.definitions
    }

}
