import type { ReactNode } from 'react';
import { SectionDescription } from '../ui/typography/SectionDescription';
import { SectionTitle } from '../ui/typography/SectionTitle';

type TAuthHeadingProps = {
  title: string;
  /** Una frase (va dentro de un <p>): solo contenido en línea. */
  description?: ReactNode;
  before?: ReactNode;
};

export const AuthHeading = ({ title, description, before }: TAuthHeadingProps) => (
  <div className="flex flex-col gap-2">
    {before}
    <SectionTitle size="hero">{title}</SectionTitle>
    {description && (
      <SectionDescription size="page">
        <p>{description}</p>
      </SectionDescription>
    )}
  </div>
);
