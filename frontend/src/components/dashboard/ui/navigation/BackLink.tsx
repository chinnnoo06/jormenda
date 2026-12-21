import { Link } from 'react-router';
import { HiOutlineArrowLeft } from 'react-icons/hi2';
import { FOCUS_RING } from '../styles';

type TBackLinkProps = {
  href: string;
  children: string;
};

export const BackLink = ({ href, children }: TBackLinkProps) => (
  <Link to={href} className={`inline-flex items-center gap-2 text-xs font-medium text-secondary transition-colors duration-300 hover:text-main lg:text-sm ${FOCUS_RING}`}>
    <HiOutlineArrowLeft className="size-4 lg:size-4.5" aria-hidden />
    {children}
  </Link>
);
