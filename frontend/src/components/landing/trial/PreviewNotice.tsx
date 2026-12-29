import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

/** Franja que avisa que la pantalla es una maqueta. Se quita al conectar el registro. */
export function PreviewNotice({ children }: { children: string }) {
  return (
    <p className={cn('rounded-landing-card-sm bg-landing-warn-bg px-20 py-16 text-[calc(1.5*var(--landing-rem))]/[1.35] md:px-28 md:text-[calc(1.7*var(--landing-rem))]/[1.35]', TABLET)}>
      <strong className="font-semibold">Vista previa.</strong> {children}
    </p>
  );
}
