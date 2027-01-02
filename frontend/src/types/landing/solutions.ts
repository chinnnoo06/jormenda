import type { TArtName } from '@/types/landing/art';
import type { TFaqItem } from '@/types/landing/sections';

export type TSectorCard = { href: string; name: string; text: string; photo: string; alt: string };

type TSolutionSplit = { photo: string; alt: string; art: TArtName; title: string; text: string; points: string[] };


/** Una semana de ejemplo del giro: las horas de lunes a domingo (0 = descanso) y lo que conviene notar. */
export type TSectorWeek = { label: string; hours: number[]; note: string };

export type TSectorPage = {
  name: string;
  title: string;
  highlight: string;
  text: string;
  week: TSectorWeek;
  statement: { title: string; highlight: string; trail?: string; text: string };
  law: [string, string][];
  split: TSolutionSplit;
  today: string[];
  faq: TFaqItem[];
};

export type TSizeCard = { href: string; size: string; mark: string; text: string; tone: 'brand' | 'ink' | 'pink' };

/** Página de un tamaño. `seats` es el rango de personas del tamaño, para el precio del catálogo. */
export type TSizePage = {
  size: string;
  title: string;
  highlight: string;
  text: string;
  seats: [number, number];
  priority: [string, string];
  statement: { title: string; highlight: string; trail?: string; text: string };
  duties: [string, string][];
  split: TSolutionSplit;
  faq: TFaqItem[];
};
