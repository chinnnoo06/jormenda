import { TCursorPaginationQueryParams } from "../../common.dtos"
import { InvitationStatus } from "../../enums/company/invitation.enums"

export type TCreateInvitationDto = {
    recipientNote?: string
}

export type TGetInvitationsQueryParams = TCursorPaginationQueryParams & {
    status?: InvitationStatus
    search?: string
}
