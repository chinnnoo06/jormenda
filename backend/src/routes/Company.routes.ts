import { Router } from "express"
import { authOwner } from "../middleware/auth"
import { ownerLegalAccepted } from "../middleware/legal"
import { companyApproved, loadOwnerCompany, validateResubmitCompanyInput, validateUpdateCompanyInput } from "../middleware/company/company"
import { planActive } from "../middleware/company/servicePeriod"
import { handleInputErrors, validateImagesFormat } from "../middleware/reqValidation"
import { validateCatalogCompany } from "../middleware/validateCatalog"
import { companyLogoUploads } from "../middleware/uploads"
import { converToWebP } from "../middleware/convertToWebp"
import { CompanyController } from "../controllers/company/Company.controller"
import { validateGetAuditLogsForOwnerQueryParams } from "../middleware/auditLog"
import { AuditLogController } from "../controllers/AuditLog.controller"
import { validateUpdateWeekStartInput } from "../middleware/company/companyWeekStart"
import { CompanyWeekStartController } from "../controllers/company/CompanyWeekStart.controller"
import { LegalController } from "../controllers/Legal.controller"

const router: Router = Router()

router.use(authOwner, ownerLegalAccepted)

router.get('/',
    loadOwnerCompany,
    CompanyController.getCompanyForOwner
)

router.get('/plan',
    companyApproved,
    CompanyController.getCompanyPlan
)

router.get('/legal-warnings',
    companyApproved,
    LegalController.getLegalWarnings
)

router.get('/audit-logs',
    companyApproved,
    validateGetAuditLogsForOwnerQueryParams,
    handleInputErrors,
    AuditLogController.getAuditLogsForOwner
)

router.patch('/',
    companyApproved,
    planActive,
    validateUpdateCompanyInput,
    handleInputErrors,
    validateCatalogCompany,
    CompanyController.updateCompanyInfo
)

router.patch('/week-start',
    companyApproved,
    planActive,
    validateUpdateWeekStartInput,
    handleInputErrors,
    CompanyWeekStartController.updateWeekStart
)

router.patch('/resubmit',
    loadOwnerCompany,
    validateResubmitCompanyInput,
    handleInputErrors,
    validateCatalogCompany,
    CompanyController.resubmitCompany
)

router.patch('/logo',
    companyApproved,
    planActive,
    companyLogoUploads.fields([{ name: "companyLogo", maxCount: 1 }]),
    validateImagesFormat,
    converToWebP,
    CompanyController.updateCompanyLogo
)

router.delete('/logo',
    companyApproved,
    planActive,
    CompanyController.deleteCompanyLogo
)

export default router
