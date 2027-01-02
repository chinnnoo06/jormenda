import { Router } from "express"
import { authWorker } from "../../middleware/auth"
import { workerLegalAccepted } from "../../middleware/legal"
import { companyAccess } from "../../middleware/company/company"
import { serviceActive } from "../../middleware/company/servicePeriod"
import { handleInputErrors } from "../../middleware/reqValidation"
import { validateCreateTimeRecordInput, validateGetTimeRecordsQueryParams } from "../../middleware/workday/timeRecord"
import { TimeRecordController } from "../../controllers/workday/TimeRecord.controller"
import { validateGetWeekSummaryQueryParams } from "../../middleware/workday/dailySummary"
import { DailySummaryController } from "../../controllers/workday/DailySummary.controller"
import { validateCorrectionExistsForWorker, validateCorrectionIdParam, validateCreateCorrectionInput, validateGetCorrectionsQueryParams, validateRespondCorrectionInput } from "../../middleware/workday/correction"
import { CorrectionController } from "../../controllers/workday/Correction.controller"
import { validateGetMyReportQueryParams } from "../../middleware/workday/report"
import { ReportController } from "../../controllers/workday/Report.controller"
import { validateGetIncidentsQueryParams } from "../../middleware/workday/incident"
import { IncidentController } from "../../controllers/workday/Incident.controller"

const router: Router = Router()

router.use(authWorker, workerLegalAccepted, companyAccess)

router.get('/today',
    TimeRecordController.getToday
)

router.get('/records',
    validateGetTimeRecordsQueryParams,
    handleInputErrors,
    TimeRecordController.getRecordsForWorker
)

router.get('/summary',
    validateGetWeekSummaryQueryParams,
    handleInputErrors,
    DailySummaryController.getWeekSummaryForWorker
)

router.get('/report',
    validateGetMyReportQueryParams,
    handleInputErrors,
    ReportController.getWorkerReportForWorker
)

router.post('/records',
    serviceActive,
    validateCreateTimeRecordInput,
    handleInputErrors,
    TimeRecordController.createTimeRecord
)

router.get('/incidents',
    validateGetIncidentsQueryParams,
    handleInputErrors,
    IncidentController.getIncidentsForWorker
)

// --- Correcciones ---

router.get('/corrections',
    validateGetCorrectionsQueryParams,
    handleInputErrors,
    CorrectionController.getCorrectionsForWorker
)

router.post('/corrections',
    serviceActive,
    validateCreateCorrectionInput,
    handleInputErrors,
    CorrectionController.createCorrectionRequest
)

router.post('/corrections/:correctionId/response',
    serviceActive,
    validateCorrectionIdParam,
    validateRespondCorrectionInput,
    handleInputErrors,
    validateCorrectionExistsForWorker,
    CorrectionController.respondToCorrection
)

export default router
