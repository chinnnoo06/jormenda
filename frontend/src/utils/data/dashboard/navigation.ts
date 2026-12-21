import { HiOutlineBell, HiOutlineBookOpen, HiOutlineBuildingOffice2, HiOutlineCalendarDays, HiOutlineCheckBadge, HiOutlineClipboardDocumentCheck, HiOutlineClipboardDocumentList, HiOutlineClock, HiOutlineCog6Tooth, HiOutlineCreditCard, HiOutlineKey, HiOutlineLink, HiOutlineQueueList, HiOutlineScale, HiOutlineSparkles, HiOutlineSquares2X2, HiOutlineSwatch, HiOutlineUser, HiOutlineUserCircle, HiOutlineUsers, HiOutlineWallet, HiOutlineWrench } from 'react-icons/hi2';
import type { TBottomNav, TMenuLink, TNavGroup, TUserMenu } from '@/types/navigation';
import { CORRECTIONS } from '@/utils/data/corrections';
import { OWNER_NOTIFICATIONS, WORKER_NOTIFICATIONS } from '@/utils/data/notifications';

const pendingCorrections = CORRECTIONS.filter((correction) => correction.status === 'pending').length;
const ownerUnread = OWNER_NOTIFICATIONS.filter((notification) => !notification.read).length;
const workerUnread = WORKER_NOTIFICATIONS.filter((notification) => !notification.read).length;

export const OWNER_NAV: TNavGroup[] = [
  {
    title: 'Operación',
    items: [
      { title: 'Inicio', url: '/empresa/inicio', icon: HiOutlineSquares2X2 },
      { title: 'Trabajadores', shortTitle: 'Equipo', url: '/empresa/trabajadores', icon: HiOutlineUsers },
      { title: 'Corte semanal', shortTitle: 'Corte', url: '/empresa/corte-semanal', icon: HiOutlineWallet },
      { title: 'Correcciones', shortTitle: 'Cambios', url: '/empresa/correcciones', icon: HiOutlineClipboardDocumentCheck, badge: pendingCorrections ? String(pendingCorrections) : undefined },
      { title: 'Avisos legales', url: '/empresa/avisos-legales', icon: HiOutlineScale },
      { title: 'Bitácora', url: '/empresa/bitacora', icon: HiOutlineBookOpen },
      { title: 'Notificaciones', url: '/empresa/notificaciones', icon: HiOutlineBell, badge: ownerUnread ? String(ownerUnread) : undefined },
    ],
  },
  {
    title: 'Otros',
    items: [
      {
        title: 'Ajustes',
        url: '/empresa/perfil',
        icon: HiOutlineCog6Tooth,
        items: [
          { title: 'Perfil', url: '/empresa/perfil', icon: HiOutlineUserCircle },
          { title: 'Cuenta', url: '/empresa/perfil/cuenta', icon: HiOutlineWrench },
          { title: 'Contraseña', url: '/empresa/perfil/contrasena', icon: HiOutlineKey },
          { title: 'Apariencia', url: '/empresa/perfil/apariencia', icon: HiOutlineSwatch },
        ],
      },
    ],
  },
];

export const ADMIN_NAV: TNavGroup[] = [
  {
    title: 'Administración',
    items: [
      { title: 'Empresas', url: '/admin/empresas', icon: HiOutlineBuildingOffice2 },
      { title: 'Invitaciones', url: '/admin/invitaciones', icon: HiOutlineLink },
    ],
  },
  {
    title: 'Otros',
    items: [
      {
        title: 'Mi cuenta',
        url: '/admin/mi-cuenta',
        icon: HiOutlineCog6Tooth,
        items: [
          { title: 'Cuenta', url: '/admin/mi-cuenta', icon: HiOutlineUserCircle },
          { title: 'Contraseña', url: '/admin/mi-cuenta/contrasena', icon: HiOutlineKey },
          { title: 'Apariencia', url: '/admin/mi-cuenta/apariencia', icon: HiOutlineSwatch },
        ],
      },
    ],
  },
];

