import { Router } from "express"
import { authOwner } from "../middleware/auth"
import { ownerLegalAccepted } from "../middleware/legal"
import { companyAccess, companyNotSuspended, loadOwnerCompany, validateSubmitCompanyInput, validateUpdateCompanyInput } from "../middleware/company/company"
import { serviceActive, validateOwnerPlanQuoteInput } from "../middleware/company/servicePeriod"
import { ServicePeriodController } from "../controllers/company/ServicePeriod.controller"
import { quoteLimiter } from "../config/limiter"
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

// Sin companyAccess: con la prueba bloqueada también ve su plan para saber cuánto pagar
router.get('/plan',
    loadOwnerCompany,
    companyNotSuspended,
    CompanyController.getCompanyPlan
)

// Sin aprobación ni servicio vigente: cotiza antes de contratar, con el descuento de fundadora real
router.post('/plan/quote',
    quoteLimiter,
    validateOwnerPlanQuoteInput,
    handleInputErrors,
    loadOwnerCompany,
    companyNotSuspended,
    ServicePeriodController.quoteCompanyPlan
)

router.get('/legal-warnings',
    companyAccess,
    LegalController.getLegalWarnings
)

router.get('/audit-logs',
    companyAccess,
    validateGetAuditLogsForOwnerQueryParams,
    handleInputErrors,
    AuditLogController.getAuditLogsForOwner
)

router.patch('/',
    companyAccess,
    serviceActive,
    validateUpdateCompanyInput,
    handleInputErrors,
    validateCatalogCompany,
    CompanyController.updateCompanyInfo
)

router.patch('/week-start',
    companyAccess,
    serviceActive,
    validateUpdateWeekStartInput,
    handleInputErrors,
    CompanyWeekStartController.updateWeekStart
)

// Activar la cuenta o reenviarla tras un rechazo; también con la prueba bloqueada
router.patch('/submit',
    loadOwnerCompany,
    companyNotSuspended,
    validateSubmitCompanyInput,
    handleInputErrors,
    validateCatalogCompany,
    CompanyController.submitCompany
)

router.patch('/logo',
    companyAccess,
    serviceActive,
    companyLogoUploads.fields([{ name: "companyLogo", maxCount: 1 }]),
    validateImagesFormat,
    converToWebP,
    CompanyController.updateCompanyLogo
)

router.delete('/logo',
    companyAccess,
    serviceActive,
    CompanyController.deleteCompanyLogo
)

export default router
