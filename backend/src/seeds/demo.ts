import db from '../config/db'
import { ADMIN_SEED_PASSWORD, IS_PROD, SEED_OWNER_EMAIL } from '../config/env'
import State from '../models/catalog/State'
import Industry from '../models/catalog/Industry'
import IncidentType from '../models/catalog/IncidentType'
import CorrectionReason from '../models/catalog/CorrectionReason'
import Plan from '../models/company/Plan'
import Company from '../models/company/Company'
import CompanyWeekStart from '../models/company/CompanyWeekStart'
import ServicePeriod from '../models/company/ServicePeriod'
import Admin from '../models/user/admin/Admin'
import Owner from '../models/user/owner/Owner'
import Worker from '../models/user/worker/Worker'
import PrivacyNotice from '../models/legal/PrivacyNotice'
import TermsOfService from '../models/legal/TermsOfService'
import TimeRecord from '../models/workday/TimeRecord'
import WeeklySalary from '../models/workday/WeeklySalary'
import Correction from '../models/workday/Correction'
import { MexicoTimeZone, PersonType, ValidationStatus } from '../types/enums/company/company.enums'
import { LegalAudience } from '../types/enums/legal/legal.enums'
import { WeekDay } from '../types/enums/common.enums'
import { LactationModality, WorkerConditionType } from '../types/enums/user/worker.enums'
import { TimeRecordOrigin, TimeRecordStatus, TimeRecordType } from '../types/enums/workday/timeRecord.enums'
import { CorrectionKind, CorrectionResponse } from '../types/enums/workday/correction.enums'
import { DailySummaryService } from '../services/workday/DailySummary.service'
import { CorrectionService } from '../services/workday/Correction.service'
import { IncidentService } from '../services/workday/Incident.service'
import { WorkerConditionService } from '../services/user/worker/WorkerCondition.service'
import { NotificationService } from '../services/Notification.service'
import { hashPassword } from '../utils/password'
import { addDays, addMonths, localMinuteOfDay, todayInTimeZone, weekDayOf } from '../utils/date'
import { randomUUID } from 'crypto'
import { Transaction } from 'sequelize'

// Empresas de prueba para desarrollo (se corre después de `pnpm seed`), con dos meses de marcas hasta hoy:
// - «Panadería San Judas» (5 trabajadores): jornadas casi siempre dentro de la ley, con casos raros poco frecuentes.
// - «Distribuidora Hernández del Centro» (10 trabajadores): las mismas jornadas reales, pero con errores frecuentes
//   (horas extra, descansos largos, faltas, descansos trabajados, salidas olvidadas), una menor, una trabajadora en
//   lactancia, una alta reciente y una baja.
// Además: salarios semanales, incidencias, correcciones resueltas y pendientes, y jornadas abiertas hoy.
// Todas las cuentas usan ADMIN_SEED_PASSWORD. Con SEED_OWNER_EMAIL (p. ej. tu.correo@gmail.com), el correo de cada
// dueño es esa dirección con un sufijo (tu.correo+panaderia@gmail.com), para recibir sus correos; si no, @jormenda.test.

// --- CURP válida (formato, fecha y dígito verificador) a partir del nombre ---

const CHECK_DIGIT_ALPHABET = '0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'

const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, 'X')
const firstVowel = (text: string) => text.slice(1).match(/[AEIOU]/)?.[0] ?? 'X'
const firstInnerConsonant = (text: string) => text.slice(1).match(/[B-DF-HJ-NP-TV-Z]/)?.[0] ?? 'X'

const makeCurp = (paternal: string, maternal: string, firstName: string, birthDate: string, sex: 'H' | 'M', state: string, index: number) => {
    const [p, m, f] = [plain(paternal), plain(maternal), plain(firstName)]
    const [year, month, day] = birthDate.split('-')
    const homoclave = Number(year) < 2000 ? String(index % 10) : 'ABCDEFGHIJ'[index % 10]
    const base = `${p[0]}${firstVowel(p)}${m[0]}${f[0]}${year.slice(2)}${month}${day}${sex}${state}${firstInnerConsonant(p)}${firstInnerConsonant(m)}${firstInnerConsonant(f)}${homoclave}`

    let sum = 0
    for (let position = 0; position < 17; position++) {
        sum += CHECK_DIGIT_ALPHABET.indexOf(base[position]) * (18 - position)
    }
    return `${base}${(10 - (sum % 10)) % 10}`
}

