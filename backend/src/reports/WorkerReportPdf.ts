import PDFDocument from "pdfkit"
import { COLORS } from "../emails/layout"
import { LEGAL_WARNINGS_DISCLAIMER } from "../services/legal/Warning.service"
import { PAY_ESTIMATE_LEGEND } from "../services/workday/PayEstimate.service"
import { AccountType } from "../types/enums/user/user.enums"
import { WarningSeverity } from "../types/enums/legal/warning.enums"
import { TReportWeek, TWorkerReport } from "../types/workday/report/report.types"
import { formatDuration } from "../utils/date"
import {
    CORRECTION_KIND_LABELS, CORRECTION_SOURCE_LABELS, CORRECTION_STATUS_LABELS, REPORT_TITLE, WORKDAY_KIND_LABELS,
    correctionMarkLabel, correctionNotes, correctionTimes, timeZoneLabel, dayFlags, formatDayLabel, formatGeneratedAt, formatIncidentPeriod, formatInstantDate, formatMark, formatMinutes, formatPeriod, formatWeekTitle, money, emptyDayLabel, plural
} from "./labels"

type TDoc = PDFKit.PDFDocument

type TColumn = { header: string, width: number, align?: "left" | "right" | "center" }

type TRow = { cells: string[], bold?: boolean, fill?: string, color?: string }

const MARGIN = 36
const FONT = "Helvetica"
const FONT_BOLD = "Helvetica-Bold"
const CELL_PADDING = 4
const SEVERITY_COLORS: Record<WarningSeverity, string> = {
    [WarningSeverity.CRITICAL]: COLORS.seal,
    [WarningSeverity.WARNING]: "#B7791F",
    [WarningSeverity.INFO]: COLORS.lead,
}

// Carta horizontal, mismos colores y marca que los correos. Las páginas se guardan en memoria (bufferPages) para
// poner al final "Página X de Y"
export const renderWorkerReportPdf = (report: TWorkerReport) => new Promise<Buffer>((resolve, reject) => {
    const doc = new PDFDocument({
        size: "LETTER",
        layout: "landscape",
        margins: { top: MARGIN + 28, bottom: MARGIN + 18, left: MARGIN, right: MARGIN },
        bufferPages: true,
        info: { Title: `${REPORT_TITLE} - ${report.worker.fullName}`, Author: "Jormenda", Subject: formatPeriod(report) }
    })

    const chunks: Buffer[] = []
    doc.on("data", chunk => chunks.push(chunk))
    doc.on("end", () => resolve(Buffer.concat(chunks)))
    doc.on("error", reject)

    doc.on("pageAdded", () => drawPageHeader(doc, report))
    drawPageHeader(doc, report)

    drawCover(doc, report)

    if (report.weeks.length === 0) paragraph(doc, "No hay semanas con registros en este periodo.", { color: COLORS.lead })
    for (const week of report.weeks) drawWeek(doc, report, week)

    drawIncidents(doc, report)
    drawCorrections(doc, report)
    drawNotes(doc, report)
    drawPageFooters(doc, report)

    doc.end()
})

const contentWidth = (doc: TDoc) => doc.page.width - MARGIN * 2

const bottomLimit = (doc: TDoc) => doc.page.height - doc.page.margins.bottom

const ensureSpace = (doc: TDoc, height: number) => {
    if (doc.y + height > bottomLimit(doc)) doc.addPage()
}

const paragraph = (doc: TDoc, text: string, { size = 9, color = COLORS.ink, bold = false, gap = 4 } = {}) => {
    doc.font(bold ? FONT_BOLD : FONT).fontSize(size)
    ensureSpace(doc, doc.heightOfString(text, { width: contentWidth(doc) }))
    doc.fillColor(color).text(text, MARGIN, doc.y, { width: contentWidth(doc) })
    doc.y += gap
}

// --- Encabezado y pie de cada página ---

