import { CgSpinner } from 'react-icons/cg';

type TSpinnerProps = {
  label: string;
};

export const Spinner = ({ label }: TSpinnerProps) => (
  <div role="status" className="flex flex-col items-center justify-center gap-4 py-12 text-secondary">
    <CgSpinner className="size-8 animate-spin text-brand motion-reduce:animate-none lg:size-10" aria-hidden />
    <p className="text-xs lg:text-sm">{label}</p>
  </div>
);
