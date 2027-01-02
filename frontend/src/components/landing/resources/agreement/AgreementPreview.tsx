import { AGREEMENT_CLAUSES } from '@/utils/data/landing/agreement';

// La primera hoja del acuerdo, recortada abajo, como pieza de la portada. Es decorativa: el contenido va en texto más abajo.
export const AgreementPreview = () => (
  <div aria-hidden="true" className="flex h-96 justify-center overflow-hidden rounded-3xl bg-brand/10 pt-8 lg:h-[36rem] lg:pt-16">
    <div className="flex w-[86%] max-w-3xl flex-col gap-6 rounded-t-3xl bg-card p-6 shadow-lg lg:gap-8 lg:p-16">
      <p className="text-lg font-semibold text-balance lg:text-3xl">Acuerdo para el registro electrónico de la jornada</p>
      <ol className="grid gap-x-8 lg:grid-cols-2">
        {AGREEMENT_CLAUSES.map((clause, index) => (
          <li key={clause} className="flex flex-col gap-2 border-t border-line py-2 text-sm font-semibold lg:py-4 lg:text-lg">
            {index + 1}. {clause}
            <span className="h-2 w-11/12 rounded-full bg-surface max-lg:hidden" />
            <span className="h-2 w-2/3 rounded-full bg-surface max-lg:hidden" />
          </li>
        ))}
      </ol>
    </div>
  </div>
);
