import type { ReactNode } from 'react';
import { SectionDescription } from '../ui/typography/SectionDescription';
import { SectionTitle } from '../ui/typography/SectionTitle';

type TAuthHeadingProps = {
  title: string;
  children?: ReactNode;
  before?: ReactNode;
};

export const AuthHeading = ({ title, children, before }: TAuthHeadingProps) => (
  <div className="flex flex-col gap-2">
    {before}
    <SectionTitle size="hero">{title}</SectionTitle>
    {children && <SectionDescription>{children}</SectionDescription>}
  </div>
);
