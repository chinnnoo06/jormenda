import { transporter } from "../config/nodemailer"
import { FRONTEND_URL } from "../config/env"
import { TEmailRecipient } from "../types/email.type"
import { formatDateOnlyLong } from "../utils/date"
import { COLORS, FROM, escapeHtml, renderLayout } from "./layout"

const LOGIN_URL = `${FRONTEND_URL}/iniciar-sesion`

export class CompanyEmail {

    static async sendCompanyApprovedEmail(owner: TEmailRecipient, legalName: string, serviceEndDate: string) {
        const name = escapeHtml(owner.fullName)
        const company = escapeHtml(legalName)
        const endDate = formatDateOnlyLong(serviceEndDate)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Tu empresa fue aprobada en Jormenda",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `Revisamos los datos de ${legalName} y tu empresa quedó aprobada. Ya puedes dar de alta a tus trabajadores:`,
                LOGIN_URL,
                "",
                `Tu servicio está vigente hasta el ${endDate}.`
            ].join("\n"),
            html: renderLayout({
                preheader: "Tu empresa quedó aprobada. Ya puedes dar de alta a tus trabajadores.",
                title: "Tu empresa fue aprobada",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Revisamos los datos de <strong>${company}</strong> y tu empresa quedó aprobada.</p>
                    <p style="margin:0;">Ya puedes entrar a tu panel, dar de alta a tus trabajadores y generar sus enlaces de activación.</p>
                `,
                buttonText: "Entrar a Jormenda",
                buttonUrl: LOGIN_URL,
                footnote: `Tu servicio está vigente hasta el ${endDate}.`
            })
        })
    }

    static async sendCompanyRejectedEmail(owner: TEmailRecipient, legalName: string, reason: string) {
        const name = escapeHtml(owner.fullName)
        const company = escapeHtml(legalName)
        const safeReason = escapeHtml(reason)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Necesitamos que corrijas los datos de tu empresa",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `Revisamos los datos de ${legalName} y no pudimos aprobar tu empresa por este motivo:`,
                reason,
                "",
                "Entra a tu cuenta, corrige los datos y vuelve a enviarla a revisión:",
                LOGIN_URL
            ].join("\n"),
            html: renderLayout({
                preheader: "No pudimos aprobar tu empresa. Corrige los datos y vuelve a enviarla.",
                title: "Corrige los datos de tu empresa",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Revisamos los datos de <strong>${company}</strong> y no pudimos aprobar tu empresa por este motivo:</p>
                    <p style="margin:0 0 12px 0; padding:12px 16px; background:#FFFFFF; border-left:3px solid ${COLORS.seal}; white-space:pre-line;">${safeReason}</p>
                    <p style="margin:0;">Entra a tu cuenta, corrige los datos y vuelve a enviarla a revisión.</p>
                `,
                buttonText: "Corregir mis datos",
                buttonUrl: LOGIN_URL,
                footnote: "Si tienes dudas, contáctanos por WhatsApp o por correo."
            })
        })
    }

    // --- Estado del servicio (job diario) ---

    static async sendServiceExpiringSoonEmail(owner: TEmailRecipient, legalName: string, endsOn: string) {
        const name = escapeHtml(owner.fullName)
        const company = escapeHtml(legalName)
        const endDate = formatDateOnlyLong(endsOn)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Tu servicio de Jormenda está por vencer",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `El servicio de ${legalName} vence el ${endDate}.`,
                "Para renovarlo, contáctanos por WhatsApp. Puedes revisar tu plan aquí:",
                LOGIN_URL
            ].join("\n"),
            html: renderLayout({
                preheader: `Tu servicio vence el ${endDate}.`,
                title: "Tu servicio está por vencer",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">El servicio de <strong>${company}</strong> vence el <strong>${endDate}</strong>.</p>
                    <p style="margin:0;">Para renovarlo, contáctanos por WhatsApp. Tus trabajadores siguen marcando con normalidad.</p>
                `,
                buttonText: "Ver mi plan",
                buttonUrl: LOGIN_URL,
                footnote: "Si ya hiciste tu pago, no tienes que hacer nada: lo registramos en cuanto lo confirmemos."
            })
        })
    }

    static async sendServiceGraceEmail(owner: TEmailRecipient, legalName: string, endsOn: string, graceEndsOn: string) {
        const name = escapeHtml(owner.fullName)
        const company = escapeHtml(legalName)
        const endDate = formatDateOnlyLong(endsOn)
        const graceDate = formatDateOnlyLong(graceEndsOn)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Tu servicio de Jormenda venció: estás en días de gracia",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `El servicio de ${legalName} venció el ${endDate}. Tienes días de gracia hasta el ${graceDate}: hasta entonces todo sigue funcionando.`,
                "Después, tus trabajadores ya no podrán marcar y tú solo podrás consultar. Para renovarlo, contáctanos por WhatsApp:",
                LOGIN_URL
            ].join("\n"),
            html: renderLayout({
                preheader: `Tienes días de gracia hasta el ${graceDate}.`,
                title: "Tu servicio venció",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">El servicio de <strong>${company}</strong> venció el ${endDate}. Tienes días de gracia hasta el <strong>${graceDate}</strong>: hasta entonces todo sigue funcionando.</p>
                    <p style="margin:0;">Después, tus trabajadores ya no podrán marcar y tú solo podrás consultar. Para renovarlo, contáctanos por WhatsApp.</p>
                `,
                buttonText: "Ver mi plan",
                buttonUrl: LOGIN_URL,
                footnote: "Tus datos no se borran: al renovar, todo sigue como estaba."
            })
        })
    }

    static async sendServiceExpiredEmail(owner: TEmailRecipient, legalName: string) {
        const name = escapeHtml(owner.fullName)
        const company = escapeHtml(legalName)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Tu servicio de Jormenda está vencido",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `Terminaron los días de gracia del servicio de ${legalName}. Tus trabajadores ya no pueden marcar y tú solo puedes consultar tu información.`,
                "Para renovarlo, contáctanos por WhatsApp:",
                LOGIN_URL
            ].join("\n"),
            html: renderLayout({
                preheader: "Tus trabajadores ya no pueden marcar hasta que renueves.",
                title: "Tu servicio está vencido",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Terminaron los días de gracia del servicio de <strong>${company}</strong>. Tus trabajadores ya no pueden marcar y tú solo puedes consultar tu información.</p>
                    <p style="margin:0;">Para renovarlo, contáctanos por WhatsApp.</p>
                `,
                buttonText: "Ver mi plan",
                buttonUrl: LOGIN_URL,
                footnote: "Tus datos no se borran: al renovar, todo sigue como estaba."
            })
        })
    }

    // --- Suspensión ---

    static async sendCompanySuspendedEmail(owner: TEmailRecipient, legalName: string, reason: string) {
        const name = escapeHtml(owner.fullName)
        const company = escapeHtml(legalName)
        const safeReason = escapeHtml(reason)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Tu empresa fue suspendida en Jormenda",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `Suspendimos la cuenta de ${legalName} por este motivo:`,
                reason,
                "",
                "Mientras siga suspendida, ni tú ni tus trabajadores pueden usar la plataforma. Para resolverlo, contáctanos por WhatsApp o por correo."
            ].join("\n"),
            html: renderLayout({
                preheader: "Tu empresa fue suspendida. Contáctanos para resolverlo.",
                title: "Tu empresa fue suspendida",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Suspendimos la cuenta de <strong>${company}</strong> por este motivo:</p>
                    <p style="margin:0 0 12px 0; padding:12px 16px; background:#FFFFFF; border-left:3px solid ${COLORS.seal}; white-space:pre-line;">${safeReason}</p>
                    <p style="margin:0;">Mientras siga suspendida, ni tú ni tus trabajadores pueden usar la plataforma. Para resolverlo, contáctanos por WhatsApp o por correo.</p>
                `,
                buttonText: "Entrar a Jormenda",
                buttonUrl: LOGIN_URL,
                footnote: "Tus datos no se borran: al reactivarla, todo sigue como estaba."
            })
        })
    }

    static async sendCompanyReactivatedEmail(owner: TEmailRecipient, legalName: string) {
        const name = escapeHtml(owner.fullName)
        const company = escapeHtml(legalName)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Tu empresa fue reactivada en Jormenda",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `Reactivamos la cuenta de ${legalName}. Ya puedes entrar a tu panel y tus trabajadores pueden volver a marcar:`,
                LOGIN_URL
            ].join("\n"),
            html: renderLayout({
                preheader: "Tu empresa fue reactivada. Ya puedes volver a usar Jormenda.",
                title: "Tu empresa fue reactivada",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Reactivamos la cuenta de <strong>${company}</strong>.</p>
                    <p style="margin:0;">Ya puedes entrar a tu panel y tus trabajadores pueden volver a marcar.</p>
                `,
                buttonText: "Entrar a Jormenda",
                buttonUrl: LOGIN_URL,
                footnote: "Cada quien entra con su contraseña de siempre."
            })
        })
    }

    // --- Documentos legales ---

    static async sendLegalVersionPublishedEmail(owner: TEmailRecipient) {
        const name = escapeHtml(owner.fullName)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Actualizamos nuestro aviso de privacidad o términos",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                "Publicamos una versión nueva de nuestro aviso de privacidad o de nuestros términos y condiciones.",
                "La próxima vez que entres a Jormenda te pediremos revisarla y aceptarla para seguir usando tu panel:",
                LOGIN_URL
            ].join("\n"),
            html: renderLayout({
                preheader: "Revisa y acepta la nueva versión al entrar a Jormenda.",
                title: "Actualizamos nuestros documentos legales",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Publicamos una versión nueva de nuestro aviso de privacidad o de nuestros términos y condiciones.</p>
                    <p style="margin:0;">La próxima vez que entres a Jormenda te pediremos revisarla y aceptarla para seguir usando tu panel.</p>
                `,
                buttonText: "Entrar a Jormenda",
                buttonUrl: LOGIN_URL,
                footnote: "Puedes leer la versión vigente en cualquier momento desde tu panel."
            })
        })
    }
}
