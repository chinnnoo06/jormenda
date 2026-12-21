# Plantilla de frontend — SPA con React + Vite + TypeScript

Base genérica para arrancar un frontend nuevo con la misma estructura, versiones y reglas. Sirve como `CLAUDE.md` inicial del frontend: copia este archivo, cambia los colores y las rutas y agrega lo propio del proyecto.

## Por qué una SPA (y no Next.js)

Para paneles detrás de un login, con datos que se piden desde el navegador y sin contenido público dinámico que necesite SEO. Se sirve como archivos estáticos (Nginx) y la API escala sola.
- Si hay landing en la misma app, se compensa el SEO con `title`, meta description y Open Graph por ruta, `sitemap.xml` y `robots.txt`. Si hiciera falta más, se prerenderizan solo las rutas públicas.
- Mismo dominio que la API (Nginx: `/api` → backend, el resto → la SPA con fallback a `index.html`): la cookie de sesión se comparte.

## Stack

| Paquete | Versión | Para qué |
|---|---|---|
| **pnpm** | ^11 | Gestor de paquetes. Nunca npm ni yarn |
| `react` + `react-dom` | ^19.3 | UI |
| `vite` + `@vitejs/plugin-react` | ^8.4 / ^6.3 | Servidor de desarrollo y build |
| `typescript` | ~6.0.3 | Tipos (`tsc -b` en el build) |
| `tailwindcss` + `@tailwindcss/vite` | ^4.3 | Estilos (v4: configuración en `index.css` con `@theme`, sin `tailwind.config`) |
| `react-router` | ^8.5 | Rutas (`Link`, `useNavigate`, `useLocation`, `useSearchParams`) |
| `react-icons` | ^5.7 | Iconos (Heroicons v2 primero: `react-icons/hi2`) |
| `framer-motion` | ^15 | Animaciones (solo landing) |
| shadcn/ui sobre **Radix** (`@radix-ui/react-*`) + `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css` | — | Componentes base del panel (diálogos, menús, selects, tabs, tooltips…) |
| `@tanstack/react-table` | ^8.21 | Tablas (orden, filtro, paginación, selección) |
| `recharts` | ^3.11 | Gráficas |
| `sonner` | ^2.0 | Mensajes emergentes (toasts) |
| `cmdk` | ^1.1 | Buscador / paleta de comandos |
| `react-hook-form` + `zod` + `@hookform/resolvers` | ^7.93 / ^4.6 / ^7.0 | Formularios y validación |
| **`@tanstack/react-query`** | (al conectar la API) | Datos del servidor: caché, carga, reintentos, invalidación |
| **`zustand`** | (al conectar la API) | Estado del cliente compartido, mínimo |