// --- Datos ---

// Probabilidad de cada caso por día trabajado (y su rango en minutos)
type TProfile = {
    overtime: number
    overtimeRange: [number, number]
    late: number
    lateRange: [number, number]
    earlyLeave: number
    missing: number
    longBreak: number
    restDayWorked: number
    forgotClockOut: number
}

type TDemoWorker = {
    firstName: string
    paternal: string
    maternal: string
    sex: 'H' | 'M'
    birthDate: string
    position: string
    startTime: string
    endTime: string
    restDay: WeekDay
    hireDate?: string
    terminationDate?: string
    profile?: Partial<TProfile>
    missingDates?: string[]
    lateOutDates?: string[]
    openYesterday?: boolean
}

type TDemoIncident = { index: number, type: string, startDate: string, endDate: string, note?: string }

type TDemoCompany = {
    key: string
    personType: PersonType
    legalName: string
    tradeName: string
    rfc: string
    industry: string
    address: string
    stateCode: string
    curpState: string
    weekStartDay: WeekDay
    startDate: string
    periods: { plan: string, months: number, note: string }[]
    owner: { fullName: string, emailTag: string, phone: string }
    usernamePrefix: string
    profile: TProfile
    workers: TDemoWorker[]
    incidents: TDemoIncident[]
    conditions: { index: number, type: WorkerConditionType, modality?: LactationModality, startDate: string, endDate?: string }[]
}

const TIME_ZONE = MexicoTimeZone.MEXICO_CITY
const MEXICO_CITY_OFFSET_HOURS = 6

const NORMAL: TProfile = {
    overtime: 0.03, overtimeRange: [30, 60],
    late: 0.03, lateRange: [15, 35],
    earlyLeave: 0.01,
    missing: 0.006,
    longBreak: 0.01,
    restDayWorked: 0.008,
    forgotClockOut: 0.004,
}

const ERRATIC: TProfile = {
    overtime: 0.22, overtimeRange: [45, 150],
    late: 0.1, lateRange: [15, 50],
    earlyLeave: 0.05,
    missing: 0.03,
    longBreak: 0.1,
    restDayWorked: 0.08,
    forgotClockOut: 0.03,
}

const w = (firstName: string, paternal: string, maternal: string, sex: 'H' | 'M', birthDate: string, position: string, startTime: string, endTime: string, restDay: WeekDay, extra: Partial<TDemoWorker> = {}): TDemoWorker =>
    ({ firstName, paternal, maternal, sex, birthDate, position, startTime, endTime, restDay, ...extra })

