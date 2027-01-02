import type { TArtName } from '@/types/landing/art';

export type TFaqItem = { question: string; answer: string };

export type TArtCard = { art: TArtName; title: string; text: string };

/** Pestaña de `TabbedPhotos`: su foto, el aviso que flota encima y su texto. */
export type TTabbedItem = { image: string; alt: string; notice: [string, string]; title: string; text: string };

/** Cifra grande con su título y su explicación (`BigNumbers` y `ScrollStory`). */
export type TMarkItem = { mark: string; title: string; text: string };

/** Botón: texto y destino. */
export type TCta = [label: string, href: string];
