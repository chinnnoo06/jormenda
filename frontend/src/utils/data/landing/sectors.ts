import type { TSectorCard } from '@/types/landing/solutions';

export const SECTOR_CARDS: TSectorCard[] = [
  { href: '/giros/transporte', name: 'Transporte', text: 'Jornadas en ruta que empiezan lejos de la oficina.', photo: 'conductor', alt: 'Conductor al volante de su unidad' },
  { href: '/giros/restaurantes', name: 'Restaurantes', text: 'Turnos partidos y descansos entre servicios.', photo: 'cocinero', alt: 'Cocinero preparando comida' },
  { href: '/giros/comercio', name: 'Comercio', text: 'Quien abre, quien cubre y quien cierra.', photo: 'comercio-cerca', alt: 'Encargada de un local con delantal, sonriendo' },
  { href: '/giros/construccion', name: 'Construcción', text: 'El registro va con la cuadrilla, de obra en obra.', photo: 'obra-frente', alt: 'Trabajador de la construcción frente a una obra' },
  { href: '/giros/oficinas', name: 'Oficinas y talleres', text: 'El horario de siempre, ahora por escrito.', photo: 'oficina-cerca', alt: 'Hombre con lentes en una reunión de trabajo' },
  { href: '/giros/hogar', name: 'Trabajo del hogar', text: 'Una relación de confianza con horas claras.', photo: 'limpieza', alt: 'Cubeta con artículos de limpieza en una cocina' },
];

/** Nombre y foto de cada giro de la lista grande. */
export const SECTORS = [
  ['Logística y almacén', 'almacen'], ['Cafeterías', 'barista'], ['Talleres', 'artesano'], ['Entregas', 'entrega'], ['Servicios', 'tabla-registro'],
];
