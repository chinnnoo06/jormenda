import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { GAP, LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

/** Foto ancha con dos frases en esquinas opuestas. */
export function Duo({ photo, alt, a, b, focus }: { photo: string; alt: string; a: string; b: string; focus?: string }) {
  return (
    <section className={cn(LANDING_SHELL, GAP)}>
      <ScrollVar offset={['start end', 'end start']} className="relative h-120 overflow-hidden rounded-landing-card-sm text-[34px]/none font-semibold tracking-[-0.02em] text-on-brand md:h-[80vh] md:rounded-landing-card md:text-[84px]/none">
        <Photo name={photo} alt={alt} className={focus} />
        <div className="absolute inset-0 bg-main/45" />
        <p className="absolute top-10 left-6 max-w-[9ch] md:top-22.5 md:left-22.5 md:max-w-[12ch] md:[transform:translateY(calc(50px-100px*var(--p,0)))]">{a}</p>
        <p className="absolute right-6 bottom-10 max-w-[9ch] text-right md:right-22.5 md:bottom-22.5 md:max-w-[12ch] md:[transform:translateY(calc(-50px+100px*var(--p,0)))]">{b}</p>
      </ScrollVar>
    </section>
  );
}
