import type { UseFormRegisterReturn } from 'react-hook-form';
import type { TCatalogItem } from '@/schemas/catalog/catalog.response.schemas';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Label } from '@/components/dashboard/ui/form/Label';
import { Select } from '@/components/dashboard/ui/form/Select';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { Textarea } from '@/components/dashboard/ui/form/Textarea';

type TCorrectionReasonFieldsProps = {
  reasons: TCatalogItem[];
  reasonField: UseFormRegisterReturn<'reasonId'>;
  noteField: UseFormRegisterReturn<'note'>;
  reasonError?: string;
  noteError?: string;
  /** Quién la escribe: cambia el ejemplo y la ayuda de la nota. */
  audience?: 'owner' | 'worker';
};

const NOTE_TEXT = {
  owner: { placeholder: 'Ej. Lo confirmó por WhatsApp.', help: 'El trabajador la ve junto con el cambio. Máximo 500 caracteres.' },
  worker: { placeholder: 'Ej. Llegué a las 8:00, pero no tenía señal.', help: 'Tu patrón la ve junto con tu solicitud. Máximo 500 caracteres.' },
};

// Motivo y nota: los llevan todas las correcciones, del dueño y las que pide el trabajador.
export const CorrectionReasonFields = ({ reasons, reasonField, noteField, reasonError, noteError, audience = 'owner' }: TCorrectionReasonFieldsProps) => (
  <>
    <div className="flex flex-col gap-2">
      <Label htmlFor="correctionReason">Motivo</Label>
      <Select id="correctionReason" required aria-invalid={!!reasonError} {...reasonField}>
        <option value="" disabled>Elige el motivo</option>
        {reasons.map((reason) => (
          <option key={reason.id} value={String(reason.id)}>{reason.name}</option>
        ))}
      </Select>
      {reasonError && <SpanError message={reasonError} />}
    </div>
    <div className="flex flex-col gap-2">
      <Label htmlFor="correctionNote" optional>Nota</Label>
      <Textarea id="correctionNote" placeholder={NOTE_TEXT[audience].placeholder} aria-invalid={!!noteError} {...noteField} />
      {noteError ? <SpanError message={noteError} /> : <HelpText>{NOTE_TEXT[audience].help}</HelpText>}
    </div>
  </>
);
