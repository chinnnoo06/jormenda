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

export enum ServiceStatus {
    ACTIVE = 'active',
    EXPIRING_SOON = 'expiring_soon',
    GRACE = 'grace',
    EXPIRED = 'expired',
    SUSPENDED = 'suspended',
}

export enum ServicePeriodType {
    RENEWAL = 'renewal',
    PLAN_CHANGE = 'plan_change',
}

export enum ValidationStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}