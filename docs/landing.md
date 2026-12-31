# Landing de Jormenda: cómo pasarla de Next.js a este proyecto

Alejandro: esta guía es para que pases la landing que ya diseñaste (en Next.js) a este proyecto, que es **React + Vite** (una SPA). El diseño, los estilos, las animaciones y las librerías los decides tú. Nosotros después la acomodamos a las reglas del resto de la app y la conectamos con lo que haga falta.

Solo hay cuatro cosas que te pedimos respetar:

1. La **estructura de carpetas** (abajo).
2. Las animaciones van en `src/utils/motion/`.
3. En `src/index.css` no se cambia nada: tus variables (colores, fuentes, animaciones) van en un bloque aparte, al final; los estilos, en cada sección.
4. **No se toca nada del dashboard** (la lista exacta está en «Lo que no se toca»).

> El archivo `frontend/CLAUDE.md` describe las reglas del **dashboard**: no aplican a tu trabajo. Si trabajas con Claude u otra IA, pásale **este** documento como guía.

## El proyecto

- Todo está en `frontend/`. Gestor de paquetes: **pnpm**, siempre desde la carpeta `frontend/`:
  - `pnpm install` instala todo.
  - `pnpm dev` levanta la app en `http://localhost:5173`. La landing vive en `/`; para verla no hace falta levantar el backend.
  - `pnpm build` tiene que terminar sin errores antes de entregar (revisa los tipos de TypeScript y compila).
- Stack que ya está instalado: React 19, TypeScript, Vite, **Tailwind CSS 4** (sin `tailwind.config`: todo se configura en `src/index.css`), **React Router** (paquete `react-router`), **framer-motion** y **react-icons**.
- **Puedes instalar las librerías que necesites** (`pnpm add <paquete>`). Solo no cambies las versiones de las que ya están: las usa el dashboard.
- El alias `@/` apunta a `src/` (`import { Hero } from '@/components/landing/home/hero/Hero'`).
- Te recomendamos trabajar en una rama aparte (`git checkout -b landing`).

## De Next.js a React + Vite

| En Next.js | Aquí |
|---|---|
| `app/page.tsx`, `app/<ruta>/page.tsx` | Un componente de página en `src/pages/landing/` y su ruta en `src/routes/landingRoutes.tsx` |
| `app/layout.tsx` | `src/layouts/LandingLayout.tsx` (header y footer de la landing alrededor de `<Outlet />`) |
| `next/link` (`<Link href>`) | `Link` de `react-router` (`<Link to="/...">`); para anclas de la misma página, `<a href="#seccion">` |
| `next/image` | `<img>` normal, con `alt` |
| `next/font` | Archivos de fuente locales + `@font-face` en tu bloque de `index.css` (ver «Estilos») |
| `'use client'` | Se quita: aquí todo es del lado del cliente |
| `metadata` / `generateMetadata` | No hay equivalente directo. Anota en tu entrega el título, la descripción y las etiquetas Open Graph de cada página y nosotros las ponemos |
| `public/` | Igual: `frontend/public/` (se sirve desde `/`). Las imágenes que importas en el código van mejor en `src/assets/` |
| `useRouter`, `usePathname` | `useNavigate`, `useLocation` de `react-router` |
| Variables `NEXT_PUBLIC_…` | Si necesitas alguna, avísanos: nosotros la agregamos |

## Estructura de carpetas

Todo lo tuyo va en carpetas `landing/`, separadas de las del dashboard:

```
frontend/
├── public/                        archivos públicos (si agregas, en una subcarpeta: public/landing/)
└── src/
    ├── assets/
    │   ├── fonts/landing/         tus fuentes (.woff2)
    │   └── media/landing/         tus imágenes, ilustraciones, videos
    ├── components/
    │   └── landing/               TODOS los componentes de la landing
    │       ├── ui/                piezas base: botones, títulos, etiquetas, Reveal…
    │       │   └── layout/        la estructura, igual que el dashboard: header/ (mega/ el menú grande,
    │       │                      mobile/ el del celular), footer/ y video-widget/
    │       └── <sección>/         una carpeta por página o sección: home/ (hero, cómo funciona,
    │                              beneficios…), pricing/, faq/…
    ├── pages/landing/             una página por ruta (HomePage, PricingPage…)
    ├── layouts/LandingLayout.tsx  el layout de la landing (puedes cambiarlo como quieras)
    ├── routes/landingRoutes.tsx   las rutas de la landing (ver «Rutas»)
    ├── hooks/landing/             tus hooks (si los necesitas)
    ├── utils/
    │   ├── motion/                TODAS las animaciones (ver «Animaciones»)
    │   ├── data/landing/          TODAS las constantes de datos (textos de secciones, planes, preguntas…)
    │   └── landing/               funciones de ayuda tuyas (si las necesitas)
    └── types/landing/             los tipos de tus datos y componentes compartidos
```

