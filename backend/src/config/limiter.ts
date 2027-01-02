import { rateLimit } from 'express-rate-limit'
import { IS_PROD } from './env'

const ONE_MINUTE = 60 * 1000

const rateLimitResponse = {
    message: 'Has alcanzado el límite de peticiones. Intenta de nuevo más tarde.',
    code: 'RATE_LIMIT_EXCEEDED'
}

const baseOptions = {
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: rateLimitResponse
} as const

export const generalLimiter = rateLimit({
    ...baseOptions,
    windowMs: ONE_MINUTE,
    limit: IS_PROD ? 300 : 1000
})

export const loginLimiter = rateLimit({
    ...baseOptions,
    windowMs: 15 * ONE_MINUTE,
    limit: IS_PROD ? 20 : 100,
    skipSuccessfulRequests: true
})

export const adminLoginLimiter = rateLimit({
    ...baseOptions,
    windowMs: 15 * ONE_MINUTE,
    limit: IS_PROD ? 5 : 100,
    skipSuccessfulRequests: true
})

export const accountLimiter = rateLimit({
    ...baseOptions,
    windowMs: 15 * ONE_MINUTE,
    limit: IS_PROD ? 10 : 100
})

// Cotización pública de la landing: se pide mientras se escribe (con espera), así que el límite es amplio
export const quoteLimiter = rateLimit({
    ...baseOptions,
    windowMs: ONE_MINUTE,
    limit: IS_PROD ? 120 : 1000
})

// Registro público: frena la creación masiva de cuentas desde una misma IP
export const registerLimiter = rateLimit({
    ...baseOptions,
    windowMs: 60 * ONE_MINUTE,
    limit: IS_PROD ? 5 : 100
})

// Pedir la demo manda un correo: frena que una misma IP llene la tabla o mande correos a cualquiera
export const demoRequestLimiter = rateLimit({
    ...baseOptions,
    windowMs: 60 * ONE_MINUTE,
    limit: IS_PROD ? 5 : 100
})
