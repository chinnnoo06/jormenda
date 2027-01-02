import { useEffect, useState } from 'react';

// El valor, pero hasta que deja de cambiar unos milisegundos (p. ej. para pedir una cotización sin hacerlo en cada tecla).
export const useDebouncedValue = <T,>(value: T, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};
