export type TUpsertWeeklySalaryDto = {
    dailySalary: string
}
export type TWeeklySalaryParams = {
    weekStartDate: string
}
export type TGetWeeklyCloseQueryDto = {
    weekStart?: string
}

export type TUpsertWeeklySalariesDto = {
    salaries: { workerId: string, dailySalary: string }[]
}
