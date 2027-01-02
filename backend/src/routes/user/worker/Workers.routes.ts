import { Router } from "express"
import { authOwner } from "../../../middleware/auth"
import { ownerLegalAccepted } from "../../../middleware/legal"
import { companyAccess } from "../../../middleware/company/company"
import { serviceActive } from "../../../middleware/company/servicePeriod"
import { handleInputErrors, validateImagesFormat, validateOptionalImagesFormat } from "../../../middleware/reqValidation"
import { workerAvatarUploads } from "../../../middleware/uploads"
import { converToWebP } from "../../../middleware/convertToWebp"
import { validateCreateWorkerInput, validateDeactivateWorkerInput, validateGetWorkersQueryParams, validateUpdateWorkerInput, validateWorkerExists, validateWorkerIdParam } from "../../../middleware/user/worker/worker"
import { WorkerController } from "../../../controllers/user/worker/Worker.controller"
import { validateEndWorkerConditionInput, validateWorkerConditionInput } from "../../../middleware/user/worker/workerCondition"
import { WorkerConditionController } from "../../../controllers/user/worker/WorkerCondition.controller"
import { validateGetTimeRecordsQueryParams, validateGetWorkersTodayQueryParams } from "../../../middleware/workday/timeRecord"
import { TimeRecordController } from "../../../controllers/workday/TimeRecord.controller"
import { validateGetWeekSummaryQueryParams } from "../../../middleware/workday/dailySummary"
import { DailySummaryController } from "../../../controllers/workday/DailySummary.controller"
import { validateCreateCorrectionInput } from "../../../middleware/workday/correction"
import { CorrectionController } from "../../../controllers/workday/Correction.controller"
import { WeeklySalaryController } from "../../../controllers/workday/WeeklySalary.controller"
import { validateGetWorkerReportQueryParams, validateGetWorkersReportQueryParams } from "../../../middleware/workday/report"
import { ReportController } from "../../../controllers/workday/Report.controller"
import { validateCreateIncidentInput, validateGetIncidentsQueryParams, validateIncidentExists, validateIncidentIdParam, validateVoidIncidentInput } from "../../../middleware/workday/incident"
import { IncidentController } from "../../../controllers/workday/Incident.controller"
import { validateGetWeeklyCloseQueryParams, validateGetWeeklyCloseWorkersQueryParams, validateUpsertWeeklySalariesInput, validateUpsertWeeklySalaryInput, validateWeekStartDateParam } from "../../../middleware/workday/weeklySalary"

const router: Router = Router()

router.use(authOwner, ownerLegalAccepted, companyAccess)

router.get('/',
    validateGetWorkersQueryParams,
    handleInputErrors,
    WorkerController.getWorkers
)

router.get('/today',
    validateGetWorkersTodayQueryParams,
    handleInputErrors,
    TimeRecordController.getWorkersToday
)

router.get('/today/counts',
    TimeRecordController.getWorkersTodayCounts
)

router.get('/today/warnings',
    TimeRecordController.getWorkersTodayWarnings
)

router.get('/week-hours',
    DailySummaryController.getTeamWeekHours
)

router.get('/weekly-close',
    validateGetWeeklyCloseQueryParams,
    handleInputErrors,
    WeeklySalaryController.getWeeklyClose
)

router.get('/weekly-close/workers',
    validateGetWeeklyCloseWorkersQueryParams,
    handleInputErrors,
    WeeklySalaryController.getWeeklyCloseWorkers
)

router.get('/report',
    validateGetWorkersReportQueryParams,
    handleInputErrors,
    ReportController.getWorkersReport
)

router.get('/:workerId',
    validateWorkerIdParam,
    handleInputErrors,
    validateWorkerExists,
    WorkerController.getWorker
)

router.post('/',
    serviceActive,
    workerAvatarUploads.fields([{ name: "workerAvatar", maxCount: 1 }]),
    validateOptionalImagesFormat,
    validateCreateWorkerInput,
    handleInputErrors,
    converToWebP,
    WorkerController.createWorker
)

router.patch('/:workerId',
    serviceActive,
    validateWorkerIdParam,
    validateUpdateWorkerInput,
    handleInputErrors,
    validateWorkerExists,
    WorkerController.updateWorker
)

