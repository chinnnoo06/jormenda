import type { TOwnerPunchAction } from '@/types/punch';
import { CORRECTION_REASONS, PUNCH_TYPES } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { Select } from '../../ui/form/Select';
import { Textarea } from '../../ui/form/Textarea';
import { Modal } from '../../ui/modal/Modal';

type TOwnerPunchModalProps = {
  action: TOwnerPunchAction | null;
  onClose: () => void;
};

const TITLE: Record<TOwnerPunchAction, string> = {
  'change-time': 'Corregir la hora de una marca',
  'add-punch': 'Agregar una marca que falta',
  'add-workday': 'Agregar una jornada completa',
  'confirm-exit': 'Confirmar la salida',
};

// Corrección del patrón: el trabajador recibe un aviso con la hora anterior y la nueva, y puede aceptarla o impugnarla.
export const OwnerPunchModal = ({ action, onClose }: TOwnerPunchModalProps) => (
  <Modal
    open={Boolean(action)}
    onClose={onClose}
    title={action ? TITLE[action] : ''}
    description={
      action === 'confirm-exit'
        ? 'Fue un cierre automático. Confirma la hora o corrígela. Las horas extra de esa jornada se calculan al confirmarla.'
        : 'El trabajador recibe un aviso con el cambio y puede aceptarlo o impugnarlo.'
    }
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton onClick={onClose}>{action === 'confirm-exit' ? 'Confirmar salida' : 'Guardar corrección'}</ActionButton>
      </>
    }
  >
    <div className="grid gap-4 sm:grid-cols-2">
      {action === 'add-workday' ? (
        <>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="punch-date">Fecha</Label>
            <Input id="punch-date" type="date" defaultValue="2027-01-10" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="punch-in">Entrada</Label>
            <Input id="punch-in" type="time" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="punch-out">Salida</Label>
            <Input id="punch-out" type="time" />
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <Label htmlFor="punch-date">Fecha</Label>
            <Input id="punch-date" type="date" defaultValue="2027-01-08" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="punch-type">Marca</Label>
            <Select id="punch-type" defaultValue={action === 'confirm-exit' ? 'Salida' : ''} required>
              <option value="" disabled>Elige la marca</option>
              {PUNCH_TYPES.map((punch) => (
                <option key={punch} value={punch}>{punch}</option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="punch-time">{action === 'confirm-exit' ? 'Hora de salida' : 'Hora correcta'}</Label>
            <Input id="punch-time" type="time" defaultValue={action === 'confirm-exit' ? '15:00' : undefined} />
          </div>
        </>
      )}
      {action !== 'confirm-exit' && (
        <>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="punch-reason">Motivo</Label>
            <Select id="punch-reason" defaultValue="" required>
              <option value="" disabled>Elige el motivo</option>
              {CORRECTION_REASONS.map((reason) => (
                <option key={reason} value={reason}>{reason}</option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="punch-note" optional>Nota</Label>
            <Textarea id="punch-note" placeholder="Ej. Lo confirmó por WhatsApp." />
          </div>
        </>
      )}
    </div>
  </Modal>
);
