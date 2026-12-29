import type { TArtName } from '@/types/landing/art';
import type { TArtCard, TFaqItem } from '@/types/landing/sections';

type TSolutionSplit = { photo: string; alt: string; art: TArtName; title: string; text: string; points: string[] };

type TSolutionBase = { title: string; text: string; photo: string; alt: string; lit: string; cards: TArtCard[]; split: TSolutionSplit; faq: TFaqItem[] };

export type TSectorPage = TSolutionBase & { name: string; cardsTitle: string; today: string[] };

export type TSizePage = TSolutionBase & { size: string; nav: string; price: string; priority: [string, string] };
