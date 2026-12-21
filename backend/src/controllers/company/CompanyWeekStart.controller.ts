import type { NextFunction, Response } from "express"
import { CompanyWeekStartService } from "../../services/company/CompanyWeekStart.service";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";
import { TUpdateWeekStartDto } from "../../types/company/companyWeekStart/companyWeekStart.dtos";

export class CompanyWeekStartController {

    // --- Dueño ---

    static updateWeekStart = async (req: TRequestWithCompany<{}, {}, TUpdateWeekStartDto> & TRequestWithOwner<{}, {}, TUpdateWeekStartDto>, res: Response, next: NextFunction) => {
        try {
            const data = await CompanyWeekStartService.updateWeekStart(req.company, req.body.weekStartDay, req.owner.id)

            return res.status(200).json({ status: "success", ...data })
        } catch (error) {
            next(error)
        }
    }
}
