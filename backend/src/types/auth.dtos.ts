import { MexicoTimeZone, PersonType } from "./enums/company/company.enums"
import { WeekDay } from "./enums/common.enums"

export type TRegisterAdminDto = {
    name: string,
    email: string,
    password: string
}

export type TRegisterOwnerDto = {
    token: string                  
    company: {
        personType: PersonType
        legalName: string
        tradeName?: string
        rfc: string
        industryId: number
        address: string
        stateId: number
        timeZone: MexicoTimeZone
        weekStartDay: WeekDay
    }
    owner: {
        fullName: string
        email: string
        phone: string
        password: string
    }
    acceptPrivacy: boolean         
}

export type TVerifyEmailDto = {
    token: string
}

export type TConfirmEmailChangeDto = {
    token: string
}

export type TResendVerifyEmailDto = {
    email: string
}

export type TForgotPasswordDto = {
    email: string
}

export type TResetPasswordDto = {
    token: string
    password: string
}

export type TLoginDto = {
    email: string,
    password: string
}

// --- Trabajador ---

export type TWorkerLoginDto = {
    username: string
    password: string
}

export type TCheckWorkerActivationDto = {
    token: string
}

export type TActivateWorkerDto = {
    token: string
    password: string
    acceptPrivacy: boolean
}