router.patch('/:workerId/avatar',
    serviceActive,
    validateWorkerIdParam,
    handleInputErrors,
    validateWorkerExists,
    workerAvatarUploads.fields([{ name: "workerAvatar", maxCount: 1 }]),
    validateImagesFormat,
    converToWebP,
    WorkerController.updateWorkerAvatar
)

router.delete('/:workerId/avatar',
    serviceActive,
    validateWorkerIdParam,
    handleInputErrors,
    validateWorkerExists,
    WorkerController.deleteWorkerAvatar
)

// Sin serviceActive a propósito: con el servicio vencido el dueño debe poder bajar trabajadores para
// ajustarse a un plan menor antes de renovar (el admin no registra un plan con menos lugares que activos)
router.patch('/:workerId/deactivate',
    validateWorkerIdParam,
    validateDeactivateWorkerInput,
    handleInputErrors,
    validateWorkerExists,
    WorkerController.deactivateWorker
)

router.patch('/:workerId/reactivate',
    serviceActive,
    validateWorkerIdParam,
    handleInputErrors,
    validateWorkerExists,
    WorkerController.reactivateWorker
)

router.post('/:workerId/activation-link',
    serviceActive,
    validateWorkerIdParam,
    handleInputErrors,
    validateWorkerExists,
    WorkerController.resetWorkerAccess
)

// --- Condiciones ---

router.get('/:workerId/conditions',
    validateWorkerIdParam,
    handleInputErrors,
    validateWorkerExists,
    WorkerConditionController.getWorkerConditions
)

router.post('/:workerId/conditions',
    serviceActive,
    validateWorkerIdParam,
    validateWorkerConditionInput,
    handleInputErrors,
    validateWorkerExists,
    WorkerConditionController.createWorkerCondition
)

router.patch('/:workerId/conditions/end',
    serviceActive,
    validateWorkerIdParam,
    validateEndWorkerConditionInput,
    handleInputErrors,
    validateWorkerExists,
    WorkerConditionController.endWorkerCondition
)

router.patch('/:workerId/conditions/current',
    serviceActive,
    validateWorkerIdParam,
    validateWorkerConditionInput,
    handleInputErrors,
    validateWorkerExists,
    WorkerConditionController.updateCurrentWorkerCondition
)

// --- Jornada ---

router.get('/:workerId/records',
    validateWorkerIdParam,
    validateGetTimeRecordsQueryParams,
    handleInputErrors,
    validateWorkerExists,
    TimeRecordController.getRecordsForOwner
)

router.get('/:workerId/summary',
    validateWorkerIdParam,
    validateGetWeekSummaryQueryParams,
    handleInputErrors,
    validateWorkerExists,
    DailySummaryController.getWeekSummaryForOwner
)

router.get('/:workerId/report',
    validateWorkerIdParam,
    validateGetWorkerReportQueryParams,
    handleInputErrors,
    validateWorkerExists,
    ReportController.getWorkerReportForOwner
)

router.post('/:workerId/corrections',
    serviceActive,
    validateWorkerIdParam,
    validateCreateCorrectionInput,
    handleInputErrors,
    validateWorkerExists,
    CorrectionController.createOwnerCorrection
)

// --- Incidencias ---

router.get('/:workerId/incidents',
    validateWorkerIdParam,
    validateGetIncidentsQueryParams,
    handleInputErrors,
    validateWorkerExists,
    IncidentController.getIncidentsForOwner
)

router.post('/:workerId/incidents',
    serviceActive,
    validateWorkerIdParam,
    validateCreateIncidentInput,
    handleInputErrors,
    validateWorkerExists,
    IncidentController.createIncident
)

router.patch('/:workerId/incidents/:incidentId/void',
    serviceActive,
    validateWorkerIdParam,
    validateIncidentIdParam,
    validateVoidIncidentInput,
    handleInputErrors,
    validateWorkerExists,
    validateIncidentExists,
    IncidentController.voidIncident
)

// -- Salario semanal ---
router.put('/weekly-salaries/:weekStartDate',
    serviceActive,
    validateWeekStartDateParam,
    validateUpsertWeeklySalariesInput,
    handleInputErrors,
    WeeklySalaryController.upsertWeeklySalaries
)

router.put('/:workerId/weekly-salaries/:weekStartDate',
    serviceActive,
    validateWorkerIdParam,
    validateWeekStartDateParam,
    validateUpsertWeeklySalaryInput,
    handleInputErrors,
    validateWorkerExists,
    WeeklySalaryController.upsertWeeklySalary
)

export default router
