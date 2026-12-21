const MONEY = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

// Los montos viajan en centavos: 45000 → «$450.00».
export const formatMoney = (cents: number) => MONEY.format(cents / 100);
