import { Router } from "express"
import { handleInputErrors } from "../middleware/reqValidation"
import { validateAcceptLegalInput, validateGetPrivacyNoticeQuery } from "../middleware/legal"
import { authOwner, authWorker } from "../middleware/auth"
import { LegalController } from "../controllers/Legal.controller"

const router: Router = Router()

// Este router NUNCA lleva ownerLegalAccepted ni workerLegalAccepted: si no, nadie podría aceptar.
// Sin router.use: conviven rutas públicas, del dueño y del trabajador, cada una con su propio auth.

router.get('/privacy-notice',
    validateGetPrivacyNoticeQuery,
    handleInputErrors,
    LegalController.getCurrentPrivacyNotice
)

router.get('/terms',
    LegalController.getCurrentTermsOfService
)

router.post('/owner/accept',
    authOwner,
    validateAcceptLegalInput,
    handleInputErrors,
    LegalController.acceptOwnerLegal
)

router.get('/owner/acceptances',
    authOwner,
    LegalController.getOwnerAcceptances
)

router.post('/worker/accept',
    authWorker,
    validateAcceptLegalInput,
    handleInputErrors,
    LegalController.acceptWorkerLegal
)

router.get('/worker/acceptances',
    authWorker,
    LegalController.getWorkerAcceptances
)

export default router
