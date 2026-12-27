import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { FOCUS_RING } from '../ui/styles';

type TLegalDocumentLinkProps = {
  to: string;
  children: ReactNode;
};

// En otra pestaña: el modal legal no se puede cerrar y el documento vive fuera del panel.
export const LegalDocumentLink = ({ to, children }: TLegalDocumentLinkProps) => (
  <Link to={to} target="_blank" rel="noreferrer" className={`font-medium text-main underline underline-offset-2 transition-colors duration-300 hover:text-brand ${FOCUS_RING}`}>
    {children}
  </Link>
);
