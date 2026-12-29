import { PILL, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

/** Cierre de las páginas de demo y prueba: regresa al formulario. */
export function FormClosing({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <section className="landing-shell mt-96 md:mt-180">
      <div className={cn('flex flex-col items-start gap-26 rounded-landing-card-sm bg-landing-brand p-26 py-50 text-white md:rounded-landing-card md:p-80 lg:flex-row lg:items-end lg:justify-between', TABLET)}>
        <div className="max-w-900">
          <h2 className="text-[length:min(calc(3.4*var(--landing-rem)),9.4vw)]/[1.06] font-semibold tracking-[-0.02em] text-balance md:text-[calc(5.6*var(--landing-rem))]/[1.04]">{title}</h2>
          <p className="mt-16 text-[calc(1.7*var(--landing-rem))]/[1.4] text-white/90 md:mt-24 md:text-[calc(2.1*var(--landing-rem))]/[1.4]">{text}</p>
        </div>
        <a href="#formulario" className={cn(PILL, 'shrink-0 bg-white px-34 text-landing-ink landing-hover:bg-landing-ink landing-hover:text-white md:px-44')}>{cta}</a>
      </div>
    </section>
  );
}
