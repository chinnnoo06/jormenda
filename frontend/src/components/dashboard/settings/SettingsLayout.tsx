import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { FADE_IN } from '@/utils/motion/variants';
import { PageContent } from '../ui/layout/PageContent';
import { PageHeading } from '../ui/layout/PageHeading';
import { Separator } from '../ui/shadcn/separator';
import { SettingsNav, type TSettingsNavItem } from './SettingsNav';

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
        <Separator orientation="vertical" className="max-lg:hidden" />
        <div className={cn('flex min-w-0 flex-1 flex-col gap-4', FADE_IN)}>{children}</div>
      </PageContent>
    </>
  );
};
