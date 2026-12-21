import type { ComponentPropsWithRef, ReactNode } from 'react';
import { maskPhone } from '@/utils/masks';
import { HelpText } from './HelpText';
import { Input } from './Input';
import { Label } from './Label';
import { Select } from './Select';

type TRowFieldProps = Omit<ComponentPropsWithRef<'input'>, 'id'> & {
  id: string;
  label: string;
  description?: ReactNode;
  optional?: boolean;
  /** Con opciones se muestra una lista. */
  options?: readonly string[];
  /** Formatea el teléfono mientras se escribe («477 318 9902»). */
  mask?: 'phone';
};

// Campo en renglón: etiqueta a la izquierda (2 de 6 columnas) y campo a la derecha (4 de 6).
export const RowField = ({ id, label, description, optional, options, placeholder, mask, defaultValue, disabled, ...props }: TRowFieldProps) => (
  <div className="grid grid-cols-6 items-center gap-x-4 gap-y-2">
    <Label htmlFor={id} optional={optional} className="col-span-2 text-right leading-normal">
      {label}
    </Label>
    <div className="col-span-4">
      {options ? (
        <Select id={id} name={id} defaultValue={(defaultValue as string) ?? ''} disabled={disabled}>
          <option value="" disabled>
            {placeholder ?? 'Elige una opción'}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      ) : (
        <Input
          {...props}
          id={id}
          name={id}
          placeholder={placeholder}
          defaultValue={defaultValue}
          disabled={disabled}
          onChange={mask === 'phone' ? (event) => (event.target.value = maskPhone(event.target.value)) : props.onChange}
        />
      )}
    </div>
    {description && (
      <div className="col-span-4 col-start-3">
        <HelpText>{description}</HelpText>
      </div>
    )}
  </div>
);
