import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { DEMO_PARTS } from '@/utils/data/landing/demo';

// Junto al formulario: qué se ve en el video.
export const DemoParts = () => (
  <div className="flex h-full flex-col gap-12 rounded-3xl bg-main p-6 text-on-brand lg:p-12">
    <div className="flex flex-col gap-4">
      <SectionTitle size="card" tone="light" as="h2">
        Qué vas a ver
      </SectionTitle>
      <p className="text-sm text-on-brand/80 lg:text-base">Una jornada completa, en menos de un minuto.</p>
    </div>
    <ol className="flex flex-col">
      {DEMO_PARTS.map((part, i) => (
        <li key={part.title} className="flex gap-4 border-t border-on-brand/30 py-6 last:pb-0">
          <span aria-hidden="true" className="text-base font-medium text-brand lg:text-lg">
            {i + 1}
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-base font-medium lg:text-lg">{part.title}</span>
            <span className="text-sm text-on-brand/80 lg:text-base">{part.text}</span>
          </span>
        </li>
      ))}
    </ol>
  </div>
);
