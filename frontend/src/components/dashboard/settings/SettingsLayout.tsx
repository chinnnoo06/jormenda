import type { ReactNode } from 'react';
import type { TSettingsNavItem } from '@/types/dashboard/navigation';
import { PageContent } from '../ui/layout/PageContent';
import { PageHeading } from '../ui/layout/PageHeading';
import { SettingsNav } from './SettingsNav';

type TSettingsLayoutProps = {
  title: string;
  description: string;
  nav: TSettingsNavItem[];
  children: ReactNode;
};

export const SettingsLayout = ({ title, description, nav, children }: TSettingsLayoutProps) => {
  return (
    <>
      <PageHeading title={title} description={description} />
      <PageContent className="lg:flex-row">
        <aside className="lg:sticky lg:top-24 lg:w-1/5 lg:self-start">
          <SettingsNav items={nav} />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col gap-4 lg:border-l lg:border-line lg:pl-4">{children}</div>
      </PageContent>
    </>
  );
};
