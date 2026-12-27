import { HiOutlineDocument, HiOutlineDocumentText, HiOutlineTableCells } from 'react-icons/hi2';

const REPORT_FORMAT_OPTIONS = {
  pdf: { value: 'pdf', title: 'PDF', detail: 'Para imprimir o firmar.', icon: HiOutlineDocumentText },
  xlsx: { value: 'xlsx', title: 'Excel', detail: 'Para la nómina o el contador.', icon: HiOutlineTableCells },
  csv: { value: 'csv', title: 'CSV', detail: 'Para cargarlo en otro sistema.', icon: HiOutlineDocument },
} as const;

export const WORKER_REPORT_FORMAT_OPTIONS = [REPORT_FORMAT_OPTIONS.pdf, REPORT_FORMAT_OPTIONS.xlsx, REPORT_FORMAT_OPTIONS.csv];
export const WORKERS_REPORT_FORMAT_OPTIONS = [REPORT_FORMAT_OPTIONS.xlsx, REPORT_FORMAT_OPTIONS.csv];
export const MY_REPORT_FORMAT_OPTIONS = [
  { ...REPORT_FORMAT_OPTIONS.pdf, detail: 'Para guardarlo o imprimirlo.' },
  { ...REPORT_FORMAT_OPTIONS.csv, detail: 'Para abrirlo en Excel.' },
];
