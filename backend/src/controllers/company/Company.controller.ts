import type { NextFunction, Request, Response } from "express"
import { TApproveCompanyDto, TGetCompaniesQueryParams, TRejectCompanyDto, TResubmitCompanyDto, TSuspendCompanyDto, TUpdateCompanyDto, TUpdateCompanyLegalNameDto } from "../../types/company/company.dtos";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";
import { TMulterFiles } from "../../types/multer.types";
import { TRequestWithAdmin } from "../../types/express/user/admin/admin";
import { CompanyService } from "../../services/company/Company.service";
import { TRequestWithCompany } from "../../types/express/company/company";

export class CompanyController {

    static getCompanies = async (req: Request<{}, {}, {}, TGetCompaniesQueryParams>, res: Response, next: NextFunction) => {
        const limit = 10
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined
        const { status, serviceStatus } = req.query
        const search = req.query.search || undefined

        try {
            const data = await CompanyService.getCompanies(limit, cursor, status, serviceStatus, search)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCompanyForAdmin = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        const companyId = req.company.id

        try {
            const data = await CompanyService.getCompanyForAdmin(companyId)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static approveCompany = async (req: TRequestWithCompany<{}, {}, TApproveCompanyDto> & TRequestWithAdmin<{}, {}, TApproveCompanyDto>, res: Response, next: NextFunction) => {
        try {
            await CompanyService.approveCompany(req.company, req.body, req.admin.id)

            return res.status(200).json({
                status: "success",
                message: "Empresa aprobada"
            });
        } catch (error) {
            next(error)
        }
    }

    static rejectCompany = async (req: TRequestWithCompany<{}, {}, TRejectCompanyDto> & TRequestWithAdmin<{}, {}, TRejectCompanyDto>, res: Response, next: NextFunction) => {
        try {
            await CompanyService.rejectCompany(req.company, req.body, req.admin.id)

            return res.status(200).json({
                status: "success",
                message: "Empresa rechazada"
            });
        } catch (error) {
            next(error)
        }
    }

    static suspendCompany = async (req: TRequestWithCompany<{}, {}, TSuspendCompanyDto> & TRequestWithAdmin<{}, {}, TSuspendCompanyDto>, res: Response, next: NextFunction) => {
        try {
            await CompanyService.suspendCompany(req.company, req.body, req.admin.id)

            return res.status(200).json({
                status: "success",
                message: "Empresa suspendida. Se cerraron las sesiones del dueño y de sus trabajadores."
            });
        } catch (error) {
            next(error)
        }
    }

    static reactivateCompany = async (req: TRequestWithCompany & TRequestWithAdmin, res: Response, next: NextFunction) => {
        try {
            await CompanyService.reactivateCompany(req.company, req.admin.id)

            return res.status(200).json({
                status: "success",
                message: "Empresa reactivada"
            });
        } catch (error) {
            next(error)
        }
    }

    static updateCompanyLegalName = async (req: TRequestWithCompany<{}, {}, TUpdateCompanyLegalNameDto> & TRequestWithAdmin<{}, {}, TUpdateCompanyLegalNameDto>, res: Response, next: NextFunction) => {
        try {
            await CompanyService.updateCompanyLegalName(req.company, req.body, req.admin.id)

            return res.status(200).json({
                status: "success",
                message: "Razón social actualizada"
            });
        } catch (error) {
            next(error)
        }
    }

    // --- Dueño ---

    static getCompanyForOwner = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await CompanyService.getCompanyForOwner(req.company.id)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static updateCompanyInfo = async (req: TRequestWithCompany<{}, {}, TUpdateCompanyDto> & TRequestWithOwner<{}, {}, TUpdateCompanyDto>, res: Response, next: NextFunction) => {
        try {
            await CompanyService.updateCompanyInfo(req.company, req.body, req.owner.id)

            return res.status(200).json({ status: "success", message: "Datos actualizados" });
        } catch (error) {
            next(error)
        }
    }

    static getCompanyPlan = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await CompanyService.getCompanyPlan(req.company)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static resubmitCompany = async (req: TRequestWithCompany<{}, {}, TResubmitCompanyDto>, res: Response, next: NextFunction) => {
        try {
            await CompanyService.resubmitCompany(req.company, req.body)

            return res.status(200).json({
                status: "success",
                message: "Enviamos tu empresa a revisión. Te avisaremos por correo cuando quede aprobada."
            });
        } catch (error) {
            next(error)
        }
    }

    static updateCompanyLogo = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            await CompanyService.updateCompanyLogo(req.company, req.files as TMulterFiles | undefined)

            return res.status(200).json({
                status: "success",
                message: "Logo actualizado"
            });
        } catch (error) {
            next(error)
        }
    }

    static deleteCompanyLogo = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            await CompanyService.deleteCompanyLogo(req.company)

            return res.status(200).json({
                status: "success",
                message: "Logo eliminado"
            });
        } catch (error) {
            next(error)
        }
    }

}
