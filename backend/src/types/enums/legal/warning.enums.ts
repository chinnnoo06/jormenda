export enum WarningLevel {
    GENERAL = 'general',
    INDUSTRY = 'industry',
    CONDITION = 'condition',
}

export enum WarningCondition {
    MINOR = 'minor',
    MINOR_UNDER_16 = 'minor_under_16',
    PREGNANCY = 'pregnancy',
    LACTATION = 'lactation',
}

export enum WarningSeverity {
    INFO = 'info',
    WARNING = 'warning',
    CRITICAL = 'critical',
}

// Se guarda como STRING en Warning.key: cada llave tiene su detector en el código
export enum WarningKey {
    DAILY_LIMIT_NEAR = 'daily_limit_near',
    DAILY_LIMIT_REACHED = 'daily_limit_reached',
    WEEKLY_LIMIT_NEAR = 'weekly_limit_near',
    WEEKLY_LIMIT_REACHED = 'weekly_limit_reached',
    DOUBLE_OVERTIME_NEAR = 'double_overtime_near',
    DOUBLE_OVERTIME_EXCEEDED = 'double_overtime_exceeded',
    ALLOWED_OVERTIME_EXCEEDED = 'allowed_overtime_exceeded',
    DAILY_OVERTIME_EXCEEDED = 'daily_overtime_exceeded',
    DAILY_TOTAL_EXCEEDED = 'daily_total_exceeded',
    OVERTIME_DAYS_EXCEEDED = 'overtime_days_exceeded',
    REST_DAY_WORKED = 'rest_day_worked',
    REST_DAY_WORKED_OVER_LIMIT = 'rest_day_worked_over_limit',
    CONSECUTIVE_WORKDAYS = 'consecutive_workdays',
    FREQUENT_REST_DAY_WORKED = 'frequent_rest_day_worked',
    NEEDS_REVIEW = 'needs_review',
    INCOMPLETE_DAY = 'incomplete_day',
    MISSING_RECORD_DAY = 'missing_record_day',
    MINOR_OVERTIME = 'minor_overtime',
    MINOR_SUNDAY = 'minor_sunday',
    MINOR_LATE_NIGHT = 'minor_late_night',
    MINOR_UNDER_16_DAILY_LIMIT = 'minor_under_16_daily_limit',
    PREGNANCY_OVERTIME = 'pregnancy_overtime',
    PREGNANCY_LATE_NIGHT = 'pregnancy_late_night',
    LACTATION_OVERTIME = 'lactation_overtime',
    LACTATION_LATE_NIGHT = 'lactation_late_night',
    LACTATION_REDUCED_HOUR = 'lactation_reduced_hour',
    BASE_SCHEDULE_OVERTIME = 'base_schedule_overtime',
}
