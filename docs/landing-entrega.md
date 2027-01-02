# Landing: entrega y pendientes

Las tres fases están completas: 35 direcciones de la landing, en la rama `landing`.

## Antes de publicar

### BLOQUEANTE: acuerdo del trabajador

El sitio dice que el trabajador lee y acepta cómo se registra su jornada, con fecha y versión. Hoy la app solo le pide aceptar el aviso de privacidad. Hay que construir ese paso o cambiar el texto. Aparece en:

- **Todas las páginas:** en el menú, Funciones > «Acuerdo del trabajador».
- **Lo afirman en el texto:** `/`, `/como-funciona`, `/sirve-como-prueba`, `/trabajadores`, `/giros/oficinas`, `/empresas/51-a-250`, `/empresas/mas-de-250`, `/recursos/acuerdo-de-registro`, `/nosotros`.
- **Solo muestran la tarjeta «Aceptado por el trabajador»:** `/giros`, `/ley`.

### Por definir

- **Precios:** la app ya cobra por lugares con precios por tramo, pago anual y oferta de fundadoras (desde el 2026-12-30), pero los del sitio siguen escritos a mano. Al ajustar la sección de precios se toman del backend (`GET /api/catalog/pricing`), con la oferta de fundadoras y los lugares que quedan.
- **Prueba gratis:** 15 días sin tarjeta y 30 de solo consulta, con registro público. Ya está en la app y «Probar 15 días gratis» lleva a `/registro` (desde el 2026-12-31).
- **No indexar:** el sitio anterior pedía a los buscadores no mostrarlo; aquí no hay nada que lo haga. Decidir si se bloquea hasta el lanzamiento.
- **Teléfono y WhatsApp:** falta el número. Los enlaces van a `https://wa.me/`; se cambia en `utils/data/contact.ts` (`CONTACT_WHATSAPP`, lo usa toda la landing). Los botones del dashboard todavía llevan `https://wa.me/` escrito a mano.
- **Forma de pago:** las preguntas de `/precios` dicen que se paga desde la cuenta, con tarjeta o transferencia SPEI. Todavía no hay pasarela.
- **Lanzamiento:** `/precios`, `/contacto`, `/preguntas` y las páginas de `/giros/…` dicen que lanzamos en enero de 2027, empezando por transporte.
- **Videos:** los dos son provisionales, con pantallas de ejemplo que no siguen el diseño real (esquinas, colores). Alejandro los rehace **grabando el panel real** con datos de prueba (sin pantallas recreadas): el trabajador marca en el celular, el dueño ve «Inicio» y los avisos, una corrección que el trabajador acepta y la descarga del reporte PDF. Escritorio a 1440 px o más, celular en vista móvil, tema claro, sin datos reales. Antes hace falta el seed de casos.
- **Imágenes:** al terminar de ajustar la landing, revisar todas las fotos e ilustraciones usadas y cambiar las que no encajen con el texto de su sección (giro, situación, quién aparece). Ver la tabla de «Fotos».
- **Textos legales:** los de `/terminos` y `/aviso-de-privacidad` son provisionales (`utils/data/landing/legal.ts`).
- **Revisión legal y contable:** fechas, multas, límites de horas y fuentes citadas, las dos calculadoras, la guía de la STPS y el acuerdo modelo en Word.
- **Lo que piden las reglas de la STPS:** `/recursos/guia-stps` dice que el sistema debe entregar archivos en PDF y en CSV o JSON, y tener otra forma de registrar si falla el internet. La app ya exporta PDF, Excel y CSV (JSON no se hará); el registro sin conexión quedó para después del MVP (mientras, corrección con motivo «Sin señal»). Revisar que la página no prometa que ya existe.

## Formularios por conectar

Ninguno guarda ni envía datos a un servidor.

- **Quitados el 2026-12-30:** `/empezar`, `/empezar/gracias`, `/asesoria`, `/asesoria/gracias` y `/demo/video`, con `LeadForm`. La prueba gratis (`TRIAL_HREF`) lleva a `/registro`; las cotizaciones (`QUOTE_HREF`) y la asesoría abren WhatsApp con un mensaje. `/demo` muestra el video directo, sin formulario.
- **`/contacto`** (`components/landing/forms/ContactForm.tsx`): no es maqueta. Arma el mensaje y abre WhatsApp; la persona decide si lo manda. Sin número, WhatsApp le pide elegir a quién.
- **Al conectarlo:** quitar el primer renglón de `/aviso-de-privacidad` («Vista previa»).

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

