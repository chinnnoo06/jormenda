import { HiOutlineKey, HiOutlineSwatch, HiOutlineUserCircle } from 'react-icons/hi2';
import type { TSettingsNavItem } from '../settings/SettingsNav';

// Menú de «Mi cuenta» del administrador.
export const ADMIN_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Cuenta', href: '/admin/mi-cuenta', icon: <HiOutlineUserCircle aria-hidden /> },
  { title: 'Contraseña', href: '/admin/mi-cuenta/contrasena', icon: <HiOutlineKey aria-hidden /> },
  { title: 'Apariencia', href: '/admin/mi-cuenta/apariencia', icon: <HiOutlineSwatch aria-hidden /> },
];

export const ADMIN_SETTINGS_TITLE = 'Mi cuenta';
export const ADMIN_SETTINGS_DESCRIPTION = 'Tu acceso al panel de administración.';
