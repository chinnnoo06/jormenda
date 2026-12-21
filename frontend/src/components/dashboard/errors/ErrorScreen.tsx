import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { Logo } from '@/components/dashboard/ui/layout/Logo';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { cn } from '@/utils/cn';
import { FADE_UP } from '@/utils/motion/variants';

type TErrorScreenProps = {
  code: string;
  title: string;
  /** Qué pasó y qué puede hacer la persona. */
  children: ReactNode;
  /** Acción principal (por defecto, ir a iniciar sesión). */
  primary?: { label: string; href: string };
  /** Pasos concretos de «qué hacer». */
  steps?: string[];
  /** Icono del caso (candado, reloj…). */
  icon?: ReactNode;
  /** Sin «Regresar» (p. ej. mantenimiento). */
  hideBack?: boolean;
  /** Dentro de un panel (sin logo ni pantalla completa). */
  embedded?: boolean;
};

// Pantalla de error (404 y 500) con la estructura de la referencia y la identidad de Jormenda.
export const ErrorScreen = ({ code, title, children, primary = { label: 'Ir a iniciar sesión', href: '/iniciar-sesion' }, hideBack = false, embedded = false, steps, icon }: TErrorScreenProps) => {
  const navigate = useNavigate();

  return (
    <div className={cn('flex flex-col items-center justify-center gap-2 px-4 text-center', embedded ? 'py-20' : 'min-h-svh bg-background', FADE_UP)}>
      {!embedded && (
        <div className="absolute top-6 left-6">
          <Logo />
        </div>
      )}
      <div className="relative">
        <p className="cifra text-[7rem] leading-tight font-bold text-primary select-none">{code}</p>
        {icon && (
          <span className="absolute -right-4 top-4 grid size-10 animate-bounce place-items-center rounded-full border bg-card text-muted-foreground shadow-sm [animation-duration:2.4s] motion-reduce:animate-none [&_svg]:size-5" aria-hidden>
            {icon}
          </span>
        )}
      </div>
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="max-w-md text-muted-foreground">{children}</div>
      {steps && (
        <ol className="mt-4 w-full max-w-sm space-y-2 rounded-lg border bg-card p-4 text-left text-sm shadow-xs">
          <li className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Qué puedes hacer</li>
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="cifra grid size-5 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {!hideBack && (
          <ActionButton variant="outline" onClick={() => navigate(-1)}>
            <HiOutlineArrowLeft aria-hidden />
            Regresar
          </ActionButton>
        )}
        <ActionButton onClick={() => navigate(primary.href)}>
          {primary.label}
          <HiOutlineArrowRight aria-hidden />
        </ActionButton>
      </div>
    </div>
  );
};
