import { useState } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { WEEK_DAYS } from '@/utils/data/catalogs';
import { COMPANY } from '@/utils/data/company';
import { ConfirmModal } from '../../ui/modal/ConfirmModal';
import { Alert, AlertDescription, AlertTitle } from '../../ui/shadcn/alert';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { Select } from '../../ui/form/Select';

type TWeekStartFormProps = {
  readOnly: boolean;
};

// Inicio de semana: día actual, cambio programado y confirmación.
export const WeekStartForm = ({ readOnly }: TWeekStartFormProps) => {
  const { day, from, shortWeek } = COMPANY.scheduledWeekStart;
  const [next, setNext] = useState(day);
  const [open, setOpen] = useState(false);
  const { pending, wrap } = usePendingSubmit();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setOpen(true);
      }}
      className="flex flex-col gap-8"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="current-week-start">Día actual</Label>
        <Input id="current-week-start" value={COMPANY.weekStart} disabled readOnly />
      </div>
      <Alert>
        <AlertTitle>Cambio programado: {day.toLowerCase()}, desde el {from}</AlertTitle>
        <AlertDescription>{shortWeek}</AlertDescription>
      </Alert>
      <div className="flex flex-col gap-2">
        <Label htmlFor="next-week-start">Nuevo día de inicio</Label>
        <Select id="next-week-start" value={next} onChange={(event) => setNext(event.target.value)} disabled={readOnly}>
          {WEEK_DAYS.map((weekDay) => (
            <option key={weekDay} value={weekDay}>
              {weekDay}
            </option>
          ))}
        </Select>
        <HelpText>El cambio aplica desde la siguiente semana completa; nunca a mitad de un corte.</HelpText>
      </div>
      <ActionButton type="submit" loading={pending} disabled={readOnly}>
        {pending ? 'Guardando…' : 'Programar cambio'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
      <ConfirmModal
        open={open}
        onOpenChange={setOpen}
        title="¿Cambiar el inicio de semana?"
        desc={`Las semanas empezarán en ${next.toLowerCase()} desde el ${from}. ${shortWeek}`}
        confirmText="Confirmar cambio"
        handleConfirm={() => {
          setOpen(false);
          wrap(() => toast.success('Programamos el cambio de inicio de semana', { description: `Aplica desde el ${from}.` }))(undefined);
        }}
      />
    </form>
  );
};
