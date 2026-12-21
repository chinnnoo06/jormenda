export enum AuditEntity {
    WORKER = 'worker',
    WORKER_CONDITION = 'worker_condition',
    COMPANY = 'company',
    SERVICE_PERIOD = 'service_period',
    CORRECTION = 'correction',
    WEEKLY_SALARY = 'weekly_salary',
    INCIDENT = 'incident'
}

export enum AuditAction {
    RESET_WORKER_ACCESS = 'reset_worker_access',
    UPDATE_WORKER = 'update_worker',
    DEACTIVATE_WORKER = 'deactivate_worker',
    REACTIVATE_WORKER = 'reactivate_worker',
    UPDATE_COMPANY = 'update_company',
    SUSPEND_COMPANY = 'suspend_company',
    REACTIVATE_COMPANY = 'reactivate_company',
    UPDATE_LEGAL_NAME = 'update_legal_name',
    START_WORKER_CONDITION = 'start_worker_condition',
    END_WORKER_CONDITION = 'end_worker_condition',
    UPDATE_WORKER_CONDITION = 'update_worker_condition',
    VOID_SERVICE_PERIOD = 'void_service_period',
    UPDATE_SERVICE_PERIOD_NOTE = 'update_service_period_note',
    APPLY_CORRECTION = 'apply_correction',
    DISPUTE_CORRECTION = 'dispute_correction',
    UPDATE_WEEKLY_SALARY = 'update_weekly_salary',
    UPDATE_WEEK_START = 'update_week_start',
    CREATE_INCIDENT = 'create_incident',
    VOID_INCIDENT = 'void_incident'
}
