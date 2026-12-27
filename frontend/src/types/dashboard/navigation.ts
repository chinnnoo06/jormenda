import type { ElementType } from 'react';

// Navegación de los paneles (barra lateral, menú inferior del trabajador y buscador ⌘K).

export type TNavLink = {
  title: string;
  url: string;
  icon: ElementType;
  badge?: string;
  /** Nombre corto para la barra inferior del celular (p. ej. «Corte» por «Corte semanal»). */
  shortTitle?: string;
  /** Con subenlaces se muestra como grupo desplegable (como «Settings» en la referencia). */
  items?: { title: string; url: string; icon?: ElementType }[];
};

/** Enlace con subenlaces (p. ej. «Ajustes»). */
export type TNavSubgroup = TNavLink & { items: NonNullable<TNavLink['items']> };

/** Enlace de un menú (perfil, empresa, «Más» de la barra inferior). */
export type TMenuLink = { title: string; url: string; icon: ElementType; badge?: string };

/** Barra inferior del celular: las secciones principales y, si no caben, el resto en «Más». */
export type TBottomNav = {
  items: TNavLink[];
  more?: TMenuLink[];
};

export type TNavGroup = {
  title: string;
  items: TNavLink[];
};

/** Empresa del dueño, al pie de la barra lateral. */
export type TSidebarCompany = {
  name: string;
  /** Segunda línea (p. ej. la razón social debajo del nombre comercial). */
  detail?: string;
  initials: string;
  /** Logo de la empresa (URL ya armada con getUploadUrl); sin logo se muestran sus iniciales. */
  logo?: string;
  links: TMenuLink[];
};

/** Persona con sesión (menú del perfil en el header). */
export type TSessionUser = {
  name: string;
  email: string;
  initials: string;
  /** Foto (URL ya armada con getUploadUrl); sin foto se muestran las iniciales. */
  avatar?: string;
  /** Primer grupo del menú (en la referencia, «Upgrade to Pro»). */
  highlight?: { title: string; url: string; icon: ElementType };
  links: { title: string; url: string; icon: ElementType }[];
  logoutUrl: string;
};

/** Menú del avatar de cada panel (lo fijo; nombre, correo e iniciales salen de la sesión). */
export type TUserMenu = Pick<TSessionUser, 'highlight' | 'links' | 'logoutUrl'>;

// Una pestaña del menú de ajustes (SettingsNav).
export type TSettingsNavItem = { title: string; href: string; icon: ElementType };
