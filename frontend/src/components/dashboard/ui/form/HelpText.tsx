import type { ReactNode } from 'react';

type THelpTextProps = {
  children: ReactNode;
};

// Ayuda debajo de un campo.
export const HelpText = ({ children }: THelpTextProps) => <p className="text-xs text-secondary lg:text-sm">{children}</p>;
