import type { ElementType } from 'react';
import type { TLegalRule } from '@/utils/data/dashboard/legalRules';
import { Badge } from '../../ui/data-display/Badge';

type TLegalRuleListProps = {
  rules: TLegalRule[];
  icon: ElementType;
};

export const LegalRuleList = ({ rules, icon: Icon }: TLegalRuleListProps) => (
  <ul className="divide-y divide-line">
    {rules.map((rule) => (
      <li key={rule.title} className="flex gap-4 px-4 py-4 lg:px-6">
        <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-line bg-surface text-secondary lg:size-10">
          <Icon className="size-4 lg:size-4.5" aria-hidden />
        </span>
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-col gap-1 text-xs lg:text-sm">
            <p className="font-medium">{rule.title}</p>
            <p className="text-secondary">{rule.text}</p>
          </div>
          {rule.source && <Badge tone="muted" className="h-auto self-start py-2 whitespace-normal">{rule.source}</Badge>}
        </div>
      </li>
    ))}
  </ul>
);
