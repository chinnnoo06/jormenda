import { PaymentSource, ServicePeriodType, ServiceStatus, ValidationStatus } from "../../types/enums/company/company.enums";
import { SettingKey } from "../../types/enums/setting.enums";
import { SettingRepository } from "../../repositories/Setting.repository";
import { ServicePeriodRepository } from "../../repositories/company/ServicePeriod.repository";
import { CompanyRepository } from "../../repositories/company/Company.repository";
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository";
import { catalogRepository } from "../../repositories/Catalog.repository";
import { addDays, addMonths, daysBetween, todayInTimeZone } from "../../utils/date";
import { HttpError } from "../../utils/error";
import { toCents } from "../../utils/money";
import { TCreateServicePeriodDto, TOwnerPlanQuoteDto, TUpdateServicePeriodNoteDto, TVoidServicePeriodDto } from "../../types/company/servicePeriod/servicePeriod.dtos";
import Company from "../../models/company/Company";
import ServicePeriod from "../../models/company/ServicePeriod";
import { AuditLogRepository } from "../../repositories/AuditLog.repository";
import { AuditAction, AuditEntity } from "../../types/enums/auditLog.enums";
import { AccountType } from "../../types/enums/user/user.enums";
import db from "../../config/db";
import { Transaction } from "sequelize";
import { TCompanyServiceStatusInput, TPeriodDates, TServicePeriodQuote, TServiceStatusCompany, TServiceStatusResult, TServiceStatusSettings } from "../../types/company/servicePeriod/servicePeriod.types";
import { TPricingSettings } from "../../types/company/pricing/pricing.types";
import { NotificationService } from "../Notification.service";
import { PricingService } from "./Pricing.service";

const effectiveEnd = (period: TPeriodDates) => period.endedEarlyOn ?? period.endDate

// 20270430 → "2027-04-30"
const settingToDate = (value: number) => {
    const text = String(value)
    return `${text.slice(0, 4)}-${text.slice(4, 6)}-${text.slice(6, 8)}`
}

const OPERATING_STATUSES = [ServiceStatus.TRIAL, ServiceStatus.ACTIVE, ServiceStatus.EXPIRING_SOON, ServiceStatus.GRACE]

export class ServicePeriodService {

    static canOperate(status: ServiceStatus) {
        return OPERATING_STATUSES.includes(status)
    }

    // Consultar y exportar: todo menos la empresa suspendida y la prueba bloqueada
    static canRead(status: ServiceStatus) {
        return status !== ServiceStatus.SUSPENDED && status !== ServiceStatus.TRIAL_LOCKED
    }

    static async getStatusSettings(): Promise<TServiceStatusSettings> {
        const values = await SettingRepository.getValues([
            SettingKey.SERVICE_EXPIRING_SOON_DAYS,
            SettingKey.SERVICE_GRACE_DAYS,
            SettingKey.TRIAL_READ_ONLY_DAYS
        ])

        return {
            expiringSoonDays: values[SettingKey.SERVICE_EXPIRING_SOON_DAYS],
            graceDays: values[SettingKey.SERVICE_GRACE_DAYS],
            trialReadOnlyDays: values[SettingKey.TRIAL_READ_ONLY_DAYS]
        }
    }

    static async getPricingSettings(): Promise<TPricingSettings> {
        const values = await SettingRepository.getValues([
            SettingKey.ANNUAL_MONTHS_PAID,
            SettingKey.FOUNDER_SPOTS,
            SettingKey.FOUNDER_DISCOUNT_PERCENT,
            SettingKey.FOUNDER_MONTHS,
            SettingKey.FOUNDER_GROWTH_PERCENT,
            SettingKey.FOUNDER_GROWTH_MAX,
            SettingKey.FOUNDER_GROWTH_MONTHS,
            SettingKey.FOUNDER_DEADLINE,
            SettingKey.VAT_PERCENT
        ])

        return {
            annualMonthsPaid: values[SettingKey.ANNUAL_MONTHS_PAID],
            founderSpots: values[SettingKey.FOUNDER_SPOTS],
            founderDiscountPercent: values[SettingKey.FOUNDER_DISCOUNT_PERCENT],
            founderMonths: values[SettingKey.FOUNDER_MONTHS],
            founderGrowthPercent: values[SettingKey.FOUNDER_GROWTH_PERCENT],
            founderGrowthMax: values[SettingKey.FOUNDER_GROWTH_MAX],
            founderGrowthMonths: values[SettingKey.FOUNDER_GROWTH_MONTHS],
            founderDeadline: settingToDate(values[SettingKey.FOUNDER_DEADLINE]),
            vatPercent: values[SettingKey.VAT_PERCENT]
        }
    }

