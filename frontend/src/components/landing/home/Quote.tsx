import { LitText } from '@/components/landing/home/LitText';
import { QUOTE } from '@/utils/data/landing/hero';

export function Quote() {
  return (
    <section id="frase" className="mt-96 md:mt-200">
      <div className="landing-shell">
        <LitText parts={QUOTE} />
      </div>
    </section>
  );
}