const drawPageHeader = (doc: TDoc, report: TWorkerReport) => {
    const top = MARGIN

    doc.circle(MARGIN + 5, top + 6, 5).fill(COLORS.seal)
    doc.font(FONT_BOLD).fontSize(13).fillColor(COLORS.ink).text("Jormenda", MARGIN + 15, top, { lineBreak: false })

    doc.font(FONT).fontSize(8).fillColor(COLORS.lead)
        .text(`${report.worker.fullName} · ${formatPeriod(report)}`, MARGIN, top + 3, { width: contentWidth(doc), align: "right", lineBreak: false })

    doc.moveTo(MARGIN, top + 18).lineTo(MARGIN + contentWidth(doc), top + 18).lineWidth(1.5).strokeColor(COLORS.seal).stroke()

    doc.x = MARGIN
    doc.y = doc.page.margins.top
}

const drawPageFooters = (doc: TDoc, report: TWorkerReport) => {
    const { start, count } = doc.bufferedPageRange()

    for (let index = start; index < start + count; index++) {
        doc.switchToPage(index)

        // Sin margen inferior mientras se escribe el pie: si no, pdfkit agrega una página
        const bottom = doc.page.margins.bottom
        doc.page.margins.bottom = 0

        const y = doc.page.height - MARGIN - 8
        doc.font(FONT).fontSize(7.5).fillColor(COLORS.lead)
            .text(`Jormenda · Registro electrónico de jornada laboral · Generado el ${formatGeneratedAt(report)}`, MARGIN, y, { width: contentWidth(doc), lineBreak: false })
            .text(`Página ${index - start + 1} de ${count}`, MARGIN, y, { width: contentWidth(doc), align: "right", lineBreak: false })

        doc.page.margins.bottom = bottom
    }
}

// --- Portada: datos del patrón y del trabajador ---

const drawCover = (doc: TDoc, report: TWorkerReport) => {
    doc.font(FONT_BOLD).fontSize(20).fillColor(COLORS.ink).text(REPORT_TITLE, MARGIN, doc.y)
    doc.font(FONT).fontSize(10).fillColor(COLORS.lead).text(formatPeriod(report))
    doc.y += 10

    const { company, worker } = report
    const left = [
        ["Patrón (razón social)", company.legalName],
        ["RFC", company.rfc],
        ["Nombre comercial", company.tradeName ?? "—"],
        ["Zona horaria", timeZoneLabel(company.timeZone)],
        ["Generado", formatGeneratedAt(report)],
    ]
    const right = [
        ["Trabajador", worker.fullName],
        ["Número de empleado", worker.employeeNumber ?? "—"],
        ["CURP", worker.curp],
        ["Puesto", worker.position],
    ]

    const width = contentWidth(doc)
    const top = doc.y
    const height = 14 + left.length * 24 + 6

    doc.roundedRect(MARGIN, top, width, height, 6).fillAndStroke(COLORS.bone, COLORS.border)
    doc.rect(MARGIN, top, width, 4).fill(COLORS.seal)

    const column = (items: string[][], x: number) => items.forEach(([label, value], index) => {
        const y = top + 14 + index * 24
        doc.font(FONT).fontSize(7.5).fillColor(COLORS.lead).text(label.toUpperCase(), x, y, { width: width / 2 - 32, lineBreak: false })
        doc.font(FONT_BOLD).fontSize(10).fillColor(COLORS.ink).text(value, x, y + 9, { width: width / 2 - 32, lineBreak: false, ellipsis: true })
    })

    column(left, MARGIN + 16)
    column(right, MARGIN + width / 2 + 8)

    doc.x = MARGIN
    doc.y = top + height + 12

    paragraph(doc,
        "Horas en la zona horaria de cada registro. Las marcas corregidas conservan su hora original y la marca \"en desacuerdo\" es permanente. " +
        "Las horas extra se calculan por semana de la empresa, por eso el reporte incluye semanas completas.",
        { size: 8, color: COLORS.lead, gap: 10 })
}

// --- Semana: días, totales, avisos y pago estimado ---

