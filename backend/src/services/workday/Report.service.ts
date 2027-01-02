import Company from "../../models/company/Company"
import Worker from "../../models/user/worker/Worker"
import { CompanyWeekStartRepository } from "../../repositories/company/CompanyWeekStart.repository"
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository"
import { CorrectionRepository } from "../../repositories/workday/Correction.repository"
import { IncidentRepository } from "../../repositories/workday/Incident.repository"
import { TimeRecordRepository } from "../../repositories/workday/TimeRecord.repository"
import { renderWorkerReportPdf } from "../../reports/WorkerReportPdf"
import { renderReportCsv, renderReportXlsx } from "../../reports/ReportSheet"
import { ReportFormat } from "../../types/enums/workday/report.enums"
import { TimeRecordOrigin } from "../../types/enums/workday/timeRecord.enums"
import { AccountType } from "../../types/enums/user/user.enums"
import { TWarningAudience } from "../../types/legal/warning.types"
import { TEmploymentRange, TReportFile, TReportMark, TReportWeek, TReportWorker, TWorkerReport, TWorkersReport } from "../../types/workday/report/report.types"
import { TTimeRecordInRangeQuery } from "../../types/workday/timeRecord/timeRecord.types"
import { TWeekRange } from "../../types/workday/workdayCalculation.types"
import { addDays, todayInTimeZone, weekDayOf } from "../../utils/date"
import { HttpError } from "../../utils/error"
import { DailySummaryService } from "./DailySummary.service"
import { WorkdayCalculationService } from "./WorkdayCalculation.service"

const ADDED_BY_CORRECTION = new Set([TimeRecordOrigin.WORKER_REQUEST, TimeRecordOrigin.OWNER_CORRECTION])

const CONTENT_TYPES: Record<ReportFormat, string> = {
    [ReportFormat.PDF]: "application/pdf",
    [ReportFormat.XLSX]: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    [ReportFormat.CSV]: "text/csv; charset=utf-8",
}

// En la prueba la empresa todavía no captura sus datos legales
const NOT_CAPTURED = "Sin capturar"

export class ReportService {

    // --- Datos ---

    static async getWorkerReportForOwner(worker: Worker, company: Company, from: string, to: string) {
        return ReportService.getWorkerReport(worker, company, from, to, AccountType.OWNER)
    }

    static async getWorkerReportForWorker(workerId: Worker['id'], company: Company, from: string, to: string) {
        const worker = await WorkerRepository.findById(workerId)
        if (!worker) throw new HttpError(404, "Cuenta no encontrada")

        return ReportService.getWorkerReport(worker, company, from, to, AccountType.WORKER)
    }

    // Los que no estaban dados de alta en el periodo se omiten (en la lista pueden venir bajas o altas recientes)
    static async getWorkersReport(publicIds: Worker['publicId'][], company: Company, from: string, to: string): Promise<TWorkersReport> {
        const workers = await WorkerRepository.findByPublicIds(publicIds, company.id)

        if (workers.length !== publicIds.length) throw new HttpError(404, "Uno de los trabajadores no existe")

        const today = todayInTimeZone(company.timeZone)
        if (from > today) throw new HttpError(400, "El periodo todavía no empieza")

        const employed = workers
            .filter(worker => ReportService.employmentRange(worker, from, to, today))
            .sort((a, b) => a.fullName.localeCompare(b.fullName, "es"))

        if (employed.length === 0) throw new HttpError(400, "Ninguno de los trabajadores estaba dado de alta en ese periodo")

        // Un trabajador a la vez, por lo mismo que las semanas
        const reports: TWorkerReport[] = []
        for (const worker of employed) {
            reports.push(await ReportService.getWorkerReport(worker, company, from, to, AccountType.OWNER))
        }

        return {
            company: reports[0].company,
            period: {
                from: reports.map(report => report.period.from).sort()[0],
                to: reports.map(report => report.period.to).sort().reverse()[0]
            },
            generatedAt: new Date(),
            reports
        }
    }

