type TChartTooltipProps = {
  active?: boolean;
  label?: string | number;
  payload?: { name?: string | number; value?: number | string; color?: string; dataKey?: string | number }[];
  /** Cómo se escribe cada valor (p. ej. «7:35 h»). */
  format: (value: number) => string;
  /** Cómo se escribe el título (p. ej. «Semana del 4 al 10 ene»). */
  labelFormat?: (label: string | number | undefined) => string;
  /** Línea de total al pie. */
  showTotal?: boolean;
};

// Recuadro que aparece al pasar el cursor por una gráfica: el valor exacto de cada serie (las que valen 0 no salen).
export const ChartTooltip = ({ active, label, payload, format, labelFormat, showTotal = false }: TChartTooltipProps) => {
  const items = (payload ?? []).filter((item) => Number(item.value ?? 0) > 0);
  if (!active || !payload?.length) return null;
  const total = items.reduce((sum, item) => sum + Number(item.value ?? 0), 0);

  return (
    <div className="flex min-w-40 flex-col gap-2 rounded-xl border border-line bg-card px-4 py-2 text-xs text-main shadow-md lg:text-sm">
      <p className="font-medium">{labelFormat ? labelFormat(label) : label}</p>
      {items.length > 0 ? (
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={String(item.dataKey)} className="flex items-center gap-2">
              <span className="size-2 shrink-0 rounded-xs" style={{ background: item.color }} aria-hidden />
              <span className="text-secondary">{item.name}</span>
              <span className="tabular-nums ml-auto pl-4 font-medium">{format(Number(item.value ?? 0))}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-secondary">Sin horas</p>
      )}
      {showTotal && items.length > 1 && (
        <p className="flex justify-between border-t border-line pt-2 font-medium">
          Total <span className="tabular-nums">{format(total)}</span>
        </p>
      )}
    </div>
  );
};
