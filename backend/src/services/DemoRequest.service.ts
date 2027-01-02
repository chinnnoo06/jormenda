import DemoRequest from "../models/DemoRequest"
import { DemoRequestRepository } from "../repositories/DemoRequest.repository"
import { DemoEmail } from "../emails/DemoEmail"
import { DEMO_VIDEO_FILE } from "../config/env"
import { TCreateDemoRequestDto } from "../types/demoRequest.dtos"
import { HttpError } from "../utils/error"
import { generateUniqueToken } from "../utils/token"

const EMAIL_FAILED_MESSAGE = "No pudimos enviar el correo con la demo. Intenta de nuevo en unos minutos."

export class DemoRequestService {

    // --- Público ---

    // Una fila por correo: si ya la pidió, se actualizan sus datos y se reemplaza el token (el enlace anterior deja de servir)
    static async createDemoRequest(dto: TCreateDemoRequestDto) {
        const { token, hashed } = await generateUniqueToken(hash => DemoRequestRepository.findByHash(hash))

        const data = {
            fullName: dto.fullName,
            phone: dto.phone,
            companyName: dto.companyName,
            workersCount: dto.workersCount,
            industryId: dto.industryId,
            privacyAcceptedAt: new Date(),
            tokenHash: hashed
        }

        const existing = await DemoRequestRepository.findByEmail(dto.email)

        if (existing) {
            await DemoRequestRepository.update(existing.id, data)
        } else {
            await DemoRequestRepository.create({ ...data, email: dto.email })
        }

        await this.sendLink({ fullName: dto.fullName, email: dto.email }, token)
    }

    // El frontend arma la URL del video con la ruta del archivo, igual que las imágenes subidas
    static async viewDemo(demoRequest: DemoRequest) {
        await DemoRequestRepository.registerView(demoRequest)

        return {
            fullName: demoRequest.fullName,
            video: DEMO_VIDEO_FILE
        }
    }

    // --- Admin ---

    static async getDemoRequests(limit: number, cursor?: number, search?: string) {
        const filter = { search }

        const [list, totalCount] = await Promise.all([
            DemoRequestRepository.getDemoRequestsQuery(limit + 1, filter, cursor),
            DemoRequestRepository.countDemoRequests(filter)
        ])

        const hasMore = list.length > limit
        const demoRequests = list.slice(0, limit)
        const nextCursor: number | null = hasMore ? demoRequests[demoRequests.length - 1].id : null

        return {
            demoRequests,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    // --- Internas ---

    // La solicitud ya quedó guardada; si el correo falla se avisa, porque sin él no hay demo
    private static async sendLink(recipient: Pick<DemoRequest, 'fullName' | 'email'>, token: string) {
        try {
            await DemoEmail.sendDemoLinkEmail({ fullName: recipient.fullName, email: recipient.email, token })
        } catch (error) {
            console.error("No se pudo enviar el correo de la demo", error)
            throw new HttpError(502, EMAIL_FAILED_MESSAGE)
        }
    }

}
