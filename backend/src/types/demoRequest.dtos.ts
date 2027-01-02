import { TCursorPaginationQueryParams } from "./common.dtos"

export type TCreateDemoRequestDto = {
    fullName: string
    email: string
    phone: string
    companyName: string
    workersCount: number
    industryId: number
    acceptPrivacy: boolean
}

export type TViewDemoDto = {
    token: string
}

export type TGetDemoRequestsQueryParams = TCursorPaginationQueryParams & {
    search?: string
}
