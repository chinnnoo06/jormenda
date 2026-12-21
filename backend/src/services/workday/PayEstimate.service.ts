import { WeekDay } from "../../types/enums/common.enums"
import { TPayEstimate, TPayEstimateInput } from "../../types/workday/weeklySalary/weeklySalary.types"
import { weekDayOf } from "../../utils/date"
import { roundCents } from "../../utils/money"

export const PAY_ESTIMATE_LEGEND = "Estimado bruto e informativo. No incluye ISR, IMSS, deducciones, prestaciones (aguinaldo, vacaciones, prima vacacional, PTU), salario mínimo ni el pago adicional por días de descanso obligatorio (festivos). Si el trabajador laboró en alguno, calcúlalo aparte. El cálculo de la nómina es responsabilidad del patrón."

export class PayEstimateService {

    // Pago estimado de una semana de la empresa (arts. 71, 72, 73, 67-68 y 178 LFT; cifras de AnnualRule).
    // Cada día con registros paga un salario diario completo; el descanso es proporcional a esos días; la extra se
    // paga aparte con el valor del minuto de su día (diario ÷ límite diario del tipo real); el descanso trabajado
    // paga salarios adicionales fijos sin extra. Sin redondeos intermedios: cada línea se redondea para mostrarse
    // y el total sale de la suma sin redondear
    static estimate({ days, rules, dailySalaryCents }: TPayEstimateInput): TPayEstimate {
        if (dailySalaryCents === null) {
            return { dailySalaryCents: null, lines: null, totalCents: null, legend: PAY_ESTIMATE_LEGEND }
        }

        const daily = dailySalaryCents
        const worked = days.filter(day => day.workedMinutes > 0)
        const regularDays = worked.filter(day => !day.isRestDayWorked)
        const restDaysWorked = worked.filter(day => day.isRestDayWorked)
        const sundays = worked.filter(day => weekDayOf(day.localDate) === WeekDay.SUNDAY)

        let doubleMinutes = 0
        let tripleMinutes = 0
        let doubleAmount = 0
        let tripleAmount = 0

        for (const day of regularDays) {
            if (day.maxDailyMinutes === null) continue

            const perMinute = daily / day.maxDailyMinutes

            if (day.age < rules.adultAge) {
                const minutes = day.doubleOvertimeMinutes + day.tripleOvertimeMinutes
                tripleMinutes += minutes
                tripleAmount += minutes * perMinute * rules.minorOvertimeMultiplier
                continue
            }

            doubleMinutes += day.doubleOvertimeMinutes
            tripleMinutes += day.tripleOvertimeMinutes
            doubleAmount += day.doubleOvertimeMinutes * perMinute * rules.doubleOvertimeMultiplier
            tripleAmount += day.tripleOvertimeMinutes * perMinute * rules.tripleOvertimeMultiplier
        }

        const ordinaryAmount = daily * regularDays.length
        const restAmount = daily * Math.min(regularDays.length / rules.workdaysPerRestDay, 1)
        const restDayWorkedAmount = daily * rules.restDayWorkedExtraSalaries * restDaysWorked.length
        const sundayPremiumAmount = daily * rules.sundayPremiumPercent / 100 * sundays.length

        const total = ordinaryAmount + restAmount + doubleAmount + tripleAmount + restDayWorkedAmount + sundayPremiumAmount

        return {
            dailySalaryCents: daily,
            lines: {
                ordinary: { days: regularDays.length, amountCents: roundCents(ordinaryAmount) },
                rest: { workedDays: regularDays.length, workdaysPerRestDay: rules.workdaysPerRestDay, amountCents: roundCents(restAmount) },
                doubleOvertime: { minutes: doubleMinutes, amountCents: roundCents(doubleAmount) },
                tripleOvertime: { minutes: tripleMinutes, amountCents: roundCents(tripleAmount) },
                restDayWorked: { days: restDaysWorked.length, amountCents: roundCents(restDayWorkedAmount) },
                sundayPremium: { days: sundays.length, amountCents: roundCents(sundayPremiumAmount) }
            },
            totalCents: roundCents(total),
            legend: PAY_ESTIMATE_LEGEND
        }
    }
}
