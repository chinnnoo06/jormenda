import { TCursorPaginationQueryParams } from "../../common.dtos"
import { WeeklySalaryFilter } from "../../enums/workday/weeklySalary.enums"

export type TUpsertWeeklySalaryDto = {
    dailySalary: string
}
export type TWeeklySalaryParams = {
    weekStartDate: string
}
export type TGetWeeklyCloseQueryDto = {
    weekStart?: string
}

export type TGetWeeklyCloseWorkersQueryDto = TCursorPaginationQueryParams & {
    weekStart?: string
    salary?: WeeklySalaryFilter
    search?: string
}

export type TUpsertWeeklySalariesDto = {
    salaries: { workerId: string, dailySalary: string }[]
}
