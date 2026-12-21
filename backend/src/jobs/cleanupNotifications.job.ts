import cron from "node-cron"
import colors from "colors"
import { NotificationService } from "../services/Notification.service"

export const scheduleCleanupNotifications = () => {
    cron.schedule("30 4 * * *", async () => {
        try {
            const deleted = await NotificationService.cleanupOld()
            if (deleted > 0) console.log(colors.yellow(`Limpieza de notificaciones: ${deleted} borrada(s)`))
        } catch (error) {
            console.error("Limpieza de notificaciones: falló la corrida", error)
        }
    }, { name: "cleanup-notifications", noOverlap: true, timezone: "America/Mexico_City" })
}
