// Igual que backend/src/utils/rfc.ts.

export const RFC_REGEX = {
  legal_entity: /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/,
  individual: /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/,
} as const;

// Los 6 dígitos antes de la homoclave son una fecha AAMMDD; se acepta si existe en 19AA o en 20AA.
export const isValidRfcDate = (rfc: string) => {
  const digits = rfc.slice(-9, -3);
  const year = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const day = Number(digits.slice(4, 6));

  return [1900, 2000].some((century) => {
    const date = new Date(Date.UTC(century + year, month - 1, day));
    return date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  });
};
