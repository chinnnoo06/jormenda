import type { TArtName } from '@/types/landing/art';

export type TFaqItem = { question: string; answer: string };

export type TArtCard = { art: TArtName; title: string; text: string };

export type TTrialStep = { when: string; title: string; text: string };

/** Botón: texto y destino. */
export type TCta = [label: string, href: string];
