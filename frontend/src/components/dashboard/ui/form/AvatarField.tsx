import { useId, useRef } from 'react';
import { HiOutlineArrowUpTray, HiOutlineTrash } from 'react-icons/hi2';
import { CgSpinner } from 'react-icons/cg';
import { cn } from '@/utils/cn';
import { Avatar } from '../data-display/Avatar';
import { ActionButton } from '../buttons/ActionButton';
import { HelpText } from './HelpText';
import { Label } from './Label';

type TAvatarFieldProps = {
  label: string;
  initials: string;
  help: string;
  /** La imagen guardada; sin ella se muestran las iniciales. */
  currentUrl?: string;
  /** Cuadrado para logos; redondo para fotos. */
  shape?: 'circle' | 'square';
  disabled?: boolean;
  uploading?: boolean;
  removing?: boolean;
  onSelect?: (file: File) => void;
  onRemove?: () => void;
};

// Foto o logo: vista previa, «Cambiar» y «Quitar». Se sube o se quita al momento, sin esperar al botón del formulario.
export const AvatarField = ({ label, initials, help, currentUrl, shape = 'circle', disabled = false, uploading = false, removing = false, onSelect, onRemove }: TAvatarFieldProps) => {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const busy = uploading || removing;

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative">
          <Avatar initials={initials} src={currentUrl} size="lg" shape={shape} className={cn('transition-opacity duration-300', busy && 'opacity-40')} />
          {busy && <CgSpinner className="absolute inset-0 m-auto size-6 animate-spin text-brand motion-reduce:animate-none" aria-hidden />}
        </div>
        <div className="flex flex-wrap gap-2">
          <ActionButton variant="outline" disabled={disabled || busy} onClick={() => input.current?.click()}>
            <HiOutlineArrowUpTray aria-hidden />
            {uploading ? 'Subiendo…' : currentUrl ? 'Cambiar' : 'Subir'}
          </ActionButton>
          <ActionButton variant="ghost" disabled={disabled || !currentUrl || busy} onClick={onRemove}>
            <HiOutlineTrash aria-hidden />
            {removing ? 'Quitando…' : 'Quitar'}
          </ActionButton>
        </div>
        <input
          ref={input}
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onSelect?.(file);
            event.target.value = '';
          }}
        />
      </div>
      <HelpText>{help}</HelpText>
    </div>
  );
};
