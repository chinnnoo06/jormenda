import { Link } from 'react-router';
import { HiOutlineQuestionMarkCircle } from 'react-icons/hi2';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';

export const AuthHeader = () => (
  <header className="flex h-20 shrink-0 items-center justify-between gap-4">
    <Link to="/iniciar-sesion" aria-label="Jormenda, iniciar sesión" className="outline-none transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-80">
      <Logo />
    </Link>
    <div className="flex items-center gap-2">
      <ThemeToggle />
      <LinkButton href={CONTACT_WHATSAPP.url} variant="outline">
        <HiOutlineQuestionMarkCircle aria-hidden />
        Ayuda
      </LinkButton>
    </div>
  </header>
)
