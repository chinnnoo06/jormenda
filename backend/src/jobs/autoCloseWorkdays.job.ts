import cron from "node-cron"
import colors from "colors"
import { TimeRecordService } from "../services/workday/TimeRecord.service"

export const scheduleAutoCloseWorkdays = () => {
    cron.schedule("*/15 * * * *", async () => {
        try {
            const closed = await TimeRecordService.autoCloseOpenWorkdays()
            if (closed > 0) console.log(colors.yellow(`Cierre automático: ${closed} jornada(s) cerrada(s)`))
        } catch (error) {
            console.error("Cierre automático: falló la corrida", error)
        }
    }, { name: "auto-close-workdays", noOverlap: true })
}
