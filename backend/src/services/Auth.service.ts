import { HttpError } from "../utils/error";
import { ErrorCode } from "../types/enums/error.enums";
import { TForgotPasswordDto, TLoginDto, TRegisterAdminDto, TRegisterOwnerDto, TResendVerifyEmailDto, TResetPasswordDto } from "../types/auth.dtos";
import OwnerToken from "../models/user/owner/OwnerToken";
import Owner from "../models/user/owner/Owner";
import { generateJWT } from "../utils/jwt";
import { AdminRepository } from "../repositories/user/admin/Admin.repository";
import { checkPassword, hashPassword } from "../utils/password";
import { AccountType } from "../types/enums/user/user.enums";
import { TOwnerSessionQuery, TUserPayload, TWorkerSessionQuery } from "../types/user/user.types";
import db from "../config/db";
import { LegalService } from "./legal/Legal.service";
import { LegalAudience } from "../types/enums/legal/legal.enums";
import { InvitationRepository } from "../repositories/company/Invitation.repository";
import { CompanyRepository } from "../repositories/company/Company.repository";
import { CompanyWeekStartRepository } from "../repositories/company/CompanyWeekStart.repository";
import { todayInTimeZone } from "../utils/date";
import { OwnerRepository } from "../repositories/user/owner/Owner.repository";
import { OwnerTokenRepository } from "../repositories/user/owner/OwnerToken.repository";
import { OwnerTokenType } from "../types/enums/user/owner.enums";
import { OwnerTokenService } from "./user/owner/OwnerToken.service";
import { AuthEmail } from "../emails/AuthEmail";
import { deleteAllUploadedFiles } from "../utils/deleteFiles";
import { TEmailTokenData } from "../types/email.type";
import { TMulterFiles } from "../types/multer.types";
import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error";
import WorkerToken from "../models/user/worker/WorkerToken";
import Worker from "../models/user/worker/Worker";
import { WorkerTokenRepository } from "../repositories/user/worker/WorkerToken.repository";
import { WorkerRepository } from "../repositories/user/worker/Worker.repository";
import { TActivateWorkerDto, TWorkerLoginDto } from "../types/auth.dtos";
import AdminToken from "../models/user/admin/AdminToken";
import { AdminTokenRepository } from "../repositories/user/admin/AdminToken.repository";
import { AdminTokenType } from "../types/enums/user/admin.enums";
import { AdminTokenService } from "./user/admin/AdminToken.service";
import { ServicePeriodService } from "./company/ServicePeriod.service";

const EMAIL_VERIFICATION_HOURS = 24
const PASSWORD_RESET_HOURS = 1  

export class AuthService {

    static async registerAdmin(data: TRegisterAdminDto) {
        const adminExist = await AdminRepository.findByEmail(data.email)

        if (adminExist) throw new HttpError(409, "Este correo ya está registrado");

        await AdminRepository.register({
            name: data.name,
            email: data.email,
            password: await hashPassword(data.password)
        })
    }

    static async loginAdmin(data: TLoginDto) {
        const admin = await AdminRepository.findByEmail(data.email)

        const isPasswordCorrect = admin ? await checkPassword(data.password, admin.password) : false

        if (!admin || !isPasswordCorrect) {
            throw new HttpError(401, "Correo o contraseña incorrectos")
        }

        if (!admin.isActive) {
            throw new HttpError(403, "Tu cuenta está desactivada")
        }

        admin.lastAccessAt = new Date()
        await admin.save()

        const payload: TUserPayload = {
            id: admin.id,
            type: AccountType.ADMIN,
            tokenVersion: admin.tokenVersion
        }

        return generateJWT(payload)
    }

    static async forgotAdminPassword(data: TForgotPasswordDto) {
        const admin = await AdminRepository.findByEmail(data.email)

        if (!admin || !admin.isActive) return

        if (await AdminTokenService.isCooldownActive(admin.id, AdminTokenType.PASSWORD_RESET)) return

        const token = await AdminTokenService.issueToken(admin.id, AdminTokenType.PASSWORD_RESET, PASSWORD_RESET_HOURS)

        try {
            await AuthEmail.sendAdminPasswordResetEmail({ fullName: admin.name, email: admin.email, token }, PASSWORD_RESET_HOURS)
        } catch (error) {
            console.error("No se pudo enviar el correo para restablecer la contraseña del admin", error)
        }
    }

