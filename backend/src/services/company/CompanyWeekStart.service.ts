import { Transaction } from "sequelize";
import db from "../../config/db";
import Company from "../../models/company/Company";
import CompanyWeekStart from "../../models/company/CompanyWeekStart";
import { CompanyWeekStartRepository } from "../../repositories/company/CompanyWeekStart.repository";
import { WeekDay } from "../../types/enums/common.enums";
import { TScheduledWeekStart } from "../../types/company/companyWeekStart/companyWeekStart.types";
import { AuditLogRepository } from "../../repositories/AuditLog.repository";
import { AuditAction, AuditEntity } from "../../types/enums/auditLog.enums";
import { AccountType } from "../../types/enums/user/user.enums";
import { addDays, formatDateOnlyLong, nextDateOnWeekDay, todayInTimeZone } from "../../utils/date";

const toScheduled = (row: CompanyWeekStart | null): TScheduledWeekStart =>
    row ? { weekStartDay: row.weekStartDay, effectiveFrom: row.effectiveFrom } : null

export class CompanyWeekStartService {

    static async getWeekStart(companyId: Company['id'], timeZone: Company['timeZone']) {
        const today = todayInTimeZone(timeZone)

        const [current, scheduled] = await Promise.all([
            CompanyWeekStartRepository.findEffectiveOn(companyId, today),
            CompanyWeekStartRepository.findScheduledAfter(companyId, today)
        ])

        if (!current) throw new Error(`La empresa ${companyId} no tiene día de inicio de semana`)

        return {
            weekStartDay: current.weekStartDay,
            scheduledWeekStart: toScheduled(scheduled)
        }
    }

    // --- Dueño ---

    static async updateWeekStart(company: Company, weekStartDay: WeekDay, ownerId: number) {
        const t = await db.transaction()

        try {
            // Bloquea la empresa: dos cambios simultáneos no deben programar dos filas futuras
            await company.reload({ transaction: t, lock: t.LOCK.UPDATE })

            const change = await CompanyWeekStartService.scheduleWeekStart(company.id, weekStartDay, todayInTimeZone(company.timeZone), t)

            if (change) {
                await AuditLogRepository.create({
                    companyId: company.id,
                    entity: AuditEntity.COMPANY,
                    entityId: company.id,
                    action: AuditAction.UPDATE_WEEK_START,
                    oldValue: { scheduledWeekStart: change.before },
                    newValue: { scheduledWeekStart: change.after },
                    actorType: AccountType.OWNER,
                    actorId: ownerId
                }, t)
            }

            await t.commit()

            if (!change) return { message: "El inicio de semana no cambió" }
            if (!change.after) return { message: "Se canceló el cambio de inicio de semana programado" }
            return { message: `El nuevo inicio de semana aplica desde el ${formatDateOnlyLong(change.after.effectiveFrom)}` }
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    private static async scheduleWeekStart(companyId: Company['id'], weekStartDay: WeekDay, today: string, t: Transaction) {
        const [current, scheduled] = await Promise.all([
            CompanyWeekStartRepository.findEffectiveOn(companyId, today, t),
            CompanyWeekStartRepository.findScheduledAfter(companyId, today, t)
        ])

        if (!current) throw new Error(`La empresa ${companyId} no tiene día de inicio de semana`)

        const before = toScheduled(scheduled)

        if (weekStartDay === current.weekStartDay) {
            if (!scheduled) return null

            await scheduled.destroy({ transaction: t })

            return { before, after: null }
        }

        if (scheduled?.weekStartDay === weekStartDay) return null

        const afterCurrentWeek = nextDateOnWeekDay(addDays(today, 1), current.weekStartDay)
        const effectiveFrom = nextDateOnWeekDay(afterCurrentWeek, weekStartDay)

        if (scheduled) {
            scheduled.weekStartDay = weekStartDay
            scheduled.effectiveFrom = effectiveFrom
            await scheduled.save({ transaction: t })
        } else {
            await CompanyWeekStartRepository.create({ companyId, weekStartDay, effectiveFrom }, t)
        }

        return { before, after: { weekStartDay, effectiveFrom } }
    }

}
