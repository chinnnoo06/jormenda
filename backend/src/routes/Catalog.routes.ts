import { Router } from "express"
import { CatalogController } from "../controllers/Catalog.controller"
import { quoteLimiter } from "../config/limiter"
import { validatePricingQuoteQueryParams } from "../middleware/company/servicePeriod"
import { handleInputErrors } from "../middleware/reqValidation"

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

router.get('/pricing',
    CatalogController.getCatalogPricing
)

router.get('/pricing/quote',
    quoteLimiter,
    validatePricingQuoteQueryParams,
    handleInputErrors,
    CatalogController.getPricingQuote
)

export default router
