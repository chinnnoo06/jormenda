import { WeekDay } from "../../enums/common.enums"
import { WorkerAccountStatus, WorkerStatus } from "../../enums/user/worker.enums"
import { TWorkerConditionDto } from "./workerCondition.dtos"
import { TCursorPaginationQueryParams } from "../../common.dtos"

export type TGetWorkersQueryParams = TCursorPaginationQueryParams & {
    status?: WorkerStatus
    account?: WorkerAccountStatus
    search?: string
}

export type TCreateWorkerDto = {
    fullName: string
    username: string
    employeeNumber?: string
    phone?: string
    email?: string
    birthDate: string
    curp: string
    position: string
    startTime?: string
    endTime?: string
    restDay: WeekDay
    hireDate: string
    condition?: TWorkerConditionDto
}

export type TDeactivateWorkerDto = {
    terminationDate: string
}

export type TUpdateWorkerDto = {
    fullName: string
    username: string
    employeeNumber?: string | null
    phone?: string | null
    email?: string | null
    birthDate: string
    curp: string
    position: string
    startTime?: string | null
    endTime?: string | null
    restDay: WeekDay
    hireDate: string
}
