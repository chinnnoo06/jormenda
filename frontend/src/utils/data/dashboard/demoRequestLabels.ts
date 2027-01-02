import type { TBadgeLabel } from '@/types/dashboard/badge';

// El backend no manda el estado: sale de si ya abrió el enlace (`viewedAt`).
export const DEMO_REQUEST_STATUS: Record<'viewed' | 'pending', TBadgeLabel> = {
  viewed: { label: 'Vista', tone: 'active' },
  pending: { label: 'Sin ver', tone: 'alert' },
};
