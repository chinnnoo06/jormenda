import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2';
import { IconButton } from '../ui/buttons/IconButton';
import { Badge } from '../ui/data-display/Badge';

type TWeekNavigatorProps = {
  label: string;
  caption?: string;
  /** Sin función, la flecha queda deshabilitada (no hay semana anterior o siguiente). */
  onPrevious?: () => void;
  onNext?: () => void;
  /** Lo que se navega, para el nombre de las flechas («Año» en incidencias). */
  unit?: string;
};

// Flechas para ir al periodo anterior o siguiente (la semana en ?semana=, el año de incidencias en ?anio=).
// Un solo renglón del alto de los botones; la nota (semana en curso, semana corta) va como etiqueta.
export const WeekNavigator = ({ label, caption, onPrevious, onNext, unit = 'Semana' }: TWeekNavigatorProps) => (
  <div className="flex flex-wrap items-center gap-2">
    <div className="flex items-center gap-2">
      <IconButton variant="outline" aria-label={`${unit} anterior`} disabled={!onPrevious} onClick={onPrevious}>
        <HiOutlineChevronLeft aria-hidden />
      </IconButton>
      <p className="tabular-nums px-2 text-xs font-medium whitespace-nowrap lg:text-sm">{label}</p>
      <IconButton variant="outline" aria-label={`${unit} siguiente`} disabled={!onNext} onClick={onNext}>
        <HiOutlineChevronRight aria-hidden />
      </IconButton>
    </div>
    {caption && <Badge tone="muted">{caption}</Badge>}
  </div>
);