    static async findActivePeriod(companyId: number, timeZone: string, transaction?: Transaction) {
        const today = todayInTimeZone(timeZone)

        const graceDays = await SettingRepository.getValue(SettingKey.SERVICE_GRACE_DAYS)

        return ServicePeriodRepository.findCurrent(companyId, today, addDays(today, -graceDays), transaction)
    }

    static async getCompanyServiceStatus(company: TCompanyServiceStatusInput): Promise<TServiceStatusResult> {
        const [periods, settings] = await Promise.all([
            ServicePeriodRepository.getPeriodDatesByCompanyIds([company.id]),
            ServicePeriodService.getStatusSettings()
        ])

        return ServicePeriodService.resolveServiceStatus(periods, todayInTimeZone(company.timeZone), company, settings)
    }

    static findCurrentPeriod<T extends TPeriodDates>(periods: T[], today: string): T | null {
        const started = periods
            .filter(period => period.startDate <= today)
            .sort((a, b) => a.startDate.localeCompare(b.startDate))

        if (started.length === 0) return null

        return started.find(period => effectiveEnd(period) >= today) ?? started[started.length - 1]
    }

    // Sin un periodo pagado iniciado manda la prueba; con uno, sus fechas (vigente, por vencer, gracia, vencido)
    static resolveServiceStatus(periods: TPeriodDates[], today: string, company: TServiceStatusCompany, settings: TServiceStatusSettings): TServiceStatusResult {
        const current = ServicePeriodService.findCurrentPeriod(periods, today)

        if (!current) return ServicePeriodService.resolveTrialStatus(today, company, settings)

        let endsOn = effectiveEnd(current)
        let next = periods.find(period => period.startDate === addDays(endsOn, 1))
        while (next) {
            endsOn = effectiveEnd(next)
            next = periods.find(period => period.startDate === addDays(endsOn, 1))
        }

        const daysLeft = daysBetween(today, endsOn)

        let status: ServiceStatus
        if (company.isSuspended) status = ServiceStatus.SUSPENDED
        else if (daysLeft < -settings.graceDays) status = ServiceStatus.EXPIRED
        else if (daysLeft < 0) status = ServiceStatus.GRACE
        else if (daysLeft <= settings.expiringSoonDays) status = ServiceStatus.EXPIRING_SOON
        else status = ServiceStatus.ACTIVE

        return { status, endsOn, graceEndsOn: addDays(endsOn, settings.graceDays), daysLeft }
    }

    private static resolveTrialStatus(today: string, { isSuspended, trialEndsAt }: TServiceStatusCompany, settings: TServiceStatusSettings): TServiceStatusResult {
        if (!trialEndsAt) {
            return { status: isSuspended ? ServiceStatus.SUSPENDED : ServiceStatus.TRIAL_LOCKED, endsOn: null, graceEndsOn: null, daysLeft: null }
        }

        const readOnlyEndsOn = addDays(trialEndsAt, settings.trialReadOnlyDays)
        const daysLeft = daysBetween(today, trialEndsAt)

        let status: ServiceStatus
        if (isSuspended) status = ServiceStatus.SUSPENDED
        else if (daysLeft >= 0) status = ServiceStatus.TRIAL
        else if (today <= readOnlyEndsOn) status = ServiceStatus.TRIAL_READ_ONLY
        else status = ServiceStatus.TRIAL_LOCKED

        return { status, endsOn: trialEndsAt, graceEndsOn: readOnlyEndsOn, daysLeft }
    }

