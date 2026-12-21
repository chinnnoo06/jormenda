import { useState } from 'react';
import type { TRegisterCompanyForm, TRegisterOwnerForm, TRegisterOwnerFormInput } from '@/schemas/auth/auth.form.schemas';
import { RegisterCompanyStep } from './RegisterCompanyStep';
import { RegisterOwnerStep } from './RegisterOwnerStep';
import { RegisterReviewStep } from './RegisterReviewStep';
import { RegisterStepper } from './RegisterStepper';

const STEPS = ['Tu empresa', 'Tus datos', 'Revisa y envía'] as const;

type TRegisterFormProps = {
  token: string;
  onSuccess: (email: string) => void;
};

export const RegisterForm = ({ token, onSuccess }: TRegisterFormProps) => {
  const [step, setStep] = useState(0);
  const [company, setCompany] = useState<TRegisterCompanyForm>();
  const [owner, setOwner] = useState<TRegisterOwnerForm>();
  const [ownerDraft, setOwnerDraft] = useState<TRegisterOwnerFormInput>();
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  return (
    <div className="flex w-full flex-col gap-6">
      <RegisterStepper steps={STEPS} current={step} />

      {step === 0 && (
        <RegisterCompanyStep
          defaultValues={company}
          onSubmit={(data) => {
            setCompany(data);
            setStep(1);
          }}
        />
      )}

      {step === 1 && (
        <RegisterOwnerStep
          defaultValues={ownerDraft}
          onBack={(draft) => {
            setOwnerDraft(draft);
            setStep(0);
          }}
          onSubmit={(data) => {
            setOwner(data);
            setOwnerDraft(data);
            setStep(2);
          }}
        />
      )}

      {step === 2 && company && owner && (
        <RegisterReviewStep
          token={token}
          company={company}
          owner={owner}
          acceptPrivacy={acceptPrivacy}
          onEdit={(target, accepted) => {
            setAcceptPrivacy(accepted);
            setStep(target);
          }}
          onBack={(accepted) => {
            setAcceptPrivacy(accepted);
            setStep(1);
          }}
          onSuccess={onSuccess}
        />
      )}
    </div>
  );
};
