import { InvitationStatus, InvitationType } from "../../enums/company/invitation.enums"

export type TInvitationQuery = {
    id: number
    type: InvitationType
    recipientNote: string | null
    expiresAt: Date
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date
    company: {
        id: number
        legalName: string
        tradeName: string | null
        logo: string | null
    } | null
    createdBy: {
        id: number
        name: string
        email: string
    }
}
