import path from "path";
import db from "../../../config/db";
import { OwnerRepository } from "../../../repositories/user/owner/Owner.repository";
import Owner from "../../../models/user/owner/Owner";
import { TUpdateOwnerProfileDto } from "../../../types/user/owner/owner.dtos";
import { TChangePasswordDto, TRequestEmailChangeDto } from "../../../types/user/user.dtos";
import { OwnerTokenService } from "./OwnerToken.service";
import { AuthEmail } from "../../../emails/AuthEmail";
import { OwnerTokenType } from "../../../types/enums/user/owner.enums";
import { TEmailTokenData } from "../../../types/email.type";
import { TUserPayload } from "../../../types/user/user.types";
import { AccountType } from "../../../types/enums/user/user.enums";
import { checkPassword, hashPassword } from "../../../utils/password";
import { generateJWT } from "../../../utils/jwt";
import { TMulterFiles } from "../../../types/multer.types";
import { UPLOADS_PATH } from "../../../config/env";
import { OWNER_AVATAR_FOLDER } from "../../../middleware/uploads";
import { deleteFilesByName, deleteSingleUploadedFile } from "../../../utils/deleteFiles";
import { HttpError } from "../../../utils/error";

const OWNER_AVATAR_DIR = path.resolve(UPLOADS_PATH, OWNER_AVATAR_FOLDER)
const EMAIL_CHANGE_HOURS = 24

export class OwnerService {

    static async getOwnerProfile(ownerId: Owner['id']) {
        const owner = await OwnerRepository.getOwnerProfileQuery(ownerId)

        if (!owner) throw new HttpError(404, "Cuenta no encontrada")

        return owner
    }

    static async updateOwnerProfile(ownerId: Owner['id'], data: TUpdateOwnerProfileDto) {
        const owner = await OwnerRepository.findById(ownerId)

        if (!owner) throw new HttpError(404, "Cuenta no encontrada")

        owner.fullName = data.fullName
        owner.phone = data.phone
        await owner.save()
    }

    static async updateOwnerAvatar(ownerId: Owner['id'], files?: TMulterFiles) {
        const file = files?.ownerAvatar?.[0]

        if (!file) throw new HttpError(400, "La foto es obligatoria")

        let oldAvatar: string | null

        try {
            const owner = await OwnerRepository.findById(ownerId)

            if (!owner) throw new HttpError(404, "Cuenta no encontrada")

            oldAvatar = owner.avatar
            owner.avatar = file.filename
            await owner.save()
        } catch (error) {
            deleteSingleUploadedFile(file)
            throw error
        }

        if (oldAvatar) deleteFilesByName(OWNER_AVATAR_DIR, [oldAvatar])
    }

    static async deleteOwnerAvatar(ownerId: Owner['id']) {
        const owner = await OwnerRepository.findById(ownerId)

        if (!owner) throw new HttpError(404, "Cuenta no encontrada")

        const oldAvatar = owner.avatar

        if (!oldAvatar) return

        owner.avatar = null
        await owner.save()

        deleteFilesByName(OWNER_AVATAR_DIR, [oldAvatar])
    }

    static async changeOwnerPassword(ownerId: Owner['id'], data: TChangePasswordDto) {
        if (data.password === data.currentPassword) {
            throw new HttpError(400, "La contraseña nueva debe ser distinta de la actual")
        }

        const passwordHash = await hashPassword(data.password)

        const t = await db.transaction()

        let tokenVersion: number

        try {
            const owner = await OwnerRepository.findByIdForUpdate(ownerId, t)

            if (!owner) throw new HttpError(404, "Cuenta no encontrada")

            const isPasswordCorrect = await checkPassword(data.currentPassword, owner.password)

            if (!isPasswordCorrect) throw new HttpError(400, "La contraseña actual es incorrecta")

            owner.password = passwordHash
            owner.tokenVersion = owner.tokenVersion + 1
            await owner.save({ transaction: t })

            tokenVersion = owner.tokenVersion

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }

        const payload: TUserPayload = {
            id: ownerId,
            type: AccountType.OWNER,
            tokenVersion
        }

        return generateJWT(payload)
    }

    static async requestOwnerEmailChange(ownerId: Owner['id'], data: TRequestEmailChangeDto) {
        const t = await db.transaction()

        let emailData: TEmailTokenData

        try {
            const owner = await OwnerRepository.findByIdForUpdate(ownerId, t)

            if (!owner) throw new HttpError(404, "Cuenta no encontrada")

            if (data.email === owner.email) throw new HttpError(400, "El correo nuevo es igual al actual")

            const isPasswordCorrect = await checkPassword(data.currentPassword, owner.password)

            if (!isPasswordCorrect) throw new HttpError(400, "La contraseña actual es incorrecta")

            // Después de la contraseña: sin ella no se puede averiguar qué correos tienen cuenta
            const ownerWithEmail = await OwnerRepository.findByEmail(data.email, t)

            if (ownerWithEmail) throw new HttpError(409, "Ya existe una cuenta con este correo")

            if (await OwnerTokenService.isCooldownActive(owner.id, OwnerTokenType.EMAIL_CHANGE)) {
                throw new HttpError(429, "Espera un minuto antes de pedir otro enlace")
            }

            owner.pendingEmail = data.email
            await owner.save({ transaction: t })

            const token = await OwnerTokenService.issueToken(owner.id, OwnerTokenType.EMAIL_CHANGE, EMAIL_CHANGE_HOURS, t)

            emailData = { fullName: owner.fullName, email: data.email, token }

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }

        try {
            await AuthEmail.sendOwnerEmailChangeEmail(emailData, EMAIL_CHANGE_HOURS)
        } catch (error) {
            console.error("No se pudo enviar el correo para confirmar el cambio de correo", error)
        }
    }

}
