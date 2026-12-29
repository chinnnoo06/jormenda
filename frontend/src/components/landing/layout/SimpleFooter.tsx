import { SiteLink } from '@/components/landing/ui/SiteLink';

export function SimpleFooter() {
  return (
    <footer className="landing-shell mt-96 pb-32 md:mt-160 md:pb-44 md:max-[1199px]:[zoom:1.3]">
      <div className="flex flex-col gap-12 border-t border-landing-line pt-26 text-[calc(1.4*var(--landing-rem))]/[1.45] text-landing-mute-strong md:flex-row md:justify-between md:text-[calc(1.6*var(--landing-rem))]/[1.45]">
        <p>© 2026 Jormenda. Hecho en México.</p>
        <p className="flex gap-24"><SiteLink href="/terminos" className="landing-hover:text-landing-brand">Términos</SiteLink><SiteLink href="/aviso-de-privacidad" className="landing-hover:text-landing-brand">Aviso de privacidad</SiteLink></p>
      </div>
    </footer>
  );
}
