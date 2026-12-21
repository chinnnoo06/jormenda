/// <reference types="jest" />
import { curpBirthDate, isValidCurp } from "./curp"

describe("isValidCurp", () => {
    test("acepta CURP válidas (nacido antes y después de 2000, fuera de México)", () => {
        expect(isValidCurp("GODE561231HDFRRN00")).toBe(true)
        expect(isValidCurp("LOMP050615MJCPRRA2")).toBe(true)
        expect(isValidCurp("PEXJ000229HNELRSA7")).toBe(true)
    })

    test("rechaza un dígito verificador incorrecto", () => {
        expect(isValidCurp("GODE561231HDFRRN01")).toBe(false)
    })

    test("rechaza formato, entidad o sexo inválidos", () => {
        expect(isValidCurp("GODE561231HXXRRN00")).toBe(false)
        expect(isValidCurp("GODE561231ZDFRRN00")).toBe(false)
        expect(isValidCurp("G0DE561231HDFRRN00")).toBe(false)
    })

    test("rechaza una fecha que no existe", () => {
        expect(isValidCurp("GODE560231HDFRRN00")).toBe(false)
    })
})

describe("curpBirthDate", () => {
    test("el siglo sale de la homoclave", () => {
        expect(curpBirthDate("GODE561231HDFRRN00")).toBe("1956-12-31")
        expect(curpBirthDate("LOMP050615MJCPRRA2")).toBe("2005-06-15")
        expect(curpBirthDate("PEXJ000229HNELRSA7")).toBe("2000-02-29")
    })
})
