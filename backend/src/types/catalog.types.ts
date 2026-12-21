import { MexicoTimeZone } from "./enums/company/company.enums"

export type TStateQuery = {
    id: number
    name: string
    defaultTimeZone: MexicoTimeZone
}

export type TCorrectionReasonQuery = {
    id: number
    name: string
}

export type TIncidentTypeQuery = {
    id: number
    name: string
}

export type TPlanQuery = {
    id: number
    name: string
    workerLimit: number
    monthlyPriceCents: number
}

export type TIndustryQuery = {
    id: number
    name: string
}
