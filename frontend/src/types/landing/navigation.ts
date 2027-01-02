import type { TArtName } from '@/types/landing/art';

export type TNavIcon =
  | 'route' | 'handshake' | 'pencil' | 'list' | 'file' | 'help' | 'truck' | 'building' | 'store'
  | 'home' | 'calendar' | 'clock' | 'scale' | 'receipt' | 'phone' | 'users' | 'badge' | 'tools';

export type TNavEntry = { title: string; desc: string; href: string; icon: TNavIcon; art?: TArtName; photo?: string };

/** `closing` es el enlace de abajo de esa pestaña; sin él, se usa el del panel. */
export type TNavFamily = { label: string; items: TNavEntry[]; featured: TNavEntry; closing?: [string, string] };

export type TMegaKey = 'producto' | 'soluciones' | 'ley' | 'recursos';

export type TMegaPanel =
  | { kind: 'master'; families: TNavFamily[]; closing: [string, string] }
  | { kind: 'resources'; items: TNavEntry[]; featured: TNavEntry; closing: [string, string] };

export type TFooterLink = { label: string; href: string };

export type TFooterColumn = { title: string; links: TFooterLink[] };
