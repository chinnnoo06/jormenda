import { Request } from "express"
import DemoRequest from "../../models/DemoRequest"

export interface TRequestWithDemoRequest<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    demoRequest: DemoRequest
}
