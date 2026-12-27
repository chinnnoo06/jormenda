import type { ElementType, ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { HiOutlineArrowLeft, HiOutlineArrowPath, HiOutlineArrowRight } from 'react-icons/hi2';
import { Logo } from '@/components/dashboard/ui/layout/Logo';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { SectionTitle } from '@/components/dashboard/ui/typography/SectionTitle';
import { SectionDescription } from '@/components/dashboard/ui/typography/SectionDescription';
import { FOCUS_RING } from '@/components/dashboard/ui/styles';
import { cn } from '@/utils/cn';

type TErrorScreenProps = {
  code: string;
  title: string;
  /** Una frase en línea: va dentro de un <p>. */
  description: ReactNode;
  icon: ElementType;
  steps: string[];
  /** «Intentar de nuevo» (recarga) en lugar de «Regresar». */
  retry?: boolean;
  /** Dentro de un panel (sin logo ni pantalla completa). */
  embedded?: boolean;
};

const PANEL_HOMES = ['/empresa', '/trabajador', '/admin'];

// El inicio del panel en el que estaba (su layout manda al login si no hay sesión); fuera de los paneles, la landing.
const getHomeHref = (pathname: string) => PANEL_HOMES.find((home) => pathname === home || pathname.startsWith(`${home}/`)) ?? '/';

export const ErrorScreen = ({ code, title, description, icon: Icon, steps, retry = false, embedded = false }: TErrorScreenProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const homeHref = getHomeHref(location.pathname);
  // Sin historial (enlace abierto directo), «Regresar» no tendría a dónde ir.
  const canGoBack = location.key !== 'default';

  const content = (
    <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
      <div className="relative">
        <p className="text-7xl leading-none font-bold text-brand tabular-nums select-none lg:text-8xl">{code}</p>
        <span className="absolute -top-2 -right-6 grid size-10 place-items-center rounded-full border border-line bg-card text-secondary lg:size-12" aria-hidden>
          <Icon className="size-5 lg:size-6" />
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <SectionTitle>{title}</SectionTitle>
        <SectionDescription size="page">
          <p>{description}</p>
        </SectionDescription>
      </div>

      <div className="flex w-full flex-col gap-2 rounded-xl border border-line bg-card p-4 text-left text-xs lg:text-sm">
        <p className="font-medium text-secondary">Qué puedes hacer</p>
        <ol className="flex flex-col gap-2">
          {steps.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface font-medium tabular-nums">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex w-full flex-col-reverse gap-2 small:flex-row small:justify-center">
        {retry ? (
          <ActionButton variant="outline" width="responsive" onClick={() => window.location.reload()}>
            <HiOutlineArrowPath aria-hidden />
            Intentar de nuevo
          </ActionButton>
        ) : (
          canGoBack && (
            <ActionButton variant="outline" width="responsive" onClick={() => navigate(-1)}>
              <HiOutlineArrowLeft aria-hidden />
              Regresar
            </ActionButton>
          )
        )}
        <LinkButton href={homeHref} width="responsive">
          Ir al inicio
          <HiOutlineArrowRight aria-hidden />
        </LinkButton>
      </div>
    </div>
  );

  if (embedded) return <div className="flex flex-1 items-center justify-center">{content}</div>;

  return (
    <div className="flex min-h-svh flex-col bg-page px-4 text-main lg:px-8">
      <header className="py-4">
        <Link to={homeHref} className={cn('flex w-fit rounded-xl', FOCUS_RING)} aria-label="Ir al inicio">
          <Logo />
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center py-8">{content}</main>
    </div>
  );
};
