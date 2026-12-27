export type TAdminMeQuery = {
    id: number
    name: string
    email: string
}

export type TAdminProfileQuery = {
    name: string
    email: string
    pendingEmail: string | null
    lastAccessAt: Date | null
}
