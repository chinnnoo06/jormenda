import { useId, type ReactNode } from 'react';
import { HiOutlineXMark } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { IconButton } from '../buttons/IconButton';
import { Dialog } from './Dialog';
import { SectionDescription } from '../typography/SectionDescription';
import { SectionTitle } from '../typography/SectionTitle';
import { PANEL_PADDING } from '../styles';

type TModalProps = {
  open: boolean;
  onClose?: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  required?: boolean;
};

const SIZE = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' } as const;

export const Modal = ({ open, onClose, title, description, children, footer, size = 'md', required = false }: TModalProps) => {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <Dialog open={open} onClose={onClose} required={required} className={SIZE[size]} aria-labelledby={titleId} aria-describedby={description ? descriptionId : undefined}>
      <div className={cn('relative flex max-h-[90dvh] flex-col gap-6', PANEL_PADDING)}>
        {!required && (
          <IconButton aria-label="Cerrar" onClick={onClose} className="absolute top-2 right-2 lg:top-4 lg:right-4">
            <HiOutlineXMark aria-hidden />
          </IconButton>
        )}
        <div className="flex flex-col gap-1">
          <div id={titleId} className={required ? undefined : 'pr-10'}>
            <SectionTitle as="h2" size="section">{title}</SectionTitle>
          </div>
          {description && <div id={descriptionId}><SectionDescription><p>{description}</p></SectionDescription></div>}
        </div>
        {/* El margen negativo y el padding de 2 dejan ver el anillo de foco de los campos en los bordes; -mr-4 / pr-4 separan la barra de scroll. */}
        {children && <div className="scrollbar-thin -my-2 -mr-4 -ml-2 overflow-y-auto py-2 pr-4 pl-2">{children}</div>}
        {footer && <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">{footer}</div>}
      </div>
    </Dialog>
  );
};
