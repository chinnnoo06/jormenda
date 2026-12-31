import type { TPhotoFocus } from '@/types/landing/photo';

/**
 * Punto de interés de cada foto (`object-position`): el recorte lo respeta en cualquier proporción. Con dos valores, el
 * primero es para debajo de `lg`, donde los marcos son más altos y el recorte lateral es mayor.
 */
export const PHOTO_FOCUS: Record<string, TPhotoFocus> = {
  almacen: '50% 60%',
  anden: '62% 64%',
  artesano: '50% 30%',
  barista: '62% 40%',
  'celular-hombre': '22% 30%',
  'celular-mayor': '45% 30%',
  'celular-mujer': '8% 30%',
  'celular-pareja': '52% 30%',
  'celular-sonrisa': '50% 20%',
  'cocina-pase': '22% 40%',
  cocinero: '62% 20%',
  comercio: '88% 25%',
  conductor: ['8% 30%', '20% 30%'],
  entrega: '45% 50%',
  limpieza: '50% 78%',
  'obra-casco': '85% 40%',
  'obra-equipo': '25% 40%',
  'obra-frente': '49% 15%',
  'obra-planos': '48% 25%',
  oficina: '80% 30%',
  'oficina-dos': '52% 40%',
  platica: '74% 25%',
  'tabla-registro': '45% 60%',
};
