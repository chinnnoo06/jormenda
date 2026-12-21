import { Router } from "express"
import { authOwner } from "../../middleware/auth"
import { ownerLegalAccepted } from "../../middleware/legal"
import { companyApproved } from "../../middleware/company/company"
import { planActive } from "../../middleware/company/servicePeriod"
import { handleInputErrors, validateImagesFormat } from "../../middleware/reqValidation"
import { validateUpdateOwnerProfileInput } from "../../middleware/user/owner"
import { validateChangePasswordInput, validateRequestEmailChangeInput } from "../../middleware/user/user"
import { ownerAvatarUploads } from "../../middleware/uploads"
import { converToWebP } from "../../middleware/convertToWebp"
import { OwnerController } from "../../controllers/user/Owner.controller"
import { NotificationController } from "../../controllers/Notification.controller"
import { validateGetNotificationsQueryParams, validateNotificationExistsForOwner, validateNotificationIdParam } from "../../middleware/notification"

const router: Router = Router()

router.use(authOwner, ownerLegalAccepted)

router.get('/',
    OwnerController.getOwnerProfile
)

router.patch('/',
    companyApproved,
    planActive,
    validateUpdateOwnerProfileInput,
    handleInputErrors,
    OwnerController.updateOwnerProfile
)

router.patch('/avatar',
    companyApproved,
    planActive,
    ownerAvatarUploads.fields([{ name: "ownerAvatar", maxCount: 1 }]),
    validateImagesFormat,
    converToWebP,
    OwnerController.updateOwnerAvatar
)

router.delete('/avatar',
    companyApproved,
    planActive,
    OwnerController.deleteOwnerAvatar
)

router.patch('/password',
    companyApproved,
    planActive,
    validateChangePasswordInput,
    handleInputErrors,
    OwnerController.changeOwnerPassword
)

router.patch('/email',
    companyApproved,
    planActive,
    validateRequestEmailChangeInput,
    handleInputErrors,
    OwnerController.requestOwnerEmailChange
)

// --- Notificaciones (nivel 0: también con la empresa pendiente, rechazada o suspendida) ---

router.get('/notifications',
    validateGetNotificationsQueryParams,
    handleInputErrors,
    NotificationController.getNotificationsForOwner
)

router.get('/notifications/unread-count',
    NotificationController.getUnreadCountForOwner
)

router.patch('/notifications/read-all',
    NotificationController.markAllAsReadForOwner
)

router.patch('/notifications/:notificationId/read',
    validateNotificationIdParam,
    handleInputErrors,
    validateNotificationExistsForOwner,
    NotificationController.markAsReadForOwner
)

export default router
