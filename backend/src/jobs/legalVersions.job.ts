import cron from "node-cron"
import colors from "colors"
import { LegalService } from "../services/legal/Legal.service"

export const scheduleLegalVersions = () => {
    cron.schedule("15 8 * * *", async () => {
        try {
            const notified = await LegalService.notifyNewOwnerVersions()
            if (notified > 0) console.log(colors.yellow(`Versiones legales: ${notified} dueño(s) notificado(s)`))
        } catch (error) {
            console.error("Versiones legales: falló la corrida", error)
        }
    }, { name: "legal-versions", noOverlap: true, timezone: "America/Mexico_City" })
}
