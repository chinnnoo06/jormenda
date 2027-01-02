import { ValidationStatus } from "../../enums/company/company.enums"

export type TOwnerMeQuery = {
    fullName: string
    email: string
    avatar: string | null
    company: {
        id: number
        legalName: string | null
        tradeName: string
        logo: string | null
        validationStatus: ValidationStatus
        rejectionReason: string | null
        isSuspended: boolean
        suspensionReason: string | null
        timeZone: string
        trialEndsAt: string | null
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
