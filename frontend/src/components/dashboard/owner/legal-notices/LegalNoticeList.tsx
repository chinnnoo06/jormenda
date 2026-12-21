import { Scale } from 'lucide-react';
import { Badge } from '../../ui/data-display/Badge';

type TLegalNoticeListProps = {
  items: { title: string; text: string; source: string }[];
};

// Catálogo de avisos legales con su fuente (filas como las listas de la referencia).
export const LegalNoticeList = ({ items }: TLegalNoticeListProps) => (
  <ul className="divide-y">
    {items.map((item) => (
      <li key={item.title} className="flex gap-4 px-6 py-4">
        <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border bg-muted text-muted-foreground">
          <Scale className="size-4" aria-hidden />
        </span>
        <div className="min-w-0 space-y-1">
          <p className="text-sm leading-none font-medium">{item.title}</p>
          <p className="text-sm text-muted-foreground">{item.text}</p>
          <Badge tone="muted" className="mt-2 h-auto font-normal whitespace-normal">{item.source}</Badge>
        </div>
      </li>
    ))}
  </ul>
);
