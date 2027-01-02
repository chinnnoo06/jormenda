export enum SettingKey {
    SERVICE_EXPIRING_SOON_DAYS = 'service_expiring_soon_days',
    SERVICE_GRACE_DAYS = 'service_grace_days',
    WORKDAY_AUTO_CLOSE_HOURS = 'workday_auto_close_hours',
    CORRECTION_REQUEST_DAYS = 'correction_request_days',
    TRIAL_DAYS = 'trial_days',
    TRIAL_WORKER_LIMIT = 'trial_worker_limit',
    TRIAL_READ_ONLY_DAYS = 'trial_read_only_days',
    ANNUAL_MONTHS_PAID = 'annual_months_paid',
    FOUNDER_SPOTS = 'founder_spots',
    FOUNDER_DISCOUNT_PERCENT = 'founder_discount_percent',
    FOUNDER_MONTHS = 'founder_months',
    FOUNDER_GROWTH_PERCENT = 'founder_growth_percent',
    FOUNDER_GROWTH_MAX = 'founder_growth_max',
    FOUNDER_GROWTH_MONTHS = 'founder_growth_months',
    // Fecha como entero AAAAMMDD: la tabla solo guarda enteros
    FOUNDER_DEADLINE = 'founder_deadline',
    VAT_PERCENT = 'vat_percent',
}
