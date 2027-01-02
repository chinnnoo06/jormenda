import { ValidationStatus } from "../../enums/company/company.enums"
import { WeekDay } from "../../enums/common.enums"

export type TWorkerQuery = {
    publicId: string
    employeeNumber: string | null
    username: string
    fullName: string
    phone: string | null
    email: string | null
    avatar: string | null
    birthDate: string
    curp: string
    position: string
    startTime: string | null
    endTime: string | null
    restDay: WeekDay
    hireDate: string
    terminationDate: string | null
    isActive: boolean
    activatedAt: Date | null
    lastAccessAt: Date | null
    createdAt: Date
    password: string | null
}

export type TWorkerProfileQuery = {
    publicId: string
    employeeNumber: string | null
    username: string
    fullName: string
    phone: string | null
    email: string | null
    avatar: string | null
    birthDate: string
    curp: string
    position: string
    startTime: string | null
    endTime: string | null
    restDay: WeekDay
    hireDate: string
    company: {
        legalName: string | null
        tradeName: string
        logo: string | null
    }
}

// Solo trabajadores activados: al activar su cuenta acepta el aviso vigente
export type TWorkerLegalAcceptancesQuery = {
    privacyAcceptedAt: Date
    privacyNotice: { version: string }
}

export type TWorkerInListQuery = {
    id: number
    publicId: string
    employeeNumber: string | null
    fullName: string
    username: string
    avatar: string | null
    position: string
    isActive: boolean
    activatedAt: Date | null
    hireDate: string
    terminationDate: string | null
    lastAccessAt: Date | null
    password: string | null
}

export type TWorkerMeQuery = {
    publicId: string
    fullName: string
    username: string
    avatar: string | null
    company: {
        id: number
        legalName: string | null
        tradeName: string
        logo: string | null
        validationStatus: ValidationStatus
        isSuspended: boolean
        timeZone: string
        trialEndsAt: string | null
    }
}

export type TWorkerInTodayPanelQuery = {
    id: number
    publicId: string
    employeeNumber: string | null
    fullName: string
    avatar: string | null
    birthDate: string
    restDay: WeekDay
}

export type TWorkerNameQuery = {
    id: number
    publicId: string
    fullName: string
}

export type TWorkerInWeeklyCloseQuery = {
    id: number
    publicId: string
    employeeNumber: string | null
    fullName: string
    position: string
    avatar: string | null
    birthDate: string
    isActive: boolean
}
