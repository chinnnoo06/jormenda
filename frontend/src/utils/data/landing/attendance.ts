export const ATTENDANCE: { title: string; description: [string, string, string]; items: { image: string; alt: string; notice: [string, string]; title: string; text: string }[] } = {
  title: 'Un registro que se adapta a cómo trabaja tu gente',
  description: [
    'No todos entran a la misma hora ni por la misma puerta. ',
    'Cada persona registra desde su celular',
    ' y tú ves la jornada completa, con sus descansos y sus cambios.',
  ],
  items: [
    { image: 'celular-hombre', alt: 'Hombre con camisa polo usando su celular', notice: ['Entrada registrada', 'Luis Hernández, 05:10'], title: 'Entrada', text: 'Desde las cinco de la mañana o a media tarde. Abre Jormenda, toca un botón y empieza su jornada.' },
    { image: 'cafe', alt: 'Manos preparando un café', notice: ['Pausa iniciada', 'Marisol Vega, 13:20'], title: 'Pausas', text: 'La comida y los descansos también se marcan. Así las horas trabajadas son las que de verdad fueron.' },
    { image: 'celular-mujer', alt: 'Mujer con blusa blanca usando su celular', notice: ['Jornada cerrada', 'Jorge Ramírez, 8:12 h'], title: 'Salida', text: 'Al terminar, un toque más. La jornada se cierra con el total del día.' },
    { image: 'obra-planos', alt: 'Trabajadora con casco revisando un plano', notice: ['Corrección aceptada', 'Carmen Ortiz, hoy 09:40'], title: 'Correcciones', text: '¿Se le olvidó marcar? Lo corriges con su motivo y el trabajador acepta o impugna el cambio.' },
    { image: 'cocina-pase', alt: 'Cocineros trabajando en la línea de una cocina', notice: ['Cambio con motivo', 'Administración, hoy 09:12'], title: 'Bitácora', text: 'Cada movimiento queda con nombre, fecha y hora. No hay cambios en silencio.' },
  ],
};
