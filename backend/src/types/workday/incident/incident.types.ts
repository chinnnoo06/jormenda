export type TIncidentForOwnerQuery = {
    publicId: string
    startDate: string
    endDate: string
    note: string | null
    createdAt: Date
    voidedAt: Date | null
    voidReason: string | null
    incidentType: { name: string }
    registeredBy: { fullName: string }
    voidedBy: { fullName: string } | null
}

export type TActiveIncidentQuery = {
    publicId: string
    startDate: string
    endDate: string
    note: string | null
    createdAt: Date
    incidentType: { name: string }
}
