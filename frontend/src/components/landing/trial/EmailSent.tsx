import type { ReactNode } from 'react';
import { LuMailCheck } from 'react-icons/lu';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { whatsappHref } from '@/utils/landing/whatsapp';

/** Confirmación con la muestra del correo. `children` es el botón del correo, que abre otra pestaña. */
export function EmailSent({ text, subject, body, children }: { text: string; subject: string; body: string; children: ReactNode }) {
  return (
    <section className="landing-shell mt-40 md:mt-50">
      <div className={cn('mx-auto grid max-w-1280 items-center gap-40 lg:grid-cols-2 lg:gap-90', TABLET)}>
        <div>
          <span aria-hidden="true" className="flex size-64 items-center justify-center rounded-full bg-landing-badge text-landing-brand md:size-84"><LuMailCheck aria-hidden="true" className="size-[46%]" strokeWidth={1.8} /></span>
          <h1 className="mt-26 text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.03] font-semibold tracking-[-0.025em] md:mt-36 md:text-[calc(7.2*var(--landing-rem))]/[1]">Revisa tu correo</h1>
          <p className="mt-18 max-w-520 text-[calc(1.8*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mt-26 md:text-[calc(2.1*var(--landing-rem))]/[1.4]">{text}</p>
          <p className="mt-26 text-[calc(1.6*var(--landing-rem))]/[1.45] md:mt-36 md:text-[calc(1.8*var(--landing-rem))]/[1.45]">¿No aparece? Busca en correo no deseado o <a href={whatsappHref('Hola, no me llegó el correo de Jormenda.')} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4 landing-hover:text-landing-brand">escríbenos por WhatsApp</a>.</p>
        </div>
        <div>
          <article aria-label="Muestra del correo" className="overflow-hidden rounded-landing-card-sm bg-white shadow-[0_calc(2*var(--landing-rem))_calc(6*var(--landing-rem))_calc(-2*var(--landing-rem))_rgba(33,26,28,0.18)] md:rounded-landing-card">
            <div className="flex items-center gap-14 border-b border-landing-hairline px-22 py-20 md:px-44 md:py-28">
              <img src={isotipo} alt="" width={44} height={44} className="size-44" />
              <p className="text-[calc(1.5*var(--landing-rem))]/[1.35] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]/[1.35]"><b className="block text-[calc(1.7*var(--landing-rem))] font-semibold text-landing-ink md:text-[calc(1.8*var(--landing-rem))]">Jormenda</b>Para ti, ahora</p>
            </div>
            <div className="px-22 py-34 md:px-44 md:py-50">
              <h2 className="text-[calc(2.4*var(--landing-rem))]/[1.15] font-semibold tracking-[-0.02em] md:text-[calc(3.2*var(--landing-rem))]/[1.12]">{subject}</h2>
              <p className="mt-14 mb-30 text-[calc(1.7*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.9*var(--landing-rem))]/[1.45]">{body}</p>
              {children}
            </div>
          </article>
          <p className="mt-16 text-center text-[calc(1.4*var(--landing-rem))]/[1.4] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]/[1.4]">Vista previa: no se envía ningún correo. Así se verá el que reciban.</p>
        </div>
      </div>
    </section>
  );
}
