import { Request } from "express"
import Incident from "../../../models/workday/Incident"

export interface TRequestWithIncident<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    incident: Incident
}