- **Principales:** `/`, `/precios`, `/contacto`, `/nosotros`, `/preguntas`
- **Producto:** `/como-funciona`, `/sirve-como-prueba`, `/horas-extra`, `/trabajadores`, `/ley`
- **Giros:** `/giros`, `/giros/transporte`, `/giros/restaurantes`, `/giros/comercio`, `/giros/construccion`, `/giros/oficinas`
- **Tamaños:** `/empresas/hasta-10`, `/empresas/11-a-50`, `/empresas/51-a-250`, `/empresas/mas-de-250`
- **Recursos:** `/recursos`, `/recursos/guia-stps`, `/recursos/calendario-laboral-2027`, `/recursos/calculadora-horas-extra`, `/recursos/acuerdo-de-registro`, `/recursos/formato-de-registro`, `/recursos/lista-de-preparacion`
- **Demo:** `/demo` (con menú, como las demás)
- **Ya existían:** `/terminos` y `/aviso-de-privacidad`. Conservan las anclas `#contacto`, `#duenos` y `#trabajadores`.

No se pasaron `/pagar` ni `/listo`: esperan a la pasarela. `/registro`, que antes llevaba a la prueba gratis, es aquí el registro de la app.

**Archivos para descargar** (`public/landing/recursos/`): acuerdo en Word, formato en Excel y calendario `.ics`. Se comprobó que bajan completos, también con la app instalada (service worker activo).

**Dos avisos sobre lo que no se tocó:**

- `vite.config.ts` guarda en el navegador todos los archivos de la app para usarla sin conexión: unos 2.6 MB, que ahora incluyen el código de la landing. Las fotos y los videos no entran. Si no quieren que un visitante de la landing los baje, hay que ajustarlo ahí.
- Quedaron sin uso piezas anteriores: `components/landing/ui/{Reveal,SectionLabel,SectionTitle}.tsx` y `utils/motion/{accordion,fan,horizontal,rotator,scroll,stack}.ts`. No se borraron. (`components/landing/ui/buttons/` se rehízo el 2026-12-29 y ya se usa.)

## Librerías instaladas

Ninguna.

## Título, descripción e imagen para compartir

La imagen es la misma en todo el sitio, como en la versión anterior: 1200 × 630 px, en `public/landing/`. En la etiqueta va con la dirección completa del dominio.

