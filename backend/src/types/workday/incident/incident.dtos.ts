export type TCreateIncidentDto = {
    incidentTypeId: number
    startDate: string
    endDate: string
    note?: string | null
}

export type TVoidIncidentDto = {
    reason: string
}

export type TGetIncidentsQueryParams = {
    from: string
    to: string
}
