import type { TArtName } from '@/types/landing/art';

/** Foto a sangre, o pieza animada centrada. */
export type TModuleCard = { title: string; text: string; ratio: [number, number] } & (
  | { photo: string; alt: string; art?: undefined }
  | { art: TArtName; photo?: undefined; alt?: undefined }
);

export type TModuleTab = { id: string; label: string; cards: TModuleCard[] };
