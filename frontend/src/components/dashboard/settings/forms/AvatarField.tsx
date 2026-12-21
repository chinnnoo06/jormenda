import { useEffect, useId, useRef, useState } from 'react';
import { HiOutlineArrowUpTray, HiOutlineTrash } from 'react-icons/hi2';
import { CgSpinner } from 'react-icons/cg';
import { toast } from 'sonner';
import { cn } from '@/utils/cn';
import { Avatar } from '../../ui/data-display/Avatar';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Label } from '../../ui/form/Label';

type TAvatarFieldProps = {
  label: string;
  initials: string;
  description: string;
  /** Cuadrado para logos; redondo para fotos. */
  square?: boolean;
  disabled?: boolean;
};

// Foto o logo: vista previa, «Cambiar» y «Quitar», con la misma jerarquía que los demás campos.
export const AvatarField = ({ label, initials, description, square = false, disabled = false }: TAvatarFieldProps) => {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string>();
  // Subida de ejemplo: barra determinada (0–100 %) porque tarda más de 1 s y se conoce el tamaño.
  const [progress, setProgress] = useState<number | null>(null);
  const [pendingSrc, setPendingSrc] = useState<string>();

  useEffect(() => {
    if (progress === null) return;
    if (progress >= 100) {
      const done = window.setTimeout(() => {
        setSrc(pendingSrc);
        setProgress(null);
        toast.success(`Subimos ${square ? 'el logo' : 'la foto'}`);
      }, 250);
      return () => window.clearTimeout(done);
    }
    const tick = window.setTimeout(() => setProgress((value) => Math.min(100, (value ?? 0) + 12)), 120);
    return () => window.clearTimeout(tick);
  }, [progress, pendingSrc, square]);

  const uploading = progress !== null;

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar initials={initials} src={src} size="lg" shape={square ? 'square' : 'circle'} className={cn('transition-opacity duration-300', uploading && 'opacity-40')} />
          {uploading && <CgSpinner className="absolute inset-0 m-auto size-6 animate-spin text-brand motion-reduce:animate-none" aria-hidden />}
        </div>
        <div className="flex gap-2">
          <ActionButton variant="outline" disabled={disabled || uploading} onClick={() => input.current?.click()}>
            <HiOutlineArrowUpTray aria-hidden />
            {uploading ? 'Subiendo…' : 'Cambiar'}
          </ActionButton>
          <ActionButton
            variant="ghost"
            disabled={disabled || !src || uploading}
            onClick={() => {
              setSrc(undefined);
              toast.success(`Quitamos ${square ? 'el logo' : 'la foto'}`);
            }}
          >
            <HiOutlineTrash aria-hidden />
            Quitar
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
            if (!file) return;
            if (file.size > 2 * 1024 * 1024) {
              toast.warning('La imagen pesa más de 2 MB', { description: 'Elige una más ligera.' });
              return;
            }
            setPendingSrc(URL.createObjectURL(file));
            setProgress(0);
            event.target.value = '';
          }}
        />
      </div>
      {uploading ? (
        <div className="grid max-w-xs gap-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Subiendo ${square ? 'el logo' : 'la foto'}`}>
          <div className="h-2 overflow-hidden rounded-full bg-surface">
            <div className="h-full rounded-full bg-brand transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
          </div>
          <p className="cifra text-xs text-secondary lg:text-sm">Subiendo… {progress} %</p>
        </div>
      ) : (
        <HelpText>{description}</HelpText>
      )}
    </div>
  );
};