    // Trabajadores activos permitidos hoy. En la prueba, el límite de la prueba; con un periodo, sus lugares más el
    // bono de fundadora, y nunca más que los lugares de un periodo ya registrado que empieza después (una renovación
    // con menos lugares no debe quedar excedida al empezar)
    static async getWorkerLimit(company: Pick<Company, 'id' | 'timeZone' | 'founderSince'>, transaction?: Transaction) {
        const period = await ServicePeriodService.findActivePeriod(company.id, company.timeZone, transaction)

        if (!period) {
            return { limit: await SettingRepository.getValue(SettingKey.TRIAL_WORKER_LIMIT), isTrial: true, founderBonus: 0, upcoming: null }
        }

        const pricing = await ServicePeriodService.getPricingSettings()
        const today = todayInTimeZone(company.timeZone)

        const founderBonus = PricingService.founderGrowthBonus({
            seats: period.seats,
            founderSince: company.founderSince,
            today,
            growthPercent: pricing.founderGrowthPercent,
            growthMax: pricing.founderGrowthMax,
            growthMonths: pricing.founderGrowthMonths
        })

        const upcoming = (await ServicePeriodRepository.findStartingAfter(company.id, period.startDate, transaction))
            .reduce<{ startDate: string, seats: number } | null>((smallest, item) => !smallest || item.seats < smallest.seats ? item : smallest, null)

        const limit = period.seats + founderBonus

        return {
            limit: upcoming && upcoming.seats < limit ? upcoming.seats : limit,
            isTrial: false,
            founderBonus,
            upcoming: upcoming && upcoming.seats < limit ? upcoming : null
        }
    }

