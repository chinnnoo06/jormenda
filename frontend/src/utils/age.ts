// Edad cumplida en una fecha (YYYY-MM-DD), igual que ageOn del backend.
export const ageOn = (birthDate: string, date: string) => {
  const [year, month, day] = birthDate.split('-').map(Number);
  const [onYear, onMonth, onDay] = date.split('-').map(Number);
  const hadBirthday = onMonth > month || (onMonth === month && onDay >= day);
  return onYear - year - (hadBirthday ? 0 : 1);
};
