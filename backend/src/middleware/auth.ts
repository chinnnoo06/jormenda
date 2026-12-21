import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'
import { HttpError } from "../utils/error";
import { ErrorCode } from "../types/enums/error.enums";
import { SESSION_COOKIE, verifyJWT } from "../utils/jwt";
import { AccountType } from "../types/enums/user/user.enums";
import { AdminRepository } from "../repositories/user/admin/Admin.repository";
import { OwnerRepository } from "../repositories/user/owner/Owner.repository";
import { WorkerRepository } from "../repositories/user/worker/Worker.repository";
import { TOwnerSessionQuery, TSessionQuery, TWorkerSessionQuery } from "../types/user/user.types";

declare global {
    namespace Express {
        interface Request {
            admin?: TSessionQuery
            owner?: TOwnerSessionQuery
            worker?: TWorkerSessionQuery
        }
    }
}

const getRequestToken = (req: Request): string | null => {
    if (req.cookies?.[SESSION_COOKIE]) return req.cookies[SESSION_COOKIE]

    const bearer = req.headers.authorization
    if (bearer?.startsWith("Bearer ")) return bearer.split(" ")[1]

    return null
}

export const authAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = getRequestToken(req)

        if (!token) throw new HttpError(401, "Inicia sesión para continuar")

        const decoded = verifyJWT(token, AccountType.ADMIN)

        if (decoded.type !== AccountType.ADMIN) throw new HttpError(401, "Sesión no válida")

        const admin = await AdminRepository.getSessionByIdQuery(decoded.id)

        if (!admin || admin.tokenVersion !== decoded.tokenVersion) {
            throw new HttpError(401, "Sesión no válida")
        }

        if (!admin.isActive) throw new HttpError(403, "Tu cuenta está desactivada", ErrorCode.ACCOUNT_DISABLED)

        req.admin = admin

        next()
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return next(new HttpError(401, "Sesión no válida"))
        }
        next(error)
    }
}

export const authOwner = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = getRequestToken(req)

        if (!token) throw new HttpError(401, "Inicia sesión para continuar")

        const decoded = verifyJWT(token, AccountType.OWNER)

        if (decoded.type !== AccountType.OWNER) throw new HttpError(401, "Sesión no válida")

        const owner = await OwnerRepository.getSessionByIdQuery(decoded.id)

        if (!owner || owner.tokenVersion !== decoded.tokenVersion) {
            throw new HttpError(401, "Sesión no válida")
        }

        if (!owner.isActive) throw new HttpError(403, "Tu cuenta está desactivada", ErrorCode.ACCOUNT_DISABLED)

        req.owner = owner

        next()
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return next(new HttpError(401, "Sesión no válida"))
        }
        next(error)
    }
}

export const authWorker = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = getRequestToken(req)

        if (!token) throw new HttpError(401, "Inicia sesión para continuar")

        const decoded = verifyJWT(token, AccountType.WORKER)

        if (decoded.type !== AccountType.WORKER) throw new HttpError(401, "Sesión no válida")

        const worker = await WorkerRepository.getSessionByIdQuery(decoded.id)

        if (!worker || worker.tokenVersion !== decoded.tokenVersion) {
            throw new HttpError(401, "Sesión no válida")
        }

        if (!worker.isActive) throw new HttpError(403, "Tu cuenta está desactivada. Habla con tu patrón.", ErrorCode.ACCOUNT_DISABLED)

        req.worker = worker

        next()
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return next(new HttpError(401, "Sesión no válida"))
        }
        next(error)
    }
}