Desarrollo: ESLint 10 (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`), `@types/react`, `@types/react-dom`, `@types/node`.

### Scripts

```json
{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

### `vite.config.ts`

```ts
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
})
```

### `tsconfig.app.json` (con `tsconfig.json` de referencias a `app` y `node`)

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "paths": { "@/*": ["./src/*"] },
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

- Alias `@/` = `src/` (en `tsconfig` y en `vite.config.ts`).
- `verbatimModuleSyntax`: los tipos se importan con `import type`.
- `erasableSyntaxOnly`: sin `enum` de TypeScript ni `namespace`; usar objetos `as const` y uniones de strings.

## Estructura de carpetas

```
src/
├── main.tsx              monta la app (StrictMode + providers)
├── App.tsx               RouterProvider (y QueryClientProvider al conectar la API)
├── index.css             Tailwind v4: @font-face, @theme (tokens de color) y tema oscuro (.dark)
├── assets/
│   ├── fonts/            fuentes locales (.woff2), declaradas en index.css (nunca desde Google Fonts)
│   └── media/            imágenes y logos
├── components/
│   ├── landing/          componentes de la landing (su propio ui/ y layout/)
│   └── dashboard/        componentes de los paneles
│       ├── ui/           piezas genéricas sin conocimiento de la app: buttons/, form/, table/,
│       │                 skeletons/, shadcn/ (componentes de shadcn), Card, Modal, StatusBadge…
│       ├── layout/       header, sidebar, navegación inferior, PageHeading, PageContent…
│       ├── <ruta>/       componentes de una pantalla (p. ej. owner/home/, orders/)
│       └── <entidad>/    componentes de una entidad usados en varias rutas (p. ej. users/UserCard.tsx)
├── layouts/              un layout por tipo de pantalla o de cuenta (AuthLayout, AdminLayout, UserLayout…)
├── pages/                una página por ruta, agrupadas igual que components/ (la página solo acomoda componentes)
├── routes/               definición de rutas (router.tsx + un archivo por grupo de rutas)
├── hooks/                hooks de React: de interfaz (useIsMobile, useTheme…) y de datos (useOrders…, con TanStack Query)
├── services/             llamadas a la API, una función por endpoint, agrupadas por recurso
├── stores/               stores de Zustand (solo estado del cliente compartido)
├── schemas/              esquemas de zod de los formularios
├── types/                tipos compartidos por varios archivos (respuestas de la API, entidades)
└── utils/
    ├── data/             datos de ejemplo para la fase de diseño
    ├── motion/           variantes de animación (landing)
    └── cn.ts, formatters, masks…   funciones sin estado
```

### Reglas de agrupación

- **Landing y dashboard separados por completo**, cada uno con su `ui/` y su `layout/`, aunque un componente se vea igual en los dos.
- **Por ruta:** los componentes de una pantalla van en la carpeta de su ruta; la página en `pages/` con la misma ruta de carpetas.
- **Por entidad:** si los componentes de una entidad se usan en varias rutas, van en su propia carpeta.
- `components/<x>/layout/` = piezas de estructura; `src/layouts/` = el layout de ruta que las acomoda.
- No crear carpetas ni archivos antes de que se necesiten.

## Datos del servidor y estado (fase de lógica)

**Regla:** los datos del servidor viven en TanStack Query, nunca en un store.

```
componente → hook (useQuery / useMutation) → service → cliente HTTP único → API
```

- **Cliente HTTP único** (`services/api.ts`): un wrapper de `fetch` con `credentials: 'include'` (cookie `httpOnly`), base `/api`, JSON. Convierte las respuestas de error del backend (`{ message, code? }` y `{ errors: [...] }`) en un error tipado y reacciona a los `code` de acceso:
  - 401 → manda al login de esa cuenta.
  - Los `code` que cambian de pantalla (cuenta suspendida, suscripción vencida…) → navega a su pantalla.
  - Aceptación legal pendiente → prende la bandera del modal en un store.
- **Services** (`services/<recurso>.service.ts`): una función por endpoint, tipada con los tipos de `types/`. Sin estado ni React.
- **Hooks de datos** (`hooks/<recurso>/use<Algo>.ts`): `useQuery` para leer y `useMutation` para escribir. Las **query keys** en un solo archivo por recurso (`orderKeys.all`, `orderKeys.detail(id)`), y cada mutación invalida las queries afectadas en `onSuccess`.
- **Sesión:** es la query de `me` (`useMe`). Los layouts protegidos la leen: sin sesión → login; sesión de otro tipo de cuenta → su login.
- **Filtros en la URL** (`?page=`, `?desde=`, `?hasta=`, `?semana=`) con `useSearchParams`, y forman parte de la query key. Así la pantalla se puede recargar o compartir.
- **Zustand, mínimo:** solo estado del cliente que comparten varias partes y no viene del servidor (bandera de un modal global, preferencias de la interfaz). Nada de copias de datos del servidor.
- **Formularios:** `react-hook-form` + `zodResolver` con el esquema de `schemas/<recurso>.schema.ts`. Las reglas del esquema igualan las del backend (longitudes, formatos, mensajes en español); el backend sigue validando. Los errores 400 del backend se muestran en su campo con `setError`.
- **Montos:** el frontend manda el dinero como texto (`"1234.56"`) y recibe centavos; formatea solo para mostrar. Igual las duraciones (minutos → horas) y las fechas (ISO UTC → zona del usuario).
- **Estados de cada pantalla:** carga (skeleton), vacío, error y sin permiso. Cada estado se recibe como **prop** del componente, así el diseño se maqueta con datos de ejemplo y después solo se conecta.

## Fase de diseño (antes de conectar la API)

- Solo se maqueta: nada de `fetch`, services, stores ni esquemas.
- Datos de ejemplo escritos a mano en `utils/data/`, con forma realista y la misma forma que tendrá la respuesta de la API.
- Formularios maquetados (inputs, errores de ejemplo, deshabilitados) sin envío; se permite estado local (`useState`) para abrir modales, cambiar de pestaña o mostrar estados de ejemplo.
- Para enseñar cada estado se puede usar un parámetro de demostración en la URL (`?estado=error`) que solo elige qué prop mandar; se borra al conectar la API.

## Reglas de diseño

### Colores

- **Solo los tokens definidos en `index.css` (`@theme`).** Nada de colores sueltos (`#hex`, `bg-blue-500`, `text-gray-600`). Si falta un color, se agrega primero como token.
- Tokens mínimos: principal y su hover, texto principal, texto secundario, fondo, superficie (cards), bordes, estado activo/correcto, estado de alerta. Más los que pida shadcn (`muted-foreground`, `input`, `card`, `popover`, `sidebar`, `chart-*`…).
- **Tema oscuro** (claro / oscuro / sistema, guardado en `localStorage` y aplicado en `index.html` antes de pintar, para que no parpadee): cada token tiene su valor en `.dark`. Los componentes usan los mismos tokens, nunca colores propios para el modo oscuro.

### Tipografía

- Una fuente variable local (`.woff2` en `assets/fonts/`, `@font-face` en `index.css`) como `font-sans`.
- **Todo texto tiene exactamente dos tamaños: uno para < lg y otro para lg en adelante**, aunque sean iguales (`text-sm lg:text-base`).
- Solo los títulos pueden tener más tamaños por breakpoint.

### Espaciados

- **Base 5** en margin, padding y gap (`2.5`, `5`, `10`, `15`, `20`…); `1` para espacios muy pequeños.
- En general no cambian por breakpoint, salvo contenedores grandes (`p-5 lg:p-10`).

### Iconos

- `react-icons`, Heroicons v2 primero. Tamaño siempre con `size-*` y por breakpoint (`size-4 lg:size-5`).

### Títulos, etiquetas y botones

- Todo título usa `SectionTitle` (uno en `landing/ui/` y otro en `dashboard/ui/`); las etiquetas cortas `SectionLabel`. No se escriben `<h1>`/`<h2>` sueltos con clases propias.
- Cada `ui/buttons/` tiene `styles.ts` (clases compartidas y variantes), `types.ts` (tipos compartidos por todos los botones) y los componentes: `ActionButton` (acción / submit, con `loading` y `loadingText`) y `LinkButton` (navegación; URL externa → otra pestaña). Un botón nuevo importa de `styles.ts`; no repite clases.

### Animaciones

- Landing: entrada de elementos con un componente `Reveal` y variantes en `utils/motion/` (forma `hidden` / `show`).
- Dashboard: **sin animaciones de entrada** (profesional y rápido); solo transiciones de hover, focus y abrir o cerrar modales y menús.

## Convenciones de código

- Código en **inglés**; todo texto visible en **español**.
- Componentes con export nombrado (`export const UserCard = …`), uno por archivo, nombre del archivo = nombre del componente.
- Tipos con prefijo `T` (`TUserCardProps`). El tipo de props va **dentro del archivo del componente**; un tipo va en un archivo de tipos solo si lo usan varios archivos.
- Variantes con objetos de clases (`const SIZE = { … } as const`) en lugar de condicionales largos en `className`; `cn()` (`clsx` + `tailwind-merge`) para combinar clases.
- Enlaces internos siempre con `Link` de `react-router`; nada de Next.js (`next/link`, `'use client'`).
- Accesibilidad: `alt` en imágenes, `aria-label` en botones de solo icono, foco visible, un solo `h1` por página.
- PWA (si aplica): instalable, con caché de lectura sin conexión para las pantallas que lo necesiten.

## Reglas para trabajar con Claude

- No instalar dependencias ni cambiar versiones sin preguntar.
- No tocar el backend desde el frontend.
- Revisar con `pnpm build` (sin errores de TypeScript) y `pnpm lint`; recorrer las pantallas en celular y escritorio.
- Actualizar el `CLAUDE.md` con lo que se decida.
