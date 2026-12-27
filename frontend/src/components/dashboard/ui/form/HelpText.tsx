import type { ReactNode } from 'react';

// Ayuda debajo de un campo.
export const HelpText = ({ children }: { children: ReactNode }) => <p className="text-xs text-secondary lg:text-sm">{children}</p>;
