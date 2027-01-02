import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineArrowDownTray, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useReport } from '@/hooks/workday/report/useReport';
import { MyReportFormSchema, WORKER_REPORT_MAX_DAYS, type TMyReportForm } from '@/schemas/workday/report/report.form.schemas';
import { MY_REPORT_FORMAT_OPTIONS } from '@/utils/data/dashboard/reportOptions';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ReportPeriodFields } from '@/components/dashboard/reports/ReportPeriodFields';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { OptionCards } from '@/components/dashboard/ui/form/OptionCards';

type TDownloadMyHistoryFormProps = {
  defaultRange: { from: string; to: string };
  today: string;
  onSuccess: () => void;
  onCancel: () => void;
};

export const DownloadMyHistoryForm = ({ defaultRange, today, onSuccess, onCancel }: TDownloadMyHistoryFormProps) => {
  const { downloadMyReport } = useReport();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<TMyReportForm>({
    resolver: zodResolver(MyReportFormSchema),
    defaultValues: { from: defaultRange.from, to: defaultRange.to, format: 'pdf' },
  });

  useEffect(() => {
    if (downloadMyReport.error) toast.error(downloadMyReport.error, { id: 'download-my-report', toasterId: MODAL_TOASTER_ID });
  }, [downloadMyReport.error]);

  useEffect(() => {
    if (!downloadMyReport.success) return;
    toast.success(downloadMyReport.success, { id: 'download-my-report' });
    onSuccess();
  }, [downloadMyReport.success, onSuccess]);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => downloadMyReport.handleDownloadMyReport(data))}>
      <FormSection>
        <ReportPeriodFields
          idPrefix="my-report"
          maxDays={WORKER_REPORT_MAX_DAYS}
          today={today}
          from={register('from')}
          to={register('to')}
          fromError={errors.from?.message}
          toError={errors.to?.message}
        />
        <OptionCards
          legend="Formato"
          name="my-report-format"
          options={MY_REPORT_FORMAT_OPTIONS}
          onValueChange={(value) => setValue('format', value as TMyReportForm['format'])}
        />
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={downloadMyReport.loading}>
          <HiOutlineArrowDownTray aria-hidden />
          {downloadMyReport.loading ? 'Generando…' : 'Descargar'}
        </ActionButton>
      </div>
    </form>
  );
};
