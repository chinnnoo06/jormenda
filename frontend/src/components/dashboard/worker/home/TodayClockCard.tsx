import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useModal } from '@/hooks/dashboard/useModal';
import { useOnline } from '@/hooks/dashboard/useOnline';
import { useTimeRecord } from '@/hooks/workday/time-record/useTimeRecord';
import type { TTimeRecordType } from '@/schemas/workday/time-record/time-record.schemas';
import type { TTodayResponse } from '@/schemas/workday/time-record/time-record.response.schemas';
import { TIME_RECORD_ACTION, TIME_RECORD_TYPE_LABEL, WORKDAY_STATE } from '@/utils/data/dashboard/punchLabels';
import { LACTATION_HELP } from '@/utils/data/dashboard/warningTexts';
import { formatRecordTime } from '@/utils/formatDate';
import { formatMinutes } from '@/utils/formatHours';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { Stamp } from '@/components/dashboard/ui/data-display/Stamp';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { ConfirmModal } from '@/components/dashboard/ui/modal/ConfirmModal';

type TTodayClockCardProps = {
  today: TTodayResponse;
  companyTimeZone: string;
  readOnly: boolean;
};

// Su estado, lo trabajado y un botón grande con la siguiente marca válida (allowedActions del backend).
export const TodayClockCard = ({ today, companyTimeZone, readOnly }: TTodayClockCardProps) => {
  const { state, records, allowedActions } = today;
  const { createRecord } = useTimeRecord();
  const online = useOnline();
  const { open: confirmOpen, actions: confirmActions } = useModal();
  const { closeModal } = confirmActions;

  useEffect(() => {
    if (createRecord.error) {
      toast.error(createRecord.error, { id: 'create-time-record' });
      closeModal();
    }
    if (createRecord.success) {
      toast.success(createRecord.success, { id: 'create-time-record' });
      closeModal();
    }
  }, [createRecord.error, createRecord.success, closeModal]);

  // Toda marca se confirma. La última elegida se conserva al cerrar, para que el texto no cambie mientras se anima la salida.
  const [confirmType, setConfirmType] = useState<TTimeRecordType>('clock_in');
  const punch = (type: TTimeRecordType) => {
    setConfirmType(type);
    confirmActions.openModal();
  };
  const time = (iso: string, timeZone: string) => formatRecordTime(iso, timeZone, companyTimeZone);

  // Sin las anuladas. Con varias jornadas en el día, el total es de todas y la entrada es la de la última.
  const active = records.filter((record) => !record.isVoided);
  const clockIns = active.filter((record) => record.type === 'clock_in');
  const clockIn = clockIns.at(-1);
  const last = active.at(-1);
  const worked = clockIns.length > 1 ? `Trabajado hoy (${clockIns.length} jornadas)` : 'Trabajado hoy';

  const caption = !last
    ? 'Todavía no registras tu entrada.'
    : state === 'on_break'
      ? `En descanso desde las ${time(last.time, last.timeZone)}`
      : state === 'working' && clockIn
        ? `${worked} · ${clockIns.length > 1 ? 'volviste a entrar' : 'entraste'} a las ${time(clockIn.time, clockIn.timeZone)}`
        : `${worked} · saliste a las ${time(last.time, last.timeZone)}`;

  // Los descansos de una jornada que suman hasta paidBreakMaxMinutes cuentan como trabajados; si pasan, ninguno cuenta.
  // Con varias jornadas en el día, unas pueden contar y otras no.
  const { breakMinutes, paidBreakMinutes, paidBreakMaxMinutes } = today;
  const maxBreak = formatMinutes(paidBreakMaxMinutes);
  const breakCaption = breakMinutes === 0
    ? null
    : paidBreakMinutes === breakMinutes
      ? `Descanso: ${formatMinutes(breakMinutes)} · cuenta como trabajado (hasta ${maxBreak})`
      : paidBreakMinutes === 0
        ? `Descanso: ${formatMinutes(breakMinutes)} · ya no cuenta como trabajado (pasó de ${maxBreak})`
        : `Descanso: ${formatMinutes(breakMinutes)} · ${formatMinutes(paidBreakMinutes)} cuentan como trabajado (hasta ${maxBreak} por jornada)`;

  const [primary, ...others] = allowedActions;
  const PrimaryIcon = primary ? TIME_RECORD_ACTION[primary].icon : null;

  return (
    <Card>
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            <Badge tone={WORKDAY_STATE[state].tone}>{WORKDAY_STATE[state].label}</Badge>
            {today.isRestDayWorked && <Badge tone="primary">Tu día de descanso</Badge>}
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="tabular-nums text-5xl font-bold text-main lg:text-6xl" aria-live="polite">{formatMinutes(today.workedMinutes)}</p>
            <p className="text-xs text-secondary lg:text-sm">{caption}</p>
            {breakCaption && <p className="text-xs text-secondary lg:text-sm">{breakCaption}</p>}
          </div>
          {last && <Stamp>{`${TIME_RECORD_TYPE_LABEL[last.type]} · ${time(last.time, last.timeZone)}`}</Stamp>}
        </div>

        {readOnly ? (
          <Notice className="w-full text-left" title="No puedes marcar por ahora">
            {online ? 'Por ahora tu empresa no tiene el servicio activo. Habla con tu patrón.' : 'Para marcar necesitas internet. Cuando vuelva la señal, marca normalmente.'}
          </Notice>
        ) : (
          <div className="flex w-full flex-col gap-2">
            {primary && PrimaryIcon && (
              <ActionButton width="full" className="h-14 text-sm lg:h-14 lg:text-base" loading={createRecord.loading} onClick={() => punch(primary)}>
                <PrimaryIcon className="size-5 lg:size-6" aria-hidden />
                {TIME_RECORD_ACTION[primary].label}
              </ActionButton>
            )}
            {others.map((type) => {
              const { label, icon: Icon } = TIME_RECORD_ACTION[type];
              return (
                <ActionButton key={type} width="full" variant="outline" loading={createRecord.loading} onClick={() => punch(type)}>
                  <Icon aria-hidden />
                  {label}
                </ActionButton>
              );
            })}
          </div>
        )}

        {!readOnly && allowedActions.includes('break_start') && <p className="text-xs text-secondary lg:text-sm">{LACTATION_HELP}</p>}
      </div>

      <ConfirmModal
        open={confirmOpen}
        onOpenChange={confirmActions.setOpen}
        title={TIME_RECORD_ACTION[confirmType].confirmTitle}
        desc={`${TIME_RECORD_ACTION[confirmType].confirmText} Si te equivocas, tendrás que pedir una corrección.`}
        confirmText={createRecord.loading ? 'Registrando…' : TIME_RECORD_ACTION[confirmType].label}
        disabled={createRecord.loading}
        handleConfirm={() => createRecord.handleCreate(confirmType)}
      />
    </Card>
  );
};
