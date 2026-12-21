import { Request } from "express"
import Notification from "../../models/Notification"

export interface TRequestWithNotification<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    notification: Notification
}
