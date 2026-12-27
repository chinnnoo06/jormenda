// Estado de ahora de un trabajador (sale de su última marca)
export enum WorkdayState {
    NONE = 'none',
    WORKING = 'working',
    ON_BREAK = 'on_break',
}

export enum TimeRecordType {
    CLOCK_IN = 'clock_in',
    BREAK_START = 'break_start',
    BREAK_END = 'break_end',
    CLOCK_OUT = 'clock_out',
}

export enum TimeRecordOrigin {
    NORMAL = 'normal',
    OFFLINE = 'offline',
    WORKER_REQUEST = 'worker_request',
    OWNER_CORRECTION = 'owner_correction',
    AUTO_CLOSE = 'auto_close',
}

export enum TimeRecordStatus {
    OK = 'ok',
    NEEDS_REVIEW = 'needs_review',
    DISPUTED = 'disputed',
}
