import {
  HiOutlineBuildingOffice2,
  HiOutlineCalendarDays,
  HiOutlineCreditCard,
  HiOutlineEnvelope,
  HiOutlineKey,
  HiOutlineSwatch,
  HiOutlineUserCircle,
} from 'react-icons/hi2';
import type { TSettingsNavItem } from '../settings/SettingsNav';

// Menú de ajustes del dueño, como el de Settings de la referencia.
export const OWNER_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Perfil', href: '/empresa/perfil', icon: <HiOutlineUserCircle aria-hidden /> },
  { title: 'Cuenta', href: '/empresa/perfil/cuenta', icon: <HiOutlineEnvelope aria-hidden /> },
  { title: 'Contraseña', href: '/empresa/perfil/contrasena', icon: <HiOutlineKey aria-hidden /> },
  { title: 'Apariencia', href: '/empresa/perfil/apariencia', icon: <HiOutlineSwatch aria-hidden /> },
  { title: 'Empresa', href: '/empresa/datos', icon: <HiOutlineBuildingOffice2 aria-hidden /> },
  { title: 'Semana laboral', href: '/empresa/datos/semana', icon: <HiOutlineCalendarDays aria-hidden /> },
  { title: 'Plan', href: '/empresa/plan', icon: <HiOutlineCreditCard aria-hidden /> },
];

export const OWNER_SETTINGS_TITLE = 'Ajustes';
export const OWNER_SETTINGS_DESCRIPTION = 'Administra tu perfil, tu empresa y tu plan.';
