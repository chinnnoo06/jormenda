import { useId, type ChangeEvent } from 'react';
import { useObjectUrl } from '@/hooks/ui/useObjectUrl';
import { HiOutlineArrowUpTray, HiOutlineTrash } from 'react-icons/hi2';
import { Avatar } from '../data-display/Avatar';
import { ActionButton } from '../buttons/ActionButton';
import { BUTTON_BASE, BUTTON_VARIANT, BUTTON_WIDTH } from '../buttons/styles';
import { cn } from '@/utils/cn';
import { HelpText } from './HelpText';
import { SpanError } from './SpanError';

type TImageFieldProps = {
  image: File | null;
  onChange: (image: File | null) => void;
  label: string;
  initials: string;
  help: string;
  error?: string;
  /** Al editar: la imagen guardada, que se ve mientras no se elija otra. */
  currentUrl?: string;
  shape?: 'circle' | 'square';
  optional?: boolean;
  disabled?: boolean;
};

export const ImageField = ({ image, onChange, label, initials, help, error, currentUrl, shape = 'circle', optional = false, disabled = false }: TImageFieldProps) => {
  const id = useId();
  const preview = useObjectUrl(image);

  const onSelect = (event: ChangeEvent<HTMLInputElement>) => {
    // Cancelar el selector no borra la imagen ya elegida.
    const file = event.target.files?.[0];
    if (file) onChange(file);
    event.target.value = '';
  };

  const src = preview ?? currentUrl;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar initials={initials} src={src} alt={image ? `Vista previa: ${image.name}` : label} size="lg" shape={shape} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-xs leading-none font-medium text-main lg:text-sm">
          {label}
          {optional && <span className="ml-2 font-normal text-secondary">(opcional)</span>}
        </p>
        {error ? (
          <SpanError message={error} />
        ) : (
          <HelpText>{currentUrl && image ? 'Al guardar, la imagen actual se reemplaza por esta.' : help}</HelpText>
        )}
        <div className="flex flex-wrap gap-2">
          <label
            htmlFor={id}
            className={cn(BUTTON_BASE, BUTTON_WIDTH.fit, BUTTON_VARIANT.outline, 'relative has-focus-visible:ring-[1px] has-focus-visible:ring-secondary/50', disabled && 'pointer-events-none opacity-50')}
          >
            <HiOutlineArrowUpTray aria-hidden />
            {src ? 'Cambiar' : 'Subir imagen'}
            <input id={id} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={disabled} onChange={onSelect} />
          </label>
          {image && (
            <ActionButton variant="ghost" disabled={disabled} onClick={() => onChange(null)} aria-label={`Quitar ${image.name}`}>
              <HiOutlineTrash aria-hidden />
              Quitar
            </ActionButton>
          )}
        </div>
      </div>
    </div>
  );
};
