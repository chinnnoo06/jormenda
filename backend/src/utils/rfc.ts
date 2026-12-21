import { PersonType } from "../types/enums/company/company.enums"

export const RFC_REGEX: Record<PersonType, RegExp> = {
    [PersonType.LEGAL_ENTITY]: /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/,
    [PersonType.INDIVIDUAL]: /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/,
}

// Los 6 dígitos antes de la homoclave son una fecha AAMMDD (constitución o nacimiento) y deben ser
// una fecha real. Va después de RFC_REGEX, así que ya se sabe que son 6 dígitos.
// El año trae solo 2 dígitos: se acepta si la fecha existe en 19AA o en 20AA (solo importa para el
// 29 de febrero, porque 1900 no fue bisiesto y 2000 sí).
export const isValidRfcDate = (rfc: string) => {
    const digits = rfc.slice(-9, -3)
    const year = Number(digits.slice(0, 2))
    const month = Number(digits.slice(2, 4))
    const day = Number(digits.slice(4, 6))

    return [1900, 2000].some(century => {
        const date = new Date(Date.UTC(century + year, month - 1, day))
        return date.getUTCMonth() === month - 1 && date.getUTCDate() === day
    })
}
