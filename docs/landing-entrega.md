# Landing: entrega y pendientes

Avance: **fases 1 y 2 de 3** (base, menú, pie, inicio, precios, prueba gratis y contacto). Se completa al cerrar cada fase.

## Antes de publicar

### BLOQUEANTE: acuerdo del trabajador

El sitio dice que el trabajador lee y acepta cómo se registra su jornada, con fecha y versión. Hoy la app solo le pide aceptar el aviso de privacidad. Hay que construir ese paso o cambiar el texto. Aparece en:

- **Todas las páginas:** en el menú, Funciones > «Acuerdo del trabajador».
- **Lo afirman en el texto:** `/`, `/empezar`, `/como-funciona`, `/sirve-como-prueba`, `/trabajadores`, `/giros/oficinas`, `/empresas/51-a-250`, `/empresas/mas-de-250`, `/recursos/acuerdo-de-registro`, `/nosotros`.
- **Solo muestran la tarjeta «Aceptado por el trabajador»:** `/giros`, `/ley`.

De esta lista, hoy están pasadas `/` y `/empezar`; las demás llegan en la fase 3.

### Por definir

- **Precios:** los del sitio (desde $299 al mes, por persona y por tramos, pago anual y oferta de fundador) no son los planes de la app (Inicial, Pyme y Empresa). Se cambian en un solo archivo: ver «Cómo cambiar un precio».
- **Prueba gratis:** 15 días sin tarjeta y 30 de solo consulta. La app no la tiene, y hoy el registro es por invitación.
- **No indexar:** el sitio anterior pedía a los buscadores no mostrarlo; aquí no hay nada que lo haga. Decidir si se bloquea hasta el lanzamiento.
- **Teléfono y WhatsApp:** falta el número. Los enlaces van a `https://wa.me/`; se cambia en `utils/landing/whatsapp.ts`.
- **Forma de pago:** las preguntas de `/precios` y `/empezar` dicen que se paga desde la cuenta, con tarjeta o transferencia SPEI. Todavía no hay pasarela.
- **Lanzamiento:** `/precios` y `/contacto` dicen «Lanzamos en enero de 2027».
- **Videos:** los dos son provisionales, con pantallas de ejemplo.
- **Textos legales:** faltan los de `/terminos` y `/aviso-de-privacidad`.
- **Revisión legal y contable:** fechas, límites de horas y fuentes citadas.

## Formularios por conectar

Son solo diseño: validan, pero no guardan ni envían nada.

- **`/empezar`** (`components/landing/forms/LeadForm.tsx`): se conecta en `submit`. Al enviarlo pasa a `/empezar/gracias`; en la URL solo viajan el número de personas, la forma de pago y si va por el precio de fundador. `?estado=error` enseña el aviso de fallo.
- **`/empezar/gracias`:** el correo es una muestra y su botón no lleva a ningún lado.
- **`/contacto`** (`components/landing/forms/ContactForm.tsx`): se conecta en `onSubmit`.
- **Al conectarlos:** quitar los avisos de «Vista previa» (`components/landing/trial/PreviewNotice.tsx`, el pie de los dos formularios y el de la muestra del correo en `EmailSent.tsx`).

## Cómo cambiar un precio

Todo sale de `frontend/src/utils/data/landing/pricing.ts`: cuota base, tramos, paquetes, meses que se pagan en el plan anual, IVA, días de prueba y oferta de fundador. Las tarjetas, la calculadora, el inicio, los formularios y las preguntas se actualizan solos.

Comprobado con los valores de hoy (sin IVA):

| Personas | Mensual | Anual |
|---|---|---|
| 10 | $299 | $2,990 |
| 50 | $1,379 | $13,790 |
| 250 | $5,979 | $59,790 |
| 310 | $7,179 | $71,790 |

Dos cosas no se actualizan solas: la descripción de `/precios` en la tabla de abajo y los tamaños del menú y el pie («De 11 a 50»…), que son páginas con esa dirección.

## Rutas

- **Listas:** `/`, `/precios`, `/contacto`, `/empezar` y `/empezar/gracias`. `/terminos` y `/aviso-de-privacidad` solo se ajustaron al menú nuevo; conservan sus anclas.
- **Enlaces que todavía dan 404:** el menú, el pie y algunos botones (demo, asesoría) apuntan a páginas de la fase 3.

## Librerías instaladas

Ninguna.

## Título, descripción e imagen para compartir

| Ruta | Título | Descripción | Imagen |
|---|---|---|---|
| `/` | Jormenda · Registro electrónico de jornada | Tu gente marca entrada, descansos y salida desde el celular. Cada corrección queda a la vista y con respuesta del trabajador. Registro electrónico de jornada para negocios en México. | Pendiente |
| `/precios` | Precios · Jormenda | Tres paquetes con las mismas funciones, desde $249 al mes más IVA con pago anual. Calcula tu precio según cuántas personas registran. | Pendiente |
| `/contacto` | Contacto · Jormenda | Cuéntanos cuántas personas trabajan contigo y en qué giro. | Pendiente |
| `/empezar` | Prueba gratis · Jormenda | Sin descripción. No indexar mientras sea vista previa. | Pendiente |
| `/empezar/gracias` | Revisa tu correo · Jormenda | Sin descripción. No indexar. | No lleva |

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
