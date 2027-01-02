import { HiOutlineArrowDownTray, HiOutlineArrowTrendingUp, HiOutlineBell, HiOutlineBookOpen, HiOutlineBuildingOffice2, HiOutlineCalendarDays, HiOutlineClipboardDocumentCheck, HiOutlineClipboardDocumentList, HiOutlineClock, HiOutlineCog6Tooth, HiOutlineCreditCard, HiOutlineDevicePhoneMobile, HiOutlineDocumentText, HiOutlineKey, HiOutlinePlayCircle, HiOutlineQueueList, HiOutlineScale, HiOutlineSquares2X2, HiOutlineSwatch, HiOutlineUserCircle, HiOutlineUsers, HiOutlineWallet } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa6';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import type { TBottomNav, TMenuLink, TNavGroup, TSettingsNavItem, TUserMenu } from '@/types/dashboard/navigation';

// Menús de ajustes (SettingsLayout): pestañas, título y descripción de la sección. Mismo orden en los tres paneles:
// la cuenta (perfil, contraseña), la empresa (datos, semana, plan), los documentos legales y al final la app
// (apariencia, instalar); cada panel solo lleva lo que le toca.
export const OWNER_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Perfil', href: '/empresa/ajustes/perfil', icon: HiOutlineUserCircle },
  { title: 'Contraseña', href: '/empresa/ajustes/contrasena', icon: HiOutlineKey },
  { title: 'Empresa', href: '/empresa/ajustes/empresa', icon: HiOutlineBuildingOffice2 },
  { title: 'Semana laboral', href: '/empresa/ajustes/semana', icon: HiOutlineCalendarDays },
  { title: 'Plan', href: '/empresa/ajustes/plan', icon: HiOutlineCreditCard },
  { title: 'Documentos legales', href: '/empresa/ajustes/documentos', icon: HiOutlineDocumentText },
  { title: 'Apariencia', href: '/empresa/ajustes/apariencia', icon: HiOutlineSwatch },
  { title: 'Instalar la app', href: '/empresa/ajustes/instalar', icon: HiOutlineDevicePhoneMobile },
];

export const OWNER_SETTINGS_TITLE = 'Ajustes';
export const OWNER_SETTINGS_DESCRIPTION = 'Administra tu perfil, tu empresa y tu plan.';

export const ADMIN_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Perfil', href: '/admin/ajustes/perfil', icon: HiOutlineUserCircle },
  { title: 'Contraseña', href: '/admin/ajustes/contrasena', icon: HiOutlineKey },
  { title: 'Apariencia', href: '/admin/ajustes/apariencia', icon: HiOutlineSwatch },
  { title: 'Instalar la app', href: '/admin/ajustes/instalar', icon: HiOutlineDevicePhoneMobile },
];

export const ADMIN_SETTINGS_TITLE = 'Ajustes';
export const ADMIN_SETTINGS_DESCRIPTION = 'Tu acceso al panel de administración.';

// Sin «Contraseña»: el trabajador no la cambia; si la olvida, su patrón le genera un enlace nuevo.
export const WORKER_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Perfil', href: '/trabajador/ajustes/perfil', icon: HiOutlineUserCircle },
  { title: 'Empresa', href: '/trabajador/ajustes/empresa', icon: HiOutlineBuildingOffice2 },
  { title: 'Documentos legales', href: '/trabajador/ajustes/documentos', icon: HiOutlineDocumentText },
  { title: 'Apariencia', href: '/trabajador/ajustes/apariencia', icon: HiOutlineSwatch },
  { title: 'Instalar la app', href: '/trabajador/ajustes/instalar', icon: HiOutlineDevicePhoneMobile },
];

export const WORKER_SETTINGS_TITLE = 'Ajustes';
export const WORKER_SETTINGS_DESCRIPTION = 'Tu perfil, tu empresa y tus preferencias.';

// La barra lateral lista bajo «Ajustes» las mismas pestañas que SettingsLayout.
const toSidebarItems = (nav: TSettingsNavItem[]) => nav.map(({ title, href, icon }) => ({ title, url: href, icon }));

export const OWNER_NAV: TNavGroup[] = [
  {
    title: 'Operación',
    items: [
      { title: 'Inicio', url: '/empresa/inicio', icon: HiOutlineSquares2X2 },
      { title: 'Trabajadores', shortTitle: 'Equipo', url: '/empresa/trabajadores', icon: HiOutlineUsers },
      { title: 'Corte semanal', shortTitle: 'Corte', url: '/empresa/corte-semanal', icon: HiOutlineWallet },
      { title: 'Correcciones', shortTitle: 'Cambios', url: '/empresa/correcciones', icon: HiOutlineClipboardDocumentCheck },
      { title: 'Reportes', url: '/empresa/reportes', icon: HiOutlineArrowDownTray },
      { title: 'Avisos legales', url: '/empresa/avisos-legales', icon: HiOutlineScale },
      { title: 'Bitácora', url: '/empresa/bitacora', icon: HiOutlineBookOpen },
      { title: 'Notificaciones', url: '/empresa/notificaciones', icon: HiOutlineBell },
    ],
  },
  {
    title: 'Otros',
    items: [
      {
        title: 'Ajustes',
        url: '/empresa/ajustes/perfil',
        icon: HiOutlineCog6Tooth,
        items: toSidebarItems(OWNER_SETTINGS_NAV),
      },
    ],
  },
];

