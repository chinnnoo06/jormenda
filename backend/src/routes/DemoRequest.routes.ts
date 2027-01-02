import { Router } from "express"
import { handleInputErrors } from "../middleware/reqValidation"
import { demoRequestLimiter } from "../config/limiter"
import { validateCatalogCompany } from "../middleware/validateCatalog"
import { validateCreateDemoRequestInput, validateDemoToken, validateViewDemoInput } from "../middleware/demoRequest"
import { DemoRequestController } from "../controllers/DemoRequest.controller"

// Públicas: el formulario de la demo en la landing y la página del video (con el token del correo)
const router: Router = Router()

router.post('/',
    demoRequestLimiter,
    validateCreateDemoRequestInput,
    handleInputErrors,
    validateCatalogCompany,
    DemoRequestController.createDemoRequest
)

router.post('/view',
    validateViewDemoInput,
    handleInputErrors,
    validateDemoToken,
    DemoRequestController.viewDemo
)

export default router
