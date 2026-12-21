import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';

type TWorkerHistoryFilterProps = {
  from: string;
  to: string;
};

// Filtro desde / hasta (máximo 31 días), en columna para celular.
export const WorkerHistoryFilter = ({ from, to }: TWorkerHistoryFilterProps) => (
  <form className="mb-4 flex flex-col gap-2" onSubmit={(event) => event.preventDefault()}>
    <div className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="history-from">Desde</Label>
        <Input id="history-from" type="date" defaultValue={from} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="history-to">Hasta</Label>
        <Input id="history-to" type="date" defaultValue={to} />
      </div>
      <ActionButton type="submit" variant="outline">Ver</ActionButton>
    </div>
    <HelpText>Hasta 31 días.</HelpText>
  </form>
);
