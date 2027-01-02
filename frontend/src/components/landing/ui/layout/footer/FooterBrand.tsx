import { Link } from 'react-router';
import { Folder } from '@/components/landing/illustrations/Folder';
import { SocialLinks } from '@/components/landing/ui/buttons/SocialLinks';
import { Logo } from '@/components/ui/Logo';

export const FooterBrand = () => (
  <div className="flex min-w-0 flex-col items-center gap-8 text-center sm:flex-row sm:text-start sm:items-end sm:justify-between xl:w-3/12 xl:flex-col xl:items-start xl:justify-start">
    <div className="flex flex-col items-center gap-4 sm:items-start">
      <Link to="/" aria-label="Ir al inicio" className="w-fit">
        <Logo version="color" />
      </Link>
      <p className="max-w-sm text-sm text-secondary lg:text-base">
        Registro electrónico de jornada para México: calcula las horas extra y avisa antes de llegar a los límites.
      </p>
      <SocialLinks className="justify-center sm:justify-start" />
    </div>
    {/* La ilustración se mide en em: su tamaño sale del texto. Apilado (debajo de xl) va al otro extremo y más chica. */}
    <Folder className="shrink-0 text-[10px] xl:text-xs" />
  </div>
);
