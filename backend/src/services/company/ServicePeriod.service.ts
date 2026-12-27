import { ServicePeriodType, ServiceStatus, ValidationStatus } from "../../types/enums/company/company.enums";
import { SettingKey } from "../../types/enums/setting.enums";
import { SettingRepository } from "../../repositories/Setting.repository";
import { ServicePeriodRepository } from "../../repositories/company/ServicePeriod.repository";
import { CompanyRepository } from "../../repositories/company/Company.repository";
import { PlanRepository } from "../../repositories/company/Plan.repository";
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository";
import { addDays, addMonths, daysBetween, todayInTimeZone } from "../../utils/date";
import { HttpError } from "../../utils/error";
import { TCreateServicePeriodDto, TUpdateServicePeriodNoteDto, TVoidServicePeriodDto } from "../../types/company/servicePeriod/servicePeriod.dtos";
import Company from "../../models/company/Company";
import ServicePeriod from "../../models/company/ServicePeriod";
import { AuditLogRepository } from "../../repositories/AuditLog.repository";
import { AuditAction, AuditEntity } from "../../types/enums/auditLog.enums";
import { AccountType } from "../../types/enums/user/user.enums";
import db from "../../config/db";
import { TCompanyServiceStatusInput, TPeriodDates, TServiceStatusResult, TServiceStatusSettings } from "../../types/company/servicePeriod/servicePeriod.types";
import { NotificationService } from "../Notification.service";

const effectiveEnd = (period: TPeriodDates) => period.endedEarlyOn ?? period.endDate

export class ServicePeriodService {

    static async getStatusSettings(): Promise<TServiceStatusSettings> {
        const [expiringSoonDays, graceDays] = await Promise.all([
            SettingRepository.getValue(SettingKey.SERVICE_EXPIRING_SOON_DAYS),
            SettingRepository.getValue(SettingKey.SERVICE_GRACE_DAYS)
        ])
        return { expiringSoonDays, graceDays }
    }

    static async findActivePeriod(companyId: number, timeZone: string) {
        const today = todayInTimeZone(timeZone)

        const graceDays = await SettingRepository.getValue(SettingKey.SERVICE_GRACE_DAYS)

        return ServicePeriodRepository.findCurrent(companyId, today, addDays(today, -graceDays))
    }

    // Estado del servicio de una sola empresa; null si no está aprobada (todavía no tiene periodos)
    static async getCompanyServiceStatus(company: TCompanyServiceStatusInput): Promise<TServiceStatusResult | null> {
        if (company.validationStatus !== ValidationStatus.APPROVED) return null

        const [periods, settings] = await Promise.all([
            ServicePeriodRepository.getPeriodDatesByCompanyIds([company.id]),
            ServicePeriodService.getStatusSettings()
        ])

        return ServicePeriodService.resolveServiceStatus(periods, todayInTimeZone(company.timeZone), company.isSuspended, settings)
    }

    static findCurrentPeriod<T extends TPeriodDates>(periods: T[], today: string): T | null {
        const started = periods
            .filter(period => period.startDate <= today)
            .sort((a, b) => a.startDate.localeCompare(b.startDate))

        if (started.length === 0) return null

        return started.find(period => effectiveEnd(period) >= today) ?? started[started.length - 1]
    }

    static resolveServiceStatus(periods: TPeriodDates[], today: string, isSuspended: boolean, settings: TServiceStatusSettings): TServiceStatusResult {
        const current = ServicePeriodService.findCurrentPeriod(periods, today)

        if (!current) {
            return { status: isSuspended ? ServiceStatus.SUSPENDED : ServiceStatus.EXPIRED, endsOn: null, graceEndsOn: null, daysLeft: null }
        }

        let endsOn = effectiveEnd(current)
        let next = periods.find(period => period.startDate === addDays(endsOn, 1))
        while (next) {
            endsOn = effectiveEnd(next)
            next = periods.find(period => period.startDate === addDays(endsOn, 1))
        }

        const daysLeft = daysBetween(today, endsOn)

        let status: ServiceStatus
        if (isSuspended) status = ServiceStatus.SUSPENDED
        else if (daysLeft < -settings.graceDays) status = ServiceStatus.EXPIRED
        else if (daysLeft < 0) status = ServiceStatus.GRACE
        else if (daysLeft <= settings.expiringSoonDays) status = ServiceStatus.EXPIRING_SOON
        else status = ServiceStatus.ACTIVE

        return { status, endsOn, graceEndsOn: addDays(endsOn, settings.graceDays), daysLeft }
    }

    // Job diario: avisa al dueño (en la app y por correo) cuando su servicio entra en "por vencer", en gracia o vence.
    // Una sola notificación por estado y fin del servicio (eventKey): una renovación cambia el fin y vuelve a avisar
    // cuando toque. "Hoy" en la zona de cada empresa; las suspendidas no se revisan
    static async notifyServiceStatusChanges() {
        const [companies, settings] = await Promise.all([
            CompanyRepository.findApprovedWithOwner(),
            ServicePeriodService.getStatusSettings()
        ])

        const periods = await ServicePeriodRepository.getPeriodDatesByCompanyIds(companies.map(company => company.id))

        let notified = 0

        for (const company of companies) {
            const owner = company.owner
            if (!owner?.isActive) continue

            const service = ServicePeriodService.resolveServiceStatus(
                periods.filter(period => period.companyId === company.id),
                todayInTimeZone(company.timeZone),
                false,
                settings
            )

            // Sin periodo iniciado no hay fin de servicio que avisar
            if (service.endsOn === null) continue

            try {
                const isNew = await NotificationService.notifyServiceStatus(owner.id, company.id, service)
                if (isNew) notified++
            } catch (error) {
                console.error(`Vencimientos: no se pudo notificar a la empresa ${company.id}`, error)
            }
        }

        return notified
    }