    // Semanas completas de la empresa que tocan el rango (las horas extra y el pago son por semana), hasta hoy;
    // de cada semana se listan los días en que estuvo dado de alta, para que cuadren con los totales.
    // Cada semana sale del mismo resumen que ve el dueño (o el trabajador, sin montos): en vivo o de DailySummary
    private static async getWorkerReport(worker: TReportWorker, company: Company, from: string, to: string, audience: TWarningAudience): Promise<TWorkerReport> {
        const today = todayInTimeZone(company.timeZone)

        if (from > today) throw new HttpError(400, "El periodo todavía no empieza")

        const employment = ReportService.employmentRange(worker, from, to, today)
        if (!employment) throw new HttpError(400, "El trabajador no estaba dado de alta en ese periodo")

        const weekStarts = await CompanyWeekStartRepository.findAllByCompanyId(company.id)

        const ranges: TWeekRange[] = []
        for (let week = WorkdayCalculationService.resolveWeek(employment.firstDay, weekStarts); week.startDate <= employment.lastDay; week = WorkdayCalculationService.resolveWeek(addDays(week.endDate, 1), weekStarts)) {
            ranges.push(week)
        }

        const periodStart = ranges[0].startDate
        const periodEnd = ranges[ranges.length - 1].endDate

        const [records, corrections, incidents] = await Promise.all([
            TimeRecordRepository.getRecordsByDateRangeQuery(worker.id, periodStart, periodEnd),
            CorrectionRepository.getCorrectionsByDateRangeQuery(worker.id, periodStart, periodEnd),
            IncidentRepository.getActiveIncidentsQuery(worker.id, periodStart, periodEnd)
        ])

        // Una semana a la vez: cada resumen hace varias consultas y así no se acapara el pool
        const weeks: TReportWeek[] = []
        for (const range of ranges) {
            const summary = audience === AccountType.OWNER
                ? await DailySummaryService.getWeekSummaryForOwner(worker.id, company, range.startDate)
                : { ...await DailySummaryService.getWeekSummaryForWorker(worker.id, company, range.startDate), pay: null }

            weeks.push({
                ...summary,
                days: summary.days
                    .filter(day => day.localDate >= worker.hireDate && day.localDate <= employment.employedUntil)
                    .map(day => {
                        const marks = ReportService.marksOf(records, day.localDate)
                        // El día de hoy sin marcas llega clasificado (en vivo) aunque no tenga jornada
                        return { ...day, marks, workdayKind: marks.length > 0 ? day.workdayKind : null, isRestDay: weekDayOf(day.localDate) === worker.restDay }
                    })
            })
        }

        return {
            audience,
            company: { legalName: company.legalName ?? NOT_CAPTURED, rfc: company.rfc ?? NOT_CAPTURED, tradeName: company.tradeName, timeZone: company.timeZone },
            worker: { fullName: worker.fullName, employeeNumber: worker.employeeNumber, curp: worker.curp, position: worker.position },
            period: { from: periodStart, to: periodEnd < today ? periodEnd : today },
            generatedAt: new Date(),
            weeks,
            corrections,
            incidents
        }
    }

    // --- Archivos ---

    static async renderWorkerReport(report: TWorkerReport, format: ReportFormat): Promise<TReportFile> {
        const buffer = format === ReportFormat.PDF ? await renderWorkerReportPdf(report)
            : format === ReportFormat.XLSX ? await renderReportXlsx([report], report, false)
            : renderReportCsv([report])

        return { buffer, contentType: CONTENT_TYPES[format], extension: format }
    }

    // Varios trabajadores: solo Excel o CSV (lo revisa el validador)
    static async renderWorkersReport(report: TWorkersReport, format: ReportFormat.XLSX | ReportFormat.CSV): Promise<TReportFile> {
        const buffer = format === ReportFormat.XLSX
            ? await renderReportXlsx(report.reports, report, true)
            : renderReportCsv(report.reports)

        return { buffer, contentType: CONTENT_TYPES[format], extension: format }
    }

    static fileName({ worker, period }: TWorkerReport, extension: string) {
        const name = worker.employeeNumber ? `${worker.employeeNumber}-${worker.fullName}` : worker.fullName
        return `jornada-${ReportService.slug(name)}-${period.from}-a-${period.to}.${extension}`
    }

    static workersFileName({ period }: TWorkersReport, extension: string) {
        return `jornada-trabajadores-${period.from}-a-${period.to}.${extension}`
    }

    // --- Apoyo ---

    // null = no estuvo dado de alta en ningún día del rango (hasta hoy)
    private static employmentRange(worker: TReportWorker, from: string, to: string, today: string): TEmploymentRange | null {
        const employedUntil = worker.terminationDate && worker.terminationDate < today ? worker.terminationDate : today
        const firstDay = from > worker.hireDate ? from : worker.hireDate
        const lastDay = to < employedUntil ? to : employedUntil

        return firstDay > lastDay ? null : { firstDay, lastDay, employedUntil }
    }

    // Sin acentos ni espacios, para que el nombre funcione en cualquier sistema
    private static slug(text: string) {
        return text.normalize("NFD").replace(/[̀-ͯ]/g, "")
            .replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()
    }

    private static marksOf(records: TTimeRecordInRangeQuery[], localDate: string): TReportMark[] {
        return records
            .filter(record => record.localDate === localDate)
            .map(({ type, serverTime, correctedTime, timeZone, origin, status, voidedAt }) => ({
                type,
                time: correctedTime ?? serverTime,
                originalTime: correctedTime && !ADDED_BY_CORRECTION.has(origin) ? serverTime : null,
                timeZone,
                origin,
                status,
                isVoided: voidedAt !== null
            }))
    }

}
