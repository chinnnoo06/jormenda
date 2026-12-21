import { LegalAudience } from "../enums/legal/legal.enums"

export type TAcceptLegalDto = {
    acceptLegal: boolean
}

export type TGetPrivacyNoticeQueryDto = {
    audience: LegalAudience
}
