import ExcelJS from "exceljs"
import { COLORS } from "../emails/layout"
import { LEGAL_WARNINGS_DISCLAIMER } from "../services/legal/Warning.service"
import { PAY_ESTIMATE_LEGEND } from "../services/workday/PayEstimate.service"
import { AccountType } from "../types/enums/user/user.enums"
import { TWorkerReport, TWorkersReport } from "../types/workday/report/report.types"
import {
    CORRECTION_KIND_LABELS, CORRECTION_SOURCE_LABELS, CORRECTION_STATUS_LABELS, REPORT_TITLE, SEVERITY_LABELS, WORKDAY_KIND_LABELS,
    correctionMarkLabel, correctionTimes, timeZoneLabel, formatDayLabel, formatGeneratedAt, formatIncidentPeriod, formatInstantDate, formatMark, formatPeriod, emptyDayLabel
} from "./labels"

type TCell = string | number | null

type TSheetColumn = { header: string, width: number, format?: "duration" | "money" }

type TReportHeader = Pick<TWorkersReport, 'company' | 'period' | 'generatedAt'>

const FONT = { name: "Arial", size: 10 }
const argb = (hex: string) => `FF${hex.replace("#", "")}`

// Excel guarda las duraciones como fracción de día: [h]:mm muestra más de 24 h sin reiniciar
const toDuration = (minutes: number) => minutes / 1440

const toMoney = (cents: number | null) => cents === null ? null : cents / 100

const yesNo = (value: boolean) => value ? "Sí" : "No"

// Con varios trabajadores, cada tabla empieza con quién es
const WORKER_COLUMNS: TSheetColumn[] = [
    { header: "Trabajador", width: 28 },
    { header: "Número de empleado", width: 12 },
    { header: "CURP", width: 20 },
]

const workerCells = ({ worker }: TWorkerReport): TCell[] => [worker.fullName, worker.employeeNumber, worker.curp]

const DAY_COLUMNS: TSheetColumn[] = [
    { header: "Semana (inicio)", width: 14 },
    { header: "Fecha", width: 12 },
    { header: "Día", width: 26 },
    { header: "Tipo de jornada", width: 14 },
    { header: "Marcas", width: 70 },
    { header: "Incidencia", width: 18 },
    { header: "Trabajado", width: 11, format: "duration" },
    { header: "Ordinarias", width: 11, format: "duration" },
    { header: "Extra doble", width: 11, format: "duration" },
    { header: "Extra triple", width: 11, format: "duration" },
    { header: "Descanso", width: 11, format: "duration" },
    { header: "Descanso trabajado", width: 12 },
    { header: "A revisar", width: 10 },
    { header: "En curso", width: 10 },
]

// Duraciones en minutos: cada formato las convierte a su manera
const dayRows = (report: TWorkerReport): TCell[][] => report.weeks.flatMap(week => week.days.map(day => [
    week.week.startDate,
    day.localDate,
    formatDayLabel(day.localDate),
    day.workdayKind ? WORKDAY_KIND_LABELS[day.workdayKind] : null,
    day.marks.map(mark => formatMark(mark, day.localDate, report.company.timeZone)).join(" · ") || emptyDayLabel(day),
    day.incident?.type ?? null,
    day.workedMinutes,
    day.ordinaryMinutes,
    day.doubleOvertimeMinutes,
    day.tripleOvertimeMinutes,
    day.breakMinutes,
    yesNo(day.isRestDayWorked),
    yesNo(day.needsReview),
    yesNo(day.isOpen),
]))

// --- Excel: una hoja por bloque del reporte (con varios trabajadores, todos en las mismas hojas) ---

export const renderReportXlsx = async (reports: TWorkerReport[], header: TReportHeader, multiple: boolean) => {
    const workbook = new ExcelJS.Workbook()
    workbook.creator = "Jormenda"
    workbook.created = header.generatedAt

    const withOwnerData = reports[0].audience === AccountType.OWNER

    addInfoSheet(workbook, reports, header, multiple, withOwnerData)
    addTableSheet(workbook, "Días", DAY_COLUMNS, multiple, reports.flatMap(report => dayRows(report).map(row => [
        ...(multiple ? workerCells(report) : []),
        ...row.map((cell, index) => DAY_COLUMNS[index].format === "duration" ? toDuration(cell as number) : cell),
    ])))
    addWeeksSheet(workbook, reports, multiple, withOwnerData)
    addWarningsSheet(workbook, reports, multiple)
    addIncidentsSheet(workbook, reports, multiple)
    addCorrectionsSheet(workbook, reports, multiple)

    return Buffer.from(await workbook.xlsx.writeBuffer())
}

