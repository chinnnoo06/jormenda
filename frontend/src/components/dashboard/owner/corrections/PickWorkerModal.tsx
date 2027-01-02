import { useNavigate } from 'react-router';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { useGetWorkers } from '@/hooks/user/worker/useGetWorkers';
import { useSearch } from '@/hooks/dashboard/useSearch';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { Avatar } from '../../ui/data-display/Avatar';
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from '../../ui/shadcn/command';
import { Input } from '../../ui/form/Input';
import { Modal } from '../../ui/modal/Modal';

type TPickWorkerModalProps = {
  open: boolean;
  onClose: () => void;
};

// «Corregir un registro»: buscas al trabajador (la búsqueda la hace el backend) y te lleva a sus registros.
export const PickWorkerModal = ({ open, onClose }: TPickWorkerModalProps) => {
  const navigate = useNavigate();
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { workers, totalCount, hasNextPage, isPending } = useGetWorkers({ search: debouncedSearch, enabled: open });

  return (
    <Modal open={open} onClose={onClose} title="¿De quién es el registro?" description="Te llevamos a sus registros para corregir la marca.">
      {/* El buscador es un campo normal (la búsqueda la hace el backend); cmdk solo da la navegación con flechas, que escucha en todo el Command. */}
      <Command shouldFilter={false} className="flex flex-col gap-4 overflow-visible **:[[cmdk-group-heading]]:px-0 **:[[cmdk-group]]:px-0 **:[[cmdk-group]]:py-0">
        <div className="relative">
          <HiOutlineMagnifyingGlass aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-secondary lg:size-4.5" />
          <Input
            autoFocus
            placeholder="Buscar por nombre, usuario o número…"
            aria-label="Buscar trabajador"
            value={searchTerm}
            onChange={(event) => actions.setSearchTerm(event.target.value)}
            className="pl-10 lg:pl-12"
          />
        </div>
        <CommandList className="max-h-80 pr-2">
          {!isPending && <CommandEmpty>No encontramos a nadie con ese nombre.</CommandEmpty>}
          <CommandGroup heading="Trabajadores">
            {workers.map((worker) => (
              <CommandItem key={worker.publicId} value={worker.publicId} onSelect={() => navigate(`/empresa/trabajadores/${worker.publicId}/registros`)}>
                <Avatar initials={getInitials(worker.fullName)} src={getUploadUrl('workers', worker.avatar)} alt={worker.fullName} />
                <div className="flex flex-col">
                  <span className="font-medium">{worker.fullName}</span>
                  <span className="text-xs text-secondary lg:text-sm">{worker.isActive ? worker.position : 'De baja'}</span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
        {hasNextPage && (
          <p className="text-xs text-secondary lg:text-sm">
            Mostrando {workers.length} de {totalCount}. {debouncedSearch ? 'Sigue escribiendo para afinar la búsqueda.' : 'Escribe para buscar al resto.'}
          </p>
        )}
      </Command>
    </Modal>
  );
};
