import { Router } from "express"
import { authOwner } from "../../middleware/auth"
import { ownerLegalAccepted } from "../../middleware/legal"
import { companyAccess } from "../../middleware/company/company"
import { serviceActive } from "../../middleware/company/servicePeriod"
import { handleInputErrors } from "../../middleware/reqValidation"
import { validateApproveCorrectionInput, validateCorrectionExistsForOwner, validateCorrectionIdParam, validateGetCorrectionsQueryParams, validateRejectCorrectionInput } from "../../middleware/workday/correction"
import { CorrectionController } from "../../controllers/workday/Correction.controller"

const router: Router = Router()

router.use(authOwner, ownerLegalAccepted, companyAccess)

router.get('/',
    validateGetCorrectionsQueryParams,
    handleInputErrors,
    CorrectionController.getCorrectionsForOwner
)

router.get('/pending-count',
    CorrectionController.getPendingCountForOwner
)

router.patch('/:correctionId/approve',
    serviceActive,
    validateCorrectionIdParam,
    validateApproveCorrectionInput,
    handleInputErrors,
    validateCorrectionExistsForOwner,
    CorrectionController.approveCorrection
)

router.patch('/:correctionId/reject',
    serviceActive,
    validateCorrectionIdParam,
    validateRejectCorrectionInput,
    handleInputErrors,
    validateCorrectionExistsForOwner,
    CorrectionController.rejectCorrection
)

export default router
