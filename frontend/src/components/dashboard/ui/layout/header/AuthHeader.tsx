import { Link } from 'react-router';
import { HiOutlineQuestionMarkCircle } from 'react-icons/hi2';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Logo } from '@/components/dashboard/ui/layout/Logo';
import { FOCUS_RING } from '@/components/dashboard/ui/styles';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export const AuthHeader = () => (
  <header className="flex h-20 shrink-0 items-center justify-between gap-4">
    <Link to="/iniciar-sesion" aria-label="Jormenda, iniciar sesión" className={FOCUS_RING}>
      <Logo />
    </Link>
    <div className="flex items-center gap-2">
      <ThemeToggle />
      <LinkButton href="https://wa.me/" variant="outline">
        <HiOutlineQuestionMarkCircle aria-hidden />
        Ayuda
      </LinkButton>
    </div>
  </header>
)
