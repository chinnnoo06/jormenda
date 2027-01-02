// Seed de desarrollo: catálogos (estados, tipos de jornada, giros, tramos de precio), configuración general
// (Setting), reglas legales por año (AnnualRule), avisos de jornada (Warning), administradores y
// documentos legales de prueba.
// Uso: pnpm seed. Solo desarrollo: no corre en producción.
// Se puede correr varias veces: los catálogos, Setting y AnnualRule se crean o se actualizan por su
// campo único (AnnualRule por año); los administradores y los documentos legales que ya existen no
// se tocan (ni la contraseña de un admin ni un documento publicado, que es inmutable).
import { Op } from 'sequelize'
import db from '../config/db'
import { ADMIN_SEED_PASSWORD, IS_PROD } from '../config/env'
import State from '../models/catalog/State'
import WorkdayType from '../models/catalog/WorkdayType'
import Industry from '../models/catalog/Industry'
import CorrectionReason from '../models/catalog/CorrectionReason'
import IncidentType from '../models/catalog/IncidentType'
import PricingTier from '../models/company/PricingTier'
import Setting from '../models/Setting'
import Admin from '../models/user/admin/Admin'
import PrivacyNotice from '../models/legal/PrivacyNotice'
import TermsOfService from '../models/legal/TermsOfService'
import AnnualRule from '../models/legal/AnnualRule'
import RecordObligationRule from '../models/legal/RecordObligationRule'
import { MexicoTimeZone } from '../types/enums/company/company.enums'
import { SettingKey } from '../types/enums/setting.enums'
import { LegalAudience } from '../types/enums/legal/legal.enums'
import { hashPassword } from '../utils/password'
import { WorkdayKind } from '../types/enums/workdayType.enums'
import Warning from '../models/legal/Warning'
import { WarningCondition, WarningKey, WarningLevel, WarningSeverity } from '../types/enums/legal/warning.enums'

// --- Catálogos ---

