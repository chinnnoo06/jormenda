import { useEffect } from 'react';
import { Link } from 'react-router';
import { HiOutlineArrowLeft, HiOutlinePaperAirplane } from 'react-icons/hi2';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { RegisterReviewFormSchema, type TRegisterCompanyForm, type TRegisterOwnerForm, type TRegisterReviewForm } from '@/schemas/auth/auth.form.schemas';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { PERSON_TYPE_LABEL } from '@/utils/data/dashboard/companyLabels';
import { useAuthOwner } from '@/hooks/auth/useAuthOwner';
import { maskPhone } from '@/utils/masks';
import { getInitials } from '@/utils/initials';
import { useObjectUrl } from '@/hooks/ui/useObjectUrl';
import { Avatar } from '../../ui/data-display/Avatar';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Checkbox } from '../../ui/form/Checkbox';
import { SpanError } from '../../ui/form/SpanError';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';

type TRegisterReviewStepProps = {
  token: string;
  company: TRegisterCompanyForm;
  owner: TRegisterOwnerForm;
  acceptPrivacy: boolean;
  onEdit: (step: number, acceptPrivacy: boolean) => void;
  onBack: (acceptPrivacy: boolean) => void;
  onSuccess: (email: string) => void;
};

const LINK = 'font-medium text-main underline underline-offset-2 outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand';

export const RegisterReviewStep = ({ token, company, owner, acceptPrivacy, onEdit, onBack, onSuccess }: TRegisterReviewStepProps) => {
  const { register, handleSubmit, getValues, formState: { errors } } = useForm({
    resolver: zodResolver(RegisterReviewFormSchema),
    defaultValues: { acceptPrivacy },
  });

  const { register: registerOwner } = useAuthOwner();

  useEffect(() => {
    if (registerOwner.error) toast.error(registerOwner.error, { id: 'register' });
  }, [registerOwner.error]);

  useEffect(() => {
    if (!registerOwner.success) return;
    toast.success(registerOwner.success, { id: 'register' });
    onSuccess(owner.email);
  }, [registerOwner.success, onSuccess, owner.email]);

  const { data: catalog } = useGetCompanyFormCatalog();
  const industry = catalog?.industries.find(({ id }) => String(id) === company.industryId)?.name;
  const state = catalog?.states.find(({ id }) => String(id) === company.stateId)?.name;

  const logoUrl = useObjectUrl(company.companyLogo);
  const avatarUrl = useObjectUrl(owner.ownerAvatar);

  const timeZone = MEXICO_TIME_ZONES.find((zone) => zone.value === company.timeZone)?.label;
  const weekStartDay = WEEK_DAY_OPTIONS.find((day) => day.value === company.weekStartDay)?.label.toLowerCase();

  const summary = [
    { step: 0, label: 'Empresa', thumbnail: { src: logoUrl, initials: getInitials(company.tradeName || company.legalName), shape: 'square' as const }, value: company.tradeName || company.legalName, detail: `${company.tradeName ? `${company.legalName} · ` : ''}${PERSON_TYPE_LABEL[company.personType]} · RFC ${company.rfc} · ${industry}` },
    { step: 0, label: 'Domicilio', value: company.address, detail: `${state} · ${timeZone} · La semana empieza en ${weekStartDay}` },
    { step: 1, label: 'Dueño', thumbnail: { src: avatarUrl, initials: getInitials(owner.fullName), shape: 'circle' as const }, value: owner.fullName, detail: `${owner.email} · ${maskPhone(owner.phone)}` },
  ];

  const onSubmit = ({ acceptPrivacy }: TRegisterReviewForm) => {
    const { fullName, email, phone, password, ownerAvatar } = owner;
    registerOwner.handleRegister({ token, company, owner: { fullName, email, phone, password, ownerAvatar }, acceptPrivacy });
  };

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="divide-y divide-line rounded-xl border border-line bg-card">
        {summary.map(({ step, label, thumbnail, value, detail }) => (
          <div key={label} className="flex items-start gap-4 p-4">
            {thumbnail && <Avatar initials={thumbnail.initials} src={thumbnail.src} alt={thumbnail.src ? `${label}: imagen elegida` : ''} shape={thumbnail.shape} />}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="text-xs text-secondary lg:text-sm">{label}</p>
              <p className="text-xs font-medium text-main lg:text-sm">{value}</p>
              <p className="text-xs text-secondary tabular-nums lg:text-sm">{detail}</p>
            </div>
            <button
              type="button"
              onClick={() => onEdit(step, getValues('acceptPrivacy'))}
              aria-label={`Editar ${label.toLowerCase()}`}
              className="cursor-pointer text-xs font-medium text-brand outline-none transition-colors duration-300 hover:text-brand-hover focus-visible:text-brand-hover lg:text-sm"
            >
              Editar
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 rounded-xl bg-surface p-4">
        <Checkbox aria-invalid={!!errors.acceptPrivacy} {...register('acceptPrivacy')}>
          Acepto el <Link to="/aviso-de-privacidad" className={LINK}>aviso de privacidad</Link> y los <Link to="/terminos" className={LINK}>términos y condiciones</Link>.
        </Checkbox>
        <SpanError message={errors.acceptPrivacy?.message} />
      </div>

      <div className="flex gap-2">
        <ActionButton variant="outline" onClick={() => onBack(getValues('acceptPrivacy'))}>
          <HiOutlineArrowLeft aria-hidden />
          Atrás
        </ActionButton>
        <ActionButton type="submit" className="flex-1" loading={registerOwner.loading}>
          {registerOwner.loading ? 'Enviando…' : 'Enviar a revisión'}
          <HiOutlinePaperAirplane aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
