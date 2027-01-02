import type { FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/landing/ui/buttons/Button';
import { FormSection } from '@/components/landing/ui/form/FormSection';
import { HelpText } from '@/components/landing/ui/form/HelpText';
import { Input } from '@/components/landing/ui/form/Input';
import { Label } from '@/components/landing/ui/form/Label';
import { Select } from '@/components/landing/ui/form/Select';
import { SpanError } from '@/components/landing/ui/form/SpanError';
import { Textarea } from '@/components/landing/ui/form/Textarea';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';
import { ContactFormSchema, type TContactForm, type TContactFormInput } from '@/schemas/contact/contact.form.schemas';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { CONTACT_GREETING, CONTACT_REASONS, CONTACT_SIZES } from '@/utils/data/landing/contact';

// Sin motivo: el `select` empieza en «Elige una opción» y zod pide elegir uno.
const DEFAULTS: Partial<TContactFormInput> = { name: '', company: '', size: '', industry: '', message: '' };

// El saludo y un renglón por cada dato que llenó.
const toMessage = (form: TContactForm) =>
  [
    CONTACT_GREETING,
    `Nombre: ${form.name}`,
    `Motivo: ${form.reason}`,
    form.company && `Empresa: ${form.company}`,
    form.size && `Personas: ${form.size}`,
    form.industry && `Giro: ${form.industry}`,
    form.message && `Mensaje: ${form.message}`,
  ]
    .filter(Boolean)
    .join('\n');

// Arma el mensaje y abre WhatsApp: el sitio no guarda ni envía datos; la persona lo manda desde su chat. Se valida sin esperar
// (`safeParse`) para abrir la pestaña dentro del mismo clic: después de un `await`, el navegador la bloquearía.
export const ContactForm = () => {
  const { data: catalog } = useGetCompanyFormCatalog({ throwOnError: false });
  const {
    register,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<TContactFormInput, unknown, TContactForm>({ resolver: zodResolver(ContactFormSchema), defaultValues: DEFAULTS });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = ContactFormSchema.safeParse(getValues());
    if (!result.success) {
      void trigger();
      return;
    }
    window.open(`${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(toMessage(result.data))}`, '_blank', 'noopener');
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <FormSection>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="contacto-nombre">Tu nombre</Label>
            <Input id="contacto-nombre" autoComplete="name" aria-invalid={!!errors.name} {...register('name')} />
            <SpanError message={errors.name?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="contacto-motivo">¿En qué te ayudamos?</Label>
            <Select id="contacto-motivo" aria-invalid={!!errors.reason} {...register('reason')}>
              <option value="">Elige una opción</option>
              {CONTACT_REASONS.map((reason) => (
                <option key={reason}>{reason}</option>
              ))}
            </Select>
            <SpanError message={errors.reason?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="contacto-empresa" optional>
              Empresa
            </Label>
            <Input id="contacto-empresa" autoComplete="organization" aria-invalid={!!errors.company} {...register('company')} />
            <SpanError message={errors.company?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="contacto-personas" optional>
              Personas en tu equipo
            </Label>
            <Select id="contacto-personas" {...register('size')}>
              <option value="">Elige un rango</option>
              {CONTACT_SIZES.map((size) => (
                <option key={size}>{size}</option>
              ))}
            </Select>
          </div>
        </div>
        {catalog && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="contacto-giro" optional>
              Giro
            </Label>
            <Select id="contacto-giro" {...register('industry')}>
              <option value="">Elige tu giro</option>
              {catalog.industries.map((industry) => (
                <option key={industry.id}>{industry.name}</option>
              ))}
            </Select>
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="contacto-mensaje" optional>
            Mensaje
          </Label>
          <Textarea id="contacto-mensaje" rows={4} placeholder="Cuéntanos tu caso o cómo registras hoy la jornada" aria-invalid={!!errors.message} {...register('message')} />
          <SpanError message={errors.message?.message} />
        </div>
      </FormSection>
      <div className="flex flex-col items-start gap-2">
        <Button width="responsive">Enviar por WhatsApp</Button>
        <HelpText>Se abre WhatsApp con tu mensaje listo; tú decides si lo mandas.</HelpText>
      </div>
    </form>
  );
};
