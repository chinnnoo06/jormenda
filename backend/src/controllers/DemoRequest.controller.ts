import type { NextFunction, Request, Response } from "express"
import { DemoRequestService } from "../services/DemoRequest.service"
import { TCreateDemoRequestDto, TGetDemoRequestsQueryParams, TViewDemoDto } from "../types/demoRequest.dtos"
import { TRequestWithDemoRequest } from "../types/express/demoRequest"

export class DemoRequestController {

    // --- Público ---

    static createDemoRequest = async (req: Request<{}, {}, TCreateDemoRequestDto>, res: Response, next: NextFunction) => {
        try {
            await DemoRequestService.createDemoRequest(req.body)

            return res.status(201).json({
                status: "success",
                message: "Te enviamos la demo a tu correo. Revisa también la carpeta de spam."
            });
        } catch (error) {
            next(error)
        }
    }

    static viewDemo = async (req: TRequestWithDemoRequest<{}, {}, TViewDemoDto>, res: Response, next: NextFunction) => {
        try {
            const data = await DemoRequestService.viewDemo(req.demoRequest)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    // --- Admin ---

    static getDemoRequests = async (req: Request<{}, {}, {}, TGetDemoRequestsQueryParams>, res: Response, next: NextFunction) => {
        const limit = 10
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined
        const search = req.query.search || undefined

        try {
            const data = await DemoRequestService.getDemoRequests(limit, cursor, search)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}
