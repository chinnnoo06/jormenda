import { AccountType } from '../enums/user/user.enums'

export type TUserPayload = {
    id: number
    type: AccountType
    tokenVersion: number
}

export type TSessionQuery = {
    id: number
    isActive: boolean
    tokenVersion: number
}

export type TCompanySessionQuery = Omit<TSessionQuery, 'isActive'> & {
    companyId: number
}

export type TOwnerSessionQuery = TCompanySessionQuery & {
    isActive: boolean
    privacyNoticeId: number
    termsOfServiceId: number
}

export type TWorkerSessionQuery = TCompanySessionQuery & {
    isActive: boolean
    privacyNoticeId: number | null
}
