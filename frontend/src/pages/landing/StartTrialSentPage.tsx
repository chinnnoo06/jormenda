import { EmailSent } from '@/components/landing/trial/EmailSent';
import { PreviewNotice } from '@/components/landing/trial/PreviewNotice';
import { TRIAL_EMAIL } from '@/utils/data/landing/trial';

// `/empezar/gracias`
export const StartTrialSentPage = () => (
  <>
    <div className="landing-shell mt-20 md:mt-30">
      <PreviewNotice>No se creó ninguna cuenta ni se envió ningún correo.</PreviewNotice>
    </div>
    <EmailSent {...TRIAL_EMAIL}>
      {/* Muestra: será un enlace del correo cuando exista el registro. */}
      <span className="inline-flex h-50 items-center justify-center rounded-full bg-landing-brand px-24 text-[calc(1.6*var(--landing-rem))]/none font-semibold text-landing-on-dark max-md:w-full md:h-64 md:px-50 md:text-[calc(1.8*var(--landing-rem))]/none">Activar mi prueba</span>
    </EmailSent>
  </>
);
