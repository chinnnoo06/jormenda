import type { TArtName } from '@/types/landing/art';

export type TModuleCard = {
  title: string;
  text: string;
  ratio: [number, number];
  /** Foto a sangre, o pieza animada centrada. */
  photo?: string;
  alt?: string;
  art?: TArtName;
};

export type TModuleTab = { id: string; label: string; badge?: string; heading: string; cards: TModuleCard[] };
