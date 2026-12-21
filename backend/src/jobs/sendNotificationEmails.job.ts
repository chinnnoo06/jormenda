import cron from "node-cron"
import colors from "colors"
import { NotificationService } from "../services/Notification.service"

export const scheduleSendNotificationEmails = () => {
    cron.schedule("* * * * *", async () => {
        try {
            const { sent, failed } = await NotificationService.sendPendingEmails()
            if (sent + failed > 0) console.log(colors.yellow(`Correos de notificaciones: ${sent} enviado(s), ${failed} fallido(s)`))
        } catch (error) {
            console.error("Correos de notificaciones: falló la corrida", error)
        }
    }, { name: "send-notification-emails", noOverlap: true })
}
