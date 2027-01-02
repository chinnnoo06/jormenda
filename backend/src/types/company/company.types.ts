import { BillingCycle, MexicoTimeZone, PaymentSource, PersonType, ServicePeriodType, ServiceStatus, ValidationStatus } from "../enums/company/company.enums"
import { TServiceStatusSettings } from "./servicePeriod/servicePeriod.types"

export type TCompaniesFilter =
    | { validationStatus?: ValidationStatus, serviceStatus?: undefined, search?: string }
    | { validationStatus?: undefined, serviceStatus: ServiceStatus, settings: TServiceStatusSettings, search?: string }

export type TCompanyInListQuery = {
    id: number
    personType: PersonType | null
    legalName: string | null
    tradeName: string
    rfc: string | null
    logo: string | null
    timeZone: MexicoTimeZone
    validationStatus: ValidationStatus
    isSuspended: boolean
    trialEndsAt: string | null
    founderSince: string | null
    createdAt: Date
    industry: { id: number, name: string }
    state: { id: number, name: string }
}

// Otras cuentas (centros de trabajo) con el mismo RFC, para que el admin decida al aprobar si son del mismo patrón.
export type TSameRfcCompany = {
    id: number
    legalName: string | null
    tradeName: string
    validationStatus: ValidationStatus
    isSuspended: boolean
    createdAt: Date
    owner: { fullName: string, email: string }
}

export type TCompanyForAdminQuery = {
    id: number
    personType: PersonType | null
    legalName: string | null
    tradeName: string
    rfc: string | null
    address: string | null
    timeZone: MexicoTimeZone
    logo: string | null
    validationStatus: ValidationStatus
    rejectionReason: string | null
    validatedAt: Date | null
    trialEndsAt: string | null
    founderSince: string | null
    isSuspended: boolean
    suspensionReason: string | null
    createdAt: Date
    industry: { id: number, name: string }
    state: { id: number, name: string }
    validatedBy: { id: number, name: string, email: string } | null
    owner: {
        id: number
        fullName: string
        email: string
        phone: string
        avatar: string | null
        isVerified: boolean
        lastAccessAt: Date | null
        createdAt: Date
    } | null
    servicePeriods: {
        id: number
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
        source: PaymentSource
        paymentReference: string | null
        note: string | null
        voidedAt: Date | null
        voidReason: string | null
        createdAt: Date
    }[]
}

export type TCompanyForOwnerQuery = {
    personType: PersonType | null
    legalName: string | null
    tradeName: string
    rfc: string | null
    address: string | null
    timeZone: MexicoTimeZone
    logo: string | null
    validationStatus: ValidationStatus
    rejectionReason: string | null
    isSuspended: boolean
    suspensionReason: string | null
    createdAt: Date
    industry: { id: number, name: string }
    state: { id: number, name: string }
}
