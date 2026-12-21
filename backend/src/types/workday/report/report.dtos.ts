import { ReportFormat } from "../../enums/workday/report.enums"

export type TGetReportQueryDto = {
    from: string
    to: string
    format: ReportFormat
}

export type TGetWorkersReportQueryDto = TGetReportQueryDto & {
    workerIds: string
}
