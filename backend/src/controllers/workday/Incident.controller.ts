import type { NextFunction, Response } from "express"
import { IncidentService } from "../../services/workday/Incident.service";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";
import { TRequestWithWorker } from "../../types/express/user/worker/worker";
import { TRequestWithIncident } from "../../types/express/workday/incident";
import { TCreateIncidentDto, TGetIncidentsQueryParams, TVoidIncidentDto } from "../../types/workday/incident/incident.dtos";

export class IncidentController {

    // --- Dueño ---

    static getIncidentsForOwner = async (req: TRequestWithTargetWorker<{}, {}, {}, TGetIncidentsQueryParams>, res: Response, next: NextFunction) => {
        try {
            const data = await IncidentService.getIncidentsForOwner(req.targetWorker.id, req.query)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static createIncident = async (req: TRequestWithTargetWorker<{}, {}, TCreateIncidentDto> & TRequestWithOwner<{}, {}, TCreateIncidentDto>, res: Response, next: NextFunction) => {
        try {
            const { warning } = await IncidentService.createIncident(req.targetWorker, req.body, req.owner.id)

            return res.status(201).json({
                status: "success",
                message: "Incidencia registrada",
                warning
            });
        } catch (error) {
            next(error)
        }
    }

    static voidIncident = async (req: TRequestWithIncident<{}, {}, TVoidIncidentDto> & TRequestWithOwner<{}, {}, TVoidIncidentDto>, res: Response, next: NextFunction) => {
        try {
            await IncidentService.voidIncident(req.incident, req.body.reason, req.owner.id)

            return res.status(200).json({
                status: "success",
                message: "Incidencia anulada"
            });
        } catch (error) {
            next(error)
        }
    }

    // --- Trabajador ---

    static getIncidentsForWorker = async (req: TRequestWithWorker<{}, {}, {}, TGetIncidentsQueryParams>, res: Response, next: NextFunction) => {
        try {
            const data = await IncidentService.getIncidentsForWorker(req.worker.id, req.query)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}
