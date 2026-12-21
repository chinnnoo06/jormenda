// Convierte un monto en texto exacto ("1500", "1500.5", "1500.50") a centavos enteros, sin pasar por
// decimales de punto flotante. El formato ya viene validado (hasta 2 decimales).
export const toCents = (amount: string) => {
    const [pesos, cents = ""] = amount.split(".")
    return Number(pesos) * 100 + Number(cents.padEnd(2, "0"))
}

// Único redondeo de los cálculos de dinero: al centavo más cercano, mitad hacia arriba (montos positivos)
export const roundCents = (cents: number) => Math.round(cents)

const MONEY_FORMAT = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" })

export const formatMoney = (cents: number) => MONEY_FORMAT.format(roundCents(cents) / 100)
