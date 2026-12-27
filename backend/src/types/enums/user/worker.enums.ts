export enum WorkerStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
}

// Cuenta del trabajador: activada = ya definió su contraseña
export enum WorkerAccountStatus {
    ACTIVATED = 'activated',
    PENDING = 'pending',
}

export enum WorkerTokenType {
    ACCOUNT_ACTIVATION = 'account_activation',
}

export enum WorkerConditionType {
    PREGNANCY = 'pregnancy',
    LACTATION = 'lactation',
}

// Modalidad de la lactancia (art. 170, fr. IV): dos reposos de media hora o la jornada reducida una hora
export enum LactationModality {
    TWO_BREAKS = 'two_breaks',
    REDUCED_HOUR = 'reduced_hour',
}
