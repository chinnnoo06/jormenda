import { Request } from "express"
import WorkerToken from "../../../../models/user/worker/WorkerToken"

export interface TRequestWithWorkerToken<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    workerToken: WorkerToken
}