- **Un componente por archivo**, con el mismo nombre que el archivo (`Hero.tsx` exporta `Hero`).
- **Datos aparte del componente:** las listas y textos repetidos (pasos de «Cómo funciona», beneficios, planes, preguntas frecuentes, enlaces del menú…) van como constantes en `utils/data/landing/` y su tipo en `types/landing/`. Ejemplo:

  ```ts
  // src/types/landing/faq.ts
  export type TFaqItem = { question: string; answer: string };

  // src/utils/data/landing/faq.ts
  import type { TFaqItem } from '@/types/landing/faq';
  export const FAQ_ITEMS: TFaqItem[] = [
    { question: '¿Necesito instalar algo?', answer: 'No. Jormenda funciona desde el navegador y se instala como app.' },
  ];
  ```

- Ya existen algunas piezas viejas en `components/landing/ui/` (botones, `SectionTitle`, `SectionLabel`, `Reveal`) y en `utils/motion/`. Son de un diseño anterior: **úsalas, cámbialas o bórralas** como te convenga. Si borras `SectionTitle`, actualiza también `TermsPage` y `PrivacyNoticePage` (`pages/landing/`), que lo usan.

## Rutas

Las rutas de la landing ya están separadas del resto en **`src/routes/landingRoutes.tsx`**. Ahí agregas tus páginas. `AppRouter.tsx` solo monta las de la landing y las del dashboard (`dashboardRoutes.tsx`); esos dos **no se tocan**.

```tsx
<Route element={<LandingLayout />}>
  <Route path="/" lazy={() => import('@/pages/landing/HomePage').then((m) => ({ Component: m.HomePage }))} />
  <Route path="precios" lazy={() => import('@/pages/landing/PricingPage').then((m) => ({ Component: m.PricingPage }))} />
  …
</Route>
```

- Las páginas exportan su componente con nombre (`export const PricingPage = () => …`).
- **Estas rutas ya son de la app; no las uses en la landing:** `iniciar-sesion`, `registro`, `verificar-correo`, `olvide-mi-contrasena`, `restablecer-contrasena`, `confirmar-correo`, `activar-cuenta`, `empresa`, `trabajador`, `admin`. `terminos` y `aviso-de-privacidad` ya existen en la landing (vacías por ahora; si las diseñas, adelante, el texto lo cargamos nosotros).
- El botón «Iniciar sesión» de la landing lleva a **`/iniciar-sesion`** (`/iniciar-sesion?rol=trabajador` abre directo la pestaña del trabajador).
- El contacto y la venta son por WhatsApp: los datos de contacto (WhatsApp, teléfono, correo, ciudad y redes) están en `frontend/src/utils/data/contact.ts`; para WhatsApp usa `CONTACT_WHATSAPP.url` (con mensaje: `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(...)}`). Los enlaces internos van con `Link` de `react-router` (ya no hay `SiteLink`). Si haces un formulario de contacto, solo el diseño: el envío lo conectamos nosotros.

## Estilos y colores (`src/index.css`)

**No modifiques nada de lo que ya hay en `index.css`.** Todo lo tuyo va **al final del archivo**, en un bloque con este comentario:

```css
/* ================================================================
   LANDING (Alejandro): colores, fuentes y estilos propios
   ================================================================ */

@font-face {
  font-family: "Mi Fuente";
  font-display: swap;
  font-weight: 700;
  src: url("./assets/fonts/landing/mi-fuente-700.woff2") format("woff2");
}

@theme {
  --color-landing-ink: #1a1a1a;
  --color-landing-accent: #c4202b;
  --font-landing-display: "Mi Fuente", sans-serif;
}

/* nada más: sin @utility, @layer base ni selectores */
```