const DAY_COLUMNS: TColumn[] = [
    { header: "Día", width: 112 },
    { header: "Jornada", width: 52 },
    { header: "Marcas", width: 268 },
    { header: "Trabajado", width: 58, align: "right" },
    { header: "Ordinarias", width: 58, align: "right" },
    { header: "Extra doble", width: 58, align: "right" },
    { header: "Extra triple", width: 58, align: "right" },
    { header: "Descanso", width: 56, align: "right" },
]

const drawWeek = (doc: TDoc, report: TWorkerReport, week: TReportWeek) => {
    ensureSpace(doc, 110)
    doc.y += 4

    const top = doc.y
    const width = contentWidth(doc)
    const tags = [
        week.week.isCurrent ? "Semana en curso" : null,
        week.week.lengthDays < 7 ? `Semana corta (${week.week.lengthDays} días)` : null,
    ].filter(Boolean).join(" · ")

    doc.rect(MARGIN, top, width, 22).fill(COLORS.bone)
    doc.rect(MARGIN, top, 3, 22).fill(COLORS.seal)
    doc.font(FONT_BOLD).fontSize(11).fillColor(COLORS.ink).text(formatWeekTitle(week.week.startDate, week.week.endDate), MARGIN + 10, top + 6, { lineBreak: false })
    if (tags) doc.font(FONT).fontSize(8).fillColor(COLORS.lead).text(tags, MARGIN, top + 8, { width: width - 10, align: "right", lineBreak: false })

    doc.x = MARGIN
    doc.y = top + 28

    const rows: TRow[] = week.days.map(day => {
        const flags = dayFlags(day)
        const marks = day.marks.length > 0 ? day.marks.map(mark => formatMark(mark, day.localDate, report.company.timeZone)).join(" · ") : emptyDayLabel(day)

        return {
            cells: [
                flags.length > 0 ? `${formatDayLabel(day.localDate)}\n${flags.join(" · ")}` : formatDayLabel(day.localDate),
                day.workdayKind ? WORKDAY_KIND_LABELS[day.workdayKind] : "—",
                marks,
                formatMinutes(day.workedMinutes),
                formatMinutes(day.ordinaryMinutes),
                formatMinutes(day.doubleOvertimeMinutes),
                formatMinutes(day.tripleOvertimeMinutes),
                formatMinutes(day.breakMinutes),
            ],
            color: day.marks.length === 0 ? COLORS.lead : undefined
        }
    })

    rows.push({
        cells: [
            "Total de la semana", "", "",
            formatMinutes(week.totals.workedMinutes),
            formatMinutes(week.totals.ordinaryMinutes),
            formatMinutes(week.totals.doubleOvertimeMinutes),
            formatMinutes(week.totals.tripleOvertimeMinutes),
            formatMinutes(week.days.reduce((total, day) => total + day.breakMinutes, 0)),
        ],
        bold: true,
        fill: COLORS.bone
    })

    drawTable(doc, DAY_COLUMNS, rows)

    paragraph(doc,
        `Topes de la semana: ordinarias ${formatDuration(week.limits.weeklyOrdinaryMaxMinutes)} · extra doble ${formatDuration(week.limits.weeklyDoubleOvertimeMaxMinutes)} · ` +
        `extra triple permitida ${formatDuration(week.limits.weeklyTripleOvertimeMaxMinutes)} · días con horas extra: ${week.overtimeDays}` +
        (week.totals.restDayWorkedMinutes > 0 ? ` · en descanso trabajado: ${formatDuration(week.totals.restDayWorkedMinutes)} (fuera del acumulado)` : ""),
        { size: 8, color: COLORS.lead, gap: 6 })

    drawWarnings(doc, week)
    if (report.audience === AccountType.OWNER) drawPay(doc, week)

    doc.y += 8
}

const drawWarnings = (doc: TDoc, week: TReportWeek) => {
    if (week.warnings.length === 0) return

    paragraph(doc, "Avisos", { size: 9, bold: true, gap: 2 })

    for (const warning of week.warnings) {
        const text = `${warning.localDate ? `${formatDayLabel(warning.localDate)}: ` : ""}${warning.message}${warning.legalSource ? ` (${warning.legalSource})` : ""}`
        const width = contentWidth(doc) - 12

        doc.font(FONT).fontSize(8.5)
        ensureSpace(doc, doc.heightOfString(text, { width }))

        const y = doc.y
        doc.circle(MARGIN + 3, y + 4, 2.5).fill(SEVERITY_COLORS[warning.severity])
        doc.fillColor(COLORS.ink).text(text, MARGIN + 12, y, { width })
        doc.y += 2
    }

    doc.y += 4
}

