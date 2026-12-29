/** Un día de trabajo en México. `at`: hora en decimal, para girar el reloj. */
export const DAY_TITLE = 'Un día de trabajo en México';

export const DAY: { at: number; time: string; title: string; text: string; photo: string }[] = [
  { at: 5 + 10 / 60, time: '05:10', title: 'Sale la unidad', text: 'Todavía está oscuro y su jornada ya cuenta.', photo: 'conductor' },
  { at: 7, time: '07:00', title: 'Empieza la obra', text: 'Registra su entrada antes de ponerse el casco.', photo: 'obra-frente' },
  { at: 10, time: '10:00', title: 'Abre la tienda', text: 'Un toque en el celular y a atender.', photo: 'comercio' },
  { at: 18, time: '18:00', title: 'Hora de irse', text: 'Registra su salida y se lleva su día claro.', photo: 'celular-sonrisa' },
];
