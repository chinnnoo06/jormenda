import type { TArtName } from '@/types/landing/art';

export type TNavIcon =
  | 'route' | 'handshake' | 'pencil' | 'list' | 'file' | 'help' | 'truck' | 'building' | 'store'
  | 'home' | 'calendar' | 'clock' | 'scale' | 'receipt' | 'phone' | 'users' | 'badge' | 'warehouse';

export type TNavEntry = { title: string; desc: string; href: string; icon: TNavIcon; art?: TArtName; photo?: string };

export type TNavFamily = { label: string; items: TNavEntry[]; featured: TNavEntry };

export type TMegaKey = 'producto' | 'funciones' | 'soluciones' | 'ley';

export type TMegaPanel =
  | { kind: 'cards'; items: TNavEntry[] }
  | { kind: 'master'; families: TNavFamily[]; closing: [string, string] }
  | { kind: 'resources'; items: TNavEntry[]; featured: TNavEntry; closing: [string, string] };
