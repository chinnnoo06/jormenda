import demoPoster from '@/assets/media/landing/video/demo.webp';
import demo from '@/assets/media/landing/video/demo.mp4';
import presentacionPoster from '@/assets/media/landing/video/presentacion.webp';
import presentacion from '@/assets/media/landing/video/presentacion.mp4';
import type { TVideoId } from '@/types/landing/video';

/** Videos provisionales, con pantallas de ejemplo: para cambiarlos, reemplaza el archivo y su portada. */
export const VIDEOS: Record<TVideoId, { src: string; poster: string; label: string }> = {
  /** 16:9 */
  demo: { src: demo, poster: demoPoster, label: 'Demo de Jormenda' },
  /** 9:16, el del cuadro flotante. */
  presentacion: { src: presentacion, poster: presentacionPoster, label: 'Así registra tu gente' },
};