const drawPay = (doc: TDoc, { pay }: TReportWeek) => {
    if (!pay?.lines || pay.totalCents === null) {
        paragraph(doc, "Pago estimado: falta capturar el salario de esta semana; solo se muestran las horas.", { size: 8.5, color: COLORS.lead })
        return
    }

    const { lines } = pay
    const rows: TRow[] = [
        { cells: ["Salario diario ordinario (sin horas extra)", "", money(pay.dailySalaryCents)] },
        { cells: ["Ordinario", plural(lines.ordinary.days, "día con registros", "días con registros"), money(lines.ordinary.amountCents)] },
        { cells: ["Descanso semanal", `${lines.rest.workedDays} de ${lines.rest.workdaysPerRestDay} días`, money(lines.rest.amountCents)] },
        lines.doubleOvertime.minutes > 0 ? { cells: ["Horas extra dobles", formatDuration(lines.doubleOvertime.minutes), money(lines.doubleOvertime.amountCents)] } : null,
        lines.tripleOvertime.minutes > 0 ? { cells: ["Horas extra triples", formatDuration(lines.tripleOvertime.minutes), money(lines.tripleOvertime.amountCents)] } : null,
        lines.restDayWorked.days > 0 ? { cells: ["Descanso trabajado", plural(lines.restDayWorked.days, "día", "días"), money(lines.restDayWorked.amountCents)] } : null,
        lines.sundayPremium.days > 0 ? { cells: ["Prima dominical", plural(lines.sundayPremium.days, "domingo", "domingos"), money(lines.sundayPremium.amountCents)] } : null,
        { cells: ["Total estimado", "", money(pay.totalCents)], bold: true, fill: COLORS.bone },
    ].filter(Boolean) as TRow[]

    ensureSpace(doc, 16 + rows.length * 16)
    paragraph(doc, "Pago estimado de la semana (bruto)", { size: 9, bold: true, gap: 2 })
    drawTable(doc, [
        { header: "Concepto", width: 220 },
        { header: "Detalle", width: 140 },
        { header: "Importe", width: 90, align: "right" },
    ], rows)
}

// --- Incidencias del periodo (justifican días sin marcas; las anuladas no salen) ---

const drawIncidents = (doc: TDoc, report: TWorkerReport) => {
    ensureSpace(doc, 90)
    doc.y += 6
    paragraph(doc, "Incidencias del periodo", { size: 13, bold: true, gap: 6 })

    if (report.incidents.length === 0) {
        paragraph(doc, "No hubo incidencias en este periodo.", { color: COLORS.lead, gap: 10 })
        return
    }

    drawTable(doc, [
        { header: "Incidencia", width: 160 },
        { header: "Periodo", width: 260 },
        { header: "Nota", width: 300 },
    ], report.incidents.map(incident => ({
        cells: [incident.incidentType.name, formatIncidentPeriod(incident), incident.note ?? "—"]
    })))
    doc.y += 6
}

// --- Correcciones del periodo ---

const CORRECTION_COLUMNS: TColumn[] = [
    { header: "Jornada", width: 92 },
    { header: "Corrección", width: 92 },
    { header: "Hora anterior", width: 64 },
    { header: "Hora pedida", width: 80 },
    { header: "Hora aplicada", width: 80 },
    { header: "Motivo", width: 92 },
    { header: "Origen y estado", width: 110 },
    { header: "Notas", width: 110 },
]