const companies: TDemoCompany[] = [
    {
        key: 'panaderia',
        personType: PersonType.INDIVIDUAL,
        legalName: 'Guadalupe Rentería Solís',
        tradeName: 'Panadería San Judas',
        rfc: 'RESG820415KJ3',
        industry: 'Restaurantes/comercio',
        address: 'Calle Hidalgo 742, Col. Mexicaltzingo, 44180 Guadalajara, Jal.',
        stateCode: 'JAL',
        curpState: 'JC',
        weekStartDay: WeekDay.MONDAY,
        startDate: '2026-10-26',
        periods: [
            { plan: 'Inicial', months: 1, note: 'Primer mes, pagado por transferencia' },
            { plan: 'Inicial', months: 3, note: 'Renovación trimestral' },
        ],
        owner: { fullName: 'Guadalupe Rentería Solís', emailTag: 'panaderia', phone: '3336581204' },
        usernamePrefix: 'sj',
        profile: NORMAL,
        workers: [
            w('Laura Patricia', 'Gómez', 'Ruiz', 'M', '1988-02-11', 'Encargada', '07:00', '15:00', WeekDay.SUNDAY),
            w('Diego Armando', 'Salinas', 'Pérez', 'H', '1994-09-03', 'Panadero', '06:30', '14:30', WeekDay.MONDAY),
            w('Karla Sofía', 'Méndez', 'Torres', 'M', '2000-05-27', 'Cajera', '09:00', '17:00', WeekDay.WEDNESDAY),
            w('Rubén Darío', 'Castañeda', 'Lugo', 'H', '1979-12-19', 'Panadero', '06:30', '14:30', WeekDay.SUNDAY),
            w('Itzel Guadalupe', 'Ortega', 'Núñez', 'M', '1997-07-08', 'Cajera', '13:30', '21:00', WeekDay.TUESDAY),
        ],
        incidents: [
            { index: 2, type: 'Vacaciones', startDate: '2026-11-16', endDate: '2026-11-21', note: 'Primera semana de vacaciones del año.' },
            { index: 3, type: 'Vacaciones', startDate: '2027-01-11', endDate: '2027-01-16', note: 'Vacaciones programadas.' },
        ],
        conditions: [
            { index: 0, type: WorkerConditionType.PREGNANCY, startDate: '2026-12-01' },
        ],
    },
    {
        key: 'distribuidora',
        personType: PersonType.LEGAL_ENTITY,
        legalName: 'Distribuidora Hernández del Centro, S.A. de C.V.',
        tradeName: 'Distribuidora Hernández del Centro',
        rfc: 'DHC180612QT5',
        industry: 'General',
        address: 'Av. 5 de Febrero 2125, Zona Industrial Benito Juárez, 76120 Querétaro, Qro.',
        stateCode: 'QRO',
        curpState: 'QT',
        weekStartDay: WeekDay.SUNDAY,
        startDate: '2026-10-25',
        periods: [
            { plan: 'Pyme', months: 12, note: 'Pago anual por transferencia' },
        ],
        owner: { fullName: 'Arturo Hernández Villaseñor', emailTag: 'distribuidora', phone: '4421907736' },
        usernamePrefix: 'dh',
        profile: ERRATIC,
        workers: [
            w('Juan Manuel', 'Hernández', 'Rico', 'H', '1982-04-17', 'Chofer repartidor', '06:00', '15:00', WeekDay.SUNDAY, { profile: { overtime: 0.5, overtimeRange: [60, 180] } }),
            w('Ramón Esteban', 'Villa', 'Ortiz', 'H', '1975-08-30', 'Chofer', '06:00', '14:00', WeekDay.SUNDAY, { profile: { overtime: 0.3 }, missingDates: ['2026-12-22'] }),
            w('Alfredo Iván', 'Juárez', 'Soto', 'H', '1990-01-25', 'Chofer nocturno', '22:00', '06:00', WeekDay.SATURDAY),
            w('Brenda Yaneth', 'Rosales', 'Mejía', 'M', '1993-06-14', 'Auxiliar administrativa', '08:00', '15:00', WeekDay.SUNDAY, { profile: { overtime: 0.15, overtimeRange: [30, 90] } }),
            w('Kevin Alexis', 'Muñoz', 'Paredes', 'H', '2009-03-08', 'Ayudante de almacén', '09:00', '15:00', WeekDay.SUNDAY, { profile: { overtime: 0.15, overtimeRange: [30, 90], restDayWorked: 0.25 }, lateOutDates: ['2026-11-28', '2026-12-19'] }),
            w('Gerardo', 'Tapia', 'Lozano', 'H', '1986-10-02', 'Almacenista', '07:00', '15:00', WeekDay.MONDAY),
            w('Norma Angélica', 'Pineda', 'Cruz', 'M', '1984-11-21', 'Supervisora de almacén', '08:00', '16:00', WeekDay.SATURDAY),
            w('Iván de Jesús', 'Robles', 'Lara', 'H', '1998-02-09', 'Cargador', '14:00', '22:00', WeekDay.SUNDAY, { openYesterday: true }),
            w('Paola Michelle', 'Cárdenas', 'Ávila', 'M', '2001-09-12', 'Recepcionista', '09:00', '17:00', WeekDay.SUNDAY, { hireDate: '2026-12-07' }),
            w('Ernesto', 'Valdés', 'Montoya', 'H', '1980-07-05', 'Chofer', '06:00', '14:00', WeekDay.SUNDAY, { terminationDate: '2026-12-12' }),
        ],
        incidents: [
            { index: 3, type: 'Incapacidad', startDate: '2026-12-01', endDate: '2026-12-03', note: 'Incapacidad del IMSS por enfermedad general.' },
            { index: 5, type: 'Falta justificada', startDate: '2026-11-11', endDate: '2026-11-11', note: 'Trámite personal, avisó un día antes.' },
            { index: 6, type: 'Permiso', startDate: '2026-12-18', endDate: '2026-12-18' },
            { index: 0, type: 'Comisión de trabajo', startDate: '2026-12-09', endDate: '2026-12-10', note: 'Entrega en la sucursal de San Luis Potosí.' },
        ],
        conditions: [
            { index: 3, type: WorkerConditionType.LACTATION, modality: LactationModality.REDUCED_HOUR, startDate: '2026-11-16' },
        ],
    },
]

