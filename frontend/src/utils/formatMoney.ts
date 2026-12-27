const MONEY = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

// Los montos viajan en centavos: 45000 → «$450.00».
export const formatMoney = (cents: number) => MONEY.format(cents / 100);

// Texto de un campo de monto a centavos («520.5» → 52050), para compararlo con lo guardado.
export const toCents = (value: string) => Math.round(Number(value) * 100);

// Centavos al texto de un campo de monto (52000 → «520.00»); sin monto, vacío.
export const toMoneyInput = (cents: number | null) => (cents === null ? '' : (cents / 100).toFixed(2));
