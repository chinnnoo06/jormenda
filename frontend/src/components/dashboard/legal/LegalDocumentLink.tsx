import type { ReactNode } from 'react';
import { Link } from 'react-router';

type TLegalDocumentLinkProps = {
  to: string;
  children: ReactNode;
};

// En otra pestaña: el modal legal no se puede cerrar y el documento vive fuera del panel.
export const LegalDocumentLink = ({ to, children }: TLegalDocumentLinkProps) => (
  <Link to={to} target="_blank" rel="noreferrer" className="font-medium text-main underline underline-offset-2 outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand">
    {children}
  </Link>
);
