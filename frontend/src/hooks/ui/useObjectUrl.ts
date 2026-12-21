import { useEffect, useMemo } from 'react';

/** URL temporal para mostrar un archivo elegido; se libera al cambiarlo o al desmontar. */
export const useObjectUrl = (file?: File | null) => {
  const url = useMemo(() => (file ? URL.createObjectURL(file) : undefined), [file]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  return url;
};
