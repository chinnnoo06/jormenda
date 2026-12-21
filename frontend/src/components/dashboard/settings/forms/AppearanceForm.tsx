import { useState } from 'react';
import { toast } from 'sonner';
import { useTheme } from '@/hooks/useTheme';
import type { TTheme } from '@/types/theme';
import { HiOutlineCheck } from 'react-icons/hi2';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { RadioGroup, RadioGroupItem } from '../../ui/shadcn/radio-group';

// Miniaturas del tema, como en la referencia, con los colores del manual (Hueso / Tinta).
const PREVIEW = {
  light: { frame: 'bg-[#f1ece6]', card: 'bg-white', line: 'bg-[#f1ece6]' },
  dark: { frame: 'bg-[#171213]', card: 'bg-[#2a2324]', line: 'bg-[#6a6360]' },
};

const ThemePreview = ({ tone }: { tone: 'light' | 'dark' }) => {
  const colors = PREVIEW[tone];
  return (
    <div className={`space-y-2 rounded-sm p-2 ${colors.frame}`}>
      <div className={`space-y-2 rounded-md p-2 shadow-xs ${colors.card}`}>
        <div className={`h-2 w-20 rounded-lg ${colors.line}`} />
        <div className={`h-2 w-25 max-w-full rounded-lg ${colors.line}`} />
      </div>
      {[0, 1].map((row) => (
        <div key={row} className={`flex items-center space-x-2 rounded-md p-2 shadow-xs ${colors.card}`}>
          <div className={`h-4 w-4 shrink-0 rounded-full ${colors.line}`} />
          <div className={`h-2 w-25 max-w-full rounded-lg ${colors.line}`} />
        </div>
      ))}
    </div>
  );
};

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
      className="flex flex-col gap-4"
    >
      <fieldset className="flex flex-col gap-2">
        <legend className="sr-only">Tema</legend>
        <RadioGroup value={value} onValueChange={(next) => setValue(next as TTheme)} className="flex max-w-xl flex-col gap-4 pt-2 sm:flex-row">
          {OPTIONS.map((option) => (
            <label key={option.value} className="block cursor-pointer text-xs text-main sm:flex-1 lg:text-sm [&:has([data-state=checked])>div]:border-brand">
              <RadioGroupItem value={option.value} className="sr-only" />
              <div className="items-center rounded-xl border-2 border-line p-2 transition-colors duration-300 hover:border-secondary">
                {option.value === 'system' ? (
                  <div className="grid grid-cols-2 overflow-hidden rounded-sm">
                    <ThemePreview tone="light" />
                    <ThemePreview tone="dark" />
                  </div>
                ) : (
                  <ThemePreview tone={option.value} />
                )}
              </div>
              <span className="block w-full p-2 text-center font-normal">{option.label}</span>
            </label>
          ))}
        </RadioGroup>
      </fieldset>
      <ActionButton type="submit">
        Actualizar preferencias
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
