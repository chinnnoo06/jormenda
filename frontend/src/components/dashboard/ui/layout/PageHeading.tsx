import type { ReactNode } from 'react';
import { BackLink } from '../navigation/BackLink';
import { SectionDescription } from '../typography/SectionDescription';
import { SectionTitle } from '../typography/SectionTitle';

type TPageHeadingProps = {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  label?: string;
  back?: { href: string; label: string };
  leading?: ReactNode;
};

// Título de cada página del panel: regreso, título, descripción y botones.
export const PageHeading = ({ title, description, actions, label, back, leading }: TPageHeadingProps) => (
  <header className="flex flex-col gap-2">
    {back && <BackLink href={back.href}>{back.label}</BackLink>}
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 items-center gap-4">
        {leading}
        <div className="flex min-w-0 flex-col gap-2">
          {label && <p className="text-xs font-medium text-brand lg:text-sm">{label}</p>}
          <SectionTitle>{title}</SectionTitle>
          {description && <SectionDescription size="page"><p>{description}</p></SectionDescription>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  </header>
);
