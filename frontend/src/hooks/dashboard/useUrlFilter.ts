import { useSearchParams } from 'react-router';
import type { TDataTableFilter } from '@/components/dashboard/ui/table/DataTableFacetedFilter';

export type TUrlFilterOption<T extends string> = {
  value: T;
  label: string;
  /** Cómo se escribe en la URL (en español). */
  param: string;
};

type TUseUrlFilterParams<T extends string> = {
  id: string;
  title: string;
  /** Nombre del parámetro en la URL (?estado=, ?tipo=). */
  param: string;
  options: TUrlFilterOption<T>[];
};

// Filtro de una sola opción del DataTable guardado en la URL, para que se pueda compartir el enlace.
export const useUrlFilter = <T extends string>({ id, title, param, options }: TUseUrlFilterParams<T>) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = options.find((option) => option.param === searchParams.get(param))?.value;

  const setValue = (next?: string) =>
    setSearchParams(
      (params) => {
        const option = options.find((item) => item.value === next);
        if (option) params.set(param, option.param);
        else params.delete(param);
        return params;
      },
      { replace: true },
    );

  const filter: TDataTableFilter = {
    id,
    title,
    options: options.map((option) => ({ label: option.label, value: option.value })),
    value: value ? [value] : [],
    onChange: ([next]) => setValue(next),
    single: true,
  };

  return { value, filter };
};