| Ruta | Título | Descripción | Imagen |
|---|---|---|---|
| `/` | Jormenda · Registro electrónico de jornada | Tu gente marca entrada, descansos y salida desde el celular. Cada corrección queda a la vista y con respuesta del trabajador. Registro electrónico de jornada para negocios en México. | `/landing/compartir.jpg` |
| `/precios` | Precios · Jormenda | Tres paquetes con las mismas funciones, desde $249 al mes más IVA con pago anual. Calcula tu precio según cuántas personas registran. | `/landing/compartir.jpg` |
| `/contacto` | Contacto · Jormenda | Cuéntanos cuántas personas trabajan contigo y en qué giro. | `/landing/compartir.jpg` |
| `/como-funciona` | Cómo funciona · Jormenda | Das de alta a tu equipo, tu gente registra desde el celular y tú tienes la jornada completa, con cada corrección a la vista. | `/landing/compartir.jpg` |
| `/sirve-como-prueba` | Sirve como prueba · Jormenda | Un registro acordado entre trabajador y patrón puede hacer prueba plena. Así lo construye Jormenda. | `/landing/compartir.jpg` |
| `/horas-extra` | Horas extra · Jormenda | Cuándo se paga doble, cuándo triple y cuánto te cuesta que la semana baje a 40 horas. Calcula tu caso. | `/landing/compartir.jpg` |
| `/trabajadores` | Para trabajadores · Jormenda | Registra tu jornada desde tu celular, ve las mismas horas que tu patrón y responde a cada corrección. | `/landing/compartir.jpg` |
| `/ley` | La ley, sin jerga · Jormenda | Desde cuándo te toca el registro electrónico de jornada, cómo baja la semana laboral, qué es la prueba plena y de cuánto es la multa. | `/landing/compartir.jpg` |
| `/giros/transporte` | Transporte · Jormenda | Registro de jornada para empresas de transporte: tu operador marca desde su celular, sin pasar por un checador. | `/landing/compartir.jpg` |
| `/giros` | Giros · Jormenda | Jormenda empieza por el transporte y sigue con oficinas, talleres, restaurantes, comercio y trabajo del hogar. | `/landing/compartir.jpg` |
| `/giros/restaurantes` | Restaurantes · Jormenda | Comida, cena y el descanso en medio. Tu gente registra cada tramo desde su celular y tú ves el total del día. | `/landing/compartir.jpg` |
| `/giros/comercio` | Comercio · Jormenda | Quien abre, quien cubre y quien cierra registran desde su celular, aunque tú estés en otra sucursal. | `/landing/compartir.jpg` |
| `/giros/construccion` | Construcción · Jormenda | Sin caseta ni checador que mover. Tu cuadrilla registra desde su celular al llegar y al terminar. | `/landing/compartir.jpg` |
| `/giros/oficinas` | Oficinas y talleres · Jormenda | Entradas parejas, comidas que se alargan y días que terminan tarde. Todo queda registrado sin perseguir a nadie. | `/landing/compartir.jpg` |
| `/empresas/hasta-10` | Empresas: hasta 10 personas · Jormenda | No estás obligado al registro electrónico, pero sí a pagar bien las horas. Tenerlas por escrito te ahorra discusiones. | `/landing/compartir.jpg` |
| `/empresas/11-a-50` | Empresas: de 11 a 50 personas · Jormenda | Con más de diez personas, los turnos se cruzan y las horas se pierden. Llega a 2030 con el registro resuelto. | `/landing/compartir.jpg` |
| `/empresas/51-a-250` | Empresas: de 51 a 250 personas · Jormenda | Varias áreas, varios encargados y una nómina que no espera. Todos trabajan sobre las mismas horas. | `/landing/compartir.jpg` |
| `/empresas/mas-de-250` | Empresas: más de 250 personas · Jormenda | El registro electrónico es obligatorio para las empresas de 251 personas o más desde el 1 de mayo de 2027. Conviene llegar con el equipo ya acostumbrado. | `/landing/compartir.jpg` |
| `/nosotros` | Nosotros · Jormenda | Queremos que cualquier negocio en México pueda llevar el registro de jornada de forma sencilla y justa para ambas partes. | `/landing/compartir.jpg` |
| `/preguntas` | Preguntas frecuentes · Jormenda | Respuestas cortas sobre el registro electrónico de jornada y cómo funciona Jormenda. | `/landing/compartir.jpg` |
| `/recursos` | Recursos · Jormenda | Guías, calculadoras y formatos para llevar la jornada de tu equipo. Gratis y sin dejar tus datos. | `/landing/compartir.jpg` |
| `/recursos/guia-stps` | Guía de las reglas de la STPS · Jormenda | Qué datos lleva el registro electrónico de jornada, quién queda exceptuado, cuánto se conserva y qué debe tener el sistema. | `/landing/compartir.jpg` |
| `/recursos/calendario-laboral-2027` | Calendario laboral 2027 · Jormenda | Los descansos obligatorios de 2027 en México y las fechas de la reforma laboral. Descárgalo para tu calendario. | `/landing/compartir.jpg` |
| `/recursos/calculadora-horas-extra` | Calculadora de horas extra · Jormenda | Escribe las horas de una semana y mira cuántas se pagan dobles y cuántas triples, según el año. | `/landing/compartir.jpg` |
| `/recursos/acuerdo-de-registro` | Acuerdo de registro de jornada · Jormenda | Modelo en Word para que empresa y trabajador acuerden cómo se registra la jornada. | `/landing/compartir.jpg` |
| `/recursos/formato-de-registro` | Formato de registro de jornada · Jormenda | Hoja de Excel para anotar entradas, pausas y salidas de un mes por persona. Suma las horas sola. | `/landing/compartir.jpg` |
| `/recursos/lista-de-preparacion` | Lista de preparación · Jormenda | Siete pasos para llegar a tu fecha con el registro de jornada resuelto. | `/landing/compartir.jpg` |
| `/demo` | Demo en video · Jormenda | Mira en video cómo se registra, se corrige y se entrega una jornada con Jormenda. | `/landing/compartir.jpg` |
| `/terminos` | Términos y condiciones · Jormenda | Sin descripción. No indexar hasta tener el texto definitivo. | `/landing/compartir.jpg` |
| `/aviso-de-privacidad` | Aviso de privacidad · Jormenda | Qué pasa con tus datos en esta versión del sitio. No indexar hasta tener el texto definitivo. | `/landing/compartir.jpg` |

## Fotos

Uso comercial gratuito. Las licencias no garantizan la autorización de las personas o marcas que aparecen: revísalo antes de usarlas en anuncios. Los archivos `-cerca` son recortes de la foto del mismo nombre.

| Foto | Licencia | Origen |
|---|---|---|
| `almacen` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/warehouse-roads |
| `anden` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/truck-at-loading-bay |
| `artesano` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/carpentry-speciality-tools |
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
| `entrega` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/receiving-shipping-box-on-ipad |
| `limpieza` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/cleaning-supply-bucket-in-kitchen |
| `obra-casco` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/worker-on-construction-site |
| `obra-equipo` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-worker-s-meeting |
| `obra-frente` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-worker-safety-gear |
| `obra-planos` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-worker-holding-blueprints |
| `oficina-dos` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/couple-online-shopping-from-dining-table |
| `oficina` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/man-holding-pen-in-meeting |
| `platica` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/i-like-coffee |
| `tabla-registro` | Burst (Shopify) | https://www.shopify.com/stock-photos/photos/construction-site-plans |
