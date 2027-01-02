import { HiOutlineEnvelope } from 'react-icons/hi2';
import { Button } from '@/components/landing/ui/buttons/Button';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';

type TDemoSentProps = {
  email: string;
  message: string;
  onRetry: () => void;
};

// Lo que queda en lugar del formulario al enviarlo. «Usar otro correo» regresa al formulario con lo que ya había escrito.
export const DemoSent = ({ email, message, onRetry }: TDemoSentProps) => (
  <div role="status" className="flex h-full flex-col items-start justify-center gap-6">
    <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-3xl bg-brand/10 text-brand lg:size-14">
      <HiOutlineEnvelope className="size-5 lg:size-5.5" />
    </span>
    <div className="flex flex-col gap-4">
      <SectionTitle size="card" as="h2">
        Revisa tu correo
      </SectionTitle>
      <p className="text-sm text-secondary lg:text-base">
        {message} La mandamos a <strong className="font-medium text-main">{email}</strong>.
      </p>
    </div>
    <Button type="button" variant="dark" width="responsive" onClick={onRetry}>
      Usar otro correo
    </Button>
  </div>
);
