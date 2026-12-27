
export const SpanError = ({ message }: { message?: string }) => {
  if (!message) return null;

  return (
    <span role="alert" className="text-xs text-warning lg:text-sm">
      {message}
    </span>
  );
};