    // Job diario: avisa al dueño (en la app y por correo) cuando su servicio entra en "por vencer", en gracia o vence,
    // y cuando termina su prueba o se bloquea. Una sola notificación por estado y fecha (eventKey): una renovación
    // cambia el fin y vuelve a avisar cuando toque. "Hoy" en la zona de cada empresa; las suspendidas no se revisan
    static async notifyServiceStatusChanges() {
        const [companies, settings] = await Promise.all([
            CompanyRepository.findForServiceNotifications(),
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
                { isSuspended: false, trialEndsAt: company.trialEndsAt },
                settings
            )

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

    // Calcula el periodo sin guardarlo: lo usan la vista previa del admin y el registro (dentro de su transacción,
    // con la empresa bloqueada, para que nada cambie entre el cálculo y el guardado). Una cortesía calcula igual
    // fechas y precio de lista, pero cobra 0 y no hace fundadora
    static async quoteServicePeriod(company: Company, data: TCreateServicePeriodDto, transaction?: Transaction, { forOwner = false } = {}): Promise<TServicePeriodQuote> {
        if (!forOwner && company.validationStatus !== ValidationStatus.APPROVED) {
            throw new HttpError(409, "Solo se pueden registrar periodos de una empresa aprobada")
        }

        const [tiers, pricing, graceDays, foundersCount, periodsCount, activeWorkers] = await Promise.all([
            catalogRepository.getPricingTiersQuery(),
            ServicePeriodService.getPricingSettings(),
            SettingRepository.getValue(SettingKey.SERVICE_GRACE_DAYS),
            CompanyRepository.countFounders(transaction),
            ServicePeriodRepository.countPaidByCompanyId(company.id, transaction),
            WorkerRepository.countActiveByCompanyId(company.id, transaction)
        ])

        const today = todayInTimeZone(company.timeZone)
        const listPrice = PricingService.monthlyPrice(data.seats, tiers)
        const maxListSeats = tiers[tiers.length - 1]?.maxWorkers ?? 0

        if (listPrice === null && !data.customMonthlyPrice) {
            throw new HttpError(400, `Para más de ${maxListSeats} lugares captura el precio mensual acordado`)
        }
        if (listPrice !== null && data.customMonthlyPrice) {
            throw new HttpError(400, `El precio mensual solo se captura para más de ${maxListSeats} lugares; hasta ahí sale de la tabla de precios`)
        }

        const monthlyPriceCents = listPrice ?? toCents(data.customMonthlyPrice!)

        const isComplimentary = data.isComplimentary === true

        // Cobro del periodo: sin costo en una cortesía; si no, el subtotal más el IVA del momento
        const charge = (amountCents: number) => {
            const subtotal = isComplimentary ? 0 : amountCents
            return { amountCents: subtotal, vatPercent: pricing.vatPercent, ...PricingService.vat(subtotal, pricing.vatPercent), isComplimentary }
        }

        // Fundadora: con el primer pago, si quedan lugares y antes de la fecha límite
        const becomesFounder = !isComplimentary
            && !company.founderSince
            && periodsCount === 0
            && today <= pricing.founderDeadline
            && foundersCount < pricing.founderSpots

        if (data.type === ServicePeriodType.RENEWAL) {
            if (activeWorkers > data.seats) {
                throw new HttpError(409, forOwner
                    ? `Tienes ${activeWorkers} trabajadores activos y cotizaste ${data.seats} ${data.seats === 1 ? 'lugar' : 'lugares'}. Para contratar menos, primero da de baja a ${activeWorkers - data.seats}.`
                    : `La empresa tiene ${activeWorkers} trabajadores activos y el periodo es de ${data.seats} ${data.seats === 1 ? 'lugar' : 'lugares'}. El dueño debe dar de baja a ${activeWorkers - data.seats} antes de registrarlo.`)
            }

            const billingCycle = data.billingCycle!
            const months = data.months!
            const last = await ServicePeriodRepository.findLast(company.id, transaction)
            const lastEnd = last ? effectiveEnd(last) : null

            let startDate: string
            if (lastEnd && addDays(lastEnd, graceDays) >= today) startDate = addDays(lastEnd, 1)
            else if (!last && company.trialEndsAt && company.trialEndsAt >= today) startDate = addDays(company.trialEndsAt, 1)
            else startDate = today

            // Fundadora desde el inicio de su primer periodo (si lo registra en la prueba, el día siguiente a que termine)
            const founderSince = company.founderSince ?? (becomesFounder ? startDate : null)
            const discountedMonths = isComplimentary ? 0 : PricingService.founderDiscountedMonths(founderSince, startDate, months, pricing.founderMonths)
            const discountPercent = discountedMonths > 0 ? pricing.founderDiscountPercent : 0

            return {
                type: data.type,
                seats: data.seats,
                billingCycle,
                months,
                startDate,
                endDate: addDays(addMonths(startDate, months), -1),
                cutOn: null,
                monthlyPriceCents,
                discountPercent,
                discountedMonths,
                ...charge(PricingService.periodAmount({ monthlyPriceCents, months, billingCycle, annualMonthsPaid: pricing.annualMonthsPaid, discountPercent, discountedMonths })),
                becomesFounder
            }
        }

        const current = await ServicePeriodRepository.findCurrent(company.id, today, today, transaction)

        if (!current) {
            throw new HttpError(409, "La empresa no tiene un periodo vigente hoy. Registra una renovación.")
        }
        if (await ServicePeriodRepository.existsStartingAfter(company.id, today, transaction)) {
            throw new HttpError(409, "La empresa ya tiene un periodo que empieza después de hoy. Amplía los lugares cuando empiece o anúlalo y regístralo de nuevo.")
        }
        if (current.startDate === today) {
            throw new HttpError(409, "El periodo vigente empezó hoy. Si se capturó con otros lugares, anúlalo y registra una renovación.")
        }
        if (data.seats <= current.seats) {
            throw new HttpError(400, `Una ampliación debe tener más lugares que el periodo vigente (${current.seats}). Para bajar lugares, hazlo al renovar.`)
        }

        const endDate = effectiveEnd(current)
        const months = PricingService.remainingMonths(today, endDate)
        const discountedMonths = isComplimentary ? 0 : PricingService.founderDiscountedMonths(company.founderSince, today, months, pricing.founderMonths)
        const discountPercent = discountedMonths > 0 ? pricing.founderDiscountPercent : 0

        return {
            type: data.type,
            seats: data.seats,
            billingCycle: current.billingCycle,
            months,
            startDate: today,
            endDate,
            cutOn: addDays(today, -1),
            monthlyPriceCents,
            discountPercent,
            discountedMonths,
            ...charge(PricingService.periodAmount({
                monthlyPriceCents: Math.max(monthlyPriceCents - current.monthlyPriceCents, 0),
                months,
                billingCycle: current.billingCycle,
                annualMonthsPaid: pricing.annualMonthsPaid,
                discountPercent,
                discountedMonths
            })),
            becomesFounder
        }
    }

    // --- Dueño ---

    // La misma cotización que ve el admin al registrar su pago (descuento de fundadora real y fechas), sin exigir
    // la empresa aprobada: el dueño ve el precio antes de activar su cuenta. Arriba del último tramo el precio se acuerda
    static async quoteServicePeriodForOwner(company: Company, data: TOwnerPlanQuoteDto) {
        const tiers = await catalogRepository.getPricingTiersQuery()
        const maxListSeats = tiers[tiers.length - 1]?.maxWorkers ?? 0

        if (data.seats > maxListSeats) {
            throw new HttpError(400, `Para más de ${maxListSeats} lugares el precio se acuerda con nosotros: escríbenos por WhatsApp`)
        }

        return ServicePeriodService.quoteServicePeriod(company, data, undefined, { forOwner: true })
    }

    static async createServicePeriod(company: Company, data: TCreateServicePeriodDto, adminId: number) {
        const t = await db.transaction()

        try {
            await CompanyRepository.lockById(company.id, t)
            await company.reload({ transaction: t })

            const quote = await ServicePeriodService.quoteServicePeriod(company, data, t)

            if (quote.cutOn) {
                const current = await ServicePeriodRepository.findCurrent(company.id, quote.startDate, quote.startDate, t)
                const affectedRows = current ? await ServicePeriodRepository.endEarly(current.id, quote.cutOn, t) : 0

                if (affectedRows === 0) throw new HttpError(409, "El periodo vigente ya estaba cortado")
            }

            if (quote.becomesFounder) {
                const affectedRows = await CompanyRepository.setFounderSince(company.id, quote.startDate, t)

                if (affectedRows === 0) throw new HttpError(409, "La empresa ya era fundadora")
            }

            await ServicePeriodRepository.create({
                companyId: company.id,
                type: quote.type,
                seats: quote.seats,
                billingCycle: quote.billingCycle,
                months: quote.months,
                startDate: quote.startDate,
                endDate: quote.endDate,
                monthlyPriceCents: quote.monthlyPriceCents,
                discountPercent: quote.discountPercent,
                amountCents: quote.amountCents,
                vatPercent: quote.vatPercent,
                vatCents: quote.vatCents,
                totalCents: quote.totalCents,
                isComplimentary: quote.isComplimentary,
                source: PaymentSource.MANUAL,
                paymentReference: quote.isComplimentary ? null : data.paymentReference || null,
                note: data.note || null,
                registeredById: adminId
            }, t)

            await t.commit()

            return quote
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

            if (servicePeriod.type === ServicePeriodType.EXPANSION) {
                await ServicePeriodRepository.restoreEndedEarly(company.id, addDays(servicePeriod.startDate, -1), t)
            }

            // Si era su único pago, deja de ser fundadora y libera el lugar
            if (await ServicePeriodRepository.countPaidByCompanyId(company.id, t) === 0) {
                await CompanyRepository.clearFounderSince(company.id, t)
            }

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
