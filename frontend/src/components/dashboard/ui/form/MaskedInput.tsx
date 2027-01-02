import { useState } from 'react';
import { maskCurp, maskPhone, maskRfc } from '@/utils/dashboard/masks';
import { Input, type TInputProps } from './Input';

type TMask = 'phone' | 'rfc12' | 'rfc13' | 'curp';

const MAX_LENGTH: Record<TMask, number> = { phone: 12, rfc12: 12, rfc13: 13, curp: 18 };

type TMaskedInputProps = Omit<TInputProps, 'value' | 'defaultValue'> & {
  mask: TMask;
  defaultValue?: string;
};

const format = (mask: TMask, value: string) => {
  if (mask === 'phone') return maskPhone(value);
  if (mask === 'curp') return maskCurp(value);
  return maskRfc(value, mask === 'rfc12' ? 12 : 13);
};

// Formatea mientras se escribe (teléfono «477 318 9902», RFC y CURP en mayúsculas). La validación va en el esquema del formulario.
export const MaskedInput = ({ mask, defaultValue = '', onChange, ...props }: TMaskedInputProps) => {
  const [value, setValue] = useState(() => format(mask, defaultValue));

  // Si cambia el tipo de persona, el RFC se recorta al nuevo largo.
  const [lastMask, setLastMask] = useState(mask);
  if (lastMask !== mask) {
    setLastMask(mask);
    setValue(format(mask, value));
  }

  const isPhone = mask === 'phone';

  return (
    <Input
      {...props}
      value={value}
      inputMode={isPhone ? 'tel' : 'text'}
      autoCapitalize={isPhone ? undefined : 'characters'}
      maxLength={MAX_LENGTH[mask]}
      onChange={(event) => {
        event.target.value = format(mask, event.target.value);
        setValue(event.target.value);
        onChange?.(event);
      }}
    />
  );
};
