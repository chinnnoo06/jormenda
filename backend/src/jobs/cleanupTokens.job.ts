import cron from "node-cron"
import colors from "colors"
import { TokenCleanupService } from "../services/user/TokenCleanup.service"

export const scheduleCleanupTokens = () => {
    cron.schedule("0 4 * * *", async () => {
        try {
            const { tokens, pendingEmails } = await TokenCleanupService.cleanup()
            if (tokens + pendingEmails > 0) {
                console.log(colors.yellow(`Limpieza de tokens: ${tokens} token(s) borrado(s), ${pendingEmails} correo(s) pendiente(s) limpiado(s)`))
            }
        } catch (error) {
            console.error("Limpieza de tokens: falló la corrida", error)
        }
    }, { name: "cleanup-tokens", noOverlap: true, timezone: "America/Mexico_City" })
}