export const ADMIN_NAV: TNavGroup[] = [
  {
    title: 'Administración',
    items: [
      { title: 'Empresas', url: '/admin/empresas', icon: HiOutlineBuildingOffice2 },
      { title: 'Demos', url: '/admin/demos', icon: HiOutlinePlayCircle },
    ],
  },
  {
    title: 'Otros',
    items: [
      {
        title: 'Ajustes',
        url: '/admin/ajustes/perfil',
        icon: HiOutlineCog6Tooth,
        items: toSidebarItems(ADMIN_SETTINGS_NAV),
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
      { title: 'Notificaciones', url: '/trabajador/notificaciones', icon: HiOutlineBell },
    ],
  },
  {
    title: 'Otros',
    items: [
      {
        title: 'Ajustes',
        url: '/trabajador/ajustes/perfil',
        icon: HiOutlineCog6Tooth,
        items: toSidebarItems(WORKER_SETTINGS_NAV),
      },
    ],
  },
];

// Menú de la empresa del dueño (tarjeta al pie de la barra lateral).
export const OWNER_COMPANY_LINKS: TMenuLink[] = [
  { title: 'Datos de la empresa', url: '/empresa/ajustes/empresa', icon: HiOutlineBuildingOffice2 },
  { title: 'Semana laboral', url: '/empresa/ajustes/semana', icon: HiOutlineCalendarDays },
  { title: 'Plan', url: '/empresa/ajustes/plan', icon: HiOutlineCreditCard },
];

// Empresa del trabajador (tarjeta al pie de la barra lateral), sin plan: solo sus datos.
export const WORKER_COMPANY_LINKS: TMenuLink[] = [{ title: 'Datos de la empresa', url: '/trabajador/ajustes/empresa', icon: HiOutlineBuildingOffice2 }];

// Barra inferior del celular. Lo de la cuenta (perfil, contraseña, apariencia) va en el avatar del header.
const OWNER_SECTIONS = OWNER_NAV[0].items;

export const OWNER_BOTTOM_NAV: TBottomNav = {
  items: OWNER_SECTIONS.slice(0, 4),
  more: [
    ...OWNER_SECTIONS.slice(4).map(({ title, url, icon, badge }) => ({ title, url, icon, badge })),
    // /empresa/ajustes (redirige a Perfil): así «Más» queda activo en cualquier pestaña de Ajustes.
    { title: 'Ajustes', url: '/empresa/ajustes', icon: HiOutlineCog6Tooth },
  ],
};

export const ADMIN_BOTTOM_NAV: TBottomNav = { items: ADMIN_NAV[0].items };

const WORKER_SECTIONS = WORKER_NAV[0].items;

export const WORKER_BOTTOM_NAV: TBottomNav = {
  items: WORKER_SECTIONS.slice(0, 4),
  more: [
    ...WORKER_SECTIONS.slice(4).map(({ title, url, icon, badge }) => ({ title, url, icon, badge })),
    // /trabajador/ajustes (redirige a Perfil): así «Más» queda activo en cualquier pestaña de Ajustes.
    { title: 'Ajustes', url: '/trabajador/ajustes', icon: HiOutlineCog6Tooth },
  ],
};

// Contadores que salen de la API (p. ej. no leídas), por URL: se ponen en la barra lateral y en la de abajo.
const badgeFor = (badges: Record<string, number>, url: string) => (badges[url] ? String(badges[url]) : undefined);

export const withNavBadges = (nav: TNavGroup[], badges: Record<string, number>): TNavGroup[] =>
  nav.map((group) => ({ ...group, items: group.items.map((item) => ({ ...item, badge: badgeFor(badges, item.url) ?? item.badge })) }));

export const withBottomNavBadges = ({ items, more }: TBottomNav, badges: Record<string, number>): TBottomNav => ({
  items: items.map((item) => ({ ...item, badge: badgeFor(badges, item.url) ?? item.badge })),
  more: more?.map((link) => ({ ...link, badge: badgeFor(badges, link.url) ?? link.badge })),
});

// Menú del avatar en el header: lo personal de la cuenta (perfil y contraseña) y cerrar sesión; el dueño, además, su plan y ayuda.
// Notificaciones y Apariencia no van aquí: ya están en la barra lateral y en el botón de tema del header.
export const OWNER_USER_MENU: TUserMenu = {
  highlight: { title: 'Mejorar mi plan', url: '/empresa/ajustes/plan', icon: HiOutlineArrowTrendingUp },
  links: [
    { title: 'Perfil', url: '/empresa/ajustes/perfil', icon: HiOutlineUserCircle },
    { title: 'Contraseña', url: '/empresa/ajustes/contrasena', icon: HiOutlineKey },
    { title: 'Ayuda por WhatsApp', url: CONTACT_WHATSAPP.url, icon: FaWhatsapp },
  ],
  logoutUrl: '/iniciar-sesion?rol=dueno',
};

export const ADMIN_USER_MENU: TUserMenu = {
  links: [
    { title: 'Perfil', url: '/admin/ajustes/perfil', icon: HiOutlineUserCircle },
    { title: 'Contraseña', url: '/admin/ajustes/contrasena', icon: HiOutlineKey },
  ],
  logoutUrl: '/admin/iniciar-sesion',
};

export const WORKER_USER_MENU: TUserMenu = {
  links: [
    { title: 'Perfil', url: '/trabajador/ajustes/perfil', icon: HiOutlineUserCircle },
    { title: 'Notificaciones', url: '/trabajador/notificaciones', icon: HiOutlineBell },
  ],
  logoutUrl: '/iniciar-sesion?rol=trabajador',
};
