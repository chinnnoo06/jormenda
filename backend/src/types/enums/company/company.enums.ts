export enum PersonType {
    INDIVIDUAL = 'individual',
    LEGAL_ENTITY = 'legal_entity',
}

export enum MexicoTimeZone {
    MEXICO_CITY = 'America/Mexico_City',
    MONTERREY = 'America/Monterrey',
    MERIDA = 'America/Merida',
    MATAMOROS = 'America/Matamoros',
    CANCUN = 'America/Cancun',
    CHIHUAHUA = 'America/Chihuahua',
    CIUDAD_JUAREZ = 'America/Ciudad_Juarez',
    OJINAGA = 'America/Ojinaga',
    MAZATLAN = 'America/Mazatlan',
    BAHIA_BANDERAS = 'America/Bahia_Banderas',
    HERMOSILLO = 'America/Hermosillo',
    TIJUANA = 'America/Tijuana',
}

// trial*: la empresa todavía no tiene un periodo pagado iniciado; los demás salen de sus periodos
export enum ServiceStatus {
    TRIAL = 'trial',
    TRIAL_READ_ONLY = 'trial_read_only',
    TRIAL_LOCKED = 'trial_locked',
    ACTIVE = 'active',
    EXPIRING_SOON = 'expiring_soon',
    GRACE = 'grace',
    EXPIRED = 'expired',
    SUSPENDED = 'suspended',
}

export enum ServicePeriodType {
    RENEWAL = 'renewal',
    EXPANSION = 'expansion',
}

export enum BillingCycle {
    MONTHLY = 'monthly',
    ANNUAL = 'annual',
}

export enum PaymentSource {
    MANUAL = 'manual',
    ONLINE = 'online',
}

export enum ValidationStatus {
    NOT_SUBMITTED = 'not_submitted',
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}