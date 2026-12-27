import type { NextFunction, Response } from "express"
import { WorkerService } from "../../../services/user/worker/Worker.service";
import { TCreateWorkerDto, TDeactivateWorkerDto, TGetWorkersQueryParams, TUpdateWorkerDto } from "../../../types/user/worker/worker.dtos";
import { TRequestWithOwner } from "../../../types/express/user/owner/owner";
import { TRequestWithServicePeriod } from "../../../types/express/company/servicePeriod";
import { TRequestWithTargetWorker } from "../../../types/express/user/worker/targetWorker";
import { TMulterFiles } from "../../../types/multer.types";
import { TRequestWithCompany } from "../../../types/express/company/company";
import { TRequestWithWorker } from "../../../types/express/user/worker/worker";

export class WorkerController {

    // --- Trabajador (su propia cuenta) ---

    static getWorkerProfile = async (req: TRequestWithWorker, res: Response, next: NextFunction) => {
        try {
            const data = await WorkerService.getWorkerProfile(req.worker.id)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    // --- Dueño ---

    static getWorkers = async (req: TRequestWithOwner<{}, {}, {}, TGetWorkersQueryParams>, res: Response, next: NextFunction) => {
        const limit = 10
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined
        const status = req.query.status
        const account = req.query.account
        const search = req.query.search || undefined

        try {
            const data = await WorkerService.getWorkers(req.owner.companyId, limit, cursor, status, account, search)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getWorker = async (req: TRequestWithTargetWorker & TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await WorkerService.getWorker(req.targetWorker.id, req.company)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static createWorker = async (req: TRequestWithCompany<{}, {}, TCreateWorkerDto> & TRequestWithServicePeriod<{}, {}, TCreateWorkerDto>, res: Response, next: NextFunction) => {
        try {
            const files = req.files as TMulterFiles | undefined

            const { token, warnings } = await WorkerService.createWorker(req.company, req.body, req.servicePeriod, files)

            return res.status(201).json({
                status: "success",
                message: "Trabajador dado de alta. Mándale su enlace de activación.",
                token,
                warnings
            });
        } catch (error) {
            next(error)
        }
    }

    static updateWorker = async (req: TRequestWithTargetWorker<{}, {}, TUpdateWorkerDto> & TRequestWithOwner<{}, {}, TUpdateWorkerDto> & TRequestWithCompany<{}, {}, TUpdateWorkerDto>, res: Response, next: NextFunction) => {
        try {
            const warnings = await WorkerService.updateWorker(req.targetWorker, req.body, req.owner.id, req.company.timeZone)

            return res.status(200).json({
                status: "success",
                message: "Datos del trabajador actualizados",
                warnings
            });
        } catch (error) {
            next(error)
        }
    }

    static updateWorkerAvatar = async (req: TRequestWithTargetWorker, res: Response, next: NextFunction) => {
        try {
            await WorkerService.updateWorkerAvatar(req.targetWorker, req.files as TMulterFiles | undefined)

            return res.status(200).json({
                status: "success",
                message: "Foto actualizada"
            });
        } catch (error) {
            next(error)
        }
    }

    static deleteWorkerAvatar = async (req: TRequestWithTargetWorker, res: Response, next: NextFunction) => {
        try {
            await WorkerService.deleteWorkerAvatar(req.targetWorker)

            return res.status(200).json({
                status: "success",
                message: "Foto eliminada"
            });
        } catch (error) {
            next(error)
        }
    }

    static deactivateWorker = async (req: TRequestWithTargetWorker<{}, {}, TDeactivateWorkerDto> & TRequestWithOwner<{}, {}, TDeactivateWorkerDto>, res: Response, next: NextFunction) => {
        try {
            await WorkerService.deactivateWorker(req.targetWorker, req.body, req.owner.id)

            return res.status(200).json({
                status: "success",
                message: "Trabajador dado de baja. Ya no puede iniciar sesión."
            });
        } catch (error) {
            next(error)
        }
    }

    static reactivateWorker = async (req: TRequestWithTargetWorker & TRequestWithOwner & TRequestWithServicePeriod, res: Response, next: NextFunction) => {
        try {
            const { hasAccess } = await WorkerService.reactivateWorker(req.targetWorker, req.servicePeriod, req.owner.id)

            return res.status(200).json({
                status: "success",
                message: hasAccess
                    ? "Trabajador reactivado. Puede volver a iniciar sesión con su contraseña."
                    : "Trabajador reactivado. Todavía no tiene acceso: genérale su enlace de activación."
            });
        } catch (error) {
            next(error)
        }
    }

    static resetWorkerAccess =async(req: TRequestWithTargetWorker & TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            const token = await WorkerService.resetWorkerAccess(req.targetWorker, req.owner.id)

            return res.status(201).json({
                status: "success",
                message: "Enlace generado. Mándaselo al trabajador; el anterior ya no sirve.",
                token
            });
        } catch (error) {
            next(error)
        }
    }

}
