import type { ReactNode } from 'react';
import { HiOutlineCheckCircle, HiOutlineEnvelopeOpen, HiOutlineExclamationTriangle, HiOutlineLinkSlash, HiOutlineNoSymbol } from 'react-icons/hi2';
import { SectionDescription } from '../ui/typography/SectionDescription';
import { AuthHeading } from './AuthHeading';

type TAuthResultProps = {
  tone: 'success' | 'mail' | 'expired' | 'blocked' | 'alert';
  title: string;
  children: ReactNode;
  actions?: ReactNode;
};

const TONE = {
  success: { icon: HiOutlineCheckCircle, box: 'bg-success/15 text-success' },
  mail: { icon: HiOutlineEnvelopeOpen, box: 'bg-surface text-main' },
  expired: { icon: HiOutlineLinkSlash, box: 'bg-warning/15 text-warning' },
  blocked: { icon: HiOutlineNoSymbol, box: 'bg-warning/15 text-warning' },
  alert: { icon: HiOutlineExclamationTriangle, box: 'bg-warning/15 text-warning' },
} as const;

// Mensaje de resultado: el único encabezado con varios párrafos; cada página escribe sus <p>.
export const AuthResult = ({ tone, title, children, actions }: TAuthResultProps) => {
  const { icon: Icon, box } = TONE[tone];

  return (
    <>
      <div className="flex flex-col gap-2">
        <AuthHeading
          title={title}
          before={
            <span className={`grid size-14 place-items-center rounded-xl lg:size-16 ${box}`}>
              <Icon className="size-6 lg:size-8" aria-hidden />
            </span>
          }
        />
        <SectionDescription size="page">{children}</SectionDescription>
      </div>
      {actions && <div className="flex flex-col gap-2">{actions}</div>}
    </>
  );
};