    static async resetAdminPassword(adminToken: AdminToken, data: TResetPasswordDto) {
        const t = await db.transaction()

        try {
            const affectedRows = await AdminTokenRepository.markAsUsed(adminToken.id, t)

            if (affectedRows === 0) {
                throw new HttpError(400, "El enlace para restablecer tu contraseña no es válido o ya expiró")
            }

            await AdminRepository.resetPassword(adminToken.adminId, await hashPassword(data.password), t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async confirmAdminEmailChange(adminToken: AdminToken) {
        const t = await db.transaction()

        let notice: { fullName: string, oldEmail: string, newEmail: string } | null = null

        try {
            const affectedRows = await AdminTokenRepository.markAsUsed(adminToken.id, t)

            if (affectedRows === 0) throw new HttpError(400, "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil.")

            const admin = await AdminRepository.findByIdForUpdate(adminToken.adminId, t)

            if (!admin || !admin.pendingEmail) throw new HttpError(400, "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil.")

            const adminWithEmail = await AdminRepository.findByEmail(admin.pendingEmail, t)

            if (adminWithEmail) {
                admin.pendingEmail = null
                await admin.save({ transaction: t })
            } else {
                notice = { fullName: admin.name, oldEmail: admin.email, newEmail: admin.pendingEmail }

                admin.email = admin.pendingEmail
                admin.pendingEmail = null
                admin.tokenVersion = admin.tokenVersion + 1
                await admin.save({ transaction: t })
            }

            await t.commit()
        } catch (error) {
            await t.rollback()
            // Si dos cuentas lo confirman a la vez, lo frena el índice único
            if (error instanceof UniqueConstraintError) throw new HttpError(409, "Ya existe una cuenta con este correo")
            throw error
        }

        if (!notice) throw new HttpError(409, "Ya existe una cuenta con este correo")

        try {
            await AuthEmail.sendAdminEmailChangedNotice({ fullName: notice.fullName, email: notice.oldEmail }, notice.newEmail)
        } catch (error) {
            console.error("No se pudo enviar el aviso de cambio de correo del admin", error)
        }
    }

    static async registerOwner(data: TRegisterOwnerDto, invitationId: number, files?: TMulterFiles) {
        const t = await db.transaction()
        let emailVerificationData: TEmailTokenData

        try {
            const invitation = await InvitationRepository.findByIdForUpdate(invitationId, t)
            const now = new Date()

            if (!invitation || invitation.usedAt || invitation.revokedAt || invitation.expiresAt <= now) {
                throw new HttpError(400, "El enlace de invitación no es válido o ya expiró")
            }

            if (await CompanyRepository.findByRfc(data.company.rfc, t)) {
                throw new HttpError(409, "Ya existe una empresa registrada con este RFC")
            }

            if (await OwnerRepository.findByEmail(data.owner.email, t)) {
                throw new HttpError(409, "Este correo ya está registrado")
            }

            const privacyNoticeId = await LegalService.getCurrentPrivacyNoticeId(LegalAudience.OWNER)
            const termsOfServiceId = await LegalService.getCurrentTermsOfServiceId()

            const company = await CompanyRepository.create({
                personType: data.company.personType,
                legalName: data.company.legalName,
                tradeName: data.company.tradeName || null,
                rfc: data.company.rfc,
                industryId: data.company.industryId,
                address: data.company.address,
                stateId: data.company.stateId,
                timeZone: data.company.timeZone,
                logo: files?.companyLogo?.[0] ? files.companyLogo[0].filename : null
            }, t)

            await CompanyWeekStartRepository.create({
                companyId: company.id,
                weekStartDay: data.company.weekStartDay,
                effectiveFrom: todayInTimeZone(data.company.timeZone)
            }, t)

            const owner = await OwnerRepository.create({
                companyId: company.id,
                fullName: data.owner.fullName,
                email: data.owner.email,
                phone: data.owner.phone,
                avatar: files?.ownerAvatar?.[0] ? files.ownerAvatar[0].filename : null,
                password: await hashPassword(data.owner.password),
                privacyNoticeId,
                privacyAcceptedAt: now,
                termsOfServiceId,
                termsAcceptedAt: now
            }, t)

            invitation.usedAt = now
            invitation.companyId = company.id
            await invitation.save({ transaction: t })

            const token = await OwnerTokenService.issueToken(owner.id, OwnerTokenType.EMAIL_VERIFICATION, EMAIL_VERIFICATION_HOURS, t)

            await t.commit()

            emailVerificationData = {
                email: owner.email,
                fullName: owner.fullName,
                token: token
            }
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files);
            if (error instanceof UniqueConstraintError) {
                throw new HttpError(409, "El RFC o el correo ya están registrados")
            }
            throw error
        }

        try {
            await AuthEmail.sendOwnerVerificationEmail(emailVerificationData, EMAIL_VERIFICATION_HOURS)
        } catch (error) {
            console.error("No se pudo enviar el correo de verificación", error)
        }
    }

    static async verifyOwnerEmail(ownerToken: OwnerToken) {
        const t = await db.transaction()

        try {
            const affectedRows = await OwnerTokenRepository.markAsUsed(ownerToken.id, t)

            if (affectedRows === 0) {
                await t.commit()
                return false
            }

            await OwnerRepository.markAsVerified(ownerToken.ownerId, t)

            await t.commit()
            return true
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async confirmOwnerEmailChange(ownerToken: OwnerToken) {
        const t = await db.transaction()

        let notice: { fullName: string, oldEmail: string, newEmail: string } | null = null

        try {
            const affectedRows = await OwnerTokenRepository.markAsUsed(ownerToken.id, t)

            if (affectedRows === 0) throw new HttpError(400, "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil.")

            const owner = await OwnerRepository.findByIdForUpdate(ownerToken.ownerId, t)

            if (!owner || !owner.pendingEmail) throw new HttpError(400, "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil.")

            const ownerWithEmail = await OwnerRepository.findByEmail(owner.pendingEmail, t)

            if (ownerWithEmail) {
                owner.pendingEmail = null
                await owner.save({ transaction: t })
            } else {
                notice = { fullName: owner.fullName, oldEmail: owner.email, newEmail: owner.pendingEmail }

                owner.email = owner.pendingEmail
                owner.pendingEmail = null
                owner.tokenVersion = owner.tokenVersion + 1
                await owner.save({ transaction: t })
            }

            await t.commit()
        } catch (error) {
            await t.rollback()
            if (error instanceof UniqueConstraintError) throw new HttpError(409, "Ya existe una cuenta con este correo")
            throw error
        }

        if (!notice) throw new HttpError(409, "Ya existe una cuenta con este correo")

        try {
            await AuthEmail.sendOwnerEmailChangedNotice({ fullName: notice.fullName, email: notice.oldEmail }, notice.newEmail)
        } catch (error) {
            console.error("No se pudo enviar el aviso de cambio de correo", error)
        }
    }

    static async resendOwnerVerifyEmail(data: TResendVerifyEmailDto) {
        const owner = await OwnerRepository.findByEmail(data.email)

        if (!owner || owner.isVerified) return

        await AuthService.sendVerificationEmailIfAllowed(owner)
    }

    // --- Datos de la sesión ---

    static async meAdmin(adminId: number) {
        const admin = await AdminRepository.getMeQuery(adminId)
        if (!admin) throw new HttpError(401, "Sesión no válida")
        return admin
    }

    static async meOwner(session: TOwnerSessionQuery) {
        const [owner, pendingLegal] = await Promise.all([
            OwnerRepository.getMeQuery(session.id),
            LegalService.ownerHasPendingLegal(session)
        ])
        if (!owner) throw new HttpError(401, "Sesión no válida")

        const service = await ServicePeriodService.getCompanyServiceStatus(owner.company)
        const { id, timeZone, ...company } = owner.company

        return { ...owner, company: { ...company, service }, pendingLegal }
    }

    static async meWorker(session: TWorkerSessionQuery) {
        const [worker, pendingLegal] = await Promise.all([
            WorkerRepository.getMeQuery(session.id),
            LegalService.workerHasPendingLegal(session)
        ])
        if (!worker) throw new HttpError(401, "Sesión no válida")

        const service = await ServicePeriodService.getCompanyServiceStatus(worker.company)
        const { id, timeZone, ...company } = worker.company

        // El trabajador solo necesita saber si puede marcar: sin fechas del cobro
        return { ...worker, company: { ...company, serviceStatus: service?.status ?? null }, pendingLegal }
    }

    static async loginOwner(data: TLoginDto) {
        const owner = await OwnerRepository.findByEmail(data.email)

        const isPasswordCorrect = owner ? await checkPassword(data.password, owner.password) : false

        if (!owner || !isPasswordCorrect) {
            throw new HttpError(401, "Correo o contraseña incorrectos")
        }

        if (!owner.isActive) {
            throw new HttpError(403, "Tu cuenta está desactivada")
        }

        if (!owner.isVerified) {
            await AuthService.sendVerificationEmailIfAllowed(owner)

            throw new HttpError(403, "Debes confirmar tu correo antes de iniciar sesión. Te enviamos un enlace nuevo.", ErrorCode.EMAIL_NOT_VERIFIED)
        }

        owner.lastAccessAt = new Date()
        await owner.save()

        const payload: TUserPayload = {
            id: owner.id,
            type: AccountType.OWNER,
            tokenVersion: owner.tokenVersion
        }

        return generateJWT(payload)
    }

    static async forgotOwnerPassword(data: TForgotPasswordDto) {
        const owner = await OwnerRepository.findByEmail(data.email)

        if (!owner || !owner.isActive) return

        if (await OwnerTokenService.isCooldownActive(owner.id, OwnerTokenType.PASSWORD_RESET)) return

        const token = await OwnerTokenService.issueToken(owner.id, OwnerTokenType.PASSWORD_RESET, PASSWORD_RESET_HOURS)

        try {
            await AuthEmail.sendOwnerPasswordResetEmail({ fullName: owner.fullName, email: owner.email, token }, PASSWORD_RESET_HOURS)
        } catch (error) {
            console.error("No se pudo enviar el correo para restablecer la contraseña", error)
        }
    }

    static async resetOwnerPassword(ownerToken: OwnerToken, data: TResetPasswordDto) {
        const t = await db.transaction()

        try {
            const affectedRows = await OwnerTokenRepository.markAsUsed(ownerToken.id, t)

            if (affectedRows === 0) {
                throw new HttpError(400, "El enlace para restablecer tu contraseña no es válido o ya expiró")
            }

            await OwnerRepository.resetPassword(ownerToken.ownerId, await hashPassword(data.password), t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    // --- Trabajador ---

    static async loginWorker(data: TWorkerLoginDto) {
        const worker = await WorkerRepository.findByUsername(data.username)

        if (worker && !worker.password) {
            throw new HttpError(403, "Tu cuenta aún no está activada. Pídele a tu patrón tu enlace de activación.")
        }

        const isPasswordCorrect = worker?.password ? await checkPassword(data.password, worker.password) : false

        if (!worker || !isPasswordCorrect) {
            throw new HttpError(401, "Usuario o contraseña incorrectos")
        }

        if (!worker.isActive) {
            throw new HttpError(403, "Tu cuenta está desactivada. Habla con tu patrón.")
        }

        worker.lastAccessAt = new Date()
        await worker.save()

        const payload: TUserPayload = {
            id: worker.id,
            type: AccountType.WORKER,
            tokenVersion: worker.tokenVersion
        }

        return generateJWT(payload)
    }

    static async activateWorker(workerToken: WorkerToken, worker: Worker, data: TActivateWorkerDto) {
        const passwordHash = await hashPassword(data.password)

        const t = await db.transaction()

        try {
            const affectedRows = await WorkerTokenRepository.markAsUsed(workerToken.id, t)

            if (affectedRows === 0) {
                throw new HttpError(400, "El enlace de activación no es válido o ya venció. Pídele uno nuevo a tu patrón.")
            }

            const privacyNoticeId = await LegalService.getCurrentPrivacyNoticeId(LegalAudience.WORKER)

            worker.password = passwordHash
            worker.privacyNoticeId = privacyNoticeId
            worker.privacyAcceptedAt = new Date()
            worker.activatedAt = worker.activatedAt ?? new Date()
            await worker.save({ transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    private static async sendNewVerificationEmail(owner: Pick<Owner, 'id' | 'fullName' | 'email'>) {
        const token = await OwnerTokenService.issueToken(owner.id, OwnerTokenType.EMAIL_VERIFICATION, EMAIL_VERIFICATION_HOURS)

        try {
            await AuthEmail.sendOwnerVerificationEmail({ fullName: owner.fullName, email: owner.email, token }, EMAIL_VERIFICATION_HOURS)
        } catch (error) {
            console.error("No se pudo enviar el correo de verificación", error)
        }
    }

    private static async sendVerificationEmailIfAllowed(owner: Pick<Owner, 'id' | 'fullName' | 'email'>) {
        if (await OwnerTokenService.isCooldownActive(owner.id, OwnerTokenType.EMAIL_VERIFICATION)) return

        await AuthService.sendNewVerificationEmail(owner)
    }
}
