import { useState } from 'react';
import { HiOutlineCheck, HiOutlineDocumentDuplicate } from 'react-icons/hi2';
import { ActionButton } from '../buttons/ActionButton';

type TCopyFieldProps = {
  value: string;
  label: string;
};

export const CopyField = ({ value, label }: TCopyFieldProps) => {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-2 sm:flex-row sm:items-center">
      <code className="min-w-0 flex-1 truncate px-2 font-mono text-xs text-main lg:text-sm" aria-label={label}>{value}</code>
      <ActionButton
        variant="outline"
        onClick={() => {
          void navigator.clipboard?.writeText(value);
          setCopied(true);
        }}
      >
        {copied ? <HiOutlineCheck aria-hidden /> : <HiOutlineDocumentDuplicate aria-hidden />}
        {copied ? 'Copiado' : 'Copiar enlace'}
      </ActionButton>
    </div>
  );
};
