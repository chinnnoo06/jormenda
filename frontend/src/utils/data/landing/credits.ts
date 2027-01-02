import type { TImageCredit } from '@/types/landing/credits';

export const MAGNIFIC_ATTRIBUTION = { text: 'Designed by Magnific', url: 'https://www.magnific.com' } as const;

// Una por foto (sus recortes, los que terminan en «-cerca», son la misma). Al agregar o quitar una foto, se actualiza aquí.
export const IMAGE_CREDITS: TImageCredit[] = [
  { title: 'Almacén con anaqueles', usedIn: 'Cómo funciona, Giros y la página de más de 250 personas' },
  { title: 'Remolque en el andén de una bodega', usedIn: 'Giro de transporte' },
  { title: 'Artesano en su taller', usedIn: 'Giros y giro de oficinas y talleres' },
  { title: 'Trabajador de una cafetería', usedIn: 'Inicio, Nosotros, Giros y giro de restaurantes' },
  { title: 'Manos preparando café', usedIn: 'Inicio, Trabajadores y la página de hasta 10 personas' },
  { title: 'Hombre con camisa polo usando su celular', usedIn: 'Inicio y Trabajadores' },
  { title: 'Hombre mayor revisando su celular', usedIn: 'Inicio, Recursos y Trabajadores' },
  { title: 'Mujer con blusa blanca usando su celular', usedIn: 'Inicio y Trabajadores' },
  { title: 'Dos personas revisando un celular', usedIn: 'Inicio, Trabajadores, Nosotros y Guía STPS' },
  { title: 'Mujer sonriendo con su celular', usedIn: 'Inicio, Cómo funciona, Trabajadores, Nosotros, giro de trabajo del hogar e ilustraciones' },
  { title: 'Cocineros en la línea de una cocina', usedIn: 'Inicio y Sirve como prueba' },
  { title: 'Cocinero preparando comida', usedIn: 'Inicio, Horas extra, Nosotros, Giros, menú e ilustraciones' },
  { title: 'Encargada de un local', usedIn: 'Inicio, Nosotros, Giros, giro de comercio e ilustraciones' },
  { title: 'Conductor de una unidad', usedIn: 'Inicio, Giros e ilustraciones' },
  { title: 'Repartidor con un paquete', usedIn: 'La ley y Giros' },
  { title: 'Persona limpiando una casa', usedIn: 'Giros' },
  { title: 'Trabajador con casco frente a una obra', usedIn: 'Inicio, Nosotros y Trabajadores' },
  { title: 'Cuadrilla de obra reunida', usedIn: 'Inicio y Sirve como prueba' },
  { title: 'Trabajador de obra de frente', usedIn: 'Inicio, Giros, cierre de cada página e ilustraciones' },
  { title: 'Trabajadora de obra revisando planos', usedIn: 'Inicio, Lista de preparación y giro de construcción' },
  { title: 'Hombre en una reunión de trabajo', usedIn: 'Tamaños, Giros, menú, cierre de cada página y la página de más de 250 personas' },
  { title: 'Dos personas revisando una computadora', usedIn: 'Inicio, Cómo funciona, Tamaños, Nosotros, menú y la página de 11 a 50 personas' },
  { title: 'Dos personas platicando', usedIn: 'Nosotros, Sirve como prueba y Acuerdo de registro' },
  { title: 'Persona firmando una hoja', usedIn: 'Inicio, Sirve como prueba, Recursos, Nosotros y Giros' },
];

// Licencias libres que piden su aviso.
export const OPEN_LICENSES = [
  { name: 'Fira Sans', use: 'Tipografía de todo el sitio', license: 'SIL Open Font License 1.1', url: 'https://github.com/mozilla/Fira' },
  { name: 'Heroicons', use: 'Iconos', license: 'MIT', url: 'https://heroicons.com' },
  { name: 'Lucide', use: 'Algunos iconos que Heroicons no tiene', license: 'ISC', url: 'https://lucide.dev' },
] as const;
