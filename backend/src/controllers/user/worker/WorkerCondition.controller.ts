import type { NextFunction, Response } from "express"
import { WorkerConditionService } from "../../../services/user/worker/WorkerCondition.service";
import { TRequestWithTargetWorker } from "../../../types/express/user/worker/targetWorker";
import { TRequestWithCompany } from "../../../types/express/company/company";
import { TRequestWithOwner } from "../../../types/express/user/owner/owner";
import { TEndWorkerConditionDto, TWorkerConditionDto } from "../../../types/user/worker/workerCondition.dtos";

export class WorkerConditionController {

    static getWorkerConditions = async (req: TRequestWithTargetWorker & TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await WorkerConditionService.getWorkerConditions(req.targetWorker.id, req.company)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static createWorkerCondition = async (req: TRequestWithTargetWorker<{}, {}, TWorkerConditionDto> & TRequestWithOwner<{}, {}, TWorkerConditionDto>, res: Response, next: NextFunction) => {
        try {
            await WorkerConditionService.createWorkerCondition(req.targetWorker, req.body, req.owner.id)

            return res.status(201).json({
                status: "success",
                message: "Condición registrada"
            });
        } catch (error) {
            next(error)
        }
    }

    static endWorkerCondition = async (req: TRequestWithTargetWorker<{}, {}, TEndWorkerConditionDto> & TRequestWithCompany<{}, {}, TEndWorkerConditionDto> & TRequestWithOwner<{}, {}, TEndWorkerConditionDto>, res: Response, next: NextFunction) => {
        try {
            await WorkerConditionService.endWorkerCondition(req.targetWorker, req.body, req.company, req.owner.id)

            return res.status(200).json({
                status: "success",
                message: "Fecha de fin guardada"
            });
        } catch (error) {
            next(error)
        }
    }

    static updateCurrentWorkerCondition = async (req: TRequestWithTargetWorker<{}, {}, TWorkerConditionDto> & TRequestWithCompany<{}, {}, TWorkerConditionDto> & TRequestWithOwner<{}, {}, TWorkerConditionDto>, res: Response, next: NextFunction) => {
        try {
            await WorkerConditionService.updateCurrentWorkerCondition(req.targetWorker, req.body, req.company, req.owner.id)

            return res.status(200).json({
                status: "success",
                message: "Condición actualizada"
            });
        } catch (error) {
            next(error)
        }
    }

}
