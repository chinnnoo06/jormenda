import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import { Avatar } from '@/components/dashboard/ui/data-display/Avatar';
import { FOCUS_RING } from '@/components/dashboard/ui/styles';

type TWorkerIdentityProps = {
  name: string;
  initials: string;
  /** URL de la foto; sin ella, las iniciales. */
  avatar?: string;
  detail?: string;
  href?: string;
};

// Foto (o iniciales), nombre y un dato de apoyo. Con href, el nombre lleva al detalle.
export const WorkerIdentity = ({ name, initials, avatar, detail, href }: TWorkerIdentityProps) => (
  <div className="flex items-center gap-2">
    <Avatar initials={initials} src={avatar} alt={name} />
    <div className="flex min-w-0 flex-col gap-1">
      {href ? (
        <Link to={href} className={cn('w-fit truncate rounded-xl font-medium transition-colors duration-300 hover:text-brand', FOCUS_RING)}>
          {name}
        </Link>
      ) : (
        <p className="truncate font-medium">{name}</p>
      )}
      {detail && <p className="tabular-nums truncate text-secondary">{detail}</p>}
    </div>
  </div>
);
