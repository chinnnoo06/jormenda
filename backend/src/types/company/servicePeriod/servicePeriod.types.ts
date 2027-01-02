import ServicePeriod from "../../../models/company/ServicePeriod"
import { BillingCycle, ServicePeriodType, ServiceStatus } from "../../enums/company/company.enums"

export type TPeriodDates = {
    startDate: string
    endDate: string
    endedEarlyOn: string | null
}

export type TServiceStatusSettings = {
    expiringSoonDays: number
    graceDays: number
    trialReadOnlyDays: number
}

export type TServiceStatus = {
    status: ServiceStatus
    endsOn: string
    // Con periodos: último día de gracia (después queda vencido). En la prueba: último día de solo consulta
    // (después queda bloqueada). endsOn es el fin del servicio o el último día de la prueba
    graceEndsOn: string
    daysLeft: number
}

// Sin periodo iniciado ni prueba (no ha verificado su correo): no puede operar
export type TNoServicePeriodStatus = {
    status: ServiceStatus.TRIAL_LOCKED | ServiceStatus.SUSPENDED
    endsOn: null
    graceEndsOn: null
    daysLeft: null
}

export type TServiceStatusResult = TServiceStatus | TNoServicePeriodStatus

export type TCompanyServiceStatusInput = {
    id: number
    timeZone: string
    isSuspended: boolean
    trialEndsAt: string | null
}

export type TServiceStatusCompany = Pick<TCompanyServiceStatusInput, 'isSuspended' | 'trialEndsAt'>

export type TServicePeriodQuery = {
    type: ServicePeriodType
    seats: number
    billingCycle: BillingCycle
    months: number
    startDate: string
    endDate: string
    endedEarlyOn: string | null
    monthlyPriceCents: number
    discountPercent: number
    amountCents: number
    vatPercent: number
    vatCents: number
    totalCents: number
    isComplimentary: boolean
}

export type TUpcomingServicePeriod = Pick<ServicePeriod, 'startDate' | 'seats'>

export type TServicePeriodQuote = {
    type: ServicePeriodType
    seats: number
    billingCycle: BillingCycle
    months: number
    startDate: string
    endDate: string
    // Día en que se corta el periodo vigente (solo ampliación)
    cutOn: string | null
    monthlyPriceCents: number
    discountPercent: number
    discountedMonths: number
    amountCents: number
    vatPercent: number
    vatCents: number
    totalCents: number
    isComplimentary: boolean
    // La empresa entra como fundadora con este pago
    becomesFounder: boolean
}
