import { Request } from "express"
import Correction from "../../../models/workday/Correction"

export interface TRequestWithCorrection<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    correction: Correction
}