export const WORKER_NAV: TNavGroup[] = [
  {
    title: 'Mi jornada',
    items: [
      { title: 'Hoy', url: '/trabajador', icon: HiOutlineClock },
      { title: 'Semana', url: '/trabajador/semana', icon: HiOutlineCalendarDays },
      { title: 'Historial', url: '/trabajador/historial', icon: HiOutlineQueueList },
      { title: 'Correcciones', shortTitle: 'Cambios', url: '/trabajador/correcciones', icon: HiOutlineClipboardDocumentList },
      { title: 'Notificaciones', url: '/trabajador/notificaciones', icon: HiOutlineBell, badge: workerUnread ? String(workerUnread) : undefined },
      { title: 'Perfil', url: '/trabajador/perfil', icon: HiOutlineUser },
    ],
  },
];

// Menú de la empresa del dueño (tarjeta al pie de la barra lateral y «Más» en el celular).
export const OWNER_COMPANY_LINKS: TMenuLink[] = [
  { title: 'Datos de la empresa', url: '/empresa/datos', icon: HiOutlineBuildingOffice2 },
  { title: 'Semana laboral', url: '/empresa/datos/semana', icon: HiOutlineCalendarDays },
  { title: 'Plan', url: '/empresa/plan', icon: HiOutlineCreditCard },
];

// Barra inferior del celular. Lo de la cuenta (perfil, contraseña, apariencia) va en el avatar del header.
const OWNER_SECTIONS = OWNER_NAV[0].items;

export const OWNER_BOTTOM_NAV: TBottomNav = {
  items: OWNER_SECTIONS.slice(0, 4),
  more: [...OWNER_SECTIONS.slice(4).map(({ title, url, icon, badge }) => ({ title, url, icon, badge })), ...OWNER_COMPANY_LINKS],
};

export const ADMIN_BOTTOM_NAV: TBottomNav = { items: ADMIN_NAV[0].items };

export const WORKER_BOTTOM_NAV: TBottomNav = {
  items: WORKER_NAV[0].items.filter((item) => item.url !== '/trabajador/notificaciones'),
};

// Menú del avatar en el header (perfil, cuenta y cerrar sesión).
export const OWNER_USER_MENU: TUserMenu = {
  highlight: { title: 'Mejorar mi plan', url: '/empresa/plan', icon: HiOutlineSparkles },
  links: [
    { title: 'Perfil', url: '/empresa/perfil', icon: HiOutlineUserCircle },
    { title: 'Cuenta', url: '/empresa/perfil/cuenta', icon: HiOutlineCheckBadge },
    { title: 'Plan', url: '/empresa/plan', icon: HiOutlineCreditCard },
    { title: 'Notificaciones', url: '/empresa/notificaciones', icon: HiOutlineBell },
  ],
  logoutUrl: '/iniciar-sesion?rol=dueno',
};

export const ADMIN_USER_MENU: TUserMenu = {
  links: [
    { title: 'Mi cuenta', url: '/admin/mi-cuenta', icon: HiOutlineUserCircle },
    { title: 'Contraseña', url: '/admin/mi-cuenta/contrasena', icon: HiOutlineKey },
    { title: 'Apariencia', url: '/admin/mi-cuenta/apariencia', icon: HiOutlineSwatch },
  ],
  logoutUrl: '/admin/iniciar-sesion',
};

export const WORKER_USER_MENU: TUserMenu = {
  links: [
    { title: 'Perfil', url: '/trabajador/perfil', icon: HiOutlineUser },
    { title: 'Notificaciones', url: '/trabajador/notificaciones', icon: HiOutlineBell },
  ],
  logoutUrl: '/iniciar-sesion?rol=trabajador',
};

/** Encuentra el título de la sección actual (para el buscador y los títulos de la pestaña). */
export const findNavItem = (groups: TNavGroup[], pathname: string) =>
  groups
    .flatMap((group) => group.items.flatMap((item) => (item.items ? item.items.map((sub) => ({ ...item, ...sub, icon: sub.icon ?? item.icon, items: undefined })) : [item])))
    .sort((a, b) => b.url.length - a.url.length)
    .find((item) => pathname === item.url || pathname.startsWith(`${item.url}/`));
