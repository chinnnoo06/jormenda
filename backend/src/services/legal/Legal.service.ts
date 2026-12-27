import { LegalRepository } from "../../repositories/Legal.repository"
import { OwnerRepository } from "../../repositories/user/owner/Owner.repository"
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository"
import { LegalAudience } from "../../types/enums/legal/legal.enums"
import { NotificationService } from "../Notification.service"
import { TOwnerSessionQuery, TWorkerSessionQuery } from "../../types/user/user.types"
import { TLegalVersion, TLegalVersions, TLegalVersionsCache } from "../../types/legal/legal.types"

const CACHE_TTL_MS = 10 * 60 * 1000

let cache: TLegalVersionsCache | null = null

const findCurrent = (versions: TLegalVersion[]) => {
    const now = new Date()
    return versions.find(version => version.publishedAt <= now) ?? null
}

export class LegalService {

    static async getCurrentPrivacyNoticeId(audience: LegalAudience) {
        const { privacyNotices } = await LegalService.getVersions()
        const current = findCurrent(privacyNotices[audience])

        if (!current) throw new Error(`No hay un aviso de privacidad vigente para la audiencia ${audience}`)

        return current.id
    }

    static async getCurrentTermsOfServiceId() {
        const { termsOfService } = await LegalService.getVersions()
        const current = findCurrent(termsOfService)

        if (!current) throw new Error("No hay términos y condiciones vigentes")

        return current.id
    }

    static async ownerHasPendingLegal(owner: TOwnerSessionQuery) {
        const [privacyNoticeId, termsOfServiceId] = await Promise.all([
            LegalService.getCurrentPrivacyNoticeId(LegalAudience.OWNER),
            LegalService.getCurrentTermsOfServiceId()
        ])

        return owner.privacyNoticeId !== privacyNoticeId || owner.termsOfServiceId !== termsOfServiceId
    }

    static async workerHasPendingLegal(worker: TWorkerSessionQuery) {
        const privacyNoticeId = await LegalService.getCurrentPrivacyNoticeId(LegalAudience.WORKER)

        return worker.privacyNoticeId !== privacyNoticeId
    }

    // --- Aceptar ---

    static async acceptOwnerLegal(ownerId: TOwnerSessionQuery['id']) {
        const [privacyNoticeId, termsOfServiceId] = await Promise.all([
            LegalService.getCurrentPrivacyNoticeId(LegalAudience.OWNER),
            LegalService.getCurrentTermsOfServiceId()
        ])

        await OwnerRepository.acceptLegal(ownerId, privacyNoticeId, termsOfServiceId)
    }

    static async acceptWorkerLegal(workerId: TWorkerSessionQuery['id']) {
        const privacyNoticeId = await LegalService.getCurrentPrivacyNoticeId(LegalAudience.WORKER)

        await WorkerRepository.acceptPrivacyNotice(workerId, privacyNoticeId)
    }

    static async getCurrentPrivacyNotice(audience: LegalAudience) {
        const id = await LegalService.getCurrentPrivacyNoticeId(audience)
        const privacyNotice = await LegalRepository.getPrivacyNoticeQuery(id)

        if (!privacyNotice) throw new Error(`El aviso de privacidad ${id} está en la caché pero no en la base`)

        return privacyNotice
    }

    static async getCurrentTermsOfService() {
        const id = await LegalService.getCurrentTermsOfServiceId()
        const termsOfService = await LegalRepository.getTermsOfServiceQuery(id)

        if (!termsOfService) throw new Error(`Los términos ${id} están en la caché pero no en la base`)

        return termsOfService
    }

    static async getOwnerAcceptances(ownerId: TOwnerSessionQuery['id']) {
        const owner = await OwnerRepository.getLegalAcceptancesQuery(ownerId)

        if (!owner) throw new Error(`El dueño ${ownerId} tiene sesión pero no está en la base`)

        return {
            terms: { version: owner.termsOfService.version, acceptedAt: owner.termsAcceptedAt },
            privacyNotice: { version: owner.privacyNotice.version, acceptedAt: owner.privacyAcceptedAt }
        }
    }

    static async getWorkerAcceptances(workerId: TWorkerSessionQuery['id']) {
        const worker = await WorkerRepository.getLegalAcceptancesQuery(workerId)

        if (!worker) throw new Error(`El trabajador ${workerId} tiene sesión pero no está en la base`)

        return {
            privacyNotice: { version: worker.privacyNotice.version, acceptedAt: worker.privacyAcceptedAt }
        }
    }

    // --- Job ---

    // Avisa a los dueños que tienen pendiente la versión vigente (también la que se publicó con fecha futura,
    // el día que entra); cada par de versiones se avisa una sola vez
    static async notifyNewOwnerVersions() {
        const [privacyNoticeId, termsOfServiceId] = await Promise.all([
            LegalService.getCurrentPrivacyNoticeId(LegalAudience.OWNER),
            LegalService.getCurrentTermsOfServiceId()
        ])

        const owners = await OwnerRepository.findWithPendingLegal(privacyNoticeId, termsOfServiceId)

        let notified = 0

        for (const owner of owners) {
            try {
                const isNew = await NotificationService.notifyLegalVersionPublished(owner.id, owner.companyId, privacyNoticeId, termsOfServiceId)
                if (isNew) notified++
            } catch (error) {
                console.error(`Versiones legales: no se pudo notificar al dueño ${owner.id}`, error)
            }
        }

        return notified
    }

    private static getVersions() {
        if (!cache || Date.now() - cache.loadedAt > CACHE_TTL_MS) {
            const versions = LegalService.loadVersions()
            cache = { versions, loadedAt: Date.now() }

            // Si la consulta falla, se olvida para que la siguiente petición lo intente otra vez
            versions.catch(() => {
                if (cache?.versions === versions) cache = null
            })
        }

        return cache.versions
    }

    private static async loadVersions(): Promise<TLegalVersions> {
        const [privacyNotices, termsOfService] = await Promise.all([
            LegalRepository.findAllPrivacyNotices(),
            LegalRepository.findAllTermsOfService()
        ])

        const toVersion = (row: TLegalVersion): TLegalVersion => ({ id: row.id, publishedAt: row.publishedAt })

        return {
            privacyNotices: {
                [LegalAudience.OWNER]: privacyNotices.filter(row => row.audience === LegalAudience.OWNER).map(toVersion),
                [LegalAudience.WORKER]: privacyNotices.filter(row => row.audience === LegalAudience.WORKER).map(toVersion)
            },
            termsOfService: termsOfService.map(toVersion)
        }
    }

}
