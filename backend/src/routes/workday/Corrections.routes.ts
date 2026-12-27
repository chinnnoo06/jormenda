import { Router } from "express"
import { authOwner } from "../../middleware/auth"
import { ownerLegalAccepted } from "../../middleware/legal"
import { companyApproved } from "../../middleware/company/company"
import { planActive } from "../../middleware/company/servicePeriod"
import { handleInputErrors } from "../../middleware/reqValidation"
import { validateApproveCorrectionInput, validateCorrectionExistsForOwner, validateCorrectionIdParam, validateGetCorrectionsQueryParams, validateRejectCorrectionInput } from "../../middleware/workday/correction"
import { CorrectionController } from "../../controllers/workday/Correction.controller"

const router: Router = Router()

router.use(authOwner, ownerLegalAccepted, companyApproved)

router.get('/',
    validateGetCorrectionsQueryParams,
    handleInputErrors,
    CorrectionController.getCorrectionsForOwner
)

router.get('/pending-count',
    CorrectionController.getPendingCountForOwner
)

router.patch('/:correctionId/approve',
    planActive,
    validateCorrectionIdParam,
    validateApproveCorrectionInput,
    handleInputErrors,
    validateCorrectionExistsForOwner,
    CorrectionController.approveCorrection
)

router.patch('/:correctionId/reject',
    planActive,
    validateCorrectionIdParam,
    validateRejectCorrectionInput,
    handleInputErrors,
    validateCorrectionExistsForOwner,
    CorrectionController.rejectCorrection
)

export default router
