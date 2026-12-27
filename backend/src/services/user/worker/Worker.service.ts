import db from "../../../config/db";
import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error";
import { CompanyRepository } from "../../../repositories/company/Company.repository";
import { WorkerRepository } from "../../../repositories/user/worker/Worker.repository";
import { WorkerTokenRepository } from "../../../repositories/user/worker/WorkerToken.repository";
import { TCreateWorkerDto, TDeactivateWorkerDto, TUpdateWorkerDto } from "../../../types/user/worker/worker.dtos";
import { PlanRepository } from "../../../repositories/company/Plan.repository";
import { ServicePeriodRepository } from "../../../repositories/company/ServicePeriod.repository";
import ServicePeriod from "../../../models/company/ServicePeriod";
import Worker from "../../../models/user/worker/Worker";
import { Transaction } from "sequelize";
import { AuditLogRepository } from "../../../repositories/AuditLog.repository";
import { AuditAction, AuditEntity } from "../../../types/enums/auditLog.enums";
import { AccountType } from "../../../types/enums/user/user.enums";
import { WorkerAccountStatus, WorkerConditionType, WorkerStatus, WorkerTokenType } from "../../../types/enums/user/worker.enums";
import { WorkerConditionRepository } from "../../../repositories/user/worker/WorkerCondition.repository";
import { generateUniqueToken } from "../../../utils/token";
import { HttpError } from "../../../utils/error";
import { TMulterFiles } from "../../../types/multer.types";
import { deleteAllUploadedFiles, deleteFilesByName, deleteSingleUploadedFile } from "../../../utils/deleteFiles";
import Company from "../../../models/company/Company";
import { ageOn, formatDateOnlyLong, todayInTimeZone } from "../../../utils/date";
import path from "path";
import { UPLOADS_PATH } from "../../../config/env";
import { WORKER_AVATAR_FOLDER } from "../../../middleware/uploads";
import { WarningService } from "../../legal/Warning.service";
import { TimeRecordRepository } from "../../../repositories/workday/TimeRecord.repository";
import { IncidentRepository } from "../../../repositories/workday/Incident.repository";

const WORKER_AVATAR_DIR = path.resolve(UPLOADS_PATH, WORKER_AVATAR_FOLDER)
const ACCOUNT_ACTIVATION_HOURS = 72

export class WorkerService {

    // --- Trabajador ---

    static async getWorkerProfile(workerId: Worker['id']) {
        const worker = await WorkerRepository.getWorkerProfileQuery(workerId)

        if (!worker) throw new HttpError(404, "Cuenta no encontrada")

        return worker
    }

    // --- Dueño ---

