import type { ComponentType } from 'react';
import { ClockIn } from '@/components/landing/illustrations/ClockIn';
import { CorrectionCard } from '@/components/landing/illustrations/CorrectionCard';
import { DayCard } from '@/components/landing/illustrations/DayCard';
import { DealCard } from '@/components/landing/illustrations/DealCard';
import { Folder } from '@/components/landing/illustrations/Folder';
import { HoursCounter } from '@/components/landing/illustrations/HoursCounter';
import { LogCard } from '@/components/landing/illustrations/LogCard';
import { MarkedHour } from '@/components/landing/illustrations/MarkedHour';
import { PersonHours } from '@/components/landing/illustrations/PersonHours';
import { PhoneLoop } from '@/components/landing/illustrations/PhoneLoop';
import { ReportCard } from '@/components/landing/illustrations/ReportCard';
import { TeamCard } from '@/components/landing/illustrations/TeamCard';
import { WeekGrid } from '@/components/landing/illustrations/WeekGrid';
import { WeekTotals } from '@/components/landing/illustrations/WeekTotals';
import type { TArtName } from '@/types/landing/art';

/** [pieza, ancho, alto] en em: con eso se calcula el tamaño que llena su marco. */
export const ART = {
  clock: [ClockIn, 17, 14], day: [DayCard, 19, 18], week: [WeekGrid, 24, 17], hours: [HoursCounter, 20, 14], extra: [PersonHours, 23, 17], correction: [CorrectionCard, 20, 17], log: [LogCard, 22, 19],
  phone: [PhoneLoop, 19, 36], team: [TeamCard, 23, 24], deal: [DealCard, 22, 22], report: [ReportCard, 23, 17], folder: [Folder, 21, 20], totals: [WeekTotals, 25, 21], marked: [MarkedHour, 23, 18],
} as const satisfies Record<TArtName, readonly [ComponentType<{ className?: string }>, number, number]>;
