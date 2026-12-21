import { Router } from "express"
import { CatalogController } from "../controllers/Catalog.controller"

const router: Router = Router()

router.get('/company-form',
    CatalogController.getCatalogCompanyForm
)

router.get('/correction-form',
    CatalogController.getCatalogCorrectionForm
)

router.get('/incident-form',
    CatalogController.getCatalogIncidentForm
)

router.get('/plans',
    CatalogController.getCatalogPlans
)

export default router
