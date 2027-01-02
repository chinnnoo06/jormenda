import type { ReactNode } from 'react';

// Ayuda debajo de un campo.
export const HelpText = ({ children }: { children: ReactNode }) => <p className="text-sm text-secondary lg:text-base">{children}</p>;
