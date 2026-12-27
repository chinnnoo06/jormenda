import { defineConfig } from '@vite-pwa/assets-generator/config';

// Iconos de la PWA desde el isotipo de color (public/favicon.svg, igual a src/assets/media/jormenda-isotipo-color.svg).
// Se generan en public/ con `pnpm generate-pwa-assets` y se suben al repositorio. Maskable y Apple llevan fondo rojo
// completo (el sistema recorta la forma): las esquinas redondeadas del isotipo se pierden en el mismo rojo.
const BRAND_RED = '#C4202B';

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    transparent: { sizes: [64, 192, 512], padding: 0, favicons: [[48, 'favicon.ico']] },
    maskable: { sizes: [512], padding: 0.3, resizeOptions: { background: BRAND_RED } },
    apple: { sizes: [180], padding: 0.1, resizeOptions: { background: BRAND_RED } },
  },
  images: ['public/favicon.svg'],
});
