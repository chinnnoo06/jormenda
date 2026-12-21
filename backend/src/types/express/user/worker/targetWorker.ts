import { Request } from "express"
import Worker from "../../../../models/user/worker/Worker"

export interface TRequestWithTargetWorker<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    targetWorker: Worker
}
