import { WhatsappIcon } from '@/components/landing/ui/WhatsappIcon';
import { cn } from '@/utils/cn';
import { CONTACT_GREETING, CONTACT_ROWS, CONTACT_SECTORS, CONTACT_SIZES } from '@/utils/data/landing/contact';
import { whatsappHref } from '@/utils/landing/whatsapp';

const FIELD = 'mt-8 block h-56 w-full rounded-[calc(1.2*var(--landing-rem))] border border-transparent bg-white px-18 text-[calc(1.6*var(--landing-rem))] font-normal transition-colors landing-hover:border-landing-line focus:border-landing-brand focus:outline-none md:h-64 md:text-[calc(1.8*var(--landing-rem))]';

const LABEL = 'text-[calc(1.5*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.7*var(--landing-rem))]';

/** Arma el mensaje y abre WhatsApp: el sitio no guarda ni envía datos; la persona lo manda desde su chat. */
export function ContactForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const rows = CONTACT_ROWS.map(([label, name]) => [label, String(data.get(name) ?? '').trim()]).filter(([, value]) => value);
        window.open(whatsappHref([CONTACT_GREETING, ...rows.map((r) => r.join(': '))].join('\n')), '_blank', 'noopener');
      }}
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
        <button type="submit" className="flex h-56 items-center gap-12 rounded-full bg-landing-brand px-36 text-[calc(1.8*var(--landing-rem))] font-semibold text-white transition-colors duration-300 landing-hover:bg-landing-brand-hover"><WhatsappIcon className="size-22" />Enviar por WhatsApp</button>
        <p className="mt-16 text-[calc(1.4*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]">Se abre WhatsApp con tu mensaje listo; tú decides si lo mandas.</p>
      </div>
    </form>
  );
}
