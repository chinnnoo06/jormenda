/**
 * Punto de interés de cada foto: el recorte lo respeta en cualquier proporción. El primer
 * valor es para móvil, donde los marcos son más altos y el recorte lateral es mayor.
 */
export const PHOTO_FOCUS: Record<string, string> = {
  almacen: 'object-[50%_60%]',
  anden: 'object-[62%_64%]',
  artesano: 'object-[50%_30%]',
  barista: 'object-[62%_40%]',
  'celular-hombre': 'object-[22%_30%]',
  'celular-mayor': 'object-[45%_30%]',
  'celular-mujer': 'object-[8%_30%]',
  'celular-pareja': 'object-[52%_30%]',
  'celular-sonrisa': 'object-[50%_20%]',
  'cocina-pase': 'object-[22%_40%]',
  cocinero: 'object-[62%_20%]',
  comercio: 'object-[88%_25%]',
  conductor: 'object-[8%_30%] md:object-[20%_30%]',
  entrega: 'object-[45%_50%]',
  limpieza: 'object-[50%_78%]',
  'obra-casco': 'object-[85%_40%]',
  'obra-equipo': 'object-[25%_40%]',
  'obra-frente': 'object-[49%_15%]',
  'obra-planos': 'object-[48%_25%]',
  oficina: 'object-[80%_30%]',
  'oficina-dos': 'object-[52%_40%]',
  platica: 'object-[74%_25%]',
  'tabla-registro': 'object-[45%_60%]',
};