// --- Marcas ---

// Números al azar repetibles (mismo resultado en cada corrida)
const random = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
}

const WEEK_DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

const weekStartOf = (date: string, weekStartDay: WeekDay) =>
    addDays(date, -((WEEK_DAYS.indexOf(weekDayOf(date)) - WEEK_DAYS.indexOf(weekStartDay) + 7) % 7))

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))

// Fecha local + minutos desde su medianoche (pueden pasar de 24 h) → instante UTC. Ciudad de México no tiene horario de verano.
const instantAt = (date: string, minutes: number) => {
    const [year, month, day] = date.split('-').map(Number)
    return new Date(Date.UTC(year, month - 1, day, MEXICO_CITY_OFFSET_HOURS, minutes))
}

type TMark = { type: TimeRecordType, localDate: string, minutes: number, origin?: TimeRecordOrigin, status?: TimeRecordStatus }

type TWorkerPlan = {
    closed: TMark[]
    autoClosed: { localDate: string }[]
    open: TMark[]
}

// Las marcas de un trabajador desde su alta hasta hoy. Una salida olvidada en el pasado ya viene cerrada por el
// cierre automático (16 h después de la entrada, a revisar); la de ayer (openYesterday) y las de hoy se quedan
// abiertas para que las cierre el job o el trabajador
const planWorkerRecords = (data: TDemoWorker, base: TProfile, from: string, today: string, nowMinute: number, blocked: Set<string>, seed: number): TWorkerPlan => {
    const next = random(seed)
    const chance = (p: number) => next() < p
    const between = (min: number, max: number) => Math.round(min + next() * (max - min))
    const profile = { ...base, ...data.profile }

    const start = toMinutes(data.startTime)
    let end = toMinutes(data.endTime)
    if (end <= start) end += 24 * 60
    const shift = end - start

    const plan: TWorkerPlan = { closed: [], autoClosed: [], open: [] }
    const yesterday = addDays(today, -1)
    const last = data.terminationDate && data.terminationDate < today ? data.terminationDate : today

    for (let date = data.hireDate && data.hireDate > from ? data.hireDate : from; date <= last; date = addDays(date, 1)) {
        if (blocked.has(date) || data.missingDates?.includes(date)) continue

        const isToday = date === today
        const isRestDay = weekDayOf(date) === data.restDay

        if (isRestDay && (isToday || !chance(profile.restDayWorked))) continue
        if (!isToday && !isRestDay && chance(profile.missing)) continue

        const clockIn = start + between(-8, 6) + (chance(profile.late) ? between(...profile.lateRange) : 0)
        const marks: TMark[] = [{ type: TimeRecordType.CLOCK_IN, localDate: date, minutes: clockIn }]

        let breakEnd = clockIn
        if (shift > 6 * 60) {
            const breakStart = clockIn + between(200, 260)
            breakEnd = breakStart + (chance(profile.longBreak) ? between(70, 100) : between(30, 45))
            marks.push(
                { type: TimeRecordType.BREAK_START, localDate: date, minutes: breakStart },
                { type: TimeRecordType.BREAK_END, localDate: date, minutes: breakEnd },
            )
        }

        let clockOut = end + between(-5, 8)
        if (chance(profile.overtime)) clockOut += between(...profile.overtimeRange)
        else if (chance(profile.earlyLeave)) clockOut -= between(30, 90)
        if (data.lateOutDates?.includes(date)) clockOut = toMinutes('22:30')
        clockOut = Math.max(clockOut, breakEnd + 30)

        if (isToday) {
            const done = marks.filter(mark => mark.minutes <= nowMinute)
            if (!done.length) continue
            if (clockOut <= nowMinute) plan.closed.push(...done, { type: TimeRecordType.CLOCK_OUT, localDate: date, minutes: clockOut })
            else plan.open.push(...done)
            continue
        }

        if (date === yesterday && data.openYesterday) {
            plan.open.push(...marks)
            continue
        }

        if (chance(profile.forgotClockOut)) {
            plan.closed.push(...marks, { type: TimeRecordType.CLOCK_OUT, localDate: date, minutes: clockIn + 16 * 60, origin: TimeRecordOrigin.AUTO_CLOSE, status: TimeRecordStatus.NEEDS_REVIEW })
            plan.autoClosed.push({ localDate: date })
            continue
        }

        plan.closed.push(...marks, { type: TimeRecordType.CLOCK_OUT, localDate: date, minutes: clockOut })
    }

    return plan
}

