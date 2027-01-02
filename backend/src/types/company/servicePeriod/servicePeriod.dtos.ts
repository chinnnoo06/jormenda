import { BillingCycle, ServicePeriodType } from "../../enums/company/company.enums"

// En una ampliación, billingCycle y months salen del periodo vigente
export type TCreateServicePeriodDto = {
    type: ServicePeriodType
    seats: number
    billingCycle?: BillingCycle
    months?: number
    // Solo para más lugares que el último tramo de precios: texto exacto en pesos ("12500.00")
    customMonthlyPrice?: string
    // Sin costo: la nota es obligatoria
    isComplimentary?: boolean
    paymentReference?: string
    note?: string
}

// Cotización pública (query) y del dueño (body, con type)
export type TPricingQuoteDto = {
    seats: number
    billingCycle: BillingCycle
    months: number
}

export type TOwnerPlanQuoteDto = Pick<TCreateServicePeriodDto, 'type' | 'seats' | 'billingCycle' | 'months'>

export type TVoidServicePeriodDto = {
    reason: string
}

export type TUpdateServicePeriodNoteDto = {
    note: string
}
