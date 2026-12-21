import type { Table } from '@tanstack/react-table';
import { Download } from 'lucide-react';
import { toast } from 'sonner';
import type { TWorker } from '@/types/worker';
import { DataTableBulkActions } from '../../ui/table/DataTableBulkActions';
import { ActionButton } from '../../ui/buttons/ActionButton';

type TWorkersBulkActionsProps = {
  table: Table<TWorker>;
};

// Acciones para los trabajadores elegidos en la tabla.
export const WorkersBulkActions = ({ table }: TWorkersBulkActionsProps) => (
  <DataTableBulkActions table={table} entityName="trabajadores">
    <ActionButton
      variant="outline"
      onClick={() => {
        toast.success(`Descargamos los registros de ${table.getFilteredSelectedRowModel().rows.length} trabajadores`);
        table.resetRowSelection();
      }}
    >
      <Download aria-hidden />
      Descargar registros
    </ActionButton>
  </DataTableBulkActions>
);
