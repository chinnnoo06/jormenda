import { CORRECTION_REASONS, PUNCH_TYPES } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { OptionCards } from '../../ui/form/OptionCards';
import { Select } from '../../ui/form/Select';
import { Textarea } from '../../ui/form/Textarea';
import { Notice } from '../../ui/feedback/Notice';

type TNewCorrectionFormProps = {
  onSubmit: () => void;
};

// Solicitar una corrección: cambiar hora, agregar marca o agregar jornada completa.
export const NewCorrectionForm = ({ onSubmit }: TNewCorrectionFormProps) => (
  <form
    className="space-y-5"
    noValidate
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  >
    <Notice tone="neutral" title="Solo jornadas de los últimos 15 días" />
    <OptionCards
      legend="¿Qué necesitas?"
      name="kind"
      columns={3}
      options={[
        { value: 'change-time', title: 'Cambiar una hora' },
        { value: 'add-punch', title: 'Agregar una marca' },
        { value: 'add-workday', title: 'Agregar jornada completa' },
      ]}
    />
    <div className="grid grid-cols-2 gap-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="correction-date">Día</Label>
        <Input id="correction-date" type="date" defaultValue="2027-01-08" min="2027-01-04" max="2027-01-11" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="correction-punch">Marca</Label>
        <Select id="correction-punch" defaultValue="Salida">
          {PUNCH_TYPES.map((punch) => (
            <option key={punch} value={punch}>{punch}</option>
          ))}
        </Select>
      </div>
    </div>
    <div className="flex flex-col gap-2">
      <Label htmlFor="correction-time">Hora correcta</Label>
      <Input id="correction-time" type="time" defaultValue="14:00" />
    </div>
    <div className="flex flex-col gap-2">
      <Label htmlFor="correction-reason">Motivo</Label>
      <Select id="correction-reason" defaultValue="" required>
        <option value="" disabled>Elige el motivo</option>
        {CORRECTION_REASONS.map((reason) => (
          <option key={reason} value={reason}>{reason}</option>
        ))}
      </Select>
    </div>
    <div className="flex flex-col gap-2">
      <Label htmlFor="correction-note" optional>Nota</Label>
      <Textarea id="correction-note" placeholder="Cuéntale a tu patrón qué pasó" />
    </div>
    <ActionButton type="submit" width="full">Enviar solicitud</ActionButton>
  </form>
);
