import { TCursorPaginationQueryParams } from "../common.dtos"
import { MexicoTimeZone, PersonType, ServiceStatus, ValidationStatus } from "../enums/company/company.enums"

export type TGetCompaniesQueryParams = TCursorPaginationQueryParams & {
    status?: ValidationStatus
    serviceStatus?: ServiceStatus
    search?: string
}

export type TRejectCompanyDto = {
    reason: string
}

export type TSuspendCompanyDto = {
    reason: string
}

export type TUpdateCompanyLegalNameDto = {
    legalName: string
    reason: string
}

export type TSubmitCompanyDto = {
    personType: PersonType
    legalName: string
    rfc: string
    address: string
    stateId: number
}

export type TUpdateCompanyDto = {
    tradeName: string
    industryId: number
    address?: string
    stateId: number
    timeZone: MexicoTimeZone
}
