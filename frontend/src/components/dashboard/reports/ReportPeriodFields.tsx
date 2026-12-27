import type { UseFormRegisterReturn } from 'react-hook-form';
import { HelpText } from '../ui/form/HelpText';
import { Input } from '../ui/form/Input';
import { Label } from '../ui/form/Label';
import { SpanError } from '../ui/form/SpanError';

type TReportPeriodFieldsProps = {
  idPrefix: string;
  maxDays: number;
  today: string;
  from: UseFormRegisterReturn;
  to: UseFormRegisterReturn;
  fromError?: string;
  toError?: string;
};

export const ReportPeriodFields = ({ idPrefix, maxDays, today, from, to, fromError, toError }: TReportPeriodFieldsProps) => (
  <div className="flex flex-col gap-2">
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${idPrefix}-from`}>Desde</Label>
        <Input id={`${idPrefix}-from`} type="date" max={today} aria-invalid={!!fromError} {...from} />
        <SpanError message={fromError} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${idPrefix}-to`}>Hasta</Label>
        <Input id={`${idPrefix}-to`} type="date" max={today} aria-invalid={!!toError} {...to} />
        <SpanError message={toError} />
      </div>
    </div>
    <HelpText>Hasta {maxDays} días por reporte. Incluye las semanas completas que toca el periodo, hasta hoy.</HelpText>
  </div>
);
