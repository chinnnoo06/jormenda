import { SOURCE_STPS } from '@/utils/data/landing/law';

/** La primera fecha obligatoria. */
export function Deadline() {
  return (
    <section id="fecha" className="mt-96 overflow-hidden py-[60px] md:mt-200 md:py-[100px]">
      <div className="landing-shell">
        <h2 className="mx-auto max-w-[1060px] text-center text-[40px]/none font-semibold tracking-[-0.02em] md:text-[80px]/none">
          Las empresas grandes lo necesitan desde el <span className="text-landing-brand min-[375px]:whitespace-nowrap">1 de mayo de 2027</span>
        </h2>
        <p className="mt-[32px] text-center text-[13px]/[1.5] text-landing-mute-strong md:mt-[48px] md:text-[15px]">
          Con 251 trabajadores o más. A las demás les toca después, según su tamaño. {SOURCE_STPS}
        </p>
      </div>
    </section>
  );
}
