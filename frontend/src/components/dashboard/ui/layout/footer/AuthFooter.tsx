import { Link } from 'react-router';
import { FOCUS_RING } from '@/components/dashboard/ui/styles';

export const AuthFooter = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="flex h-20 shrink-0 flex-wrap content-center items-center justify-center gap-x-4 gap-y-2 text-xs text-secondary lg:text-sm">
      <Link to="/aviso-de-privacidad" className={`font-medium transition-colors duration-300 hover:text-main ${FOCUS_RING}`}>Aviso de privacidad</Link>
      <span className="h-4 w-px bg-line" aria-hidden />
      <Link to="/terminos" className={`font-medium transition-colors duration-300 hover:text-main ${FOCUS_RING}`}>Términos</Link>
      <span className="hidden h-4 w-px bg-line sm:block" aria-hidden />
      <span className="basis-full text-center sm:basis-auto">© {year} Jormenda. Todos los derechos reservados.</span>
    </footer>
  )
}
