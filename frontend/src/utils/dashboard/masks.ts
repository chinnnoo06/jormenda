// Máscaras de captura: el valor se formatea mientras la persona escribe.

/** Teléfono mexicano de 10 dígitos: «477 318 9902». */
export const maskPhone = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)].filter(Boolean).join(' ');
};

/** RFC en mayúsculas, sin espacios ni guiones; 12 caracteres (moral) o 13 (física). */
export const maskRfc = (value: string, length: 12 | 13 = 13) =>
  value
    .toUpperCase()
    .replace(/[^A-ZÑ&0-9]/g, '')
    .slice(0, length);


/** CURP en mayúsculas, sin espacios ni guiones; 18 caracteres. */
export const maskCurp = (value: string) =>
  value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 18);
