import type { ElementType } from 'react';
import { HiOutlineArrowRightOnRectangle, HiOutlinePause, HiOutlinePlay } from 'react-icons/hi2';
import type { TBadgeLabel } from '@/types/dashboard/badge';
import type { TWorkdayState } from '@/schemas/workday/time-record/time-record.response.schemas';
import type { TTimeRecordStatus, TTimeRecordType } from '@/schemas/workday/time-record/time-record.schemas';

export const TIME_RECORD_TYPE_LABEL: Record<TTimeRecordType, string> = {
  clock_in: 'Entrada',
  break_start: 'Inicio de descanso',
  break_end: 'Fin de descanso',
  clock_out: 'Salida',
};

// Solo los estados que se marcan: «ok» no lleva etiqueta.
export const TIME_RECORD_STATUS: Record<Exclude<TTimeRecordStatus, 'ok'>, TBadgeLabel> = {
  needs_review: { label: 'A revisar', tone: 'alert' },
  disputed: { label: 'En desacuerdo', tone: 'alert' },
};

// Marcas que ya no cuentan o que cambiaron (además de su estado).
export const TIME_RECORD_FLAG = {
  voided: { label: 'Anulada', tone: 'alert' },
  corrected: { label: 'Corregida', tone: 'muted' },
  pendingRequest: { label: 'Solicitud pendiente', tone: 'alert' },
} as const satisfies Record<string, TBadgeLabel>;

// Estado de la jornada del trabajador (GET /my-workday/today).
export const WORKDAY_STATE: Record<TWorkdayState, TBadgeLabel> = {
  working: { label: 'Trabajando', tone: 'active' },
  on_break: { label: 'En descanso', tone: 'alert' },
  none: { label: 'Fuera de turno', tone: 'muted' },
};

// El botón de cada marca en la pantalla «Hoy» del trabajador y su confirmación (toda marca se confirma: una por
// error obliga a pedir una corrección).
export const TIME_RECORD_ACTION: Record<TTimeRecordType, { label: string; icon: ElementType; confirmTitle: string; confirmText: string }> = {
  clock_in: { label: 'Registrar entrada', icon: HiOutlinePlay, confirmTitle: '¿Registrar tu entrada?', confirmText: 'Empieza tu jornada de hoy con la hora de este momento.' },
  break_start: { label: 'Iniciar descanso', icon: HiOutlinePause, confirmTitle: '¿Iniciar tu descanso?', confirmText: 'Tu descanso empieza a contar desde este momento.' },
  break_end: { label: 'Terminar descanso', icon: HiOutlinePlay, confirmTitle: '¿Terminar tu descanso?', confirmText: 'Regresas a tu jornada desde este momento.' },
  clock_out: { label: 'Registrar salida', icon: HiOutlineArrowRightOnRectangle, confirmTitle: '¿Registrar tu salida?', confirmText: 'Se cierra tu jornada de hoy con la hora de este momento.' },
};
