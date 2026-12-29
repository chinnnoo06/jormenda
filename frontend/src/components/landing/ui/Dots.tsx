import { cn } from '@/utils/cn';

export function Dots({
  count,
  active,
  onSelect,
  label,
  className,
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn('flex items-center gap-12', className)}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          data-dot={i}
          aria-current={i === active}
          aria-label={`Mostrar ${i + 1} de ${count}`}
          onClick={() => onSelect(i)}
          className={cn(
            'size-8 rounded-full transition-[background-color,transform] duration-200',
            i === active ? 'scale-120 bg-landing-brand' : 'bg-landing-line landing-hover:bg-landing-mute',
          )}
        />
      ))}
    </div>
  );
}
