import demoPoster from '@/assets/media/landing/video/demo.webp';
import presentacionPoster from '@/assets/media/landing/video/presentacion.webp';
import presentacion from '@/assets/media/landing/video/presentacion.mp4';

// El video de la demo vive en el backend (se ve con el enlace del correo); aquí solo su portada.
export const DEMO_VIDEO = { poster: demoPoster, label: 'Demo de Jormenda' };

// Provisional, con pantallas de ejemplo (9:16, el del cuadro flotante): para cambiarlo, reemplaza el archivo y su portada.
export const PRESENTATION_VIDEO = { src: presentacion, poster: presentacionPoster, label: 'Así registra tu gente' };
