import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { GAP } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

/** Foto ancha con dos frases en esquinas opuestas. */
export function Duo({ photo, alt, a, b, focus }: { photo: string; alt: string; a: string; b: string; focus?: string }) {
  return (
    <section className={cn('landing-shell', GAP)}>
      <ScrollVar offset={['start end', 'end start']} className="relative h-480 overflow-hidden rounded-landing-card-sm text-[calc(3.4*var(--landing-rem))]/none font-semibold tracking-[-0.02em] text-white md:h-[80vh] md:rounded-landing-card md:text-[calc(8.4*var(--landing-rem))]/none">
        <Photo name={photo} alt={alt} className={focus} />
        <div className="absolute inset-0 bg-landing-ink/45" />
        <p className="absolute top-40 left-24 max-w-[9ch] md:top-90 md:left-90 md:max-w-[12ch] md:[transform:translateY(calc(calc(5*var(--landing-rem))-calc(10*var(--landing-rem))*var(--p,0)))]">{a}</p>
        <p className="absolute right-24 bottom-40 max-w-[9ch] text-right md:right-90 md:bottom-90 md:max-w-[12ch] md:[transform:translateY(calc(calc(-5*var(--landing-rem))+calc(10*var(--landing-rem))*var(--p,0)))]">{b}</p>
      </ScrollVar>
    </section>
  );
}
