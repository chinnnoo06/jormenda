export enum CorrectionKind {
    CHANGE_TIME = 'change_time',
    ADD_RECORD = 'add_record',
    ADD_WORKDAY = 'add_workday',
    VOID_WORKDAY = 'void_workday',
}

export enum CorrectionSource {
    WORKER_REQUEST = 'worker_request',
    OWNER_CORRECTION = 'owner_correction',
}

export enum CorrectionStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
    AWAITING_RESPONSE = 'awaiting_response',
    ACCEPTED = 'accepted',
    DISPUTED = 'disputed',
}

export enum CorrectionResponse {
    ACCEPT = 'accept',
    DISPUTE = 'dispute',
}
