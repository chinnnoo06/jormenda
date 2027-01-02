import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { Button } from '@/components/landing/ui/buttons/Button';
import { Checkbox } from '@/components/landing/ui/form/Checkbox';
import { FormSection } from '@/components/landing/ui/form/FormSection';
import { HelpText } from '@/components/landing/ui/form/HelpText';
import { Input } from '@/components/landing/ui/form/Input';
import { Label } from '@/components/landing/ui/form/Label';
import { Select } from '@/components/landing/ui/form/Select';
import { SpanError } from '@/components/landing/ui/form/SpanError';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';
import { useDemoRequest } from '@/hooks/demo-request/useDemoRequest';
import { DemoRequestFormSchema, type TDemoRequestForm, type TDemoRequestFormInput } from '@/schemas/demo-request/demo-request.form.schemas';
import { DemoSent } from './DemoSent';

const DEFAULTS: TDemoRequestFormInput = { fullName: '', email: '', phone: '', companyName: '', workersCount: '', industryId: '', acceptPrivacy: false };

// Registra la solicitud y el backend manda el enlace del video al correo: por eso el correo tiene que ser real.
export const DemoForm = () => {
  const { data: catalog } = useGetCompanyFormCatalog({ throwOnError: false });
  const { createDemoRequest } = useDemoRequest();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<TDemoRequestFormInput, unknown, TDemoRequestForm>({ resolver: zodResolver(DemoRequestFormSchema), defaultValues: DEFAULTS });

  const onSubmit = () =>
    createDemoRequest.handleCreateDemoRequest(getValues(), {
      onSuccess: (state) => {
        if (state.error) toast.error(state.error, { id: 'create-demo-request' });
      },
    });

  if (createDemoRequest.success) return <DemoSent email={getValues('email')} message={createDemoRequest.success} onRetry={createDemoRequest.reset} />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <FormSection>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-nombre">Tu nombre</Label>
            <Input id="demo-nombre" autoComplete="name" aria-invalid={!!errors.fullName} {...register('fullName')} />
            <SpanError message={errors.fullName?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-correo">Correo electrónico</Label>
            <Input id="demo-correo" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register('email')} />
            <SpanError message={errors.email?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-telefono">Teléfono</Label>
            <Input id="demo-telefono" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10 dígitos" aria-invalid={!!errors.phone} {...register('phone')} />
            <SpanError message={errors.phone?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-empresa">Empresa</Label>
            <Input id="demo-empresa" autoComplete="organization" aria-invalid={!!errors.companyName} {...register('companyName')} />
            <SpanError message={errors.companyName?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-personas">Personas en tu equipo</Label>
            <Input id="demo-personas" inputMode="numeric" aria-invalid={!!errors.workersCount} {...register('workersCount')} />
            <SpanError message={errors.workersCount?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-giro">Giro</Label>
            <Select id="demo-giro" aria-invalid={!!errors.industryId} {...register('industryId')}>
              <option value="">Elige tu giro</option>
              {catalog?.industries.map((industry) => (
                <option key={industry.id} value={industry.id}>
                  {industry.name}
                </option>
              ))}
            </Select>
            <SpanError message={errors.industryId?.message} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Checkbox aria-invalid={!!errors.acceptPrivacy} {...register('acceptPrivacy')}>
            Acepto el{' '}
            <Link to="/aviso-de-privacidad#contacto" target="_blank" className="font-medium text-brand underline underline-offset-4">
              aviso de privacidad
            </Link>
          </Checkbox>
          <SpanError message={errors.acceptPrivacy?.message} />
        </div>
      </FormSection>
      <div className="flex flex-col items-start gap-2">
        <Button width="responsive" disabled={createDemoRequest.loading}>
          {createDemoRequest.loading ? 'Enviando…' : 'Enviarme la demo'}
        </Button>
        <HelpText>Te llega el enlace al correo; lo puedes abrir las veces que quieras.</HelpText>
      </div>
    </form>
  );
};
