import type { TConditionAction } from '@/types/worker';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { OptionCards } from '../../ui/form/OptionCards';
import { Textarea } from '../../ui/form/Textarea';
import { Modal } from '../../ui/modal/Modal';

type TConditionModalProps = {
  action: TConditionAction | null;
  onClose: () => void;
};

const TITLE: Record<TConditionAction, string> = {
  register: 'Registrar embarazo o lactancia',
  end: 'Terminar la condición vigente',
  edit: 'Corregir la condición vigente',
};

// Registrar, terminar (con fecha de fin) o corregir la condición vigente.
export const ConditionModal = ({ action, onClose }: TConditionModalProps) => (
  <Modal
    open={Boolean(action)}
    onClose={onClose}
    title={action ? TITLE[action] : ''}
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton onClick={onClose}>Guardar</ActionButton>
      </>
    }
  >
    <div className="space-y-5">
      {action === 'end' ? (
        <div className="flex flex-col gap-2">
          <Label htmlFor="condition-end">Fecha de fin</Label>
          <Input id="condition-end" type="date" defaultValue="2027-01-11" />
        </div>
      ) : (
        <>
          <OptionCards
            legend="Condición"
            name="condition"
            defaultValue={action === 'edit' ? 'lactation' : 'pregnancy'}
            options={[
              { value: 'pregnancy', title: 'Embarazo' },
              { value: 'lactation', title: 'Lactancia' },
            ]}
          />
          <div className="flex flex-col gap-2">
            <Label htmlFor="condition-start">Fecha de inicio</Label>
            <Input id="condition-start" type="date" defaultValue={action === 'edit' ? '2027-01-06' : undefined} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="condition-note" optional>Nota</Label>
            <Textarea id="condition-note" placeholder="Ej. Regresó de incapacidad por maternidad." />
          </div>
        </>
      )}
    </div>
  </Modal>
);
