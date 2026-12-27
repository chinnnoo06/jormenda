import { Router } from "express"
import { handleInputErrors } from "../../middleware/reqValidation"
import { validateCreateInvitationInput, validateGetInvitationsQueryParams, validateInvitationExists, validateInvitationIdParam } from "../../middleware/company/invitation"
import { InvitationController } from "../../controllers/company/Invitation.controller"
import { validateApproveCompanyInput, validateCompanyExists, validateCompanyIdParam, validateGetCompaniesQueryParams, validateRejectCompanyInput, validateSuspendCompanyInput, validateUpdateCompanyLegalNameInput } from "../../middleware/company/company"
import { CompanyController } from "../../controllers/company/Company.controller"
import { authAdmin } from "../../middleware/auth"
import { validateChangePasswordInput, validateRequestEmailChangeInput } from "../../middleware/user/user"
import { AdminController } from "../../controllers/user/Admin.controller"
import { validateCreateServicePeriodInput, validateServicePeriodExists, validateServicePeriodIdParam, validateUpdateServicePeriodNoteInput, validateVoidServicePeriodInput } from "../../middleware/company/servicePeriod"
import { ServicePeriodController } from "../../controllers/company/ServicePeriod.controller"
import { validateGetAuditLogsForAdminQueryParams } from "../../middleware/auditLog"
import { AuditLogController } from "../../controllers/AuditLog.controller"

const router: Router = Router()

router.use(authAdmin)

router.get('/account',
    AdminController.getAdminProfile
)

router.patch('/account/email',
    validateRequestEmailChangeInput,
    handleInputErrors,
    AdminController.requestAdminEmailChange
)

router.patch('/account/password',
    validateChangePasswordInput,
    handleInputErrors,
    AdminController.changeAdminPassword
)

router.get('/invitations',
    validateGetInvitationsQueryParams,
    handleInputErrors,
    InvitationController.getInvitations
)

router.post('/invitations',
    validateCreateInvitationInput,
    handleInputErrors,
    InvitationController.createInvitation
)

router.patch('/invitations/:invitationId/revoke',
    validateInvitationIdParam,
    handleInputErrors,
    validateInvitationExists,
    InvitationController.revokeInvitation
)

router.get('/companies',
    validateGetCompaniesQueryParams,
    handleInputErrors,
    CompanyController.getCompanies
)

router.get('/companies/:companyId',
    validateCompanyIdParam,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.getCompanyForAdmin
)

router.get('/companies/:companyId/audit-logs',
    validateCompanyIdParam,
    validateGetAuditLogsForAdminQueryParams,
    handleInputErrors,
    validateCompanyExists,
    AuditLogController.getAuditLogsForAdmin
)

router.patch('/companies/:companyId/approve',
    validateCompanyIdParam,
    validateApproveCompanyInput,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.approveCompany
)

router.patch('/companies/:companyId/reject',
    validateCompanyIdParam,
    validateRejectCompanyInput,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.rejectCompany
)

router.patch('/companies/:companyId/suspend',
    validateCompanyIdParam,
    validateSuspendCompanyInput,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.suspendCompany
)

router.patch('/companies/:companyId/reactivate',
    validateCompanyIdParam,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.reactivateCompany
)

router.patch('/companies/:companyId/legal-name',
    validateCompanyIdParam,
    validateUpdateCompanyLegalNameInput,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.updateCompanyLegalName
)

router.post('/companies/:companyId/service-periods',
    validateCompanyIdParam,
    validateCreateServicePeriodInput,
    handleInputErrors,
    validateCompanyExists,
    ServicePeriodController.createServicePeriod
)

router.patch('/companies/:companyId/service-periods/:servicePeriodId/void',
    validateCompanyIdParam,
    validateServicePeriodIdParam,
    validateVoidServicePeriodInput,
    handleInputErrors,
    validateCompanyExists,
    validateServicePeriodExists,
    ServicePeriodController.voidServicePeriod
)

router.patch('/companies/:companyId/service-periods/:servicePeriodId/note',
    validateCompanyIdParam,
    validateServicePeriodIdParam,
    validateUpdateServicePeriodNoteInput,
    handleInputErrors,
    validateCompanyExists,
    validateServicePeriodExists,
    ServicePeriodController.updateServicePeriodNote
)

export default router
