import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';

type TRecordsFilterProps = {
  from: string;
  to: string;
};

// Filtro desde / hasta (máximo 31 días). Va en la URL: ?desde=&hasta=.
export const RecordsFilter = ({ from, to }: TRecordsFilterProps) => (
  <form className="flex flex-col gap-2" onSubmit={(event) => event.preventDefault()}>
    <div className="flex flex-wrap items-end gap-2">
      <div className="flex w-full flex-col gap-2 sm:w-48">
        <Label htmlFor="records-from">Desde</Label>
        <Input id="records-from" type="date" defaultValue={from} />
      </div>
      <div className="flex w-full flex-col gap-2 sm:w-48">
        <Label htmlFor="records-to">Hasta</Label>
        <Input id="records-to" type="date" defaultValue={to} />
      </div>
      <ActionButton type="submit" variant="outline">Ver</ActionButton>
    </div>
    <HelpText>Hasta 31 días.</HelpText>
  </form>
);
