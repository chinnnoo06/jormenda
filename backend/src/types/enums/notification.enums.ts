export enum NotificationType {
    // --- Dueño: su cuenta y su empresa (app y correo) ---
    COMPANY_APPROVED = 'company_approved',
    COMPANY_REJECTED = 'company_rejected',
    COMPANY_SUSPENDED = 'company_suspended',
    COMPANY_REACTIVATED = 'company_reactivated',
    SERVICE_EXPIRING_SOON = 'service_expiring_soon',
    SERVICE_GRACE = 'service_grace',
    SERVICE_EXPIRED = 'service_expired',
    TRIAL_ENDED = 'trial_ended',
    TRIAL_LOCKED = 'trial_locked',
    LEGAL_VERSION_PUBLISHED = 'legal_version_published',

    // --- Dueño: sus trabajadores (solo app) ---
    CORRECTION_REQUESTED = 'correction_requested',
    CORRECTION_DISPUTED = 'correction_disputed',
    WORKDAY_AUTO_CLOSED = 'workday_auto_closed',
    OVERTIME_LIMIT_EXCEEDED = 'overtime_limit_exceeded',

    // --- Trabajador (solo app); WORKDAY_AUTO_CLOSED también le llega ---
    OWNER_CORRECTION = 'owner_correction',
    CORRECTION_RESOLVED = 'correction_resolved',
    INCIDENT_REGISTERED = 'incident_registered',
    INCIDENT_VOIDED = 'incident_voided',
}

export enum NotificationRecipient {
    OWNER = 'owner',
    WORKER = 'worker',
}

// Filtro de la lista: sin él, todas
export enum NotificationReadStatus {
    UNREAD = 'unread',
    READ = 'read',
}

export enum NotificationEmailStatus {
    NONE = 'none',
    PENDING = 'pending',
    SENT = 'sent',
    FAILED = 'failed',
}
