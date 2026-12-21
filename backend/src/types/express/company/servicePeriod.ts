import { Request } from "express"
import ServicePeriod from "../../../models/company/ServicePeriod"

export interface TRequestWithServicePeriod<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    servicePeriod: ServicePeriod
}
