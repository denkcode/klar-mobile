export interface User {
    _id: string,
    email: string | null,
    updatedAt: string, 
    createdAt: string,
    username: string,
    photoUrl?: string
}

export type LoginCredentials = {
    password: string,
    email: string
}

export type ResetPassword = {
    token: string,
    password: string
}