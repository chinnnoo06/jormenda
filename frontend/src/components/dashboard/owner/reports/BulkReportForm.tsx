import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useReport } from '@/hooks/workday/report/useReport';
import { WORKERS_REPORT_MAX_DAYS, WorkersReportFormSchema, type TWorkersReportForm } from '@/schemas/workday/report/report.form.schemas';
import type { TReportWorker } from '@/types/dashboard/report';
import { WORKERS_REPORT_FORMAT_OPTIONS } from '@/utils/data/dashboard/reportOptions';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { OptionCards } from '../../ui/form/OptionCards';
import { ReportPeriodFields } from '../../reports/ReportPeriodFields';
import { ReportWorkersPicker } from './ReportWorkersPicker';

type TBulkReportFormProps = {
  defaultRange: { from: string; to: string };
  today: string;
};

export const BulkReportForm = ({ defaultRange, today }: TBulkReportFormProps) => {
  const { downloadWorkersReport } = useReport();
  const [workers, setWorkers] = useState<TReportWorker[]>([]);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitted } } = useForm<TWorkersReportForm>({
    resolver: zodResolver(WorkersReportFormSchema),
    defaultValues: { workerIds: [], from: defaultRange.from, to: defaultRange.to, format: 'xlsx' },
  });

  useEffect(() => {
    if (downloadWorkersReport.error) toast.error(downloadWorkersReport.error, { id: 'download-workers-report' });
  }, [downloadWorkersReport.error]);

  useEffect(() => {
    if (downloadWorkersReport.success) toast.success(downloadWorkersReport.success, { id: 'download-workers-report' });
  }, [downloadWorkersReport.success]);

  const changeWorkers = (next: TReportWorker[]) => {
    setWorkers(next);
    setValue('workerIds', next.map((worker) => worker.publicId), { shouldValidate: isSubmitted });
  };

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => downloadWorkersReport.handleDownloadWorkersReport(data))}>
      <FormSection>
        <ReportWorkersPicker workers={workers} onChange={changeWorkers} error={errors.workerIds?.message} />
        <ReportPeriodFields
          idPrefix="workers-report"
          maxDays={WORKERS_REPORT_MAX_DAYS}
          today={today}
          from={register('from')}
          to={register('to')}
          fromError={errors.from?.message}
          toError={errors.to?.message}
        />
        <OptionCards
          legend="Formato"
          name="workers-report-format"
          options={WORKERS_REPORT_FORMAT_OPTIONS}
          onValueChange={(value) => setValue('format', value as TWorkersReportForm['format'])}
        />
      </FormSection>
      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" type="submit" loading={downloadWorkersReport.loading}>
          <HiOutlineArrowDownTray aria-hidden />
          {downloadWorkersReport.loading ? 'Generando…' : 'Descargar'}
        </ActionButton>
      </div>
    </form>
  );
};