const toRow = (mark: TMark, workerId: number, companyId: number) => {
    const instant = instantAt(mark.localDate, mark.minutes)
    return {
        id: randomUUID(),
        workerId,
        companyId,
        type: mark.type,
        serverTime: instant,
        deviceTime: instant,
        timeZone: TIME_ZONE,
        localDate: mark.localDate,
        origin: mark.origin ?? TimeRecordOrigin.NORMAL,
        status: mark.status ?? TimeRecordStatus.OK,
    }
}

// Inserta las marcas y calcula los resúmenes semana por semana, como lo haría cada salida. Las abiertas van al
// final, después de calcular, igual que en la app (solo la salida recalcula)
const seedWorkerRecords = async (worker: Worker, plan: TWorkerPlan, weekStartDay: WeekDay, t: Transaction) => {
    const rows = plan.closed.map(mark => toRow(mark, worker.id, worker.companyId))
    await TimeRecord.bulkCreate(rows, { transaction: t })

    const firstDateByWeek = new Map<string, string>()
    for (const row of rows) {
        const weekStart = weekStartOf(row.localDate, weekStartDay)
        const current = firstDateByWeek.get(weekStart)
        if (!current || row.localDate < current) firstDateByWeek.set(weekStart, row.localDate)
    }
    for (const date of [...firstDateByWeek.values()].sort()) {
        await DailySummaryService.recalculateFrom(worker.id, worker.companyId, date, t)
    }

    for (const { localDate } of plan.autoClosed) {
        const clockOut = rows.find(row => row.localDate === localDate && row.origin === TimeRecordOrigin.AUTO_CLOSE)
        if (clockOut) await NotificationService.notifyWorkdayAutoClosed(worker.id, worker.companyId, localDate, clockOut.id, t)
    }

    for (const mark of plan.open) {
        await TimeRecord.create(toRow(mark, worker.id, worker.companyId), { transaction: t })
    }

    return rows.length + plan.open.length
}

// Salario diario por trabajador en cada semana cerrada mientras estuvo dado de alta. En la distribuidora faltan
// algunos: la mitad en la última semana (la que abre el corte por omisión) y uno a media lista
const seedSalaries = async (data: TDemoCompany, workers: Worker[], ownerId: number, lastClosedWeek: string, t: Transaction) => {
    const next = random(data.key.length * 97)
    const firstWeek = weekStartOf(data.startDate, data.weekStartDay)
    let created = 0

    for (const [index, worker] of workers.entries()) {
        const dailySalaryCents = (380 + Math.round(next() * 30) * 10) * 100

        for (let week = firstWeek; week <= lastClosedWeek; week = addDays(week, 7)) {
            if (addDays(week, 6) < worker.hireDate) continue
            if (worker.terminationDate && week > worker.terminationDate) continue
            if (data.profile === ERRATIC && week === lastClosedWeek && index % 2 === 0) continue
            if (data.profile === ERRATIC && index === 5 && week === addDays(lastClosedWeek, -21)) continue

            await WeeklySalary.create({ workerId: worker.id, weekStartDate: week, dailySalaryCents, capturedById: ownerId }, { transaction: t })
            created++
        }
    }
    return created
}

// --- Correcciones ---

// La marca de ese tipo en la jornada más reciente desde hace daysAgo días (salta descansos y días sin marcas)
const findRecent = async (workerId: number, type: TimeRecordType, today: string, daysAgo: number) => {
    for (let offset = 0; offset < 7; offset++) {
        const record = await TimeRecord.findOne({
            where: { workerId, type, localDate: addDays(today, -(daysAgo + offset)), voidedAt: null, origin: TimeRecordOrigin.NORMAL },
            order: [['serverTime', 'ASC']],
        })
        if (record) return record
    }
    throw new Error(`no tiene una marca de tipo ${type} hace ${daysAgo} días`)
}

const shifted = (record: TimeRecord, minutes: number) => new Date((record.correctedTime ?? record.serverTime).getTime() + minutes * 60_000).toISOString()

