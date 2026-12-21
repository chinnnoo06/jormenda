import { ServicePeriodType } from "../../enums/company/company.enums"

export type TCreateServicePeriodDto = {
    type: ServicePeriodType
    planId: number
    months: number
    note?: string
}

export type TVoidServicePeriodDto = {
    reason: string
}

export type TUpdateServicePeriodNoteDto = {
    note: string
}
