import type { TFormRules } from '@/types/landing/forms';

export function validate(form: HTMLFormElement, rules: TFormRules) {
  const data = new FormData(form);
  const errors: Record<string, string> = {};
  for (const [name, rule] of Object.entries(rules)) {
    if (!form.elements.namedItem(name)) continue;
    const message = rule(String(data.get(name) ?? '').trim());
    if (message) errors[name] = message;
  }
  const first = Object.keys(errors)[0];
  if (first) (form.elements.namedItem(first) as HTMLElement).focus();
  return errors;
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const FAKE_WAIT_MS = 900;