const addInfoSheet = (workbook: ExcelJS.Workbook, reports: TWorkerReport[], header: TReportHeader, multiple: boolean, withOwnerData: boolean) => {
    const sheet = workbook.addWorksheet("Reporte")
    sheet.columns = [{ width: 26 }, { width: 70 }]

    const title = sheet.addRow([REPORT_TITLE])
    title.font = { ...FONT, size: 16, bold: true, color: { argb: argb(COLORS.ink) } }
    sheet.addRow([])

    const worker = reports[0].worker
    const info: [string, string][] = [
        ["Patrón (razón social)", header.company.legalName],
        ["RFC", header.company.rfc],
        ["Nombre comercial", header.company.tradeName ?? "—"],
        ...(multiple ? [] : [
            ["Trabajador", worker.fullName],
            ["Número de empleado", worker.employeeNumber ?? "—"],
            ["CURP", worker.curp],
            ["Puesto", worker.position],
        ] as [string, string][]),
        ["Periodo", formatPeriod(header)],
        ["Zona horaria", timeZoneLabel(header.company.timeZone)],
        ["Generado", formatGeneratedAt(header)],
        ...(multiple ? reports.map(({ worker }, index): [string, string] => [
            index === 0 ? "Trabajadores" : "",
            [worker.employeeNumber, worker.fullName, worker.curp, worker.position].filter(Boolean).join(" · ")
        ]) : []),
    ]

    for (const [label, value] of info) {
        const row = sheet.addRow([label, value])
        row.getCell(1).font = { ...FONT, bold: true, color: { argb: argb(COLORS.lead) } }
        row.getCell(2).font = FONT
    }

    sheet.addRow([])

    const notes = [
        "Duraciones en horas:minutos. Horas en la zona horaria de cada registro; las marcas corregidas conservan su hora original y la marca \"en desacuerdo\" es permanente. Las horas extra se calculan por semana de la empresa, por eso se incluyen semanas completas.",
        LEGAL_WARNINGS_DISCLAIMER,
        withOwnerData ? PAY_ESTIMATE_LEGEND : null,
    ].filter(Boolean) as string[]

    for (const note of notes) {
        const row = sheet.addRow([note])
        sheet.mergeCells(row.number, 1, row.number, 2)
        row.getCell(1).font = { ...FONT, size: 9, color: { argb: argb(COLORS.lead) } }
        row.getCell(1).alignment = { wrapText: true, vertical: "top" }
        row.height = 30
    }
}

const addTableSheet = (workbook: ExcelJS.Workbook, name: string, tableColumns: TSheetColumn[], multiple: boolean, rows: TCell[][]) => {
    const columns = multiple ? [...WORKER_COLUMNS, ...tableColumns] : tableColumns

    const sheet = workbook.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1, xSplit: multiple ? 1 : 0 }] })
    sheet.columns = columns.map(column => ({ header: column.header, width: column.width }))

    const header = sheet.getRow(1)
    header.font = { ...FONT, bold: true, color: { argb: "FFFFFFFF" } }
    header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: argb(COLORS.seal) } }
    header.alignment = { vertical: "middle", wrapText: true }
    header.height = 30

    for (const values of rows) {
        const row = sheet.addRow(values)
        row.font = FONT
        row.alignment = { vertical: "top", wrapText: true }
    }

    columns.forEach((column, index) => {
        if (column.format === "duration") sheet.getColumn(index + 1).numFmt = "[h]:mm"
        if (column.format === "money") sheet.getColumn(index + 1).numFmt = "$#,##0.00"
    })

    sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: columns.length } }
}

const addWeeksSheet = (workbook: ExcelJS.Workbook, reports: TWorkerReport[], multiple: boolean, withOwnerData: boolean) => {
    const columns: TSheetColumn[] = [
        { header: "Inicio", width: 12 },
        { header: "Fin", width: 12 },
        { header: "Días de la semana", width: 10 },
        { header: "Trabajado", width: 11, format: "duration" },
        { header: "Ordinarias", width: 11, format: "duration" },
        { header: "Extra doble", width: 11, format: "duration" },
        { header: "Extra triple", width: 11, format: "duration" },
        { header: "En descanso trabajado", width: 12, format: "duration" },
        { header: "Tope de ordinarias", width: 11, format: "duration" },
        { header: "Tope de extra doble", width: 11, format: "duration" },
        { header: "Extra triple permitida", width: 11, format: "duration" },
        { header: "Días con horas extra", width: 10 },
        ...(withOwnerData ? [
            { header: "Salario diario", width: 12, format: "money" },
            { header: "Ordinario", width: 12, format: "money" },
            { header: "Descanso semanal", width: 12, format: "money" },
            { header: "Extra doble ($)", width: 12, format: "money" },
            { header: "Extra triple ($)", width: 12, format: "money" },
            { header: "Descanso trabajado ($)", width: 12, format: "money" },
            { header: "Prima dominical", width: 12, format: "money" },
            { header: "Total estimado", width: 13, format: "money" },
        ] as TSheetColumn[] : []),
    ]

    const rows = reports.flatMap(report => report.weeks.map(({ week, totals, limits, overtimeDays, pay }) => {
        const lines = pay?.lines
        return [
            ...(multiple ? workerCells(report) : []),
            week.startDate,
            week.endDate,
            week.lengthDays,
            toDuration(totals.workedMinutes),
            toDuration(totals.ordinaryMinutes),
            toDuration(totals.doubleOvertimeMinutes),
            toDuration(totals.tripleOvertimeMinutes),
            toDuration(totals.restDayWorkedMinutes),
            toDuration(limits.weeklyOrdinaryMaxMinutes),
            toDuration(limits.weeklyDoubleOvertimeMaxMinutes),
            toDuration(limits.weeklyTripleOvertimeMaxMinutes),
            overtimeDays,
            ...(withOwnerData ? [
                toMoney(pay?.dailySalaryCents ?? null),
                toMoney(lines?.ordinary.amountCents ?? null),
                toMoney(lines?.rest.amountCents ?? null),
                toMoney(lines?.doubleOvertime.amountCents ?? null),
                toMoney(lines?.tripleOvertime.amountCents ?? null),
                toMoney(lines?.restDayWorked.amountCents ?? null),
                toMoney(lines?.sundayPremium.amountCents ?? null),
                toMoney(pay?.totalCents ?? null),
            ] : []),
        ]
    }))

    addTableSheet(workbook, "Semanas", columns, multiple, rows)
}

