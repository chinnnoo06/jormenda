import { WhatsappIcon } from '@/components/landing/ui/WhatsappIcon';
import { cn } from '@/utils/cn';
import { CONTACT_GREETING, CONTACT_ROWS, CONTACT_SECTORS, CONTACT_SIZES } from '@/utils/data/landing/contact';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';

const FIELD = 'mt-2 block h-14 w-full rounded-[12px] border border-transparent bg-card px-4.5 text-[16px] font-normal transition-colors hover:border-line focus:border-brand focus:outline-none md:h-16 md:text-[18px]';

const LABEL = 'text-[15px]/[1.3] font-semibold md:text-[17px]';

/** Arma el mensaje y abre WhatsApp: el sitio no guarda ni envía datos; la persona lo manda desde su chat. */
export function ContactForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const rows = CONTACT_ROWS.map(([label, name]) => [label, String(data.get(name) ?? '').trim()]).filter(([, value]) => value);
        window.open(`${CONTACT_WHATSAPP.url}?text=${encodeURIComponent([CONTACT_GREETING, ...rows.map((r) => r.join(': '))].join('\n'))}`, '_blank', 'noopener');
      }}
      className="grid gap-5 md:grid-cols-2 md:gap-6"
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
      <label className={cn(LABEL, 'md:col-span-2')}>¿Cómo registras la jornada hoy? <span className="font-normal text-secondary">(opcional)</span>
        <textarea name="mensaje" rows={4} className={cn(FIELD, 'h-auto py-4 md:h-auto')} />
      </label>
      <div className="md:col-span-2">
        <button type="submit" className="flex h-14 items-center gap-3 rounded-full bg-brand px-9 text-[18px] font-semibold text-on-brand transition-colors duration-300 hover:bg-brand-hover"><WhatsappIcon className="size-5.5" />Enviar por WhatsApp</button>
        <p className="mt-4 text-[14px]/[1.45] text-secondary md:text-[16px]">Se abre WhatsApp con tu mensaje listo; tú decides si lo mandas.</p>
      </div>
    </form>
  );
}
