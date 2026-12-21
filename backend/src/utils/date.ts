import { WeekDay } from "../types/enums/common.enums"

const WEEK_DAYS_BY_INDEX = [
    WeekDay.SUNDAY, WeekDay.MONDAY, WeekDay.TUESDAY, WeekDay.WEDNESDAY, WeekDay.THURSDAY, WeekDay.FRIDAY, WeekDay.SATURDAY
]

const parseDateOnly = (date: string) => {
    const [year, month, day] = date.split("-").map(Number)
    return { year, month, day }
}

const formatDateOnly = (date: Date) => date.toISOString().slice(0, 10)

export const dateInTimeZone = (date: Date, timeZone: string) =>
    new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date)

export const todayInTimeZone = (timeZone: string) => dateInTimeZone(new Date(), timeZone)

export const ageOn = (birthDate: string, date: string) => {
    const birth = parseDateOnly(birthDate)
    const on = parseDateOnly(date)
    const hadBirthday = on.month > birth.month || (on.month === birth.month && on.day >= birth.day)
    return on.year - birth.year - (hadBirthday ? 0 : 1)
}

export const addDays =(date: string, days: number) => {
    const { year, month, day } = parseDateOnly(date)
    return formatDateOnly(new Date(Date.UTC(year, month - 1, day + days)))
}

export const weekDayOf = (date: string) => {
    const { year, month, day } = parseDateOnly(date)
    return WEEK_DAYS_BY_INDEX[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
}

export const nextDateOnWeekDay = (from: string, weekDay: WeekDay) => {
    const offset = (WEEK_DAYS_BY_INDEX.indexOf(weekDay) - WEEK_DAYS_BY_INDEX.indexOf(weekDayOf(from)) + 7) % 7
    return addDays(from, offset)
}

export const daysBetween = (from: string, to: string) => {
    const a = parseDateOnly(from)
    const b = parseDateOnly(to)
    return Math.round((Date.UTC(b.year, b.month - 1, b.day) - Date.UTC(a.year, a.month - 1, a.day)) / 86_400_000)
}

// Si el día no existe en el mes destino, usa el último día del mes (31-ene + 1 mes → 28-feb)
export const addMonths = (date: string, months: number) => {
    const { year, month, day } = parseDateOnly(date)
    const lastDayOfTargetMonth = new Date(Date.UTC(year, month - 1 + months + 1, 0)).getUTCDate()
    return formatDateOnly(new Date(Date.UTC(year, month - 1 + months, Math.min(day, lastDayOfTargetMonth))))
}

export const formatDateOnlyLong = (date: string) => {
    const { year, month, day } = parseDateOnly(date)
    return new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
        .format(new Date(Date.UTC(year, month - 1, day)))
}

export const formatDateOnlyWithWeekDay = (date: string) => {
    const { year, month, day } = parseDateOnly(date)
    return new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
        .format(new Date(Date.UTC(year, month - 1, day)))
}

export const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const rest = minutes % 60

    if (hours === 0) return `${rest} min`
    return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

export const formatTimeInZone = (date: Date, timeZone: string) =>
    new Intl.DateTimeFormat("es-MX", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(date)

const minuteFormatters = new Map<string, Intl.DateTimeFormat>()

export const localMinuteOfDay = (date: Date, timeZone: string) => {
    let formatter = minuteFormatters.get(timeZone)

    if (!formatter) {
        formatter = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZone })
        minuteFormatters.set(timeZone, formatter)
    }

    const parts = Object.fromEntries(formatter.formatToParts(date).map(part => [part.type, part.value]))

    return Number(parts.hour) * 60 + Number(parts.minute) + Number(parts.second) / 60 + date.getUTCMilliseconds() / 60_000
}
