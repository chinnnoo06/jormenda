import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { INDUSTRIES, MEXICAN_STATES, TIME_ZONES } from '@/utils/data/catalogs';
import { COMPANY } from '@/utils/data/company';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { Select } from '../../ui/form/Select';
import { Separator } from '../../ui/shadcn/separator';
import { AvatarField } from './AvatarField';

const SELECTS: { id: string; label: string; options: readonly string[]; value: string; description?: string }[] = [
  { id: 'company-industry', label: 'Giro', options: INDUSTRIES, value: COMPANY.industry, description: 'Activa los avisos propios de tu giro (p. ej. horas de manejo en transporte).' },
  { id: 'company-state', label: 'Estado', options: MEXICAN_STATES, value: COMPANY.state },
  { id: 'company-time-zone', label: 'Zona horaria', options: TIME_ZONES, value: COMPANY.timeZone, description: 'Con ella se registra la hora de cada marca.' },
];

const LEGAL = [
  { id: 'company-person-type', label: 'Tipo de persona', value: COMPANY.personType },
  { id: 'company-legal-name', label: 'Razón social', value: COMPANY.legalName },
  { id: 'company-rfc', label: 'RFC', value: COMPANY.rfc },
];

type TCompanyFormProps = {
  readOnly: boolean;
};

// Datos de la empresa: logo y datos editables arriba; los legales, solo de consulta, al final.
// Solo diseño: la validación y el envío se conectan después.
export const CompanyForm = ({ readOnly }: TCompanyFormProps) => {
  const { pending, wrap } = usePendingSubmit();

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        wrap(() => toast.success('Guardamos los datos de tu empresa'))(undefined);
      }}
      className="flex flex-col gap-8"
    >
      <fieldset disabled={readOnly} className="flex flex-col gap-8">
        <AvatarField label="Logo" initials={COMPANY.initials} square description="JPG, PNG o WebP. Sin logo mostramos las iniciales." disabled={readOnly} />
        <div className="flex flex-col gap-2">
          <Label htmlFor="company-trade-name">Nombre comercial</Label>
          <Input id="company-trade-name" autoComplete="organization" defaultValue={COMPANY.tradeName} />
          <HelpText>Como te conoce tu gente. Aparece en la app y en el corte semanal.</HelpText>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company-address">Domicilio</Label>
          <Input id="company-address" autoComplete="street-address" defaultValue={COMPANY.address} />
          <HelpText>Calle, número, colonia, código postal y ciudad.</HelpText>
        </div>
        {SELECTS.map((select) => (
          <div key={select.id} className="flex flex-col gap-2">
            <Label htmlFor={select.id}>{select.label}</Label>
            <Select id={select.id} defaultValue={select.value}>
              {select.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            {select.description && <HelpText>{select.description}</HelpText>}
          </div>
        ))}
        <ActionButton type="submit" loading={pending} disabled={readOnly}>
          {pending ? 'Guardando…' : 'Guardar cambios'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </fieldset>

      <Separator />

      <div className="flex flex-col gap-8">
        {LEGAL.map((item) => (
          <div key={item.id} className="flex flex-col gap-2">
            <Label htmlFor={item.id}>{item.label}</Label>
            <Input id={item.id} value={item.value} disabled readOnly />
          </div>
        ))}
        <p className="text-xs text-secondary lg:text-sm">
          Los datos legales se registraron al dar de alta tu empresa. Para cambiarlos,{' '}
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline underline-offset-4 transition-colors duration-300 hover:text-brand-hover">
            escríbenos por WhatsApp
          </a>
          .
        </p>
      </div>
    </form>
  );
};
