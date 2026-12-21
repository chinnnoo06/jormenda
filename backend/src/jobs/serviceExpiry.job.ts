import cron from "node-cron"
import colors from "colors"
import { ServicePeriodService } from "../services/company/ServicePeriod.service"

export const scheduleServiceExpiry = () => {
    cron.schedule("0 8 * * *", async () => {
        try {
            const notified = await ServicePeriodService.notifyServiceStatusChanges()
            if (notified > 0) console.log(colors.yellow(`Vencimientos: ${notified} empresa(s) notificada(s)`))
        } catch (error) {
            console.error("Vencimientos: falló la corrida", error)
        }
    }, { name: "service-expiry", noOverlap: true, timezone: "America/Mexico_City" })
}
