import ServicePeriod from "../../../models/company/ServicePeriod"
import Plan from "../../../models/company/Plan"
import { ServiceStatus, ValidationStatus } from "../../enums/company/company.enums"

export type TPeriodDates = {
    startDate: string
    endDate: string
    endedEarlyOn: string | null
}

export type TServiceStatusSettings = {
    expiringSoonDays: number
    graceDays: number
}

export type TServiceStatus = {
    status: ServiceStatus
    endsOn: string
    // Último día de gracia (endsOn + días de gracia): después el servicio queda vencido
    graceEndsOn: string
    daysLeft: number
}

// Empresa aprobada sin un periodo iniciado (p. ej. el admin anuló todos): no puede operar, cuenta como vencida
export type TNoServicePeriodStatus = {
    status: ServiceStatus.EXPIRED | ServiceStatus.SUSPENDED
    endsOn: null
    graceEndsOn: null
    daysLeft: null
}

export type TServiceStatusResult = TServiceStatus | TNoServicePeriodStatus

export type TCompanyServiceStatusInput = {
    id: number
    timeZone: string
    validationStatus: ValidationStatus
    isSuspended: boolean
}

export type TServicePeriodQuery = {
    months: number
    startDate: string
    endDate: string
    endedEarlyOn: string | null
    amountCents: number
    plan: {
        name: string
        workerLimit: number
        monthlyPriceCents: number
    }
}

export type TUpcomingServicePeriod = Pick<ServicePeriod, 'startDate'> & { plan: Pick<Plan, 'name' | 'workerLimit'> }
