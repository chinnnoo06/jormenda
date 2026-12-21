import { Request } from "express"
import { TWorkerSessionQuery } from "../../../user/user.types"

export interface TRequestWithWorker<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    worker: TWorkerSessionQuery
}
