import { transporter } from "../config/nodemailer"
import { FRONTEND_URL } from "../config/env"
import { TEmailTokenData } from "../types/email.type"
import { FROM, escapeHtml, renderLayout } from "./layout"

export class DemoEmail {

    static async sendDemoLinkEmail(recipient: TEmailTokenData) {
        const name = escapeHtml(recipient.fullName)
        const link = `${FRONTEND_URL}/demo/video?token=${recipient.token}`

        await transporter.sendMail({
            from: FROM,
            to: recipient.email,
            subject: "Tu demo de Jormenda está lista",
            text: [
                `Hola ${recipient.fullName}:`,
                "",
                "Aquí está la demo de Jormenda: una jornada completa, de la entrada al reporte, en menos de un minuto.",
                link,
                "",
                "Puedes abrir el enlace las veces que quieras. Si no la pediste, ignora este correo."
            ].join("\n"),
            html: renderLayout({
                preheader: "Mira cómo funciona Jormenda en menos de un minuto.",
                title: "Tu demo está lista",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Aquí está la demo de Jormenda: cómo registra la jornada tu gente, cómo se corrige una marca y cómo queda el reporte.</p>
                    <p style="margin:0;">Dura menos de un minuto. Si te convence, lo pruebas gratis con tu equipo.</p>
                `,
                buttonText: "Ver la demo",
                buttonUrl: link,
                footnote: "Puedes abrir el enlace las veces que quieras. Si no pediste la demo, ignora este correo."
            })
        })
    }

}