const lastCorrection = async (workerId: number) => {
    const correction = await Correction.findOne({ where: { workerId }, order: [['id', 'DESC']] })
    if (!correction) throw new Error('no se creó la corrección')
    return correction
}

type TCorrectionContext = {
    company: Company
    owner: Owner
    workers: Worker[]
    today: string
    reason: (name: string) => number
}

// Cada paso usa el mismo servicio que la app (mismas validaciones, bitácora y notificaciones)
const CORRECTIONS: Record<string, { label: string, run: (ctx: TCorrectionContext) => Promise<unknown> }[]> = {
    panaderia: [
        {
            label: 'corrección del dueño aceptada',
            run: async ({ company, owner, workers, today, reason }) => {
                const worker = workers[1]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_IN, today, 25)
                await CorrectionService.createOwnerCorrection(owner.id, worker, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, -20), reasonId: reason('Olvidé marcar'), note: 'Llegó a las 6:00 pero marcó al terminar de prender los hornos.' })
                await CorrectionService.respondToCorrection(await lastCorrection(worker.id), worker.id, CorrectionResponse.ACCEPT)
            },
        },
        {
            label: 'solicitud aprobada',
            run: async ({ company, owner, workers, today, reason }) => {
                const worker = workers[2]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_OUT, today, 9)
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, 30), reasonId: reason('Hora equivocada'), note: 'Me quedé a cerrar caja y marqué antes.' })
                await CorrectionService.approveCorrection(await lastCorrection(worker.id), owner.id, company)
            },
        },
        {
            label: 'solicitud pendiente',
            run: async ({ company, workers, today, reason }) => {
                const worker = workers[4]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_IN, today, 2)
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, -15), reasonId: reason('Sin señal o sin conexión') })
            },
        },
    ],
    distribuidora: [
        {
            label: 'corrección del dueño impugnada',
            run: async ({ company, owner, workers, today, reason }) => {
                const worker = workers[0]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_OUT, today, 20)
                await CorrectionService.createOwnerCorrection(owner.id, worker, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, -60), reasonId: reason('Hora equivocada'), note: 'El GPS de la unidad marca que llegó al patio una hora antes.' })
                await CorrectionService.respondToCorrection(await lastCorrection(worker.id), worker.id, CorrectionResponse.DISPUTE, 'Llegué antes, pero estuve descargando la unidad hasta esa hora.')
            },
        },
        {
            label: 'solicitud aprobada',
            run: async ({ company, owner, workers, today, reason }) => {
                const worker = workers[5]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_IN, today, 6)
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, -25), reasonId: reason('Sin señal o sin conexión'), note: 'En el andén no había señal.' })
                await CorrectionService.approveCorrection(await lastCorrection(worker.id), owner.id, company)
            },
        },
        {
            label: 'solicitud rechazada',
            run: async ({ company, owner, workers, today, reason }) => {
                const worker = workers[7]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_OUT, today, 8)
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, 45), reasonId: reason('Hora equivocada'), note: 'Me quedé acomodando la mercancía.' })
                await CorrectionService.rejectCorrection(await lastCorrection(worker.id), owner.id, 'La cámara del almacén muestra que salió a la hora marcada.')
            },
        },
        {
            label: 'solicitud aprobada con otra hora (esperando respuesta)',
            run: async ({ company, owner, workers, today, reason }) => {
                const worker = workers[6]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_OUT, today, 4)
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, 60), reasonId: reason('Hora equivocada'), note: 'Salí una hora después por el inventario.' })
                await CorrectionService.approveCorrection(await lastCorrection(worker.id), owner.id, company, shifted(record, 30))
            },
        },
        {
            label: 'solicitud pendiente: cambiar hora',
            run: async ({ company, workers, today, reason }) => {
                const worker = workers[2]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_IN, today, 3)
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.CHANGE_TIME, timeRecordId: record.id, time: shifted(record, -10), reasonId: reason('Hora equivocada') })
            },
        },
        {
            label: 'solicitud pendiente: jornada completa',
            run: async ({ company, workers, reason }) => {
                const worker = workers[1]
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.ADD_WORKDAY, localDate: '2026-12-22', time: instantAt('2026-12-22', toMinutes('06:00')).toISOString(), endTime: instantAt('2026-12-22', toMinutes('14:05')).toISOString(), reasonId: reason('Olvidé marcar'), note: 'Trabajé normal, se me olvidó marcar todo el día.' })
            },
        },
        {
            label: 'solicitud pendiente: anular jornada',
            run: async ({ company, workers, today, reason }) => {
                const worker = workers[4]
                const record = await findRecent(worker.id, TimeRecordType.CLOCK_IN, today, 5)
                await CorrectionService.createCorrectionRequest(worker.id, company, { kind: CorrectionKind.VOID_WORKDAY, timeRecordId: record.id, reasonId: reason('Marqué por error'), note: 'Ese día no vine, marqué desde la casa sin querer.' })
            },
        },
    ],
}