    // --- Admin ---
    
    static async createServicePeriod(company: Company, data: TCreateServicePeriodDto, adminId: number) {
        if (company.validationStatus !== ValidationStatus.APPROVED) {
            throw new HttpError(409, "Solo se pueden registrar periodos de una empresa aprobada")
        }

        const plan = await PlanRepository.findActiveById(data.planId)

        if (!plan) throw new HttpError(400, "El plan no existe o no está activo")

        const graceDays = await SettingRepository.getValue(SettingKey.SERVICE_GRACE_DAYS)
        const today = todayInTimeZone(company.timeZone)

        const t = await db.transaction()

        try {
            await CompanyRepository.lockById(company.id, t)

            // Con la empresa bloqueada, ningún alta ni reactivación se cuela mientras se revisa
            const activeWorkers = await WorkerRepository.countActiveByCompanyId(company.id, t)

            if (activeWorkers > plan.workerLimit) {
                throw new HttpError(409, `La empresa tiene ${activeWorkers} trabajadores activos y el plan ${plan.name} permite ${plan.workerLimit}. El dueño debe dar de baja a ${activeWorkers - plan.workerLimit} antes de registrar este plan.`)
            }

            let startDate: string
            let cutOn: string | null = null

            if (data.type === ServicePeriodType.RENEWAL) {
                const last = await ServicePeriodRepository.findLast(company.id, t)
                const lastEnd = last ? effectiveEnd(last) : null

                startDate = lastEnd && addDays(lastEnd, graceDays) >= today
                    ? addDays(lastEnd, 1)
                    : today
            } else {
                const current = await ServicePeriodRepository.findCurrent(company.id, today, today, t)

                if (!current) {
                    throw new HttpError(409, "La empresa no tiene un periodo vigente hoy. Registra una renovación.")
                }

                if (await ServicePeriodRepository.existsStartingAfter(company.id, today, t)) {
                    throw new HttpError(409, "La empresa ya tiene un periodo que empieza después de hoy. No se puede cambiar de plan.")
                }

                if (current.startDate === today) {
                    throw new HttpError(409, "El periodo vigente empezó hoy. Si se capturó con otro plan, anúlalo y registra una renovación.")
                }

                if (current.planId === plan.id) {
                    throw new HttpError(400, "El plan nuevo es igual al del periodo vigente. Registra una renovación.")
                }

                cutOn = addDays(today, -1)

                const affectedRows = await ServicePeriodRepository.endEarly(current.id, cutOn, t)

                if (affectedRows === 0) throw new HttpError(409, "El periodo vigente ya estaba cortado")

                startDate = today
            }

            const endDate = addDays(addMonths(startDate, data.months), -1)

            await ServicePeriodRepository.create({
                companyId: company.id,
                planId: plan.id,
                months: data.months,
                startDate,
                endDate,
                amountCents: plan.monthlyPriceCents * data.months,
                note: data.note || null,
                registeredById: adminId
            }, t)

            await t.commit()

            return { startDate, endDate, cutOn }
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    // Corrige un error de captura: el periodo no se borra, pero deja de contar para todo.
    // Solo el último (el de inicio más reciente sin anular): anular uno de en medio dejaría un hueco
    // que las renovaciones no llenan, porque empiezan después del último
    static async voidServicePeriod(company: Company, servicePeriod: ServicePeriod, data: TVoidServicePeriodDto, adminId: number) {
        const t = await db.transaction()

        try {
            await CompanyRepository.lockById(company.id, t)

            const last = await ServicePeriodRepository.findLast(company.id, t)

            if (last?.id !== servicePeriod.id) {
                throw new HttpError(409, servicePeriod.voidedAt
                    ? "El periodo ya estaba anulado"
                    : "Solo se puede anular el último periodo. Si hay que anular este, anula primero los que empiezan después.")
            }

            const affectedRows = await ServicePeriodRepository.void(servicePeriod.id, adminId, data.reason, t)

            if (affectedRows === 0) throw new HttpError(409, "El periodo ya estaba anulado")

            await AuditLogRepository.create({
                companyId: company.id,
                entity: AuditEntity.SERVICE_PERIOD,
                entityId: servicePeriod.id,
                action: AuditAction.VOID_SERVICE_PERIOD,
                oldValue: { isVoided: false },
                newValue: { isVoided: true },
                reason: data.reason,
                actorType: AccountType.ADMIN,
                actorId: adminId
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async updateServicePeriodNote(company: Company, servicePeriod: ServicePeriod, data: TUpdateServicePeriodNoteDto, adminId: number) {
        const t = await db.transaction()

        try {
            await servicePeriod.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (servicePeriod.voidedAt) throw new HttpError(409, "El periodo está anulado: ya no se edita")

            const newNote = data.note || null

            if (servicePeriod.note === newNote) throw new HttpError(400, "La nota nueva es igual a la actual")

            const oldNote = servicePeriod.note

            servicePeriod.note = newNote
            await servicePeriod.save({ transaction: t })

            await AuditLogRepository.create({
                companyId: company.id,
                entity: AuditEntity.SERVICE_PERIOD,
                entityId: servicePeriod.id,
                action: AuditAction.UPDATE_SERVICE_PERIOD_NOTE,
                oldValue: { note: oldNote },
                newValue: { note: newNote },
                actorType: AccountType.ADMIN,
                actorId: adminId
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

}
