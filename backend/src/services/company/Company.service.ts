import Company from "../../models/company/Company";
import { CompanyRepository } from "../../repositories/company/Company.repository";
import { ServiceStatus, ValidationStatus } from "../../types/enums/company/company.enums";
import { TCompaniesFilter } from "../../types/company/company.types";
import { HttpError } from "../../utils/error";
import db from "../../config/db";
import { PlanRepository } from "../../repositories/company/Plan.repository";
import { ServicePeriodRepository } from "../../repositories/company/ServicePeriod.repository";
import { OwnerRepository } from "../../repositories/user/owner/Owner.repository";
import { TApproveCompanyDto, TRejectCompanyDto, TResubmitCompanyDto, TSuspendCompanyDto, TUpdateCompanyDto, TUpdateCompanyLegalNameDto } from "../../types/company/company.dtos";
import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error";
import { AuditLogRepository } from "../../repositories/AuditLog.repository";
import { AuditAction, AuditEntity } from "../../types/enums/auditLog.enums";
import { AccountType } from "../../types/enums/user/user.enums";
import path from "path";
import { UPLOADS_PATH } from "../../config/env";
import { COMPANY_LOGO_FOLDER } from "../../middleware/uploads";
import { TMulterFiles } from "../../types/multer.types";
import { deleteFilesByName, deleteSingleUploadedFile } from "../../utils/deleteFiles";

import { addDays, addMonths, todayInTimeZone } from "../../utils/date";
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository";
import { ServicePeriodService } from "./ServicePeriod.service";
import { CompanyWeekStartService } from "./CompanyWeekStart.service";
import { NotificationService } from "../Notification.service";

const COMPANY_LOGO_DIR = path.resolve(UPLOADS_PATH, COMPANY_LOGO_FOLDER)

export class CompanyService {

    // --- Admin ---

