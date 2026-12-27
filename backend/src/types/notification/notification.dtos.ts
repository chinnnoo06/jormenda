import { TCursorPaginationQueryParams } from "../common.dtos"
import { NotificationReadStatus } from "../enums/notification.enums"

export type TGetNotificationsQueryParams = TCursorPaginationQueryParams & {
    status?: NotificationReadStatus
}
