import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useReport } from '@/hooks/workday/report/useReport';
import { WORKER_REPORT_MAX_DAYS, WorkerReportFormSchema, type TWorkerReportForm } from '@/schemas/workday/report/report.form.schemas';
import type { TReportWorker } from '@/types/dashboard/report';
import { WORKER_REPORT_FORMAT_OPTIONS } from '@/utils/data/dashboard/reportOptions';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { OptionCards } from '../../ui/form/OptionCards';
import { ReportPeriodFields } from '../../reports/ReportPeriodFields';
import { ReportWorkerField } from './ReportWorkerField';

type TSingleReportFormProps = {
  initialWorker: TReportWorker | null;
  defaultRange: { from: string; to: string };
  today: string;
};

export const SingleReportForm = ({ initialWorker, defaultRange, today }: TSingleReportFormProps) => {
  const { downloadWorkerReport } = useReport();
  const [worker, setWorker] = useState(initialWorker);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitted } } = useForm<TWorkerReportForm>({
    resolver: zodResolver(WorkerReportFormSchema),
    defaultValues: { workerId: initialWorker?.publicId ?? '', from: defaultRange.from, to: defaultRange.to, format: 'pdf' },
  });

  useEffect(() => {
    if (downloadWorkerReport.error) toast.error(downloadWorkerReport.error, { id: 'download-worker-report' });
  }, [downloadWorkerReport.error]);

  useEffect(() => {
    if (downloadWorkerReport.success) toast.success(downloadWorkerReport.success, { id: 'download-worker-report' });
  }, [downloadWorkerReport.success]);

  const changeWorker = (next: TReportWorker | null) => {
    setWorker(next);
    setValue('workerId', next?.publicId ?? '', { shouldValidate: isSubmitted });
  };

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => downloadWorkerReport.handleDownloadWorkerReport(data))}>
      <FormSection>
        <ReportWorkerField worker={worker} onChange={changeWorker} error={errors.workerId?.message} />
        <ReportPeriodFields
          idPrefix="worker-report"
          maxDays={WORKER_REPORT_MAX_DAYS}
          today={today}
          from={register('from')}
          to={register('to')}
          fromError={errors.from?.message}
          toError={errors.to?.message}
        />
        <OptionCards
          legend="Formato"
          name="worker-report-format"
          options={WORKER_REPORT_FORMAT_OPTIONS}
          columns={3}
          onValueChange={(value) => setValue('format', value as TWorkerReportForm['format'])}
        />
      </FormSection>
      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" type="submit" loading={downloadWorkerReport.loading}>
          <HiOutlineArrowDownTray aria-hidden />
          {downloadWorkerReport.loading ? 'Generando…' : 'Descargar'}
        </ActionButton>
      </div>
    </form>
  );
};
