import { HiOutlineCheck } from 'react-icons/hi2';
import { useGetWorkers } from '@/hooks/user/worker/useGetWorkers';
import { useSearch } from '@/hooks/dashboard/useSearch';
import type { TReportWorker } from '@/types/dashboard/report';
import { cn } from '@/utils/cn';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { WORKER_STATUS } from '@/utils/data/dashboard/workerLabels';
import { Avatar } from '../../ui/data-display/Avatar';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../../ui/shadcn/command';

type TReportWorkerSearchProps = {
  selectedIds: string[];
  onSelect: (worker: TReportWorker) => void;
  /** Con casilla en cada renglón (varios trabajadores). */
  multiple?: boolean;
  invalid?: boolean;
};

// Busca en el backend (activos y de baja), igual que el modal para elegir trabajador de Correcciones.
export const ReportWorkerSearch = ({ selectedIds, onSelect, multiple = false, invalid = false }: TReportWorkerSearchProps) => {
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { workers, totalCount, hasNextPage, isPending } = useGetWorkers({ search: debouncedSearch });

  return (
    <div className="flex flex-col gap-2">
      <Command shouldFilter={false} className={cn('rounded-xl border', invalid ? 'border-warning' : 'border-line')}>
        <CommandInput value={searchTerm} onValueChange={actions.setSearchTerm} placeholder="Buscar por nombre, usuario o número…" aria-label="Buscar trabajador" />
        <CommandList className="max-h-72">
          {!isPending && <CommandEmpty>No encontramos a nadie con ese nombre.</CommandEmpty>}
          <CommandGroup>
            {workers.map((worker) => {
              const selected = selectedIds.includes(worker.publicId);

              return (
                <CommandItem
                  key={worker.publicId}
                  value={worker.publicId}
                  onSelect={() => onSelect({ publicId: worker.publicId, fullName: worker.fullName, avatar: worker.avatar })}
                >
                  {multiple && (
                    <span
                      aria-hidden
                      className={cn(
                        'grid size-4 shrink-0 place-items-center rounded-sm border shadow-xs transition-colors duration-300 lg:size-5',
                        selected ? 'border-brand bg-brand' : 'border-line bg-card',
                      )}
                    >
                      {selected && <HiOutlineCheck className="size-3 text-on-brand lg:size-3.5" strokeWidth={2.5} />}
                    </span>
                  )}
                  <Avatar initials={getInitials(worker.fullName)} src={getUploadUrl('workers', worker.avatar)} alt={worker.fullName} />
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-medium">
                      {worker.fullName}
                      {multiple && selected && <span className="sr-only"> (elegido)</span>}
                    </span>
                    <span className="truncate text-xs text-secondary lg:text-sm">{worker.isActive ? worker.position : WORKER_STATUS.inactive.label}</span>
                  </div>
                </CommandItem>
              );
            })}
          </CommandGroup>
        </CommandList>
      </Command>
      {hasNextPage && (
        <p className="text-xs text-secondary lg:text-sm">
          Mostrando {workers.length} de {totalCount}. {debouncedSearch ? 'Sigue escribiendo para afinar la búsqueda.' : 'Escribe para buscar al resto.'}
        </p>
      )}
    </div>
  );
};
