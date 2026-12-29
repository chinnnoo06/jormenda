import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Field } from '@/components/landing/forms/Field';
import { FormAlert } from '@/components/landing/forms/FormAlert';
import { SubmitButton } from '@/components/landing/forms/SubmitButton';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TLeadFormKind } from '@/types/landing/forms';
import { LEAD_KINDS, LEAD_ROLES, LEAD_RULES, LEAD_SECTORS, LEAD_TOPICS } from '@/utils/data/landing/leadForm';
import { FAKE_WAIT_MS, validate } from '@/utils/landing/forms';

/**
 * Formulario de la demo, la prueba y la asesoría. Solo diseño: no guarda ni envía nada, solo pasa a la pantalla
 * siguiente. `?estado=error` enseña el mensaje de fallo. Al conectar el backend se sustituye `submit`.
 */
export function LeadForm({ kind }: { kind: TLeadFormKind }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState(params.get('estado') === 'error');
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const { title, text, button, next } = LEAD_KINDS[kind];
  const founder = params.get('fundador') === '1';
  const size = params.get('personas') ?? '';
  const topic = params.get('motivo') ?? '';

  /** Al corregir un campo se quita su aviso. */
  const clearError = (e: FormEvent<HTMLFormElement>) => {
    const { name } = e.target as HTMLInputElement;
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(e.currentTarget, LEAD_RULES);
    setErrors(found);
    if (Object.keys(found).length) return;
    const people = String(new FormData(e.currentTarget).get('personas'));
    setBusy(true);
    setAlert(false);
    const query = new URLSearchParams({ personas: people });
    if (params.get('pago') === 'mensual') query.set('pago', 'mensual');
    if (founder) query.set('fundador', '1');
    timer.current = window.setTimeout(() => navigate(kind === 'prueba' ? `${next}?${query}` : next), FAKE_WAIT_MS);
  };
  return (
    <form id="formulario" onSubmit={submit} onChange={clearError} noValidate aria-label={title} className="scroll-mt-20 rounded-landing-card-sm bg-white p-20 py-30 shadow-[0_calc(2*var(--landing-rem))_calc(6*var(--landing-rem))_calc(-2*var(--landing-rem))_rgba(33,26,28,0.16)] md:rounded-landing-card md:p-44 [&_input:not([type=checkbox])]:mt-6 [&_input:not([type=checkbox])]:h-52 [&_select]:mt-6 [&_select]:h-52">
      <h2 className="text-[calc(2.6*var(--landing-rem))]/[1.15] font-semibold tracking-[-0.02em] md:text-[calc(3.2*var(--landing-rem))]/[1.12]">{title}</h2>
      <p className="mt-8 mb-24 text-[calc(1.6*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mb-28 md:text-[calc(1.8*var(--landing-rem))]/[1.4]">{text}</p>
      {kind === 'prueba' && founder && <p className="mb-24 rounded-[calc(1.4*var(--landing-rem))] bg-landing-badge p-18 text-[calc(1.5*var(--landing-rem))]/[1.4] md:text-[calc(1.7*var(--landing-rem))]/[1.4]"><strong className="font-semibold">Vas por el precio de fundador.</strong> Confirmamos si queda lugar antes de que termine tu prueba.</p>}
      {alert && <FormAlert title="No pudimos enviarlo" text="Revisa tu conexión e intenta de nuevo. Lo que escribiste sigue aquí." />}
      <div className="grid gap-16 min-[480px]:grid-cols-2">
        <Field name="nombre" label="Nombre" autoComplete="given-name" error={errors.nombre} />
        <Field name="apellidos" label="Apellidos" autoComplete="family-name" error={errors.apellidos} />
        <div className="min-[480px]:col-span-2"><Field name="correo" label="Correo del trabajo" type="email" autoComplete="email" error={errors.correo} /></div>
        <Field name="empresa" label="Empresa" autoComplete="organization" error={errors.empresa} />
        <Field name="telefono" label="Teléfono" type="tel" autoComplete="tel" error={errors.telefono} />
        <Field name="cargo" label="Tu puesto" choose options={LEAD_ROLES} error={errors.cargo} />
        <Field name="personas" label="¿Cuántas personas son?" type="number" inputMode="numeric" min={1} max={9999} defaultValue={/^\d{1,4}$/.test(size) ? size : ''} error={errors.personas} />
        {kind !== 'prueba' && <div className={kind === 'demo' ? 'min-[480px]:col-span-2' : undefined}><Field name="giro" label="Giro" choose options={LEAD_SECTORS} error={errors.giro} /></div>}
        {kind === 'asesoria' && (
          <>
            <Field name="motivo" label="¿Qué necesitas?" options={Object.values(LEAD_TOPICS)} defaultValue={LEAD_TOPICS[topic] ?? LEAD_TOPICS.asesoria} />
            <label className="text-[calc(1.5*var(--landing-rem))]/[1.3] font-semibold min-[480px]:col-span-2 md:text-[calc(1.7*var(--landing-rem))]">¿Cómo registras la jornada hoy? <span className="font-normal text-landing-mute-strong">(opcional)</span>
              <textarea name="mensaje" rows={3} className="mt-6 block w-full rounded-[calc(1.2*var(--landing-rem))] border border-landing-line bg-landing-canvas px-18 py-14 text-[calc(1.6*var(--landing-rem))]/[1.4] font-normal transition-colors focus:border-landing-brand focus:outline-none md:text-[calc(1.8*var(--landing-rem))]/[1.4]" />
            </label>
          </>
        )}
      </div>
      <label className="mt-20 flex min-h-44 cursor-pointer items-start gap-12 text-[calc(1.5*var(--landing-rem))]/[1.4] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]/[1.4]">
        <input type="checkbox" id="acepto" name="acepto" aria-invalid={errors.acepto ? true : undefined} aria-describedby={errors.acepto ? 'acepto-nota' : undefined} className="mt-1 size-22 shrink-0 accent-landing-brand" />
        <span>Acepto los <SiteLink href="/terminos" target="_blank" className="font-medium text-landing-ink underline underline-offset-3 landing-hover:text-landing-brand">términos</SiteLink> y el <SiteLink href="/aviso-de-privacidad" target="_blank" className="font-medium text-landing-ink underline underline-offset-3 landing-hover:text-landing-brand">aviso de privacidad</SiteLink>.</span>
      </label>
      {errors.acepto && <p id="acepto-nota" className="mt-4 text-[calc(1.4*var(--landing-rem))]/[1.35] font-medium text-landing-brand md:text-[calc(1.5*var(--landing-rem))]/[1.35]">{errors.acepto}</p>}
      <div className="mt-20"><SubmitButton busy={busy}>{button}</SubmitButton></div>
      <p className="mt-16 text-center text-[calc(1.4*var(--landing-rem))]/[1.4] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]/[1.4]">Vista previa: tus datos no se guardan ni se envían.</p>
    </form>
  );
}
