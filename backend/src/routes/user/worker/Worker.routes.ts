import { Router } from "express"
import { authWorker } from "../../../middleware/auth"
import { workerLegalAccepted } from "../../../middleware/legal"
import { companyAccess } from "../../../middleware/company/company"
import { WorkerController } from "../../../controllers/user/worker/Worker.controller"
import { NotificationController } from "../../../controllers/Notification.controller"
import { validateGetNotificationsQueryParams, validateNotificationExistsForWorker, validateNotificationIdParam } from "../../../middleware/notification"
import { handleInputErrors } from "../../../middleware/reqValidation"

const router: Router = Router()

router.use(authWorker, workerLegalAccepted)

router.get('/',
    companyAccess,
    WorkerController.getWorkerProfile
)

// --- Notificaciones ---

router.get('/notifications',
    companyAccess,
    validateGetNotificationsQueryParams,
    handleInputErrors,
    NotificationController.getNotificationsForWorker
)

router.get('/notifications/unread-count',
    companyAccess,
    NotificationController.getUnreadCountForWorker
)

router.patch('/notifications/read-all',
    companyAccess,
    NotificationController.markAllAsReadForWorker
)

router.patch('/notifications/:notificationId/read',
    companyAccess,
    validateNotificationIdParam,
    handleInputErrors,
    validateNotificationExistsForWorker,
    NotificationController.markAsReadForWorker
)

export default router
