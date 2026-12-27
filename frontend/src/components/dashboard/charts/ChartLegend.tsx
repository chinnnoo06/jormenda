export type TChartLegendItem = {
  name: string;
  color: string;
  /** `line`: raya punteada, para una referencia (p. ej. el límite diario) en vez de una serie. */
  variant?: 'dot' | 'line';
  /** Cifra de la serie (p. ej. su total en horas), en `font-medium` junto al nombre. */
  value?: string;
};

// Leyenda de una gráfica, arriba a la izquierda: el color de cada serie (cuadro con esquinas apenas redondeadas), su nombre
// y, si la trae, su cifra (el texto nunca va en el color de la serie).
export const ChartLegend = ({ items }: { items: TChartLegendItem[] }) => (
  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-secondary lg:text-sm">
    {items.map((item) => (
      <li key={item.name} className="flex items-center gap-2">
        {item.variant === 'line' ? (
          <span className="w-4 border-t-2 border-dashed" style={{ borderColor: item.color }} aria-hidden />
        ) : (
          <span className="size-2 shrink-0 rounded-xs" style={{ background: item.color }} aria-hidden />
        )}
        {item.name}
        {item.value && <span className="tabular-nums font-medium text-main">{item.value}</span>}
      </li>
    ))}
  </ul>
);