    static async getCompanies(limit: number, cursor?: number, status?: ValidationStatus, serviceStatus?: ServiceStatus, search?: string) {
        const settings = await ServicePeriodService.getStatusSettings()

        const filter: TCompaniesFilter = serviceStatus
            ? { serviceStatus, settings, search }
            : { validationStatus: status, search }

        const [companiesList, totalCount] = await Promise.all([
            CompanyRepository.getCompaniesQuery(limit + 1, filter, cursor),
            CompanyRepository.countCompanies(filter)
        ])

        const hasMore = companiesList.length > limit

        const companies = companiesList.slice(0, limit)

        const nextCursor: number | null = hasMore ? companies[companies.length - 1].id : null

        const periods = await ServicePeriodRepository.getPeriodDatesByCompanyIds(
            companies.filter(company => company.validationStatus === ValidationStatus.APPROVED).map(company => company.id)
        )

        const mappedCompanies = companies.map(company => ({
            ...company,
            service: company.validationStatus === ValidationStatus.APPROVED
                ? ServicePeriodService.resolveServiceStatus(
                    periods.filter(period => period.companyId === company.id),
                    todayInTimeZone(company.timeZone),
                    company.isSuspended,
                    settings
                )
                : null
        }))

        return {
            companies: mappedCompanies,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    static async getCompanyForAdmin(companyId: Company['id']) {
        const [company, activeWorkersCount, statusSettings] = await Promise.all([
            CompanyRepository.getCompanyForAdminQuery(companyId),
            WorkerRepository.countActiveByCompanyId(companyId),
            ServicePeriodService.getStatusSettings()
        ])

        if (!company) throw new HttpError(404, "La empresa no existe")

        const service = company.validationStatus === ValidationStatus.APPROVED
            ? ServicePeriodService.resolveServiceStatus(
                company.servicePeriods.filter(period => !period.voidedAt),
                todayInTimeZone(company.timeZone),
                company.isSuspended,
                statusSettings
            )
            : null

        const weekStart = await CompanyWeekStartService.getWeekStart(companyId, company.timeZone)

        return {
            ...company,
            ...weekStart,
            activeWorkersCount,
            service
        }
    }

    static async approveCompany(company: Company, data: TApproveCompanyDto, adminId: number) {
        CompanyService.assertIsPending(company)

        const plan = await PlanRepository.findActiveById(data.planId)

        if (!plan) throw new HttpError(400, "El plan no existe o no está activo")

        const startDate = todayInTimeZone(company.timeZone)
        const endDate = addDays(addMonths(startDate, data.months), -1)

        const t = await db.transaction()

        try {
            const affectedRows = await CompanyRepository.approve(company.id, adminId, t)

            if (affectedRows === 0) throw new HttpError(409, "La empresa ya no está pendiente de revisión")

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

            const owner = await OwnerRepository.findByCompanyId(company.id)
            
            if (owner) await NotificationService.notifyCompanyApproved(owner.id, company.id, endDate, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async rejectCompany(company: Company, data: TRejectCompanyDto, adminId: number) {
        CompanyService.assertIsPending(company)

        const t = await db.transaction()

        try {
            const affectedRows = await CompanyRepository.reject(company.id, data.reason, adminId, t)

            if (affectedRows === 0) throw new HttpError(409, "La empresa ya no está pendiente de revisión")

            const owner = await OwnerRepository.findByCompanyId(company.id)

            if (owner) await NotificationService.notifyCompanyRejected(owner.id, company.id, data.reason, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async suspendCompany(company: Company, data: TSuspendCompanyDto, adminId: number) {
        if (company.validationStatus !== ValidationStatus.APPROVED) {
            throw new HttpError(409, "Solo se puede suspender una empresa aprobada")
        }

        const t = await db.transaction()

        try {
            const affectedRows = await CompanyRepository.suspend(company.id, data.reason, t)

            if (affectedRows === 0) throw new HttpError(409, "La empresa ya está suspendida")

            await OwnerRepository.revokeSessionsByCompanyId(company.id, t)
            await WorkerRepository.revokeSessionsByCompanyId(company.id, t)

            await AuditLogRepository.create({
                companyId: company.id,
                entity: AuditEntity.COMPANY,
                entityId: company.id,
                action: AuditAction.SUSPEND_COMPANY,
                oldValue: { isSuspended: false },
                newValue: { isSuspended: true },
                reason: data.reason,
                actorType: AccountType.ADMIN,
                actorId: adminId
            }, t)

            const owner = await OwnerRepository.findByCompanyId(company.id)

            if (owner) await NotificationService.notifyCompanySuspended(owner.id, company.id, data.reason, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async reactivateCompany(company: Company, adminId: number) {
        const t = await db.transaction()

        try {
            const affectedRows = await CompanyRepository.reactivate(company.id, t)

            if (affectedRows === 0) throw new HttpError(409, "La empresa no está suspendida")

            await AuditLogRepository.create({
                companyId: company.id,
                entity: AuditEntity.COMPANY,
                entityId: company.id,
                action: AuditAction.REACTIVATE_COMPANY,
                oldValue: { isSuspended: true },
                newValue: { isSuspended: false },
                actorType: AccountType.ADMIN,
                actorId: adminId
            }, t)

            const owner = await OwnerRepository.findByCompanyId(company.id)

            if (owner) await NotificationService.notifyCompanyReactivated(owner.id, company.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async updateCompanyLegalName(company: Company, data: TUpdateCompanyLegalNameDto, adminId: number) {
        if (company.validationStatus !== ValidationStatus.APPROVED) {
            throw new HttpError(409, "Solo se puede cambiar la razón social de una empresa aprobada")
        }

        const t = await db.transaction()

        try {
            await company.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (company.legalName === data.legalName) {
                throw new HttpError(400, "La razón social nueva es igual a la actual")
            }

            const oldLegalName = company.legalName

            company.legalName = data.legalName
            await company.save({ transaction: t })

            await AuditLogRepository.create({
                companyId: company.id,
                entity: AuditEntity.COMPANY,
                entityId: company.id,
                action: AuditAction.UPDATE_LEGAL_NAME,
                oldValue: { legalName: oldLegalName },
                newValue: { legalName: company.legalName },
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

    // --- Dueño ---

    static async getCompanyForOwner(companyId: Company['id']) {
        const company = await CompanyRepository.getCompanyForOwnerQuery(companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        const weekStart = await CompanyWeekStartService.getWeekStart(companyId, company.timeZone)

        return {
            ...company,
            ...weekStart
        }
    }

    static async updateCompanyInfo(company: Company, data: TUpdateCompanyDto, ownerId: number) {
        const t = await db.transaction()

        try {
            await company.reload({ transaction: t, lock: t.LOCK.UPDATE })

            const oldValue: Record<string, unknown> = {}
            const newValue: Record<string, unknown> = {}

            if (company.timeZone !== data.timeZone) {
                oldValue.timeZone = company.timeZone
                newValue.timeZone = data.timeZone
            }
            if (company.industryId !== data.industryId) {
                oldValue.industryId = company.industryId
                newValue.industryId = data.industryId
            }

            company.tradeName = data.tradeName || null
            company.industryId = data.industryId
            company.address = data.address
            company.stateId = data.stateId
            company.timeZone = data.timeZone
            await company.save({ transaction: t })

            if (Object.keys(newValue).length > 0) {
                await AuditLogRepository.create({
                    companyId: company.id,
                    entity: AuditEntity.COMPANY,
                    entityId: company.id,
                    action: AuditAction.UPDATE_COMPANY,
                    oldValue,
                    newValue,
                    actorType: AccountType.OWNER,
                    actorId: ownerId
                }, t)
            }

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async getCompanyPlan(company: Company) {
        const [servicePeriods, activeWorkersCount, statusSettings] = await Promise.all([
            ServicePeriodRepository.getServicePeriodsQuery(company.id),
            WorkerRepository.countActiveByCompanyId(company.id),
            ServicePeriodService.getStatusSettings()
        ])

        const today = todayInTimeZone(company.timeZone)
        const currentPeriod = ServicePeriodService.findCurrentPeriod(servicePeriods, today)

        return {
            plan: currentPeriod?.plan ?? null,
            service: ServicePeriodService.resolveServiceStatus(servicePeriods, today, company.isSuspended, statusSettings),
            activeWorkersCount,
            servicePeriods
        }
    }

    static async updateCompanyLogo(company: Company, files?: TMulterFiles) {
        const file = files?.companyLogo?.[0]

        if (!file) throw new HttpError(400, "El logo es obligatorio")

        const oldLogo = company.logo

        try {
            company.logo = file.filename
            await company.save()
        } catch (error) {
            deleteSingleUploadedFile(file)
            throw error
        }

        if (oldLogo) deleteFilesByName(COMPANY_LOGO_DIR, [oldLogo])
    }

    static async deleteCompanyLogo(company: Company) {
        const oldLogo = company.logo

        if (!oldLogo) return

        company.logo = null
        await company.save()

        deleteFilesByName(COMPANY_LOGO_DIR, [oldLogo])
    }

    static async resubmitCompany(company: Company, data: TResubmitCompanyDto) {
        if (company.validationStatus !== ValidationStatus.REJECTED) {
            throw new HttpError(409, "Solo puedes reenviar a revisión una empresa rechazada")
        }

        const companyWithRfc = await CompanyRepository.findByRfc(data.rfc)

        if (companyWithRfc && companyWithRfc.id !== company.id) {
            throw new HttpError(409, "Ya existe una empresa registrada con este RFC")
        }

        company.personType = data.personType
        company.legalName = data.legalName
        company.rfc = data.rfc
        company.address = data.address
        company.stateId = data.stateId
        company.validationStatus = ValidationStatus.PENDING
        company.rejectionReason = null
        company.validatedById = null
        company.validatedAt = null

        try {
            await company.save()
        } catch (error) {
            if (error instanceof UniqueConstraintError) {
                throw new HttpError(409, "Ya existe una empresa registrada con este RFC")
            }
            throw error
        }
    }

    private static assertIsPending(company: Company) {
        if (company.validationStatus === ValidationStatus.APPROVED) {
            throw new HttpError(409, "La empresa ya está aprobada")
        }
        if (company.validationStatus === ValidationStatus.REJECTED) {
            throw new HttpError(409, "La empresa está rechazada: el dueño debe corregir sus datos y volver a enviarla a revisión")
        }
    }

}
