type TSpanErrorProps = {
  message?: string;
};

export const SpanError = ({ message }: TSpanErrorProps) => {
  if (!message) return null;

  return (
    <span role="alert" className="text-xs text-warning lg:text-sm">
      {message}
    </span>
  );
};
