import type { NextFunction, Response } from "express"
import { CorrectionService } from "../../services/workday/Correction.service";
import { TRequestWithWorker } from "../../types/express/user/worker/worker";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TRequestWithCorrection } from "../../types/express/workday/correction";
import { TApproveCorrectionDto, TCreateCorrectionDto, TGetCorrectionsQueryParams, TRejectCorrectionDto, TRespondCorrectionDto } from "../../types/workday/correction/correction.dtos";

const CORRECTIONS_PAGE_SIZE = 20

export class CorrectionController {

    // --- Trabajador ---

    static createCorrectionRequest = async (req: TRequestWithWorker<{}, {}, TCreateCorrectionDto> & TRequestWithCompany<{}, {}, TCreateCorrectionDto>, res: Response, next: NextFunction) => {
        try {
            const { kind, timeRecordId, recordType, localDate, time, endTime, reasonId, note } = req.body

            const message = await CorrectionService.createCorrectionRequest(req.worker.id, req.company, { kind, timeRecordId, recordType, localDate, time, endTime, reasonId, note })

            return res.status(201).json({ status: "success", message });
        } catch (error) {
            next(error)
        }
    }

    static getCorrectionsForWorker = async (req: TRequestWithWorker<{}, {}, {}, TGetCorrectionsQueryParams>, res: Response, next: NextFunction) => {
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined

        try {
            const data = await CorrectionService.getCorrections({ workerId: req.worker.id, status: req.query.status, timeRecordId: req.query.timeRecordId }, CORRECTIONS_PAGE_SIZE, cursor)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static respondToCorrection = async (req: TRequestWithWorker<{ correctionId: string }, {}, TRespondCorrectionDto> & TRequestWithCorrection<{ correctionId: string }, {}, TRespondCorrectionDto>, res: Response, next: NextFunction) => {
        try {
            const { response, comment } = req.body

            const message = await CorrectionService.respondToCorrection(req.correction, req.worker.id, response, comment)

            return res.status(200).json({ status: "success", message });
        } catch (error) {
            next(error)
        }
    }

    // --- Dueño ---

    static getCorrectionsForOwner = async (req: TRequestWithOwner<{}, {}, {}, TGetCorrectionsQueryParams>, res: Response, next: NextFunction) => {
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined

        try {
            const data = await CorrectionService.getCorrections({ companyId: req.owner.companyId, status: req.query.status, timeRecordId: req.query.timeRecordId }, CORRECTIONS_PAGE_SIZE, cursor)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getPendingCountForOwner = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            const pendingCount = await CorrectionService.getPendingCount(req.owner.companyId)

            return res.status(200).json({ pendingCount });
        } catch (error) {
            next(error)
        }
    }

    static createOwnerCorrection = async (req: TRequestWithOwner<{}, {}, TCreateCorrectionDto> & TRequestWithTargetWorker<{}, {}, TCreateCorrectionDto> & TRequestWithCompany<{}, {}, TCreateCorrectionDto>, res: Response, next: NextFunction) => {
        try {
            const { kind, timeRecordId, recordType, localDate, time, endTime, reasonId, note } = req.body

            const message = await CorrectionService.createOwnerCorrection(req.owner.id, req.targetWorker, req.company, { kind, timeRecordId, recordType, localDate, time, endTime, reasonId, note })

            return res.status(201).json({ status: "success", message });
        } catch (error) {
            next(error)
        }
    }

    static approveCorrection = async (req: TRequestWithOwner<{ correctionId: string }, {}, TApproveCorrectionDto> & TRequestWithCorrection<{ correctionId: string }, {}, TApproveCorrectionDto> & TRequestWithCompany<{ correctionId: string }, {}, TApproveCorrectionDto>, res: Response, next: NextFunction) => {
        try {
            const message = await CorrectionService.approveCorrection(req.correction, req.owner.id, req.company, req.body.appliedTime || undefined, req.body.appliedEndTime || undefined)

            return res.status(200).json({ status: "success", message });
        } catch (error) {
            next(error)
        }
    }

    static rejectCorrection = async (req: TRequestWithOwner<{ correctionId: string }, {}, TRejectCorrectionDto> & TRequestWithCorrection<{ correctionId: string }, {}, TRejectCorrectionDto>, res: Response, next: NextFunction) => {
        try {
            await CorrectionService.rejectCorrection(req.correction, req.owner.id, req.body.reason)

            return res.status(200).json({ status: "success", message: "Solicitud rechazada" });
        } catch (error) {
            next(error)
        }
    }

}