const addWarningsSheet = (workbook: ExcelJS.Workbook, reports: TWorkerReport[], multiple: boolean) => {
    const rows = reports.flatMap(report => report.weeks.flatMap(({ week, warnings }) => warnings.map(warning => [
        ...(multiple ? workerCells(report) : []),
        week.startDate,
        warning.localDate ? formatDayLabel(warning.localDate) : "Toda la semana",
        SEVERITY_LABELS[warning.severity],
        warning.message,
        warning.legalSource,
    ])))

    addTableSheet(workbook, "Avisos", [
        { header: "Semana (inicio)", width: 14 },
        { header: "Día", width: 26 },
        { header: "Gravedad", width: 12 },
        { header: "Aviso", width: 80 },
        { header: "Fundamento", width: 24 },
    ], multiple, rows)
}

const addIncidentsSheet = (workbook: ExcelJS.Workbook, reports: TWorkerReport[], multiple: boolean) => {
    const rows = reports.flatMap(report => report.incidents.map(incident => [
        ...(multiple ? workerCells(report) : []),
        incident.incidentType.name,
        incident.startDate,
        incident.endDate,
        formatIncidentPeriod(incident),
        incident.note,
    ]))

    addTableSheet(workbook, "Incidencias", [
        { header: "Incidencia", width: 22 },
        { header: "Inicio", width: 12 },
        { header: "Fin", width: 12 },
        { header: "Periodo", width: 40 },
        { header: "Nota", width: 50 },
    ], multiple, rows)
}

const addCorrectionsSheet = (workbook: ExcelJS.Workbook, reports: TWorkerReport[], multiple: boolean) => {
    const rows = reports.flatMap(report => report.corrections.map(correction => {
        const times = correctionTimes(correction, report.company.timeZone)
        const date = (value: Date | null) => value ? formatInstantDate(value, correction.timeZone) : null

        return [
            ...(multiple ? workerCells(report) : []),
            correction.localDate,
            CORRECTION_KIND_LABELS[correction.kind],
            correctionMarkLabel(correction),
            times.previous,
            times.requested,
            times.applied,
            correction.reason.name,
            CORRECTION_SOURCE_LABELS[correction.source],
            CORRECTION_STATUS_LABELS[correction.status],
            correction.note,
            correction.rejectionReason,
            correction.responseComment,
            date(correction.createdAt),
            date(correction.resolvedAt),
            date(correction.respondedAt),
        ]
    }))

    addTableSheet(workbook, "Correcciones", [
        { header: "Fecha de la jornada", width: 13 },
        { header: "Corrección", width: 16 },
        { header: "Marca", width: 16 },
        { header: "Hora anterior", width: 12 },
        { header: "Hora pedida", width: 16 },
        { header: "Hora aplicada", width: 16 },
        { header: "Motivo", width: 22 },
        { header: "Origen", width: 22 },
        { header: "Estado", width: 22 },
        { header: "Nota", width: 30 },
        { header: "Motivo del rechazo", width: 30 },
        { header: "Comentario del trabajador", width: 30 },
        { header: "Creada el", width: 20 },
        { header: "Resuelta el", width: 20 },
        { header: "Respondida el", width: 20 },
    ], multiple, rows)
}

// --- CSV: la tabla de días, con el patrón y el trabajador en cada fila para que el archivo se identifique solo ---

const csvCell = (value: TCell) => {
    const text = value === null ? "" : String(value)
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

const csvDuration = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`

export const renderReportCsv = (reports: TWorkerReport[]) => {
    const lines = [
        ["Patrón", "RFC", ...WORKER_COLUMNS.map(column => column.header), ...DAY_COLUMNS.map(column => column.header)],
        ...reports.flatMap(report => dayRows(report).map(row => [
            report.company.legalName,
            report.company.rfc,
            ...workerCells(report),
            ...row.map((cell, index) => DAY_COLUMNS[index].format === "duration" ? csvDuration(cell as number) : cell),
        ])),
    ]

    // BOM: sin él, Excel abre el CSV con otra codificación y rompe los acentos
    return Buffer.from("﻿" + lines.map(line => line.map(csvCell).join(",")).join("\r\n"), "utf-8")
}
