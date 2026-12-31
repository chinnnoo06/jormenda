import type { TAttendanceItem } from '@/types/landing/attendance';

export const ATTENDANCE_ITEMS: TAttendanceItem[] = [
  { image: 'celular-hombre', alt: 'Hombre con camisa polo usando su celular', notice: ['Entrada registrada', 'Luis Hernández, 5:10'], title: 'Entrada', text: 'Desde las cinco de la mañana o a media tarde. Abre Jormenda, toca un botón y empieza su jornada.' },
  { image: 'cafe', alt: 'Manos preparando un café', notice: ['Pausa iniciada', 'Marisol Vega, 13:20'], title: 'Pausas', text: 'La comida y los descansos también se marcan. Así las horas trabajadas son las que de verdad fueron.' },
  { image: 'celular-mujer', alt: 'Mujer con blusa blanca usando su celular', notice: ['Jornada cerrada', 'Jorge Ramírez, 8:12 h'], title: 'Salida', text: 'Al terminar, un toque más. La jornada se cierra con el total del día.' },
  { image: 'obra-planos', alt: 'Trabajadora con casco revisando un plano', notice: ['Corrección aceptada', 'Carmen Ortiz, hoy 9:40'], title: 'Correcciones', text: '¿Se le olvidó marcar? Lo corriges con su motivo y el trabajador acepta o impugna el cambio.' },
  { image: 'cocina-pase', alt: 'Cocineros trabajando en la línea de una cocina', notice: ['Cambio con motivo', 'Administración, hoy 9:12'], title: 'Bitácora', text: 'Cada movimiento queda con nombre, fecha y hora. No hay cambios en silencio.' },
];
