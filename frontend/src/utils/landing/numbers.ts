export const clampNumber = (v: string, max: number) => Math.min(max, Math.max(0, Number(v) || 0));
