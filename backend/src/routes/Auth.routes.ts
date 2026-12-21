import { Router } from "express"
import { accountLimiter, adminLoginLimiter, loginLimiter } from "../config/limiter"
import { IS_DEV } from "../config/env"
import { handleInputErrors, validateOptionalImagesFormat } from "../middleware/reqValidation"
import { validateLoginInput, validateRegisterAdminInput, validateRegisterOwnerInput, validateVerifyEmailInput, validateVerifyEmailToken, validateResendVerifyEmailInput, validateForgotPasswordInput, validateResetPasswordTokenInput, validateResetPasswordInput, validateResetPasswordToken, validateWorkerActivationTokenInput, validateActivateWorkerInput, validateWorkerActivationToken, validateWorkerLoginInput, validateConfirmEmailChangeInput, validateEmailChangeToken, validateAdminResetPasswordToken, validateAdminEmailChangeToken } from "../middleware/authValidation"
import { AuthController } from "../controllers/Auth.controller"
import { InvitationController } from "../controllers/company/Invitation.controller"
import { validateInvitationToken, validateInvitationTokenInput } from "../middleware/company/invitation"
import { validateCatalogCompany } from "../middleware/validateCatalog"
import { registerOwnerUploads } from "../middleware/uploads"
import { converToWebP } from "../middleware/convertToWebp"
import { authAdmin, authOwner, authWorker } from "../middleware/auth"

const router: Router = Router()

router.post('/logout', AuthController.logout)

// --- Admin ---

if (IS_DEV) {
    router.post('/admin/register',
        validateRegisterAdminInput,
        handleInputErrors,
        AuthController.registerAdmin
    )
}

router.post('/admin/login',
    adminLoginLimiter,
    validateLoginInput,
    handleInputErrors,
    AuthController.loginAdmin
)

router.get('/admin/me',
    authAdmin,
    AuthController.meAdmin
)

router.post('/admin/forgot-password',
    accountLimiter,
    validateForgotPasswordInput,
    handleInputErrors,
    AuthController.forgotAdminPassword
)

router.post('/admin/reset-password/check',
    accountLimiter,
    validateResetPasswordTokenInput,
    handleInputErrors,
    validateAdminResetPasswordToken,
    AuthController.checkResetPasswordToken
)

router.post('/admin/reset-password',
    accountLimiter,
    validateResetPasswordTokenInput,
    validateResetPasswordInput,
    handleInputErrors,
    validateAdminResetPasswordToken,
    AuthController.resetAdminPassword
)

router.post('/admin/confirm-email-change',
    accountLimiter,
    validateConfirmEmailChangeInput,
    handleInputErrors,
    validateAdminEmailChangeToken,
    AuthController.confirmAdminEmailChange
)


// --- Owner ---

router.post('/owner/invitation/check',
    accountLimiter,
    validateInvitationTokenInput,
    handleInputErrors,
    validateInvitationToken,
    InvitationController.checkInvitation
)

router.post('/owner/register',
    accountLimiter,
    registerOwnerUploads.fields([
        { name: "companyLogo", maxCount: 1 },
        { name: "ownerAvatar", maxCount: 1 }
    ]),
    validateOptionalImagesFormat,
    validateInvitationTokenInput,
    validateRegisterOwnerInput,
    handleInputErrors,
    validateCatalogCompany,
    validateInvitationToken,
    converToWebP,
    AuthController.registerOwner
)

router.post('/owner/verify-email',
    accountLimiter,
    validateVerifyEmailInput,
    handleInputErrors,
    validateVerifyEmailToken,
    AuthController.verifyOwnerEmail
)

router.post('/owner/resend-verify-email',
    accountLimiter,
    validateResendVerifyEmailInput,
    handleInputErrors,
    AuthController.resendOwnerVerifyEmail
)

router.post('/owner/login',
    loginLimiter,
    validateLoginInput,
    handleInputErrors,
    AuthController.loginOwner
)

router.get('/owner/me',
    authOwner,
    AuthController.meOwner
)

router.post('/owner/forgot-password',
    accountLimiter,
    validateForgotPasswordInput,
    handleInputErrors,
    AuthController.forgotOwnerPassword
)

router.post('/owner/reset-password/check',
    accountLimiter,
    validateResetPasswordTokenInput,
    handleInputErrors,
    validateResetPasswordToken,
    AuthController.checkResetPasswordToken
)

router.post('/owner/reset-password',
    accountLimiter,
    validateResetPasswordTokenInput,
    validateResetPasswordInput,
    handleInputErrors,
    validateResetPasswordToken,
    AuthController.resetOwnerPassword
)

router.post('/owner/confirm-email-change',
    accountLimiter,
    validateConfirmEmailChangeInput,
    handleInputErrors,
    validateEmailChangeToken,
    AuthController.confirmOwnerEmailChange
)


// --- Worker ---

router.post('/worker/login',
    loginLimiter,
    validateWorkerLoginInput,
    handleInputErrors,
    AuthController.loginWorker
)

router.get('/worker/me',
    authWorker,
    AuthController.meWorker
)

router.post('/worker/activation/check',
    accountLimiter,
    validateWorkerActivationTokenInput,
    handleInputErrors,
    validateWorkerActivationToken,
    AuthController.checkWorkerActivation
)

router.post('/worker/activate',
    accountLimiter,
    validateWorkerActivationTokenInput,
    validateActivateWorkerInput,
    handleInputErrors,
    validateWorkerActivationToken,
    AuthController.activateWorker
)

export default router
