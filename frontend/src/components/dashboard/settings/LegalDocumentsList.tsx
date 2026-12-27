import { HiOutlineArrowRight, HiOutlineDocumentText } from 'react-icons/hi2';
import { LinkButton } from '../ui/buttons/LinkButton';
import { formatDay } from '@/utils/formatDate';

// Los documentos legales que aceptó la cuenta: versión, fecha y «Leer», que lleva a su página pública.
// Dueño: términos y su aviso de privacidad; trabajador: solo su aviso.
export const LegalDocumentsList = ({ documents }: { documents: { title: string; version: string; acceptedAt: string; href: string }[] }) => (
  <ul className="divide-y divide-line">
    {documents.map((document) => (
      <li key={document.href} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-secondary">
          <HiOutlineDocumentText className="size-4 lg:size-4.5" aria-hidden />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-xs font-medium text-main lg:text-sm">{document.title}</span>
          <span className="text-xs text-secondary lg:text-sm">
            Versión {document.version} · aceptada el {formatDay(document.acceptedAt)}
          </span>
        </span>
        <LinkButton href={document.href} variant="outline" aria-label={`Leer ${document.title}`}>
          Leer
          <HiOutlineArrowRight aria-hidden />
        </LinkButton>
      </li>
    ))}
  </ul>
);