const drawCorrections = (doc: TDoc, report: TWorkerReport) => {
    // Título, encabezado de la tabla y al menos una fila juntos
    ensureSpace(doc, 130)
    doc.y += 6
    paragraph(doc, "Correcciones del periodo", { size: 13, bold: true, gap: 6 })

    if (report.corrections.length === 0) {
        paragraph(doc, "No hubo correcciones en este periodo.", { color: COLORS.lead, gap: 10 })
        return
    }

    const rows: TRow[] = report.corrections.map(correction => {
        const times = correctionTimes(correction, report.company.timeZone)
        const resolvedAt = correction.resolvedAt ? `\nResuelta el ${formatInstantDate(correction.resolvedAt, correction.timeZone)}` : ""

        return {
            cells: [
                formatDayLabel(correction.localDate),
                `${CORRECTION_KIND_LABELS[correction.kind]}\n${correctionMarkLabel(correction)}`,
                times.previous ?? "—",
                times.requested ?? "—",
                times.applied ?? "—",
                correction.reason.name,
                `${CORRECTION_SOURCE_LABELS[correction.source]}\n${CORRECTION_STATUS_LABELS[correction.status]}${resolvedAt}`,
                correctionNotes(correction).join("\n") || "—",
            ]
        }
    })

    drawTable(doc, CORRECTION_COLUMNS, rows)
    doc.y += 6
}

// --- Notas finales ---

const drawNotes = (doc: TDoc, report: TWorkerReport) => {
    ensureSpace(doc, 70)
    doc.y += 4
    doc.moveTo(MARGIN, doc.y).lineTo(MARGIN + contentWidth(doc), doc.y).lineWidth(0.5).strokeColor(COLORS.border).stroke()
    doc.y += 8

    paragraph(doc, LEGAL_WARNINGS_DISCLAIMER, { size: 8, color: COLORS.lead })
    if (report.audience === AccountType.OWNER) paragraph(doc, PAY_ESTIMATE_LEGEND, { size: 8, color: COLORS.lead })
}

// --- Tabla con saltos de página (repite el encabezado en cada página) ---

const drawTable = (doc: TDoc, columns: TColumn[], rows: TRow[]) => {
    const drawHeader = () => {
        const height = 16
        const top = doc.y
        let x = MARGIN

        doc.rect(MARGIN, top, columns.reduce((total, column) => total + column.width, 0), height).fill(COLORS.ink)
        doc.font(FONT_BOLD).fontSize(7.5).fillColor("#FFFFFF")

        for (const column of columns) {
            doc.text(column.header, x + CELL_PADDING, top + 5, { width: column.width - CELL_PADDING * 2, align: column.align ?? "left", lineBreak: false })
            x += column.width
        }

        doc.x = MARGIN
        doc.y = top + height
    }

    const rowHeight = (row: TRow) => {
        doc.font(row.bold ? FONT_BOLD : FONT).fontSize(8)
        return Math.max(...row.cells.map((cell, index) =>
            doc.heightOfString(cell || " ", { width: columns[index].width - CELL_PADDING * 2 }))) + CELL_PADDING * 2
    }

    ensureSpace(doc, 16 + rowHeight(rows[0]))
    drawHeader()

    const tableWidth = columns.reduce((total, column) => total + column.width, 0)

    rows.forEach((row, rowIndex) => {
        const height = rowHeight(row)

        if (doc.y + height > bottomLimit(doc)) {
            doc.addPage()
            drawHeader()
        }

        const top = doc.y
        const fill = row.fill ?? (rowIndex % 2 === 1 ? COLORS.paper : null)
        if (fill) doc.rect(MARGIN, top, tableWidth, height).fill(fill)

        doc.font(row.bold ? FONT_BOLD : FONT).fontSize(8).fillColor(row.color ?? COLORS.ink)

        let x = MARGIN
        row.cells.forEach((cell, index) => {
            doc.text(cell, x + CELL_PADDING, top + CELL_PADDING, { width: columns[index].width - CELL_PADDING * 2, align: columns[index].align ?? "left" })
            x += columns[index].width
        })

        doc.moveTo(MARGIN, top + height).lineTo(MARGIN + tableWidth, top + height).lineWidth(0.5).strokeColor(COLORS.border).stroke()

        doc.x = MARGIN
        doc.y = top + height
    })

    doc.y += 6
}
