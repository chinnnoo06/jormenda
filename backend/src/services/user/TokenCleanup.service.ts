import { AdminTokenRepository } from "../../repositories/user/admin/AdminToken.repository"
import { OwnerTokenRepository } from "../../repositories/user/owner/OwnerToken.repository"
import { WorkerTokenRepository } from "../../repositories/user/worker/WorkerToken.repository"
import { OwnerRepository } from "../../repositories/user/owner/Owner.repository"
import { AdminRepository } from "../../repositories/user/admin/Admin.repository"

// Días que un token vencido se conserva antes de borrarlo. Un enlace de verificación ya usado sigue respondiendo
// "ya estaba confirmado" durante ese tiempo; después responde que el enlace no es válido
const EXPIRED_TOKEN_RETENTION_DAYS = 30

export class TokenCleanupService {

    // Job diario: borra los tokens de un solo uso vencidos hace más de 30 días (usados, revocados o no) y limpia los
    // correos pendientes de cambios que ya no se pueden confirmar. Las invitaciones no se borran: son historial del admin
    static async cleanup() {
        const cutoff = new Date(Date.now() - EXPIRED_TOKEN_RETENTION_DAYS * 24 * 60 * 60 * 1000)

        const [ownerTokens, workerTokens, adminTokens] = await Promise.all([
            OwnerTokenRepository.deleteExpiredBefore(cutoff),
            WorkerTokenRepository.deleteExpiredBefore(cutoff),
            AdminTokenRepository.deleteExpiredBefore(cutoff)
        ])

        const [ownerEmails, adminEmails] = await Promise.all([
            OwnerRepository.clearStalePendingEmails(),
            AdminRepository.clearStalePendingEmails()
        ])

        return { tokens: ownerTokens + workerTokens + adminTokens, pendingEmails: ownerEmails + adminEmails }
    }
}
