import { LegalAudience } from "../enums/legal/legal.enums"

export type TLegalDocumentQuery = {
    id: number
    version: string
    content: string
    publishedAt: Date
}

export type TLegalVersion = { id: number, publishedAt: Date }

export type TLegalVersions = {
    privacyNotices: Record<LegalAudience, TLegalVersion[]>
    termsOfService: TLegalVersion[]
}

export type TLegalVersionsCache = { versions: Promise<TLegalVersions>, loadedAt: number }
