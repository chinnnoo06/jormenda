import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { formatLocalDate } from '@/utils/formatDate';

// Qué marca o jornada toca la corrección: «Salida del 12 dic 2026», «Jornada del 12 dic 2026».
export const correctionTarget = ({ kind, recordType, localDate }: TCorrection) =>
  `${kind === 'add_workday' || kind === 'void_workday' || !recordType ? 'Jornada' : TIME_RECORD_TYPE_LABEL[recordType]} del ${formatLocalDate(localDate)}`;
