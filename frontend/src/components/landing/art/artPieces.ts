import type { ComponentType } from 'react';
import { ClockIn } from '@/components/landing/art/ClockIn';
import { CorrectionCard } from '@/components/landing/art/CorrectionCard';
import { DayCard } from '@/components/landing/art/DayCard';
import { DealCard } from '@/components/landing/art/DealCard';
import { Folder } from '@/components/landing/art/Folder';
import { HoursCounter } from '@/components/landing/art/HoursCounter';
import { LogCard } from '@/components/landing/art/LogCard';
import { MarkedHour } from '@/components/landing/art/MarkedHour';
import { PersonHours } from '@/components/landing/art/PersonHours';
import { PhoneLoop } from '@/components/landing/art/PhoneLoop';
import { ReportCard } from '@/components/landing/art/ReportCard';
import { TeamCard } from '@/components/landing/art/TeamCard';
import { WeekGrid } from '@/components/landing/art/WeekGrid';
import { WeekTotals } from '@/components/landing/art/WeekTotals';
import type { TArtName } from '@/types/landing/art';

/** [pieza, ancho, alto] en em: con eso se calcula el tamaño que llena su marco. */
export const ART = {
  clock: [ClockIn, 17, 14], day: [DayCard, 19, 18], week: [WeekGrid, 24, 17], hours: [HoursCounter, 20, 14], extra: [PersonHours, 23, 17], correction: [CorrectionCard, 20, 17], log: [LogCard, 22, 19],
  phone: [PhoneLoop, 19, 36], team: [TeamCard, 23, 24], deal: [DealCard, 22, 22], report: [ReportCard, 23, 17], folder: [Folder, 21, 20], totals: [WeekTotals, 25, 21], marked: [MarkedHour, 23, 18],
} as const satisfies Record<TArtName, readonly [ComponentType<{ className?: string }>, number, number]>;