// Zona horaria por defecto de cada estado. El dueño puede ajustarla al registrar su empresa
// (por ejemplo, Bahía de Banderas en Nayarit, o la franja fronteriza de Tamaulipas y Chihuahua).
const states: { name: string, code: string, defaultTimeZone: MexicoTimeZone }[] = [
    { name: 'Aguascalientes', code: 'AGS', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Baja California', code: 'BC', defaultTimeZone: MexicoTimeZone.TIJUANA },
    { name: 'Baja California Sur', code: 'BCS', defaultTimeZone: MexicoTimeZone.MAZATLAN },
    { name: 'Campeche', code: 'CAMP', defaultTimeZone: MexicoTimeZone.MERIDA },
    { name: 'Chiapas', code: 'CHIS', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Chihuahua', code: 'CHIH', defaultTimeZone: MexicoTimeZone.CHIHUAHUA },
    { name: 'Ciudad de México', code: 'CDMX', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Coahuila', code: 'COAH', defaultTimeZone: MexicoTimeZone.MONTERREY },
    { name: 'Colima', code: 'COL', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Durango', code: 'DGO', defaultTimeZone: MexicoTimeZone.MONTERREY },
    { name: 'Estado de México', code: 'MEX', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Guanajuato', code: 'GTO', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Guerrero', code: 'GRO', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Hidalgo', code: 'HGO', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Jalisco', code: 'JAL', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Michoacán', code: 'MICH', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Morelos', code: 'MOR', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Nayarit', code: 'NAY', defaultTimeZone: MexicoTimeZone.MAZATLAN },
    { name: 'Nuevo León', code: 'NL', defaultTimeZone: MexicoTimeZone.MONTERREY },
    { name: 'Oaxaca', code: 'OAX', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Puebla', code: 'PUE', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Querétaro', code: 'QRO', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Quintana Roo', code: 'QROO', defaultTimeZone: MexicoTimeZone.CANCUN },
    { name: 'San Luis Potosí', code: 'SLP', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Sinaloa', code: 'SIN', defaultTimeZone: MexicoTimeZone.MAZATLAN },
    { name: 'Sonora', code: 'SON', defaultTimeZone: MexicoTimeZone.HERMOSILLO },
    { name: 'Tabasco', code: 'TAB', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Tamaulipas', code: 'TAMPS', defaultTimeZone: MexicoTimeZone.MONTERREY },
    { name: 'Tlaxcala', code: 'TLAX', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Veracruz', code: 'VER', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
    { name: 'Yucatán', code: 'YUC', defaultTimeZone: MexicoTimeZone.MERIDA },
    { name: 'Zacatecas', code: 'ZAC', defaultTimeZone: MexicoTimeZone.MEXICO_CITY },
]

// Límite diario de horas ordinarias en minutos según el tipo real del día (art. 61, no cambia por año)
// `kind` es la llave que usa el cálculo; el nombre es solo para mostrar
const workdayTypes: { kind: WorkdayKind, name: string, maxDailyMinutes: number }[] = [
    { kind: WorkdayKind.DAY, name: 'Diurna', maxDailyMinutes: 480 },
    { kind: WorkdayKind.NIGHT, name: 'Nocturna', maxDailyMinutes: 420 },
    { kind: WorkdayKind.MIXED, name: 'Mixta', maxDailyMinutes: 450 },
]

// Motivos de corrección (los elige quien pide o hace la corrección)
const correctionReasons: { name: string }[] = [
    { name: 'Olvidé marcar' },
    { name: 'Sin señal o sin conexión' },
    { name: 'Marqué por error' },
    { name: 'Hora equivocada' },
    { name: 'Cierre automático' },
    { name: 'Otro' },
]

// Tipos de incidencia (justifican días sin marcas; disposición Segunda, fr. VIII, de la STPS).
// Sin "falta injustificada": un día sin marcas ni incidencia ya lo dice
const incidentTypes: { name: string }[] = [
    { name: 'Vacaciones' },
    { name: 'Incapacidad' },
    { name: 'Permiso' },
    { name: 'Falta justificada' },
    { name: 'Comisión de trabajo' },
    { name: 'Otro' },
]

// isRecordExempt: trabajos especiales del Título Sexto de la LFT (autotransporte, buques, ferrocarriles, tripulaciones
// aeronáuticas; trabajadoras del hogar), exentos del registro electrónico (disposición Quinta de la STPS, DOF 16-dic-2026)
const industries: { name: string, isRecordExempt: boolean }[] = [
    { name: 'Transporte', isRecordExempt: true },
    { name: 'General', isRecordExempt: false },
    { name: 'Restaurantes/comercio', isRecordExempt: false },
    { name: 'Trabajo del hogar', isRecordExempt: true },
]

// Centavos. Cambiar un precio aquí no altera los periodos ya registrados: cada uno guarda lo que se cobró.
// Precio graduado (propuesta, sin IVA): el primer tramo es un precio base; los demás, por lugar
const pricingTiers: { minWorkers: number, maxWorkers: number, baseCents: number | null, perWorkerCents: number | null }[] = [
    { minWorkers: 1, maxWorkers: 10, baseCents: 29_900, perWorkerCents: null },
    { minWorkers: 11, maxWorkers: 50, baseCents: null, perWorkerCents: 2_700 },
    { minWorkers: 51, maxWorkers: 250, baseCents: null, perWorkerCents: 2_300 },
    { minWorkers: 251, maxWorkers: 500, baseCents: null, perWorkerCents: 2_000 }
]

// Configuración general (enteros). Las reglas legales por año no van aquí (van en AnnualRule)
const settings: { key: SettingKey, value: number, description: string }[] = [
    { key: SettingKey.SERVICE_EXPIRING_SOON_DAYS, value: 15, description: 'Días antes del fin del servicio en que se marca "por vencer"' },
    { key: SettingKey.SERVICE_GRACE_DAYS, value: 7, description: 'Días de gracia después del fin del servicio en que todavía se puede operar' },
    { key: SettingKey.CORRECTION_REQUEST_DAYS, value: 15, description: 'Días después de la jornada en que el trabajador puede pedir una corrección (disposición Sexta STPS, DOF 16-dic-2026)' },
    { key: SettingKey.TRIAL_DAYS, value: 15, description: 'Días de la prueba gratis, desde que el dueño verifica su correo' },
    { key: SettingKey.TRIAL_WORKER_LIMIT, value: 10, description: 'Trabajadores activos permitidos durante la prueba' },
    { key: SettingKey.TRIAL_READ_ONLY_DAYS, value: 30, description: 'Días después de la prueba en que el dueño todavía puede consultar y exportar; después la cuenta se bloquea' },
    { key: SettingKey.ANNUAL_MONTHS_PAID, value: 10, description: 'Meses que se pagan por cada año en el pago anual' },
    { key: SettingKey.FOUNDER_SPOTS, value: 10, description: 'Empresas fundadoras: las primeras que registran su primer pago' },
    { key: SettingKey.FOUNDER_DISCOUNT_PERCENT, value: 20, description: 'Descuento de las fundadoras (no se acumula con el anual)' },
    { key: SettingKey.FOUNDER_MONTHS, value: 24, description: 'Meses del descuento de fundadora, desde su primer pago' },
    { key: SettingKey.FOUNDER_GROWTH_PERCENT, value: 20, description: 'Lugares extra sin costo de las fundadoras, en porcentaje de sus lugares' },
    { key: SettingKey.FOUNDER_GROWTH_MAX, value: 50, description: 'Máximo de lugares extra sin costo de una fundadora' },
    { key: SettingKey.FOUNDER_GROWTH_MONTHS, value: 12, description: 'Meses de los lugares extra sin costo, desde su primer pago' },
    { key: SettingKey.VAT_PERCENT, value: 16, description: 'Tasa de IVA de los cobros, en %; cada periodo guarda la suya' },
    { key: SettingKey.FOUNDER_DEADLINE, value: 20270430, description: 'Último día (AAAAMMDD) para entrar como fundadora con el primer pago' },
    { key: SettingKey.WORKDAY_AUTO_CLOSE_HOURS, value: 16, description: 'Horas desde la entrada para cerrar automáticamente una jornada sin salida (queda "a revisar")' },
]

// --- Reglas legales por año (LFT reformada, DOF 1-may-2026; revisado el 2026-12-09) ---

const HOUR = 60

// Lo que es igual todos los años. Si una cifra cambia, se ajusta solo en las filas de esos años
const baseRule = {
    weeklyTripleOvertimeMaxMinutes: 4 * HOUR,   // art. 68
    overtimeMaxDaysPerWeek: 4,                  // art. 66
    dailyOvertimeMaxMinutes: 4 * HOUR,          // art. 66
    dailyTotalMaxMinutes: 12 * HOUR,            // art. 68
    nightStartMinute: 20 * HOUR,                // art. 60: 20:00
    nightEndMinute: 6 * HOUR,                   // art. 60: 06:00
    nightWorkdayMinMinutes: 3.5 * HOUR,         // art. 60: 3.5 h nocturnas o más → nocturna
    doubleOvertimeMultiplier: 2,                // art. 66
    tripleOvertimeMultiplier: 3,                // art. 68
    sundayPremiumPercent: 25,                   // art. 71
    workdaysPerRestDay: 6,                      // arts. 69 y 72
    restDayWorkedExtraSalaries: 2,              // art. 73
    adultAge: 18,                               // arts. 175, 176 y 178
    minorReducedDayMaxAge: 16,                  // art. 177
    minorReducedDailyMaxMinutes: 6 * HOUR,      // art. 177
    minorNightStartMinute: 22 * HOUR,           // arts. 175 y 176: 22:00
    minorOvertimeMultiplier: 3,                 // art. 178
    lactationDailyReductionMinutes: 1 * HOUR,   // art. 170, fr. IV
    paidBreakMaxMinutes: 1 * HOUR,              // art. 63; 2a./J. 84/2007; II.1o.T. J/42 (jornada continua)
    paidBreakToleranceMinutes: 5,               // tolerancia: decisión de producto
    consecutiveWorkdaysAlert: 7,                // aviso: decisión de producto (art. 69)
    restDayWorkedWeeksAlert: 3,                 // aviso: decisión de producto
}

// Lo que baja por año (transitorios segundo y cuarto). 2026 sirve para probar en diciembre;
// después de 2030 se usa la fila de 2030
// Calendario del registro electrónico por tamaño del centro de trabajo (disposiciones de la STPS, DOF 16-dic-2026:
// Quinta para microempresas y transitorio segundo para las fechas). requiredFrom null = exento
const RECORD_SOURCE = 'Disposiciones del registro electrónico de jornada (STPS, DOF 16-dic-2026)'
const recordObligationRules: { minWorkers: number, maxWorkers: number | null, requiredFrom: string | null, legalSource: string }[] = [
    { minWorkers: 1, maxWorkers: 10, requiredFrom: null, legalSource: `${RECORD_SOURCE}, disposición Quinta` },
    { minWorkers: 11, maxWorkers: 50, requiredFrom: '2030-01-01', legalSource: `${RECORD_SOURCE}, transitorio segundo` },
    { minWorkers: 51, maxWorkers: 250, requiredFrom: '2029-01-01', legalSource: `${RECORD_SOURCE}, transitorio segundo` },
    { minWorkers: 251, maxWorkers: null, requiredFrom: '2027-05-01', legalSource: `${RECORD_SOURCE}, transitorio segundo` },
]

const annualRules = [
    { year: 2026, weeklyOrdinaryMaxMinutes: 48 * HOUR, weeklyDoubleOvertimeMaxMinutes: 9 * HOUR },
    { year: 2027, weeklyOrdinaryMaxMinutes: 46 * HOUR, weeklyDoubleOvertimeMaxMinutes: 9 * HOUR },
    { year: 2028, weeklyOrdinaryMaxMinutes: 44 * HOUR, weeklyDoubleOvertimeMaxMinutes: 10 * HOUR },
    { year: 2029, weeklyOrdinaryMaxMinutes: 42 * HOUR, weeklyDoubleOvertimeMaxMinutes: 11 * HOUR },
    { year: 2030, weeklyOrdinaryMaxMinutes: 40 * HOUR, weeklyDoubleOvertimeMaxMinutes: 12 * HOUR },
].map((rule) => ({ ...baseRule, ...rule }))

// --- Avisos de jornada ---

// Plantillas con variables entre llaves; el detector de cada `key` las llena con horas ya formateadas.
// Sin plantilla para una cuenta = esa cuenta no ve el aviso. Ninguno bloquea nada
type TWarningSeed = {
    key: WarningKey
    level: WarningLevel
    condition?: WarningCondition
    severity: WarningSeverity
    workerTemplate: string | null
    ownerTemplate: string | null
    description: string | null
    legalSource: string | null
    thresholdMinutes?: number
}

const warnings: TWarningSeed[] = [
    {
        key: WarningKey.DAILY_LIMIT_NEAR, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO, thresholdMinutes: 60,
        workerTemplate: 'Te faltan {remaining} para llegar a tu límite de horas ordinarias de hoy ({limit}).',
        ownerTemplate: 'Le faltan {remaining} para llegar a su límite de horas ordinarias del día ({limit}).',
        description: 'Te avisa cuando un trabajador está por llegar a su límite diario de horas ordinarias, según el tipo real de su jornada (diurna, nocturna o mixta).',
        legalSource: 'Art. 61 LFT',
    },
    {
        key: WarningKey.DAILY_LIMIT_REACHED, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO,
        workerTemplate: 'Llegaste a tu límite de horas ordinarias de hoy ({limit}). Lo que sigas trabajando cuenta como horas extra.',
        ownerTemplate: 'Llegó a su límite de horas ordinarias del día ({limit}). Lo que siga trabajando cuenta como horas extra.',
        description: 'Te avisa cuando un trabajador llega a su límite diario de horas ordinarias. Lo que siga trabajando ese día cuenta como horas extra.',
        legalSource: 'Arts. 61 y 66 LFT',
    },
    {
        key: WarningKey.WEEKLY_LIMIT_NEAR, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO, thresholdMinutes: 120,
        workerTemplate: 'Te faltan {remaining} para llegar al tope semanal de horas ordinarias ({limit}).',
        ownerTemplate: 'Le faltan {remaining} para llegar al tope semanal de horas ordinarias ({limit}).',
        description: 'Te avisa cuando un trabajador está por llegar al tope semanal de horas ordinarias del año.',
        legalSource: 'Art. 59 LFT',
    },
    {
        key: WarningKey.WEEKLY_LIMIT_REACHED, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO,
        workerTemplate: 'Llegaste al tope semanal de horas ordinarias ({limit}). Lo que sigas trabajando esta semana cuenta como horas extra.',
        ownerTemplate: 'Llegó al tope semanal de horas ordinarias ({limit}). Lo que siga trabajando esta semana cuenta como horas extra.',
        description: 'Te avisa cuando un trabajador llega al tope semanal de horas ordinarias del año. Lo que siga trabajando esa semana cuenta como horas extra.',
        legalSource: 'Arts. 59 y 66 LFT',
    },
    {
        key: WarningKey.DOUBLE_OVERTIME_NEAR, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO, thresholdMinutes: 120,
        workerTemplate: 'Llevas {overtime} de horas extra esta semana. Faltan {remaining} para el tope de horas extra dobles ({limit}).',
        ownerTemplate: 'Lleva {overtime} de horas extra esta semana. Faltan {remaining} para el tope de horas extra dobles ({limit}).',
        description: 'Te avisa cuando las horas extra de la semana de un trabajador se acercan al tope de horas extra dobles del año.',
        legalSource: 'Art. 66 LFT',
    },
    {
        key: WarningKey.DOUBLE_OVERTIME_EXCEEDED, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: 'Pasaste el tope de horas extra dobles de la semana ({limit}). Las siguientes horas extra se pagan triples.',
        ownerTemplate: 'Pasó el tope de horas extra dobles de la semana ({limit}). Las siguientes horas extra se pagan triples.',
        description: 'Te avisa cuando un trabajador pasa el tope de horas extra dobles del año. Las horas extra siguientes se pagan triples.',
        legalSource: 'Arts. 66 y 68 LFT',
    },
    {
        key: WarningKey.ALLOWED_OVERTIME_EXCEEDED, level: WarningLevel.GENERAL, severity: WarningSeverity.CRITICAL,
        workerTemplate: 'Tus horas extra de la semana ({overtime}) exceden lo permitido por la ley ({limit}).',
        ownerTemplate: 'Sus horas extra de la semana ({overtime}) exceden lo permitido por la ley ({limit}). Se siguen pagando triples.',
        description: 'Aviso fuerte: las horas extra de la semana pasan las dobles más las triples que permite la ley. Se siguen pagando triples.',
        legalSource: 'Art. 68 LFT',
    },
    {
        key: WarningKey.DAILY_OVERTIME_EXCEEDED, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: 'El {date} hiciste {overtime} de horas extra; el máximo por día es de {limit}.',
        ownerTemplate: 'El {date} hizo {overtime} de horas extra; el máximo por día es de {limit}.',
        description: 'Te avisa cuando un trabajador hace en un día más horas extra que el máximo diario.',
        legalSource: 'Art. 66 LFT',
    },
    {
        key: WarningKey.DAILY_TOTAL_EXCEEDED, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: 'El {date} trabajaste {worked}; el máximo por día, con horas extra, es de {limit}.',
        ownerTemplate: 'El {date} trabajó {worked}; el máximo por día, con horas extra, es de {limit}.',
        description: 'Te avisa cuando un trabajador pasa en un día el máximo de horas, sumando ordinarias y extra.',
        legalSource: 'Art. 68 LFT',
    },
    {
        key: WarningKey.OVERTIME_DAYS_EXCEEDED, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING, thresholdMinutes: 15,
        workerTemplate: 'En la semana hay horas extra en {days} días; el máximo es de {limit} días por semana.',
        ownerTemplate: 'En la semana tiene horas extra en {days} días; el máximo es de {limit} días por semana.',
        description: 'Te avisa cuando un trabajador tiene horas extra en más días de los permitidos por semana.',
        legalSource: 'Art. 66 LFT',
    },
    {
        key: WarningKey.REST_DAY_WORKED, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO,
        workerTemplate: null,
        ownerTemplate: 'Trabajó en su día de descanso ({date}). Ese día se paga con {extraSalaries} salarios adicionales{extraCost} al del descanso.',
        description: 'Te avisa cuando un trabajador labora en su día de descanso. Ese día se paga con salarios adicionales al del descanso.',
        legalSource: 'Art. 73 LFT',
    },
    {
        key: WarningKey.REST_DAY_WORKED_OVER_LIMIT, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: null,
        ownerTemplate: 'En su día de descanso ({date}) trabajó {worked}, más que su límite diario ({limit}). Ese día no genera horas extra: se paga fijo.',
        description: 'Te avisa cuando un trabajador labora en su día de descanso más que su límite diario. Ese día no genera horas extra: se paga fijo.',
        legalSource: 'Art. 73 LFT; jurisprudencia I.13o.T. J/6 (10a.)',
    },
    {
        key: WarningKey.CONSECUTIVE_WORKDAYS, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: null,
        ownerTemplate: 'Lleva {days} días seguidos trabajando sin descanso. Por cada seis días de trabajo le corresponde uno de descanso.',
        description: 'Te avisa cuando un trabajador acumula varios días seguidos sin descanso. Por cada seis días de trabajo le corresponde uno de descanso.',
        legalSource: 'Art. 69 LFT',
    },
    {
        key: WarningKey.FREQUENT_REST_DAY_WORKED, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: null,
        ownerTemplate: 'Ha trabajado su día de descanso {weeks} semanas seguidas. El descanso semanal es un derecho irrenunciable; trabajarlo debe ser voluntario y excepcional.',
        description: 'Te avisa cuando un trabajador labora su día de descanso varias semanas seguidas. El descanso semanal es un derecho irrenunciable; trabajarlo debe ser voluntario y excepcional.',
        legalSource: 'Arts. 69 y 73 LFT',
    },
    {
        key: WarningKey.NEEDS_REVIEW, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: 'Tu jornada del {date} se cerró automáticamente porque no marcaste tu salida. Si la hora no es correcta, pide una corrección.',
        ownerTemplate: 'La jornada del {date} se cerró automáticamente sin salida. Confírmala o corrígela; mientras tanto no genera horas extra.',
        description: null,
        legalSource: null,
    },
    {
        key: WarningKey.INCOMPLETE_DAY, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO, thresholdMinutes: 15,
        workerTemplate: null,
        ownerTemplate: 'El {date} trabajó {worked}, menos que su límite diario ({limit}). En el estimado se paga como día completo; tú decides cómo tratarlo.',
        description: null,
        legalSource: null,
    },
    {
        key: WarningKey.MISSING_RECORD_DAY, level: WarningLevel.GENERAL, severity: WarningSeverity.WARNING,
        workerTemplate: 'No tienes registros el {date}. Si trabajaste, solicita una corrección.',
        ownerTemplate: 'Sin registros el {date}. Si trabajó, corrígelo; si faltó con justificación, registra una incidencia.',
        description: null,
        legalSource: null,
    },
    {
        key: WarningKey.MINOR_OVERTIME, level: WarningLevel.CONDITION, condition: WarningCondition.MINOR, severity: WarningSeverity.CRITICAL, thresholdMinutes: 15,
        workerTemplate: 'Eres menor de 18 años: las horas extra están prohibidas. El {date} hiciste {overtime} de horas extra.',
        ownerTemplate: 'Es menor de 18 años y el {date} hizo {overtime} de horas extra. Están prohibidas; si ocurren, se pagan triples.',
        description: 'Menores de 18 años: las horas extra están prohibidas. Si ocurren, se pagan triples.',
        legalSource: 'Art. 178 LFT',
    },
    {
        key: WarningKey.MINOR_SUNDAY, level: WarningLevel.CONDITION, condition: WarningCondition.MINOR, severity: WarningSeverity.CRITICAL,
        workerTemplate: 'Eres menor de 18 años: está prohibido que trabajes en domingo ({date}).',
        ownerTemplate: 'Es menor de 18 años y trabajó en domingo ({date}). Está prohibido.',
        description: 'Menores de 18 años: está prohibido que trabajen en domingo.',
        legalSource: 'Art. 178 LFT',
    },
    {
        key: WarningKey.MINOR_LATE_NIGHT, level: WarningLevel.CONDITION, condition: WarningCondition.MINOR, severity: WarningSeverity.CRITICAL,
        workerTemplate: 'Eres menor de 18 años: está prohibido que trabajes después de las 22:00. El {date} trabajaste {lateNight} en ese horario.',
        ownerTemplate: 'Es menor de 18 años y trabajó {lateNight} después de las 22:00 ({date}). Está prohibido.',
        description: 'Menores de 18 años: está prohibido que trabajen después de las 22:00.',
        legalSource: 'Arts. 175 y 176 LFT',
    },
    {
        key: WarningKey.MINOR_UNDER_16_DAILY_LIMIT, level: WarningLevel.CONDITION, condition: WarningCondition.MINOR_UNDER_16, severity: WarningSeverity.CRITICAL,
        workerTemplate: 'Eres menor de 16 años: tu jornada no puede pasar de {limit} al día. El {date} trabajaste {worked}.',
        ownerTemplate: 'Es menor de 16 años y trabajó {worked} el {date}; su jornada no puede pasar de {limit} al día.',
        description: 'Menores de 16 años: su jornada diaria tiene un límite reducido.',
        legalSource: 'Art. 177 LFT',
    },
    {
        key: WarningKey.PREGNANCY_OVERTIME, level: WarningLevel.CONDITION, condition: WarningCondition.PREGNANCY, severity: WarningSeverity.WARNING, thresholdMinutes: 15,
        workerTemplate: null,
        ownerTemplate: 'Está embarazada y el {date} hizo {overtime} de horas extra. Si esto pone en riesgo su salud o la del producto, no puede trabajar horas extra, sin que se le reduzca el salario.',
        description: 'Embarazo: si hay riesgo para su salud o la del producto, no puede trabajar horas extra, sin que se le reduzca el salario.',
        legalSource: 'Art. 166 LFT',
    },
    {
        key: WarningKey.PREGNANCY_LATE_NIGHT, level: WarningLevel.CONDITION, condition: WarningCondition.PREGNANCY, severity: WarningSeverity.WARNING,
        workerTemplate: null,
        ownerTemplate: 'Está embarazada y trabajó {lateNight} después de las 22:00 ({date}). Si esto pone en riesgo su salud o la del producto, no puede hacer trabajo nocturno industrial ni trabajar después de las 22:00 en comercios o servicios.',
        description: 'Embarazo: si hay riesgo para su salud o la del producto, no puede hacer trabajo nocturno industrial ni trabajar después de las 22:00 en comercios o servicios.',
        legalSource: 'Art. 166 LFT',
    },
    {
        key: WarningKey.LACTATION_OVERTIME, level: WarningLevel.CONDITION, condition: WarningCondition.LACTATION, severity: WarningSeverity.WARNING, thresholdMinutes: 15,
        workerTemplate: null,
        ownerTemplate: 'Está en periodo de lactancia y el {date} hizo {overtime} de horas extra. Si esto pone en riesgo su salud o la de su bebé, no puede trabajar horas extra, sin que se le reduzca el salario.',
        description: 'Lactancia: si hay riesgo para su salud o la de su bebé, no puede trabajar horas extra, sin que se le reduzca el salario.',
        legalSource: 'Art. 166 LFT',
    },
    {
        key: WarningKey.LACTATION_LATE_NIGHT, level: WarningLevel.CONDITION, condition: WarningCondition.LACTATION, severity: WarningSeverity.WARNING,
        workerTemplate: null,
        ownerTemplate: 'Está en periodo de lactancia y trabajó {lateNight} después de las 22:00 ({date}). Si esto pone en riesgo su salud o la de su bebé, no puede hacer trabajo nocturno industrial ni trabajar después de las 22:00 en comercios o servicios.',
        description: 'Lactancia: si hay riesgo para su salud o la de su bebé, no puede hacer trabajo nocturno industrial ni trabajar después de las 22:00 en comercios o servicios.',
        legalSource: 'Art. 166 LFT',
    },
    {
        key: WarningKey.LACTATION_REDUCED_HOUR, level: WarningLevel.CONDITION, condition: WarningCondition.LACTATION, severity: WarningSeverity.INFO, thresholdMinutes: 15,
        workerTemplate: null,
        ownerTemplate: 'Tiene jornada reducida por lactancia y el {date} trabajó {worked}; con la reducción de una hora, su jornada de ese día era de {limit}.',
        description: 'Lactancia con jornada reducida: si acordaste reducirle una hora la jornada en lugar de los dos descansos de media hora, te avisa cuando trabaja más que eso.',
        legalSource: 'Art. 170, fr. IV LFT',
    },
    {
        key: WarningKey.BASE_SCHEDULE_OVERTIME, level: WarningLevel.GENERAL, severity: WarningSeverity.INFO,
        workerTemplate: null,
        ownerTemplate: 'Con este horario ({daily} × {days} días = {weekly}), {overtime} por semana serán horas extra en {year}. Es una estimación: depende de las horas reales.',
        description: 'Al dar de alta o editar a un trabajador, te avisa si su horario pactado pasa el tope semanal del año. Es una estimación: depende de las horas reales.',
        legalSource: 'Arts. 59 y 61 LFT',
    },
]

// --- Administradores ---

// La contraseña inicial sale de ADMIN_SEED_PASSWORD (.env), la misma para los dos
const admins: { name: string, email: string }[] = [
    { name: 'Francisco Gabriel Inda Lomeli', email: 'inda5054@gmail.com' },
    { name: 'Alejandro Menchaca Villanueva', email: 'alexmenchaca7@gmail.com' },
]

// --- Documentos legales de prueba ---

// Se reemplazan con los reales publicando una versión nueva (la vigente es la de publishedAt más
// reciente), nunca editando estas
const TEST_VERSION = '0.1-prueba'

const privacyNotices: { audience: LegalAudience, content: string }[] = [
    {
        audience: LegalAudience.OWNER,
        content: `# Aviso de privacidad (dueño) — versión de prueba

Este texto es **solo de prueba** para el desarrollo de Jormenda. No es el aviso de privacidad real.

- Responsable: Jormenda.
- Datos que se recaban: nombre, correo, teléfono y datos de la empresa.
- Finalidad: dar el servicio de registro de jornada.`
    },
    {
        audience: LegalAudience.WORKER,
        content: `# Aviso de privacidad (trabajador) — versión de prueba

Este texto es **solo de prueba** para el desarrollo de Jormenda. No es el aviso de privacidad real.

- Responsable: tu patrón. Jormenda es el encargado del tratamiento.
- Datos que se recaban: nombre, usuario y registros de jornada.
- Finalidad: llevar el registro electrónico de tu jornada laboral.`
    },
]

const termsOfService = `# Términos y condiciones — versión de prueba

Este texto es **solo de prueba** para el desarrollo de Jormenda. No son los términos reales.

1. Jormenda registra la jornada, calcula horas y muestra avisos informativos.
2. El cumplimiento de la normativa de cada giro es responsabilidad del patrón.`

async function seed() {
    if (IS_PROD) {
        throw new Error('El seed no se corre en producción')
    }

    if (!ADMIN_SEED_PASSWORD || ADMIN_SEED_PASSWORD.length < 8) {
        throw new Error('Falta ADMIN_SEED_PASSWORD en el .env (mínimo 8 caracteres)')
    }

    await db.authenticate()
    await db.query('CREATE EXTENSION IF NOT EXISTS unaccent')

    // Igual que el servidor en desarrollo: crea las tablas que falten y agrega las columnas nuevas,
    // para que el seed funcione aunque no se haya levantado el servidor después de cambiar un modelo
    await db.sync({ alter: true })

    const password = await hashPassword(ADMIN_SEED_PASSWORD)
    const publishedAt = new Date()

    let createdAdmins = 0

    await db.transaction(async (transaction) => {
        for (const data of states) {
            const state = await State.findOne({ where: { code: data.code }, transaction })
            if (state) {
                await state.update(data, { transaction })
            } else {
                await State.create(data, { transaction })
            }
        }

        for (const data of workdayTypes) {
            // Por `kind`; por nombre solo para las filas creadas antes de que existiera `kind`
            const workdayType = await WorkdayType.findOne({ where: { [Op.or]: [{ kind: data.kind }, { name: data.name }] }, transaction })
            if (workdayType) {
                await workdayType.update(data, { transaction })
            } else {
                await WorkdayType.create(data, { transaction })
            }
        }

        for (const data of correctionReasons) {
            const reason = await CorrectionReason.findOne({ where: { name: data.name }, transaction })
            if (!reason) {
                await CorrectionReason.create(data, { transaction })
            }
        }

        for (const data of incidentTypes) {
            const incidentType = await IncidentType.findOne({ where: { name: data.name }, transaction })
            if (!incidentType) {
                await IncidentType.create(data, { transaction })
            }
        }

        for (const data of industries) {
            const industry = await Industry.findOne({ where: { name: data.name }, transaction })
            if (industry) {
                await industry.update({ isRecordExempt: data.isRecordExempt }, { transaction })
            } else {
                await Industry.create(data, { transaction })
            }
        }

        for (const data of pricingTiers) {
            const tier = await PricingTier.findOne({ where: { minWorkers: data.minWorkers }, transaction })
            if (tier) {
                await tier.update(data, { transaction })
            } else {
                await PricingTier.create(data, { transaction })
            }
        }

        for (const data of settings) {
            const setting = await Setting.findOne({ where: { key: data.key }, transaction })
            if (setting) {
                await setting.update(data, { transaction })
            } else {
                await Setting.create(data, { transaction })
            }
        }

        for (const data of recordObligationRules) {
            const rule = await RecordObligationRule.findOne({ where: { minWorkers: data.minWorkers }, transaction })
            if (rule) {
                await rule.update(data, { transaction })
            } else {
                await RecordObligationRule.create(data, { transaction })
            }
        }

        for (const data of annualRules) {
            const rule = await AnnualRule.findOne({ where: { year: data.year }, transaction })
            if (rule) {
                await rule.update(data, { transaction })
            } else {
                await AnnualRule.create(data, { transaction })
            }
        }

        for (const data of warnings) {
            const row = { condition: null, thresholdMinutes: null, ...data }
            const warning = await Warning.findOne({ where: { key: data.key }, transaction })
            if (warning) {
                await warning.update(row, { transaction })
            } else {
                await Warning.create(row, { transaction })
            }
        }

        for (const data of admins) {
            const admin = await Admin.findOne({ where: { email: data.email }, transaction })
            if (!admin) {
                await Admin.create({ ...data, password }, { transaction })
                createdAdmins++
            }
        }

        for (const data of privacyNotices) {
            const notice = await PrivacyNotice.findOne({ where: { audience: data.audience, version: TEST_VERSION }, transaction })
            if (!notice) {
                await PrivacyNotice.create({ ...data, version: TEST_VERSION, publishedAt }, { transaction })
            }
        }

        const terms = await TermsOfService.findOne({ where: { version: TEST_VERSION }, transaction })
        if (!terms) {
            await TermsOfService.create({ version: TEST_VERSION, content: termsOfService, publishedAt }, { transaction })
        }
    })

    console.log(`Seed listo: ${states.length} estados, ${workdayTypes.length} tipos de jornada, ${industries.length} giros, ${correctionReasons.length} motivos de corrección, ${incidentTypes.length} tipos de incidencia, ${pricingTiers.length} tramos de precio, ${settings.length} configuraciones, ${annualRules.length} reglas anuales, ${recordObligationRules.length} reglas del registro obligatorio, ${warnings.length} avisos, ${createdAdmins} administradores nuevos (de ${admins.length}) y documentos legales ${TEST_VERSION}.`)
}

seed()
    .then(() => db.close())
    .catch(async (error) => {
        console.error('Error al correr el seed:', error)
        await db.close()
        process.exit(1)
    })
