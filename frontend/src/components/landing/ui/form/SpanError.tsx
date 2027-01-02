
export const SpanError = ({ message }: { message?: string }) => {
  if (!message) return null;

  return (
    <span role="alert" className="text-sm text-warning lg:text-base">
      {message}
    </span>
  );
};
