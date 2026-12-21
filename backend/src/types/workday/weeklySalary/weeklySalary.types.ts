import AnnualRule from "../../../models/legal/AnnualRule"

export type TPayDay = {
    localDate: string
    workedMinutes: number
    doubleOvertimeMinutes: number
    tripleOvertimeMinutes: number
    maxDailyMinutes: number | null
    age: number
    isRestDayWorked: boolean
}

export type TPayRules = Pick<AnnualRule,
    'doubleOvertimeMultiplier' | 'tripleOvertimeMultiplier' | 'minorOvertimeMultiplier' | 'adultAge' |
    'sundayPremiumPercent' | 'workdaysPerRestDay' | 'restDayWorkedExtraSalaries'>

export type TPayEstimateInput = {
    days: TPayDay[]
    rules: TPayRules
    dailySalaryCents: number | null
}

export type TPayLines = {
    ordinary: { days: number, amountCents: number }
    rest: { workedDays: number, workdaysPerRestDay: number, amountCents: number }
    doubleOvertime: { minutes: number, amountCents: number }
    tripleOvertime: { minutes: number, amountCents: number }
    restDayWorked: { days: number, amountCents: number }
    sundayPremium: { days: number, amountCents: number }
}

export type TPayEstimate = {
    dailySalaryCents: number | null
    lines: TPayLines | null
    totalCents: number | null
    legend: string
}

export type TWeeklySalaryRow = {
    workerId: number
    dailySalaryCents: number
}
