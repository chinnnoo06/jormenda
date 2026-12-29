# Landing: entrega y pendientes

Avance: **fase 1 de 3** (base, menú, pie e inicio). Se completa al cerrar cada fase.

## Antes de publicar

### BLOQUEANTE: acuerdo del trabajador

El sitio dice que el trabajador lee y acepta cómo se registra su jornada, con fecha y versión. Hoy la app solo le pide aceptar el aviso de privacidad. Hay que construir ese paso o cambiar el texto. Aparece en:

- **Todas las páginas:** en el menú, Funciones > «Acuerdo del trabajador».
- **Lo afirman en el texto:** `/`, `/empezar`, `/como-funciona`, `/sirve-como-prueba`, `/trabajadores`, `/giros/oficinas`, `/empresas/51-a-250`, `/empresas/mas-de-250`, `/recursos/acuerdo-de-registro`, `/nosotros`.
- **Solo muestran la tarjeta «Aceptado por el trabajador»:** `/giros`, `/ley`.

De esta lista, hoy solo está pasada `/`; las demás llegan en las fases 2 y 3.

### Por definir

- **Precios:** los del sitio (desde $299 al mes, por persona y por tramos, pago anual y oferta de fundador) no son los planes de la app (Inicial, Pyme y Empresa).
- **Prueba gratis:** 15 días sin tarjeta y 30 de solo consulta. La app no la tiene, y hoy el registro es por invitación.
- **No indexar:** el sitio anterior pedía a los buscadores no mostrarlo; aquí no hay nada que lo haga. Decidir si se bloquea hasta el lanzamiento.
- **Teléfono y WhatsApp:** falta el número. Los enlaces van a `https://wa.me/`; se cambia en `utils/landing/whatsapp.ts`.
- **Videos:** los dos son provisionales, con pantallas de ejemplo.
- **Textos legales:** faltan los de `/terminos` y `/aviso-de-privacidad`.
- **Revisión legal y contable:** fechas, límites de horas y fuentes citadas.

## Rutas

- **Listas:** `/`. `/terminos` y `/aviso-de-privacidad` solo se ajustaron al menú nuevo; conservan sus anclas.
- **Enlaces que todavía dan 404:** el menú, el pie y los botones ya apuntan a páginas de las fases 2 y 3.

## Librerías instaladas

Ninguna.

## Título, descripción e imagen para compartir

| Ruta | Título | Descripción | Imagen |
|---|---|---|---|
| `/` | Jormenda · Registro electrónico de jornada | Tu gente marca entrada, descansos y salida desde el celular. Cada corrección queda a la vista y con respuesta del trabajador. Registro electrónico de jornada para negocios en México. | Pendiente |

## Fotos

Uso comercial gratuito. Las licencias no garantizan la autorización de las personas o marcas que aparecen: revísalo antes de usarlas en anuncios. Los archivos `-cerca` son recortes de la foto del mismo nombre.

| Foto | Licencia | Origen |
|---|---|---|
| `barista` | CC0 | https://commons.wikimedia.org/wiki/File:Confused._(Unsplash).jpg |
| `cafe` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/barista-pour-over-coffee-from-copper-kettle |
| `celular-hombre` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/young-man-against-wall-on-his-phone |
| `celular-mayor` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/senior-using-cell-phone |
| `celular-mujer` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/woman-texting-in-india |
| `celular-pareja` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/coworkers-looking-at-mobile-device |
| `celular-sonrisa` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/young-woman-checking-her-phone |
| `cocina-pase` | CC0 | https://commons.wikimedia.org/wiki/File:Chefs_at_Work_(Unsplash).jpg |
| `cocinero` | CC0 | https://commons.wikimedia.org/wiki/File:Michael_(Unsplash).jpg |
| `comercio` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/a-barista-smiles-proudly-stood-in-her-cafe |
| `conductor` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/man-with-glasses-driving |
| `obra-casco` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/worker-on-construction-site |
| `obra-equipo` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-worker-s-meeting |
| `obra-frente` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-worker-safety-gear |
| `obra-planos` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-worker-holding-blueprints |
| `oficina-dos` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/couple-online-shopping-from-dining-table |
| `tabla-registro` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-site-plans |
