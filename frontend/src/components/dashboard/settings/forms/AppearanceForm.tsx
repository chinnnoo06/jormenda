import { useState } from 'react';
import { toast } from 'sonner';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/utils/cn';
import type { TTheme } from '@/types/dashboard/theme';
import { HiOutlineCheck } from 'react-icons/hi2';
import { ActionButton } from '../../ui/buttons/ActionButton';

// Miniatura de un tema con los mismos tokens de la app: scheme-light / scheme-dark fijan el valor de light-dark()
// dentro de la miniatura, sin importar el tema que esté puesto.
const SCHEME = { light: 'scheme-light', dark: 'scheme-dark' } as const;

const ThemePreview = ({ tone }: { tone: 'light' | 'dark' }) => (
  <div className={`flex flex-col gap-2 bg-surface p-2 ${SCHEME[tone]}`}>
    <div className="flex flex-col gap-2 rounded-xl bg-card p-2 shadow-xs">
      <div className="h-2 w-20 max-w-full rounded-full bg-line" />
      <div className="h-2 w-24 max-w-full rounded-full bg-line" />
    </div>
    {[0, 1].map((row) => (
      <div key={row} className="flex items-center gap-2 rounded-xl bg-card p-2 shadow-xs">
        <div className="size-4 shrink-0 rounded-full bg-line" />
        <div className="h-2 w-24 max-w-full rounded-full bg-line" />
      </div>
    ))}
  </div>
);

const OPTIONS: { value: TTheme; label: string }[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'system', label: 'Sistema' },
];

// Apariencia (AppearanceForm de la referencia): claro, oscuro o el del sistema.
export const AppearanceForm = () => {
  const { theme, setTheme } = useTheme();
  const [value, setValue] = useState<TTheme>(theme);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setTheme(value);
        toast.success('Actualizamos tu apariencia', { id: 'update-appearance' });
      }}
      className="flex flex-col gap-6"
    >
      <fieldset className="flex min-w-0 flex-col gap-2">
        <legend className="sr-only">Tema</legend>
        <div className="grid max-w-xl grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-4">
          {OPTIONS.map((option) => (
            <label key={option.value} className="group block min-w-0 cursor-pointer text-xs text-main lg:text-sm [&:has(:checked)>div]:border-brand">
              <input
                type="radio"
                name="theme"
                value={option.value}
                checked={value === option.value}
                onChange={() => setValue(option.value)}
                className="peer sr-only"
              />
              <div className="items-center rounded-xl border-2 border-line p-2 transition-colors duration-300 group-hover:border-secondary peer-focus-visible:ring-[1px] peer-focus-visible:ring-secondary/50">
                <div className={cn('overflow-hidden rounded-xl', option.value === 'system' && 'grid grid-cols-2')}>
                  {option.value === 'system' ? (
                    <>
                      <ThemePreview tone="light" />
                      <ThemePreview tone="dark" />
                    </>
                  ) : (
                    <ThemePreview tone={option.value} />
                  )}
                </div>
              </div>
              <span className="block w-full p-2 text-center font-normal">{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <ActionButton type="submit">
        Actualizar preferencias
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
