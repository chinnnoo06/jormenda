import { useState } from 'react';
import { cn } from '@/utils/cn';
import { CONTACT_SECTORS, CONTACT_SIZES } from '@/utils/data/landing/contact';

const FIELD = 'mt-8 block h-56 w-full rounded-[calc(1.2*var(--landing-rem))] border border-transparent bg-white px-18 text-[calc(1.6*var(--landing-rem))] font-normal transition-colors landing-hover:border-landing-line focus:border-landing-brand focus:outline-none md:h-64 md:text-[calc(1.8*var(--landing-rem))]';

const LABEL = 'text-[calc(1.5*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.7*var(--landing-rem))]';

/** Solo diseño: valida y enseña el aviso; no guarda ni envía nada. El envío se conecta en `onSubmit`. */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      onChange={() => setSent(false)}
      className="grid gap-20 md:grid-cols-2 md:gap-24"
    >
      <label className={LABEL}>Tu nombre<input name="nombre" autoComplete="name" required className={FIELD} /></label>
      <label className={LABEL}>Empresa<input name="empresa" autoComplete="organization" required className={FIELD} /></label>
      <label className={LABEL}>Teléfono<input name="telefono" type="tel" autoComplete="tel" required className={FIELD} /></label>
      <label className={LABEL}>Personas que trabajan contigo
        <select name="personas" className={FIELD}>{CONTACT_SIZES.map((o) => <option key={o}>{o}</option>)}</select>
      </label>
      <label className={cn(LABEL, 'md:col-span-2')}>Giro
        <select name="giro" className={FIELD}>{CONTACT_SECTORS.map((o) => <option key={o}>{o}</option>)}</select>
      </label>
      <label className={cn(LABEL, 'md:col-span-2')}>¿Cómo registras la jornada hoy? <span className="font-normal text-landing-mute-strong">(opcional)</span>
        <textarea name="mensaje" rows={4} className={cn(FIELD, 'h-auto py-16 md:h-auto')} />
      </label>
      <div className="md:col-span-2">
        <button type="submit" className="flex h-56 items-center gap-12 rounded-full bg-landing-brand px-36 text-[calc(1.8*var(--landing-rem))] font-semibold text-white transition-colors duration-300 landing-hover:bg-landing-brand-hover">Enviar mensaje</button>
        <p role="status" className={cn('mt-16 text-[calc(1.4*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]', sent && 'rounded-landing-card-sm bg-landing-warn-bg px-22 py-16 text-landing-ink')}>
          {sent ? <><strong className="font-semibold">Vista previa: tu mensaje no se envió.</strong> Para hablar con nosotros hoy, usa WhatsApp.</> : 'Vista previa: tus datos no se guardan ni se envían.'}
        </p>
      </div>
    </form>
  );
}
