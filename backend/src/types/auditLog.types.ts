import { AccountType } from "./enums/user/user.enums"
import { TCursorPaginationQueryParams } from "./common.dtos"
import { AuditAction, AuditEntity } from "./enums/auditLog.enums"

export type TAuditLogQuery = {
    id: number
    entity: AuditEntity
    entityId: number
    action: AuditAction
    oldValue: Record<string, unknown> | null
    newValue: Record<string, unknown> | null
    reason: string | null
    actorType: AccountType
    actorId: number
    createdAt: Date
}

export type TGetAuditLogsQueryParams = TCursorPaginationQueryParams & {
    entity?: AuditEntity
}