// --- Seed ---

const ownerEmail = (tag: string) => {
    if (!SEED_OWNER_EMAIL) return `dueno.${tag}@jormenda.test`
    const [local, domain] = SEED_OWNER_EMAIL.split('@')
    return `${local}+${tag}@${domain}`
}

// Usuario: prefijo de la empresa + nombre + apellido, sin acentos (p. ej. sj.laura.gomez)
const usernameOf = (prefix: string, worker: TDemoWorker) =>
    `${prefix}.${plain(worker.firstName.split(' ')[0])}.${plain(worker.paternal)}`.toLowerCase()

async function seedDemo() {
    if (IS_PROD) {
        throw new Error('El seed de prueba no se corre en producción')
    }

    if (!ADMIN_SEED_PASSWORD || ADMIN_SEED_PASSWORD.length < 8) {
        throw new Error('Falta ADMIN_SEED_PASSWORD en el .env (mínimo 8 caracteres)')
    }

    await db.authenticate()

    const password = await hashPassword(ADMIN_SEED_PASSWORD)
    const today = todayInTimeZone(TIME_ZONE)
    const nowMinute = Math.floor(localMinuteOfDay(new Date(), TIME_ZONE))

    const [admin, ownerNotice, workerNotice, terms, incidentTypes, reasons] = await Promise.all([
        Admin.findOne({ order: [['id', 'ASC']] }),
        PrivacyNotice.findOne({ where: { audience: LegalAudience.OWNER }, order: [['publishedAt', 'DESC']] }),
        PrivacyNotice.findOne({ where: { audience: LegalAudience.WORKER }, order: [['publishedAt', 'DESC']] }),
        TermsOfService.findOne({ order: [['publishedAt', 'DESC']] }),
        IncidentType.findAll(),
        CorrectionReason.findAll(),
    ])

    if (!admin || !ownerNotice || !workerNotice || !terms) {
        throw new Error('Corre primero `pnpm seed` (faltan administradores o documentos legales)')
    }

    for (const [companyIndex, data] of companies.entries()) {
        const email = ownerEmail(data.owner.emailTag)

        if (await Owner.findOne({ where: { email } })) {
            console.log(`${data.tradeName}: ya existe, se omite.`)
            continue
        }

        const [state, industry] = await Promise.all([
            State.findOne({ where: { code: data.stateCode } }),
            Industry.findOne({ where: { name: data.industry } }),
        ])
        if (!state || !industry) throw new Error(`Falta el estado ${data.stateCode} o el giro ${data.industry}`)

        // Empresa, dueño, periodos y trabajadores
        const { company, owner, workers } = await db.transaction(async (t) => {
            const validatedAt = instantAt(data.startDate, toMinutes('10:00'))

            const company = await Company.create({
                personType: data.personType,
                legalName: data.legalName,
                tradeName: data.tradeName,
                rfc: data.rfc,
                industryId: industry.id,
                address: data.address,
                stateId: state.id,
                timeZone: TIME_ZONE,
                validationStatus: ValidationStatus.APPROVED,
                validatedById: admin.id,
                validatedAt,
            }, { transaction: t })

            await CompanyWeekStart.create({ companyId: company.id, weekStartDay: data.weekStartDay, effectiveFrom: data.startDate }, { transaction: t })

            let periodStart = data.startDate
            for (const period of data.periods) {
                const plan = await Plan.findOne({ where: { name: period.plan }, transaction: t })
                if (!plan) throw new Error(`Falta el plan ${period.plan}`)

                const endDate = addDays(addMonths(periodStart, period.months), -1)
                await ServicePeriod.create({
                    companyId: company.id,
                    planId: plan.id,
                    months: period.months,
                    startDate: periodStart,
                    endDate,
                    amountCents: plan.monthlyPriceCents * period.months,
                    note: period.note,
                    registeredById: admin.id,
                }, { transaction: t })
                periodStart = addDays(endDate, 1)
            }

            const owner = await Owner.create({
                companyId: company.id,
                fullName: data.owner.fullName,
                email,
                phone: data.owner.phone,
                password,
                isVerified: true,
                privacyNoticeId: ownerNotice.id,
                privacyAcceptedAt: validatedAt,
                termsOfServiceId: terms.id,
                termsAcceptedAt: validatedAt,
            }, { transaction: t })

            const workers: Worker[] = []
            for (const [index, worker] of data.workers.entries()) {
                const hireDate = worker.hireDate ?? data.startDate
                workers.push(await Worker.create({
                    companyId: company.id,
                    employeeNumber: String(index + 1).padStart(4, '0'),
                    username: usernameOf(data.usernamePrefix, worker),
                    password,
                    activatedAt: instantAt(hireDate, toMinutes('09:00')),
                    privacyNoticeId: workerNotice.id,
                    privacyAcceptedAt: instantAt(hireDate, toMinutes('09:00')),
                    fullName: `${worker.firstName} ${worker.paternal} ${worker.maternal}`,
                    phone: null,
                    birthDate: worker.birthDate,
                    curp: makeCurp(worker.paternal, worker.maternal, worker.firstName, worker.birthDate, worker.sex, data.curpState, index),
                    position: worker.position,
                    startTime: worker.startTime,
                    endTime: worker.endTime,
                    restDay: worker.restDay,
                    hireDate,
                    terminationDate: worker.terminationDate ?? null,
                    isActive: !worker.terminationDate,
                }, { transaction: t }))
            }

            return { company, owner, workers }
        })

        // Marcas y salarios
        const [records, salaries] = await db.transaction(async (t) => {
            let recordCount = 0

            for (const [index, worker] of workers.entries()) {
                const blocked = new Set<string>()
                for (const incident of data.incidents.filter(item => item.index === index)) {
                    for (let date = incident.startDate; date <= incident.endDate; date = addDays(date, 1)) blocked.add(date)
                }

                const plan = planWorkerRecords(data.workers[index], data.profile, data.startDate, today, nowMinute, blocked, (companyIndex + 1) * 1000 + index)
                recordCount += await seedWorkerRecords(worker, plan, data.weekStartDay, t)
            }

            const lastClosedWeek = addDays(weekStartOf(today, data.weekStartDay), -7)
            const salaryCount = await seedSalaries(data, workers, owner.id, lastClosedWeek, t)
            return [recordCount, salaryCount]
        })

        // Incidencias y condiciones (con sus servicios: bitácora y notificaciones)
        for (const incident of data.incidents) {
            const type = incidentTypes.find(item => item.name === incident.type)
            if (!type) continue
            await IncidentService.createIncident(workers[incident.index], { incidentTypeId: type.id, startDate: incident.startDate, endDate: incident.endDate, note: incident.note }, owner.id)
        }

        for (const condition of data.conditions) {
            await WorkerConditionService.createWorkerCondition(workers[condition.index], { type: condition.type, modality: condition.modality, startDate: condition.startDate, endDate: condition.endDate }, owner.id)
        }

        // Correcciones
        const context: TCorrectionContext = {
            company,
            owner,
            workers,
            today,
            reason: (name) => {
                const reason = reasons.find(item => item.name === name)
                if (!reason) throw new Error(`Falta el motivo ${name}`)
                return reason.id
            },
        }

        let corrections = 0
        for (const step of CORRECTIONS[data.key] ?? []) {
            try {
                await step.run(context)
                corrections++
            } catch (error) {
                console.log(`${data.tradeName}: se omitió «${step.label}» (${error instanceof Error ? error.message : error}).`)
            }
        }

        console.log(`${data.tradeName}: ${workers.length} trabajadores, ${records} marcas del ${data.startDate} a hoy, ${salaries} salarios semanales, ${data.incidents.length} incidencias y ${corrections} correcciones. Dueño: ${email}`)
    }

    console.log('Contraseña de todas las cuentas: la de ADMIN_SEED_PASSWORD.')
}

seedDemo()
    .then(() => db.close())
    .catch(async (error) => {
        console.error('Error al correr el seed de prueba:', error)
        await db.close()
        process.exit(1)
    })
