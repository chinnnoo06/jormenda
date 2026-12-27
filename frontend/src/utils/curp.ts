// Igual que backend/src/utils/curp.ts.

export const CURP_REGEX = /^[A-Z][AEIOUX][A-Z]{2}\d{6}[HMX](AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[A-Z\d]\d$/;

const CHECK_DIGIT_ALPHABET = '0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';

// Cada uno de los 17 primeros caracteres vale su posición en el alfabeto por 18 menos su índice;
// el dígito es lo que le falta a la suma para llegar a la siguiente decena.
const isValidCurpCheckDigit = (curp: string) => {
  let sum = 0;
  for (let index = 0; index < 17; index++) {
    sum += CHECK_DIGIT_ALPHABET.indexOf(curp[index]) * (18 - index);
  }
  return (10 - (sum % 10)) % 10 === Number(curp[17]);
};

// YYYY-MM-DD; el siglo sale de la homoclave (dígito = 1900, letra = 2000). null si la fecha no existe.
export const curpBirthDate = (curp: string) => {
  const century = /\d/.test(curp[16]) ? 1900 : 2000;
  const year = century + Number(curp.slice(4, 6));
  const month = Number(curp.slice(6, 8));
  const day = Number(curp.slice(8, 10));

  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;

  return date.toISOString().slice(0, 10);
};

export const isValidCurp = (curp: string) => CURP_REGEX.test(curp) && curpBirthDate(curp) !== null && isValidCurpCheckDigit(curp);
