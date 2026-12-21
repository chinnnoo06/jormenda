type TInvitedByProps = {
  initials: string;
  company: string;
  text: string;
};

export const InvitedBy = ({ initials, company, text }: TInvitedByProps) => (
  <div className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-surface py-2 pl-2 pr-4 text-xs lg:text-sm">
    <span className="grid size-6 place-items-center rounded-full bg-brand text-xs font-medium text-on-brand lg:size-8 lg:text-sm">{initials}</span>
    <span className="font-medium text-main">{company}</span>
    <span className="text-secondary">{text}</span>
  </div>
);
