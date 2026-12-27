import { ValidationStatus } from "../../enums/company/company.enums"

export type TOwnerMeQuery = {
    fullName: string
    email: string
    avatar: string | null
    company: {
        id: number
        legalName: string
        tradeName: string | null
        logo: string | null
        validationStatus: ValidationStatus
        isSuspended: boolean
        suspensionReason: string | null
        timeZone: string
    }
}

export type TOwnerProfileQuery = {
    fullName: string
    email: string
    pendingEmail: string | null
    phone: string
    avatar: string | null
}

export type TOwnerLegalAcceptancesQuery = {
    privacyAcceptedAt: Date
    termsAcceptedAt: Date
    privacyNotice: { version: string }
    termsOfService: { version: string }
}