- Tailwind 4 acepta varios bloques `@theme`: los tuyos generan clases normales (`bg-landing-accent`, `font-landing-display`).
- **Usa nombres nuevos, con el prefijo `landing-`** (`--color-landing-…`, `--font-landing-…`). Si repites uno que ya existe (`--color-brand`, `--color-main`, `--color-page`, `--font-sans`…), cambiarías los colores o la fuente de todo el dashboard.
- Agrega todos los colores, fuentes, sombras, tamaños o animaciones que necesites; nosotros los unificamos después.
- **En `index.css` solo van variables** (decidido el 2026-12-29): colores, fuentes, esquinas, curvas y animaciones (`--animate-…` con sus `@keyframes`), siempre con valores fijos. Nada de `@utility`, `@layer base`, `@custom-variant` ni reglas con selectores: **cada sección pone sus propios estilos** con clases de Tailwind. Lo que repiten varias secciones va como constante en `components/landing/ui/styles.ts` (`LANDING_SHELL` para el ancho del contenido, `LANDING_COLS` para la retícula, `GRADIENT_LINE`, `GRADIENT_TEXT`, `NO_SCROLLBAR`, `H2`, `LEAD`…); lo de la raíz (fondo, color y tamaño del texto, cursor de los botones, foco y movimiento reducido), en `LandingLayout`, y lo que toca `<html>` (fondo y espacio del header al bajar a un ancla), en `hooks/landing/useLandingDocument`.
- **Medidas fijas, como en el dashboard** (decidido el 2026-12-29): la escala de Tailwind normal (`p-4` = 16 px) y px fijos donde haga falta. Ya no hay unidad que escale con el ancho (`--landing-rem`, `--landing-hu`) ni compensaciones para tablet (`zoom`, `md:max-lg:`). El hover es el `hover:` de Tailwind, que ya solo aplica con puntero.
- Colores de la marca, por si te sirven: Rojo Sello `#C4202B`, Papel `#FBF9F6`, Hueso `#F1ECE6` y blanco `#FFFFFF`. La fuente de la app es **Fira Sans** (ya está cargada: `font-sans`).
- **Tema oscuro:** el usuario puede elegir tema oscuro dentro de la app, y eso pone la clase `dark` en `<html>`, también en la landing. Si tu diseño no tiene tema oscuro, no uses `dark:` y define tus colores fijos: así la landing se ve igual siempre.
- Logos de Jormenda en `src/assets/media/` (`jormenda-lockup-color.svg`, `jormenda-lockup-negativo.svg`, isotipos).

## Animaciones

- **Toda animación va en `src/utils/motion/`**: variantes de framer-motion, transiciones y curvas (p. ej. `utils/motion/hero.ts`, o un archivo por tipo: `fade.ts`, `stagger.ts`). Los componentes solo importan las variantes; no las escriben dentro.
- Si prefieres otra librería de animación, puedes instalarla; igual, su configuración va en `utils/motion/`.
- Ya hay variantes en `utils/motion/` (`base.ts`, `reveal.ts`, `stack.ts`…) y el componente `components/landing/ui/Reveal.tsx`: reúsalos o reemplázalos.

## Lo que no se toca

Nada de esto se modifica, ni para «arreglar» algo (si ves algo raro, avísanos):

- `src/components/dashboard/`, `src/components/ui/` (tema, toasts y aviso de versión nueva: los comparte la app).
- `src/pages/dashboard/`, y los layouts `AuthLayout`, `OwnerLayout`, `WorkerLayout` y `AdminLayout`.
- `src/routes/AppRouter.tsx`, `src/routes/dashboardRoutes.tsx` y `src/main.tsx` (tus rutas van en `landingRoutes.tsx`).
- Lo que ya hay en `src/index.css` (lo tuyo va en tu bloque, al final).
- `src/hooks/` (salvo tu carpeta `hooks/landing/`), `src/services/`, `src/schemas/`, `src/stores/`, `src/config/`.
- `src/types/dashboard/` (tus tipos van en `types/landing/`).
- `src/utils/` (salvo `utils/motion/`, `utils/data/landing/` y `utils/landing/`); `src/utils/data/dashboard/`.
- `index.html`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, y las versiones de las dependencias que ya están en `package.json`.
- Todo `backend/` y cualquier `.env`.

## Entrega

1. `pnpm build` sin errores.
2. Revisa en celular y en escritorio (con las herramientas del navegador basta).
3. Una lista corta con:
   - las rutas que agregaste;
   - las librerías que instalaste;
   - el título, la descripción y la imagen para compartir (Open Graph) de cada página;
   - lo que quedó pendiente o con texto de ejemplo.