    static async getWorkers(companyId: number, limit: number, cursor?: number, status?: WorkerStatus, account?: WorkerAccountStatus, search?: string) {
        const [workersList, totalCount] = await Promise.all([
            WorkerRepository.getWorkersQuery(companyId, limit + 1, cursor, status, account, search),
            WorkerRepository.countWorkers(companyId, status, account, search)
        ])

        const hasMore = workersList.length > limit

        const workers = workersList.slice(0, limit)

        const nextCursor: number | null = hasMore ? workers[workers.length - 1].id : null

        const mappedWorkers = workers.map(({ id, password, ...worker }) => ({
            ...worker,
            hasAccess: password !== null
        }))

        return {
            workers: mappedWorkers,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    static async getWorker(workerId: Worker['id'], company: Company) {
        const today = todayInTimeZone(company.timeZone)

        const [worker, currentCondition] = await Promise.all([
            WorkerRepository.getWorkerQuery(workerId),
            WorkerConditionRepository.getCurrentConditionQuery(workerId, today)
        ])

        if (!worker) throw new HttpError(404, "Trabajador no encontrado")

        const isMinor = ageOn(worker.birthDate, today) < 18

        const { password, ...workerData } = worker

        return {
            ...workerData,
            hasAccess: password !== null,
            isMinor,
            currentCondition
        }
    }

    static async createWorker(company: Company, data: TCreateWorkerDto, servicePeriod: ServicePeriod, files?: TMulterFiles) {
        const companyId = company.id
        const t = await db.transaction()
        let token: string

        try {
            await WorkerService.assertPlanLimit(companyId, servicePeriod, t)

            if (await WorkerRepository.findByUsername(data.username, t)) {
                throw new HttpError(409, "Ese nombre de usuario ya está en uso")
            }

            const employeeNumber = data.employeeNumber || null

            if (employeeNumber && await WorkerRepository.findByEmployeeNumber(companyId, employeeNumber, t)) {
                throw new HttpError(409, "Ese número de empleado ya lo tiene otro trabajador")
            }

            if (await WorkerRepository.findByCurp(companyId, data.curp, t)) {
                throw new HttpError(409, "Esa CURP ya la tiene otro trabajador de tu empresa")
            }

            const worker = await WorkerRepository.create({
                companyId,
                fullName: data.fullName,
                username: data.username,
                employeeNumber,
                phone: data.phone || null,
                email: data.email || null,
                birthDate: data.birthDate,
                curp: data.curp,
                position: data.position,
                startTime: data.startTime || null,
                endTime: data.endTime || null,
                restDay: data.restDay,
                hireDate: data.hireDate,
                avatar: files?.workerAvatar?.[0] ? files.workerAvatar[0].filename : null
            }, t)

            if (data.condition) {
                await WorkerConditionRepository.create({
                    workerId: worker.id,
                    type: data.condition.type,
                    modality: data.condition.type === WorkerConditionType.LACTATION ? data.condition.modality : null,
                    startDate: data.condition.startDate,
                    endDate: data.condition.endDate || null
                }, t)
            }

            token = await WorkerService.issueActivationToken(worker.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files)
            if (error instanceof UniqueConstraintError) {
                throw new HttpError(409, "El nombre de usuario, el número de empleado o la CURP ya están en uso")
            }
            throw error
        }

        const warnings = await WarningService.getBaseScheduleWarnings(data.startTime || null, data.endTime || null, company.timeZone)

        return { token, warnings }
    }

    static async updateWorker(worker: Worker, data: TUpdateWorkerDto, ownerId: number, timeZone: Company['timeZone']) {
        // Postgres devuelve TIME como "HH:mm:ss": se guarda igual para que la bitácora compare bien
        const newValues: Pick<Worker, 'fullName' | 'username' | 'employeeNumber' | 'phone' | 'email' | 'birthDate' | 'curp' | 'position' | 'startTime' | 'endTime' | 'restDay' | 'hireDate'> = {
            fullName: data.fullName,
            username: data.username,
            employeeNumber: data.employeeNumber || null,
            phone: data.phone || null,
            email: data.email || null,
            birthDate: data.birthDate,
            curp: data.curp,
            position: data.position,
            startTime: data.startTime ? `${data.startTime}:00` : null,
            endTime: data.endTime ? `${data.endTime}:00` : null,
            restDay: data.restDay,
            hireDate: data.hireDate
        }

        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (worker.terminationDate && newValues.hireDate > worker.terminationDate) {
                throw new HttpError(400, "La fecha de alta no puede ser posterior a la fecha de baja")
            }

            if (newValues.hireDate > worker.hireDate) {
                const firstRecordDate = await TimeRecordRepository.findFirstLocalDateBefore(worker.id, newValues.hireDate, t)
                if (firstRecordDate) {
                    throw new HttpError(400, `La fecha de alta no puede ser posterior a sus marcas: tiene jornadas desde el ${formatDateOnlyLong(firstRecordDate)}`)
                }

                const incident = await IncidentRepository.findFirstStartingBefore(worker.id, newValues.hireDate, t)
                if (incident) {
                    throw new HttpError(400, `La fecha de alta no puede ser posterior a sus incidencias: tiene ${incident.incidentType?.name ?? "una incidencia"} del ${formatDateOnlyLong(incident.startDate)} al ${formatDateOnlyLong(incident.endDate)}. Si está mal, anúlala primero.`)
                }
            }

            if (newValues.username !== worker.username) {
                const workerWithUsername = await WorkerRepository.findByUsername(newValues.username, t)
                if (workerWithUsername && workerWithUsername.id !== worker.id) {
                    throw new HttpError(409, "Ese nombre de usuario ya está en uso")
                }
            }

            if (newValues.employeeNumber && newValues.employeeNumber !== worker.employeeNumber) {
                const workerWithNumber = await WorkerRepository.findByEmployeeNumber(worker.companyId, newValues.employeeNumber, t)
                if (workerWithNumber && workerWithNumber.id !== worker.id) {
                    throw new HttpError(409, "Ese número de empleado ya lo tiene otro trabajador")
                }
            }

            if (newValues.curp !== worker.curp) {
                const workerWithCurp = await WorkerRepository.findByCurp(worker.companyId, newValues.curp, t)
                if (workerWithCurp && workerWithCurp.id !== worker.id) {
                    throw new HttpError(409, "Esa CURP ya la tiene otro trabajador de tu empresa")
                }
            }

            const oldValue: Record<string, unknown> = {}
            const newValue: Record<string, unknown> = {}

            for (const field of ['fullName', 'employeeNumber', 'birthDate', 'curp', 'position', 'startTime', 'endTime', 'restDay', 'hireDate'] as const) {
                if (worker[field] !== newValues[field]) {
                    oldValue[field] = worker[field]
                    newValue[field] = newValues[field]
                }
            }

            worker.set(newValues)
            await worker.save({ transaction: t })

            if (Object.keys(newValue).length > 0) {
                await AuditLogRepository.create({
                    companyId: worker.companyId,
                    entity: AuditEntity.WORKER,
                    entityId: worker.id,
                    action: AuditAction.UPDATE_WORKER,
                    oldValue,
                    newValue,
                    actorType: AccountType.OWNER,
                    actorId: ownerId
                }, t)
            }

            await t.commit()
        } catch (error) {
            await t.rollback()
            if (error instanceof UniqueConstraintError) {
                throw new HttpError(409, "El nombre de usuario, el número de empleado o la CURP ya están en uso")
            }
            throw error
        }

        return WarningService.getBaseScheduleWarnings(newValues.startTime, newValues.endTime, timeZone)
    }

    static async updateWorkerAvatar(worker: Worker, files?: TMulterFiles) {
        const file = files?.workerAvatar?.[0]

        if (!file) throw new HttpError(400, "La foto es obligatoria")

        const oldAvatar = worker.avatar

        try {
            worker.avatar = file.filename
            await worker.save()
        } catch (error) {
            deleteSingleUploadedFile(file)
            throw error
        }

        if (oldAvatar) deleteFilesByName(WORKER_AVATAR_DIR, [oldAvatar])
    }

    static async deleteWorkerAvatar(worker: Worker) {
        const oldAvatar = worker.avatar

        if (!oldAvatar) return

        worker.avatar = null
        await worker.save()

        deleteFilesByName(WORKER_AVATAR_DIR, [oldAvatar])
    }

    static async deactivateWorker(worker: Worker, data: TDeactivateWorkerDto, ownerId: number) {
        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (!worker.isActive) throw new HttpError(409, "Este trabajador ya está dado de baja")

            if (data.terminationDate < worker.hireDate) {
                throw new HttpError(400, "La fecha de baja no puede ser anterior a la fecha de alta")
            }

            worker.isActive = false
            worker.terminationDate = data.terminationDate
            worker.tokenVersion = worker.tokenVersion + 1
            await worker.save({ transaction: t })

            await WorkerTokenRepository.revokePending(worker.id, WorkerTokenType.ACCOUNT_ACTIVATION, t)

            await AuditLogRepository.create({
                companyId: worker.companyId,
                entity: AuditEntity.WORKER,
                entityId: worker.id,
                action: AuditAction.DEACTIVATE_WORKER,
                newValue: { terminationDate: worker.terminationDate },
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async reactivateWorker(worker: Worker, servicePeriod: ServicePeriod, ownerId: number) {
        const t = await db.transaction()

        try {
            // Primero la empresa (igual que el alta) y luego el trabajador, siempre en ese orden
            await WorkerService.assertPlanLimit(worker.companyId, servicePeriod, t)

            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            if (worker.isActive) throw new HttpError(409, "Este trabajador ya está activo")

            const oldTerminationDate = worker.terminationDate

            worker.isActive = true
            worker.terminationDate = null
            await worker.save({ transaction: t })

            await AuditLogRepository.create({
                companyId: worker.companyId,
                entity: AuditEntity.WORKER,
                entityId: worker.id,
                action: AuditAction.REACTIVATE_WORKER,
                oldValue: { terminationDate: oldTerminationDate },
                newValue: { terminationDate: null },
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await t.commit()

            // Sin contraseña (nunca activó o se le restableció el acceso) necesita un enlace de activación
            return { hasAccess: worker.password !== null }
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async resetWorkerAccess(worker: Worker, ownerId: number) {
        if (!worker.isActive) {
            throw new HttpError(409, "Este trabajador está dado de baja. Reactívalo para generarle un enlace.")
        }

        const t = await db.transaction()

        try {
            await worker.reload({ transaction: t, lock: t.LOCK.UPDATE })

            worker.password = null
            worker.tokenVersion = worker.tokenVersion + 1
            await worker.save({ transaction: t })

            const token = await WorkerService.issueActivationToken(worker.id, t)

            await AuditLogRepository.create({
                companyId: worker.companyId,
                entity: AuditEntity.WORKER,
                entityId: worker.id,
                action: AuditAction.RESET_WORKER_ACCESS,
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await t.commit()

            return token
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    private static async assertPlanLimit(companyId: number, servicePeriod: ServicePeriod, t: Transaction) {
        await CompanyRepository.lockById(companyId, t)

        const plan = await PlanRepository.findById(servicePeriod.planId, t)
        const upcoming = await ServicePeriodRepository.findStartingAfterWithPlan(companyId, servicePeriod.startDate, t)
        const activeWorkers = await WorkerRepository.countActiveByCompanyId(companyId, t)

        if (!plan) throw new Error(`El periodo ${servicePeriod.id} apunta a un plan que no existe`)

        if (activeWorkers >= plan.workerLimit) {
            throw new HttpError(409, `Llegaste al límite de tu plan ${plan.name} (${plan.workerLimit} trabajadores activos). Da de baja a alguien o cambia de plan.`)
        }

        // Una renovación ya registrada con un plan menor: el alta de hoy no debe dejarla excedida cuando empiece
        const smaller = upcoming.find(period => activeWorkers >= period.plan.workerLimit)

        if (smaller) {
            throw new HttpError(409, `Tu plan ${smaller.plan.name}, que empieza el ${formatDateOnlyLong(smaller.startDate)}, permite ${smaller.plan.workerLimit} trabajadores activos y ya tienes ${activeWorkers}. Da de baja a alguien o cambia de plan.`)
        }
    }

    private static async issueActivationToken(workerId: Worker['id'], t: Transaction) {
        await WorkerTokenRepository.revokePending(workerId, WorkerTokenType.ACCOUNT_ACTIVATION, t)

        const { token, hashed } = await generateUniqueToken((hashed) => WorkerTokenRepository.findByTokenHash(hashed, t))

        await WorkerTokenRepository.create({
            workerId,
            type: WorkerTokenType.ACCOUNT_ACTIVATION,
            tokenHash: hashed,
            expiresAt: new Date(Date.now() + ACCOUNT_ACTIVATION_HOURS * 60 * 60 * 1000)
        }, t)

        return token
    }

}
