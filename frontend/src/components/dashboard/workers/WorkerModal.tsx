import { useState } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import type { TWorker } from '@/types/worker';
import { WEEK_DAYS } from '@/utils/data/catalogs';
import { ActionButton } from '../ui/buttons/ActionButton';
import { ConfirmModal } from '../ui/modal/ConfirmModal';
import { RowField } from '../ui/form/RowField';
import { Modal } from '../ui/modal/Modal';
import type { TWorkerFormValues } from './workerFormSchema';

type TWorkerModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Sin trabajador = alta. */
  worker?: TWorker;
  readOnly?: boolean;
  /** Al guardar un alta (para mostrar el enlace de activación). */
  onCreated?: () => void;
};

const CONDITIONS = ['Ninguna', 'Embarazo', 'Lactancia'] as const;

const EMPTY: TWorkerFormValues = {
  name: '',
  birthDate: '',
  phone: '',
  email: '',
  username: '',
  employeeNumber: '',
  position: '',
  startDate: '2027-01-11',
  start: '',
  end: '',
  restDay: '',
  condition: 'Ninguna',
};

const fromWorker = (worker: TWorker): TWorkerFormValues => ({
  name: worker.name,
  birthDate: '1985-08-22',
  phone: worker.phone,
  email: worker.email ?? '',
  username: worker.username,
  employeeNumber: worker.employeeNumber,
  position: worker.position,
  startDate: '2019-03-15',
  start: worker.schedule?.start ?? '',
  end: worker.schedule?.end ?? '',
  restDay: worker.restDay,
  condition: 'Ninguna',
});

// Alta y edición de un trabajador (solo diseño: la validación y el envío se conectan después).
// La ruta (/empresa/trabajadores/nuevo y …/editar) abre este mismo modal.
export const WorkerModal = ({ open, onOpenChange, worker, readOnly = false, onCreated }: TWorkerModalProps) => {
  const isEdit = Boolean(worker);
  const values = worker ? fromWorker(worker) : EMPTY;
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);

  const close = () => {
    setDirty(false);
    onOpenChange(false);
  };

  // Con cambios sin guardar, pregunta antes de cerrar.
  const requestClose = () => (dirty ? setConfirmClose(true) : close());

  const save = (name: string) => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      if (isEdit) toast.success(`Guardamos los datos de ${name}`);
      else {
        toast.success(`${name || 'El trabajador'} ya está dado de alta`);
        onCreated?.();
      }
      close();
    }, 900);
  };

  return (
    <>
      <Modal
        open={open}
        onClose={requestClose}
        title={isEdit ? 'Editar trabajador' : 'Nuevo trabajador'}
        description={`${isEdit ? `Actualiza los datos de ${worker?.name} aquí.` : 'Da de alta a un trabajador aquí; al guardar te damos su enlace de activación.'} Da clic en guardar cuando termines.`}
        footer={
          <ActionButton type="submit" form="worker-form" loading={saving} disabled={readOnly} title={readOnly ? 'Tu servicio venció: solo puedes consultar.' : undefined}>
            {saving ? 'Guardando…' : 'Guardar cambios'}
            <HiOutlineCheck aria-hidden />
          </ActionButton>
        }
      >
        <form
          id="worker-form"
          noValidate
          onChange={() => setDirty(true)}
          onSubmit={(event) => {
            event.preventDefault();
            save(String(new FormData(event.currentTarget).get('worker-name') ?? ''));
          }}
        >
          <fieldset disabled={readOnly} className="flex flex-col gap-4">
            <RowField id="worker-name" label="Nombre completo" placeholder="Nombre y apellidos" defaultValue={values.name} />
            <RowField id="worker-birth-date" label="Nacimiento" type="date" defaultValue={values.birthDate} />
            <RowField id="worker-phone" label="Teléfono" type="tel" inputMode="tel" mask="phone" placeholder="477 318 9902" defaultValue={values.phone} />
            <RowField id="worker-email" label="Correo" optional type="email" inputMode="email" placeholder="nombre@correo.com" defaultValue={values.email} />
            <RowField id="worker-username" label="Usuario" placeholder="hector.arriaga" defaultValue={values.username} />
            <RowField id="worker-employee-number" label="No. de empleado" placeholder="0004" defaultValue={values.employeeNumber} />
            <RowField id="worker-position" label="Puesto" placeholder="Operador de reparto" defaultValue={values.position} />
            <RowField id="worker-start-date" label="Fecha de alta" type="date" defaultValue={values.startDate} />
            <RowField id="worker-start" label="Entrada" optional type="time" defaultValue={values.start} />
            <RowField id="worker-end" label="Salida" optional type="time" defaultValue={values.end} />
            <RowField id="worker-rest-day" label="Día de descanso" options={WEEK_DAYS} placeholder="Elige el día" defaultValue={values.restDay} />
            {!isEdit && <RowField id="worker-condition" label="Condición" options={CONDITIONS} defaultValue={values.condition} />}
          </fieldset>
        </form>
      </Modal>
      <ConfirmModal
        open={confirmClose}
        onOpenChange={setConfirmClose}
        title="¿Salir sin guardar?"
        desc="Escribiste datos que todavía no se guardan. Si sales, se pierden."
        cancelBtnText="Seguir editando"
        confirmText="Salir sin guardar"
        handleConfirm={() => {
          setConfirmClose(false);
          close();
        }}
      />
    </>
  );
};
