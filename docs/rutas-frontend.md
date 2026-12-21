# Jormenda — rutas del frontend

Listado de todas las pantallas de la app, para diseñarlas completas desde ahora. Después solo se conectan con la API, sin crear rutas nuevas. Las reglas de diseño están en `frontend/CLAUDE.md`.

> **Revisión del diseño actual:** qué cambiar en lo que ya está y qué pantallas faltan está en la **sección 7**. Cómo pasar el diseño a la carpeta `frontend/` está en la **sección 8** (al final).

## Convenciones

- **Rutas en español.** Algunas ya están fijas porque el backend las manda en los correos: `/iniciar-sesion`, `/verificar-correo`, `/restablecer-contrasena`, `/confirmar-correo` y sus versiones con `/admin`.
- **Un prefijo por tipo de cuenta** (cada panel tiene su layout y su protección de sesión):
  - `/empresa` → dueño (escritorio, también usable en celular). Sin la ñ de "dueño" en la URL.
  - `/trabajador` → trabajador (celular primero; es la ruta de inicio cuando instala la app).
  - `/admin` → administrador (panel interno mínimo).
- No hay rutas de panel sin prefijo: el dueño y el trabajador tienen pantallas con el mismo nombre (inicio, perfil, notificaciones, correcciones) y el prefijo las separa.
- **`?token=`:** las rutas que lo llevan se abren desde un enlace (correo o WhatsApp). Cada una necesita su estado de **enlace vencido o ya usado**.
- **Filtros en la URL:** `?semana=`, `?desde=`, `?hasta=` y similares van en la URL para que la pantalla se pueda compartir o recargar.
- 🕓 = la pantalla todavía no tiene backend, pero se diseña igual.
- Mientras sea fase de diseño, todo con **datos de ejemplo** (ver `frontend/CLAUDE.md`).

---

## 1. Públicas

| Ruta | Pantalla |
|---|---|
| `/` | Landing |
| `/aviso-de-privacidad` | Aviso de privacidad (texto largo en Markdown) |
| `/terminos` | Términos y condiciones (texto largo en Markdown) |

## 2. Acceso (sin sesión)

| Ruta | Pantalla | Estados a diseñar |
|---|---|---|
| `/iniciar-sesion` | Login con pestañas **"Soy dueño"** (correo + contraseña) y **"Soy trabajador"** (usuario + contraseña) | Credenciales incorrectas; "verifica tu correo" (se le reenvía el enlace) |
| `/registro?token=` | Registro de empresa por invitación: datos de la empresa (tipo de persona, razón social, nombre comercial opcional, RFC, giro, domicilio, estado, zona horaria, día de inicio de semana con lunes prellenado, logo opcional) + datos del dueño (nombre, correo, teléfono, foto opcional, contraseña) + aceptar aviso de privacidad y términos | Invitación vencida, usada o inválida; al terminar, "revisa tu correo para confirmar tu cuenta" |
| `/verificar-correo?token=` | Confirmación del correo del dueño | Éxito; "ya estaba confirmado"; enlace vencido |
| `/olvide-mi-contrasena` | Pedir enlace para recuperar la contraseña (dueño) | Mensaje genérico de "si el correo existe, te enviamos un enlace" |
| `/restablecer-contrasena?token=` | Definir contraseña nueva (dueño) | Enlace vencido o usado |
| `/confirmar-correo?token=` | Confirmar el cambio de correo del dueño | Éxito (manda al login); enlace vencido |
| `/activar-cuenta?token=` | El trabajador define su contraseña y acepta el aviso de privacidad | Enlace vencido ("pídele uno nuevo a tu patrón"); "por ahora no puedes activar tu cuenta, habla con tu patrón" |

**Administrador** (mismas pantallas, sin enlace visible desde la landing):

| Ruta | Pantalla |
|---|---|
| `/admin/iniciar-sesion` | Login del admin (correo + contraseña) |
| `/admin/olvide-mi-contrasena` | Pedir enlace de recuperación |
| `/admin/restablecer-contrasena?token=` | Contraseña nueva |
| `/admin/confirmar-correo?token=` | Confirmar cambio de correo |

---

## 3. Dueño (`/empresa`)

### Pantallas de estado de la empresa (reemplazan todo el panel)

`OwnerLayout` manda aquí con la sesión ya cargada: primero `isSuspended` → `/empresa/suspendida`; después `validationStatus !== 'approved'` → `/empresa/sin-verificar`. Cada página revisa la sesión de nuevo y, si no le toca, regresa a `/empresa`.

| Ruta | Pantalla |
|---|---|
| `/empresa/sin-verificar` | Empresa sin aprobar; la página elige según `validationStatus`. **Pendiente:** "estamos revisando tus datos". **Rechazada:** el motivo del rechazo + formulario para corregir tipo de persona, razón social, RFC, domicilio y estado, y **reenviar a revisión** |
| `/empresa/suspendida` | Muestra el motivo de la suspensión y cómo contactar |

### Avisos dentro del panel (no son rutas)

- **Banner "servicio por vencer"** (desde 15 días antes) y **"en periodo de gracia"**.
- **Banner fijo "servicio vencido":** solo puede consultar; los botones de crear, editar y borrar se ven deshabilitados.
- **Modal obligatorio** cuando hay una versión nueva del aviso de privacidad o de los términos. No deja usar el panel hasta aceptar.

### Pantallas

| Ruta | Pantalla |
|---|---|
| `/empresa` → `/empresa/inicio` | **Panel "ahora":** contadores (trabajando, en descanso, fuera de turno); por trabajador: estado, desde qué hora, horas de hoy contra su límite y avisos |
| `/empresa/trabajadores` | Lista de trabajadores, con filtro activos / dados de baja / todos. Cada fila: foto, nombre, número de empleado, puesto, si ya activó su cuenta |
| `/empresa/trabajadores/nuevo` | **Alta:** nombre, usuario, número de empleado, teléfono, correo, foto, fecha de nacimiento, puesto, horario (entrada y salida, opcional), día de descanso, fecha de alta y **condición opcional** (embarazo o lactancia). Al guardar: pantalla o modal con el **enlace de activación para copiar y mandar por WhatsApp**, y los avisos de horario base si los hay |
| `/empresa/trabajadores/:workerId` | **Detalle:** datos, si es menor de edad, condición vigente. Acciones: editar, cambiar o quitar foto, dar de baja (pide fecha de baja), reactivar, **"Restablecer acceso"** (genera un enlace nuevo para copiar) |
| `/empresa/trabajadores/:workerId/editar` | Editar datos (mismo formulario que el alta, sin foto ni condición). Al guardar puede mostrar avisos de horario base |
| `/empresa/trabajadores/:workerId/semana?semana=` | **Semana del trabajador:** navegación entre semanas; tabla día por día (horas trabajadas, ordinarias, extra dobles, extra triples, descansos, tipo de jornada, días "a revisar"); totales contra los topes; avisos; **pago estimado** (ordinario, descanso, extra dobles, extra triples, descanso trabajado, prima dominical, total y la leyenda "Estimado bruto e informativo…"); **capturar o editar el salario diario de esa semana**. Sin salario: "Falta capturar el salario de esta semana" |
| `/empresa/trabajadores/:workerId/registros?desde=&hasta=` | **Historial de marcas** por día (entrada, descansos, salida; con hora corregida, "a revisar" o "en desacuerdo"). Desde aquí: corregir la hora de una marca, agregar una marca que falta, agregar una jornada completa (entrada + salida), confirmar una salida "a revisar", ver el historial de correcciones de una marca |
| `/empresa/trabajadores/:workerId/condiciones` | **Embarazo y lactancia:** historial de periodos; registrar uno, terminar la vigente (fecha de fin), corregir la vigente. Leyenda de lactancia: "Si tienes pausas de lactancia, no las marques como descanso: cuentan como tiempo trabajado. Indícaselo a la trabajadora." |
| `/empresa/corte-semanal?semana=` 🕓 | **Corte semanal:** todos los trabajadores de esa semana con sus horas y su salario diario (prellenado con el de la semana anterior), botón "usar el mismo para todos", avance "12 de 15 capturados". Por defecto, la última semana terminada |
| `/empresa/correcciones` | **Bandeja de correcciones:** filtro por estado (pendientes, aprobadas, rechazadas, esperando respuesta, aceptadas, impugnadas). Cada una: trabajador, marca, hora original y pedida, motivo, nota. Acciones: **aprobar** (con la hora pedida u otra) o **rechazar** con motivo |
| `/empresa/bitacora` | Bitácora de la empresa (quién cambió qué y cuándo), paginada |
| `/empresa/reportes` 🕓 | **Reportes:** exportar el reporte de jornada de un trabajador por periodo en PDF o en Excel/CSV, con correcciones e impugnaciones visibles. Entra al MVP desde el 2026-12-15 |
| `/empresa/notificaciones` 🕓 | Notificaciones con contador de no leídas; marcar como leídas |
| `/empresa/avisos-legales` 🕓 | Catálogo de avisos legales generales y de su giro, con la leyenda "Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón." |
| `/empresa/datos` | **Mi empresa:** datos (los legales en solo lectura), logo; editar nombre comercial, giro, domicilio, estado y zona horaria. Tarjeta aparte de **inicio de semana** con modal de confirmación ("El nuevo inicio de semana aplica desde el 17 de diciembre. Del 14 al 16 será una semana corta.") y el cambio programado si lo hay |
| `/empresa/plan` | **Mi plan:** plan, estado del servicio, fecha de vencimiento, trabajadores activos contra el límite e historial de periodos. Leyenda "Precios en pesos mexicanos, más IVA en caso de requerir factura" |
| `/empresa/perfil` | **Mi perfil:** nombre, teléfono, foto; cambiar contraseña (pide la actual); cambiar correo (pide la contraseña; muestra "pendiente de confirmar: nuevo@correo.com") |

---

## 4. Trabajador (`/trabajador`, celular primero)

Botones grandes, una acción principal visible y lenguaje sencillo. **Nunca muestra salarios ni dinero**, solo horas.

| Ruta | Pantalla |
|---|---|
| `/trabajador` | **Inicio (su jornada):** estado (trabajando, en descanso, fuera de turno), **un botón grande** con la siguiente acción (Registrar entrada → Iniciar descanso / Registrar salida → Terminar descanso), contador en vivo, horas de hoy, cuánto le falta para su límite del día y de la semana, y avisos. En la ayuda del botón de descanso: "Si tienes pausas de lactancia, no las marques como descanso: cuentan como tiempo trabajado." |
| `/trabajador/semana?semana=` | **Resumen semanal**, solo horas: día por día (ordinarias, extra dobles, extra triples, descansos), totales y avisos. Navegación entre semanas |
| `/trabajador/historial?desde=&hasta=` | **Historial de jornadas** por día con sus marcas (hora corregida, "a revisar" o "en desacuerdo"). Desde una marca: "solicitar corrección" |
| `/trabajador/correcciones` | **Mis correcciones:** mis solicitudes (pendiente, aprobada, rechazada con motivo) y las correcciones que hizo el patrón, con la hora anterior y la nueva: **aceptar** o **impugnar** con comentario (impugnada queda "en desacuerdo" para siempre) |
| `/trabajador/correcciones/nueva` | **Solicitar corrección:** cambiar la hora de una marca, agregar una marca que olvidó o agregar una jornada completa; motivo (lista) y nota. Aviso: solo jornadas de los últimos 15 días (configurable) |
| `/trabajador/notificaciones` 🕓 | Notificaciones con contador de no leídas |
| `/trabajador/perfil` | **Su perfil**, solo lectura: nombre, usuario, número de empleado, teléfono, correo, puesto, horario, día de descanso, fecha de alta y su empresa |

**Estados a diseñar:**
- **Empresa suspendida:** "Tu empresa está suspendida por ahora. Habla con tu patrón."
- **Servicio vencido:** puede consultar, pero el botón de marcar se ve deshabilitado con "habla con tu patrón".
- **Modal obligatorio** de aviso de privacidad nuevo.
- **Sin conexión:** muestra lo último guardado y avisa que no puede marcar.

---

## 5. Administrador (`/admin`)

| Ruta | Pantalla |
|---|---|
| `/admin` → `/admin/empresas` | **Lista de empresas** con dos filtros que no se combinan: por estado de validación (pendiente, aprobada, rechazada) **o** por estado del servicio (vigente, por vencer, en gracia, vencido, suspendida). Cada fila: razón social, RFC, estado y vencimiento |
| `/admin/empresas/:companyId` | **Detalle:** datos de la empresa, su dueño, periodos de servicio (los anulados marcados), trabajadores activos (solo el número) y estado del servicio. Acciones en modales: **aprobar** (elige plan y meses), **rechazar** con motivo, **suspender** con motivo / reactivar, **cambiar razón social** con motivo, **registrar periodo** (renovación o cambio de plan; plan y meses), **anular el último periodo** con motivo, **editar la nota** de un periodo |
| `/admin/empresas/:companyId/bitacora` | Bitácora de la empresa (solo cambios de la empresa y de sus periodos), paginada |
| `/admin/invitaciones` | **Invitaciones:** lista con estado (vigente, usada, vencida, revocada); crear (con nota "a quién se envió") y mostrar el **enlace para copiar**; revocar |
| `/admin/mi-cuenta` | Cambiar correo (pide la contraseña) y contraseña |

---

## 6. Generales

- **404:** página no encontrada.
- **Sesión de otro tipo de cuenta** (por ejemplo, un trabajador abre `/empresa`): manda al login que corresponde.
- **Leyendas fijas:**
  - Junto a los avisos: "Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón."
  - Pago estimado: "Estimado bruto e informativo. No incluye ISR, IMSS, deducciones, prestaciones (aguinaldo, vacaciones, prima vacacional, PTU), salario mínimo ni el pago adicional por días de descanso obligatorio (festivos). Si el trabajador laboró en alguno, calcúlalo aparte. El cálculo de la nómina es responsabilidad del patrón."

---

## 7. Revisión del diseño actual (jormenda.vercel.app, 13 de diciembre de 2026)

Qué cambiar en lo que ya está diseñado y qué pantallas faltan, comparado contra las secciones 1 a 6. Del registro solo se revisó el paso 1 (los pasos 2 y 3 no se ven sin interactuar).

### 7.1 Cambios generales

- **Renombrar rutas:**

  | Ruta en el diseño | Ruta final |
  |---|---|
  | `/` (hoy es el login) | `/` = **landing**; el login pasa a `/iniciar-sesion` |
  | `/recuperar-contrasena` | `/olvide-mi-contrasena` |
  | `/panel` | `/empresa/inicio` |
  | `/panel/trabajadores` | `/empresa/trabajadores` |
  | `/panel/horas` | `/empresa/corte-semanal` |
  | `/panel/correcciones` | `/empresa/correcciones` (la pestaña "Bitácora" pasa a `/empresa/bitacora`) |
  | `/panel/avisos` | `/empresa/avisos-legales` |
  | `/panel/empresa` | `/empresa/datos` |
  | `/panel/plan` | `/empresa/plan` |
  | `/panel/cuenta` | `/empresa/perfil` |
  | `/panel/reportes` | `/empresa/reportes` (exportar entra al MVP desde el 2026-12-15) |
  | `/trabajador/cuenta` | `/trabajador/perfil` |
  | `/admin` | `/admin/empresas` |
  | `/admin/servicio` | **Se quita**; sus acciones van en `/admin/empresas/:companyId` |

- **Menú del dueño:** Inicio, Trabajadores, Corte semanal, Correcciones, Reportes, Avisos legales, Bitácora, Notificaciones (campana con contador en el header) · Tu empresa: Datos, Mi plan, Mi perfil.
- **Quitar lo que no entra en el MVP:**
  - Todo lo de **marcar sin conexión**: "aun sin señal", "1 registro por enviar", la etiqueta "Sin conexión".
  - "Solicitar cambio" de los datos legales.
- **Planes:** no se cobra por persona. Son tres planes fijos: **Inicial** (hasta 10 trabajadores, $450 al mes), **Pyme** (hasta 20, $850) y **Empresa** (hasta 100, $3,500), más IVA si requiere factura.
- **Contraseñas:** de 8 a 72 caracteres (no "mínimo 10").
- **Textos de avisos a corregir:**
  - "Rebasó la jornada semanal… lo que sigue cuenta como extra triple" → lo que pasa del tope semanal es extra **doble** hasta 9 h en la semana; después, triple.
  - "Menor de edad: jornada de 6 h. Tiene 16 años" → el límite de 6 h es solo para **menores de 16**. De 16 y 17: límite normal, sin horas extra, sin domingo y sin trabajar después de las 22:00.
- **Leyenda de avisos**, siempre igual: "Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón."
- **Motivos de corrección** (catálogo): Olvidé marcar, Sin señal o sin conexión, Marqué por error, Hora equivocada, Cierre automático, Otro. No usar "Olvidé checar" ni "Falla del celular".

### 7.2 Acceso

- **`/iniciar-sesion`:**
  - Pestaña "Soy trabajador": campo **Usuario** (no correo).
  - "¿La olvidaste?" solo en la pestaña del dueño. En la del trabajador: "Si olvidaste tu contraseña, pídele un enlace nuevo a tu patrón".
  - Quitar "Mantener la sesión iniciada" (la duración es fija por tipo de cuenta).
  - Agregar los estados: credenciales incorrectas; "Verifica tu correo: te reenviamos el enlace".
- **`/registro?token=`:**
  - **Paso 1 (empresa), agregar:**
    - zona horaria (se llena sola según el estado y se puede cambiar)
    - **día de inicio de semana** (lunes ya elegido)
    - logo opcional
  - **Paso 1, ajustar:**
    - El estado es la lista de los 32 estados, sin "Otro".
    - El domicilio es **un solo campo** de texto (máx. 250), o los campos separados se juntan en uno al enviar.
  - **Paso 2 (tus datos):** nombre completo, correo, teléfono, foto opcional, contraseña y confirmación.
  - **Paso 3 (revisa y envía):** resumen + casillas "Acepto el aviso de privacidad" y "Acepto los términos" (con enlace a cada uno).
  - **Estados:** invitación vencida, usada o inválida; al terminar, "Revisa tu correo para confirmar tu cuenta".
- **`/olvide-mi-contrasena`:** el contenido está bien ("válido por 1 hora" es correcto). El mensaje de éxito es genérico: "Si el correo está registrado, te mandamos un enlace".

### 7.3 Dueño

- **`/empresa/inicio`:**
  - Los contadores están bien. "Por aceptar" = solo **solicitudes de corrección pendientes**.
  - Quitar "+2 vs. ayer" (no hay ese dato).
  - **Por trabajador, agregar:**
    - "desde" (hora de su última marca)
    - horas de hoy contra su límite (p. ej. 5:42 / 8:00)
    - sus avisos
  - Columna "Marca": solo "A revisar" (cierre automático) y "En desacuerdo".
  - La gráfica "Horas de la plantilla esta semana" puede quedarse con datos de ejemplo (saldrá del corte semanal).
- **`/empresa/trabajadores`:**
  - **Quitar** las columnas "Salario diario" (el salario se captura por semana en el corte) y "Jornada" (el trabajador no tiene tipo de jornada fijo: se calcula cada día).
  - **Agregar** foto y número de empleado.
  - Filtro: Activos / De baja / **Todos**. "Cargar más" en lugar de páginas numeradas.
  - Las etiquetas "Menor de edad", "Lactancia" y "Sin activar" están bien.
- **`/empresa/corte-semanal?semana=`** (lo que hoy es "Horas"):
  - Selector de semana; por defecto, la última semana terminada.
  - Por trabajador: ordinarias, dobles, triples, descansos y un campo **Salario diario ordinario (sin horas extra)**, ya lleno con el de la semana anterior.
  - Botón "Usar el mismo para todos" y avance "12 de 15 capturados".
  - Pago estimado por trabajador, con la leyenda del estimado.
- **`/empresa/correcciones`:**
  - **Filtro por estado:** pendientes, aprobadas, rechazadas, esperando respuesta, aceptadas, impugnadas.
  - **Quitar pestañas:**
    - "Registros marcados" no tiene backend.
    - "Bitácora" pasa a su propia página.
  - Mostrar el **tipo** (cambiar hora, agregar marca, agregar jornada completa) y la **nota** del trabajador.
  - "Pendiente" (no "Por aceptar") para las solicitudes sin resolver.
  - **Acciones:**
    - **Aprobar** en un modal, con la hora pedida u **otra hora**.
    - **Rechazar** en un modal, con motivo obligatorio.
  - "Corregir un registro" primero pide elegir al trabajador y lleva a su página de registros.
- **`/empresa/avisos-legales`:**
  - La estructura está bien: "Alertas activas" son los avisos de los trabajadores y abajo va el catálogo legal general y de su giro.
  - Revisar "Un registro acordado vale como prueba plena": no está verificado, mejor quitarlo.
- **`/empresa/datos`:**
  - **Quitar:** teléfono y correo de la empresa (no existen; el contacto es el del dueño) y "Solicitar cambio".
  - **Solo lectura:** tipo de persona, razón social, RFC. Texto: "Para cambiar la razón social, contáctanos por WhatsApp".
  - **Editables:** nombre comercial, **giro**, domicilio, **estado**, zona horaria.
  - **Logo:**
    - cambiar
    - **quitar** (sin logo se muestran las iniciales)
    - formato: imagen JPG, PNG o WebP; sin SVG
  - **Tarjeta aparte "Inicio de semana":**
    - día actual
    - cambio programado si lo hay
    - modal de confirmación ("El nuevo inicio de semana aplica desde el 17 de diciembre. Del 14 al 16 será una semana corta.")
- **`/empresa/plan`:**
  - Nombre del plan, trabajadores activos contra el límite (p. ej. "14 de 20"), estado, vencimiento, días restantes y días de gracia.
  - Historial de periodos con plan, fechas, monto y estado.
  - Leyenda "Precios en pesos mexicanos, más IVA en caso de requerir factura".
  - "Pasado ese plazo solo podrás consultar y exportar".
- **`/empresa/perfil`:**
  - Agregar foto (cambiar / quitar).
  - El correo **no se edita directo**: bloque "Cambiar correo" con correo nuevo + contraseña actual, y el estado "Pendiente de confirmar: nuevo@correo.com".
  - Contraseña: actual, nueva y confirmación (8 a 72 caracteres).

### 7.4 Trabajador

- **`/trabajador`:**
  - Muy bien.
  - Quitar "1 registro por enviar…".
  - Agregar la lista de sus avisos.
  - En la ayuda del botón de descanso: "Si tienes pausas de lactancia, no las marques como descanso: cuentan como tiempo trabajado."
- **`/trabajador/semana?semana=`:**
  - Mostrar **los 7 días**, cada uno con ordinarias, dobles, triples y descansos.
  - Flechas para semana anterior y siguiente.
  - Avisos de la semana.
- **`/trabajador/historial?desde=&hasta=`:**
  - Filtro desde / hasta (máximo 31 días).
  - Mostrar cada marca, incluidos los descansos (no solo el total).
  - Estados "A revisar" y "En desacuerdo".
  - Botón "Solicitar corrección" en cada marca.
  - Se queda "Descargar mi historial" (exportar entra al MVP; solo horas, sin montos).
- **`/trabajador/correcciones`:**
  - **Impugnar** abre un modal con comentario opcional y la advertencia: "La marca quedará en desacuerdo para siempre".
  - "Solicitar" lleva a `/trabajador/correcciones/nueva`.
- **`/trabajador/perfil`:**
  - **Agregar:** número de empleado, teléfono, correo, puesto, día de descanso, fecha de alta.
  - "Jornada Diurna · 06:00 a 14:00" → "Horario: 06:00 a 14:00".
  - **Quitar "Cambiar contraseña"** (el trabajador no puede; el patrón le genera un enlace nuevo).
  - "Aceptaste el **aviso de privacidad**, versión 1.0, el 2 ene 2027".
  - "Instala Jormenda" y "Cerrar sesión" se quedan.

### 7.5 Administrador

- **`/admin/empresas`:**
  - Agregar el segundo filtro, **por estado del servicio** (vigente, por vencer, en gracia, vencido, suspendida). No se combina con el de validación: elegir uno limpia el otro.
  - Agregar la fecha de vencimiento en cada fila.
- **`/admin/invitaciones`:**
  - El botón "Generar invitación" abre un modal con la nota "¿Para quién es?" y después muestra el **enlace para copiar**.
  - El estado "Pendiente" pasa a "Vigente".
- **`/admin/servicio`:** se quita. Su formulario estaba mal: el admin **no captura fechas ni monto**, solo elige **renovación o cambio de plan, plan y meses (1 a 36)**. Esas acciones pasan al detalle de la empresa, junto con anular el último periodo (con motivo), editar la nota y suspender (con motivo) o reactivar.

### 7.6 Pantallas que faltan por diseñar

| Sección | Rutas |
|---|---|
| Públicas | `/` (landing), `/aviso-de-privacidad`, `/terminos` |
| Acceso del dueño | `/verificar-correo?token=`, `/restablecer-contrasena?token=`, `/confirmar-correo?token=` |
| Acceso del trabajador | `/activar-cuenta?token=` |
| Acceso del admin | `/admin/iniciar-sesion`, `/admin/olvide-mi-contrasena`, `/admin/restablecer-contrasena?token=`, `/admin/confirmar-correo?token=` |
| Estado de la empresa | `/empresa/en-revision`, `/empresa/rechazada` (motivo + formulario para reenviar), `/empresa/suspendida` |
| Trabajadores del dueño | `/empresa/trabajadores/nuevo` (con el modal del enlace de activación), `/empresa/trabajadores/:workerId`, `.../editar`, `.../semana` (pago estimado + captura del salario), `.../registros` (correcciones del dueño), `.../condiciones` |
| Otras del dueño | `/empresa/bitacora`, `/empresa/notificaciones`, `/empresa/reportes` |
| Trabajador | `/trabajador/correcciones/nueva`, `/trabajador/notificaciones` |
| Administrador | `/admin/empresas/:companyId` (detalle con todos sus modales), `/admin/empresas/:companyId/bitacora`, `/admin/mi-cuenta` |
| Generales | 404; modal obligatorio de aviso de privacidad o términos nuevos; banners de servicio por vencer, en gracia y vencido; pantalla de empresa suspendida del trabajador; servicio vencido del trabajador (botón de marcar deshabilitado) |

---

## 8. Nota para migrar el diseño a la carpeta `frontend/`

El diseño se hizo en un proyecto aparte (Next.js, publicado en jormenda.vercel.app). Hay que pasarlo a `frontend/` de este repositorio (React + Vite + React Router), **solo la parte visual**. Antes de empezar, leer `frontend/CLAUDE.md` completo: sus reglas mandan sobre lo que haga el proyecto de origen.

**Esta primera parte es solo del dashboard** (acceso, dueño, trabajador y admin: secciones 2 a 6). **La landing no se toca:** `components/landing/`, `utils/motion/` y las rutas públicas (`/`, `/aviso-de-privacidad`, `/terminos`) se quedan como están y se hacen después.

### 8.1 Qué se toca y qué no

| Carpeta / archivo | Qué va |
|---|---|
| `src/components/dashboard/` | **Todos** los componentes, incluidas las pantallas de acceso (`dashboard/auth/`): `ui/` (piezas genéricas), `layout/` (header, sidebar, navegación inferior del trabajador), una carpeta por ruta y una por entidad (ver "Reglas de agrupación" en `frontend/CLAUDE.md`) |
| `src/layouts/` | Un layout por tipo de pantalla: `AuthLayout` (acceso), `OwnerLayout` (`/empresa`, con sidebar), `WorkerLayout` (`/trabajador`, con navegación inferior) y `AdminLayout` (`/admin`) |
| `src/pages/` | **Una página por ruta** de las secciones 2 a 6, agrupadas igual que `components/dashboard/`. La página solo acomoda componentes y datos de ejemplo |
| `src/routes/` | La definición de las rutas de las secciones 2 a 6, con sus layouts |
| `src/App.tsx` | Solo para montar el router (hoy es un placeholder) |
| `src/utils/data/` | Los datos de ejemplo (trabajadores, marcas, correcciones, avisos, periodos…) como constantes |
| `src/types/` | Solo las formas de los datos de ejemplo que usan varios archivos. El tipo de props de un componente va dentro de su propio archivo |
| `src/assets/media/` | Imágenes y logos (p. ej. el logo de Jormenda) |
| `src/index.css` | Solo si falta un color: se agrega como token en `@theme`. Nada más |

**No se crea ni se toca:** `components/landing/`, `utils/motion/` (el dashboard no lleva animaciones de entrada), `services/`, `stores/`, `hooks/` de datos, `schemas/`, llamadas a la API, `fetch`, validaciones reales, `package.json` (solo las librerías de 8.3), `vite.config`, `tsconfig` ni nada fuera de `frontend/`. Se permite estado local de interfaz (`useState` para abrir un modal, cambiar de pestaña o mostrar un estado de ejemplo); nada más.

### 8.2 Pasos

1. **Leer** `frontend/CLAUDE.md` y este documento (secciones 2 a 7).
2. **Inventario:** listar las pantallas y componentes del proyecto de origen y asignar cada uno a su ruta final (tabla de 7.1) y a su carpeta (`components/dashboard/<ruta>/`, `components/dashboard/<entidad>/`, `dashboard/ui/`, `dashboard/ui/layout/`, `dashboard/auth/`). No se migra lo que está fuera del MVP (marcar sin conexión, "Solicitar cambio" de datos legales, `/admin/servicio`) ni nada de la landing ni el panel de marketing del login (eso es de la landing).
3. **Quitar todo lo de Next.js:**
   - `'use client'`, `next/link` → `Link` de `react-router`, `next/image` → `<img>` con `alt`, `next/font` → DM Sans ya declarada en `index.css`, `next/navigation` (`usePathname`, `useRouter`) → `useLocation` / `useNavigate` de `react-router`, `app/` y `page.tsx` → `pages/` + `routes/`.
   - Los componentes de shadcn/ui se quedan en `dashboard/ui/` (con las librerías de 8.3); los iconos de lucide se cambian por `react-icons` (Heroicons v2 primero).
4. **Adaptar al sistema de diseño:**
   - Colores: solo los tokens de `index.css` (`bg-red-stamp`, `text-ink`, `bg-bone`, `border-border`, `text-active`, `text-alert`…). Cambiar cualquier `#hex` o color de Tailwind (`bg-blue-500`, `text-gray-600`) por su token. Los tokens de shadcn que falten (`muted-foreground`, `input`, `card`, `popover`, `sidebar`, `chart-*`…) y los del **tema oscuro** (`.dark`) se agregan en `index.css`.
   - Textos: dos tamaños siempre (`text-sm lg:text-base`); títulos con el `SectionTitle` y descripciones con el `SectionDescription` de `dashboard/ui/`.
   - Espaciados en base 5; iconos con `size-*` por breakpoint.
   - Botones con los `ActionButton` / `LinkButton` de `dashboard/ui/buttons/` (agregar variantes en su `styles.ts`, no repetir clases).
5. **Animaciones:** el dashboard no lleva animaciones de entrada (no se usa `framer-motion` ni `utils/motion/`). Solo transiciones de CSS para hover, focus y abrir o cerrar modales y menús.
6. **Datos de ejemplo:** mover los arreglos y textos escritos dentro de los componentes a `utils/data/` (un archivo por entidad, p. ej. `workers.ts`, `corrections.ts`, `warnings.ts`), y sus tipos compartidos a `types/`. Montos en pesos y horas como texto ya formateado o en minutos, lo que sea más simple para mostrar.
7. **Layouts y rutas:** crear los cuatro layouts, declarar en `routes/` **todas** las rutas de las secciones 2 a 6 (las que todavía no tienen diseño pueden ir con una página sencilla para completarse después) y montar el router en `App.tsx`. `/` puede seguir mostrando el placeholder actual hasta que se haga la landing.
8. **Aplicar la sección 7:** renombrar rutas, quitar lo que no va, agregar los campos que faltan y corregir los textos (lo de la landing en 7.1 y 7.6 queda para después).
9. **Revisar** con `pnpm build` (sin errores de TypeScript) y `pnpm dev`: recorrer cada ruta en celular y escritorio.

### 8.3 Librerías permitidas (decidido el 2026-12-14)

Además de las que ya tiene `frontend/`: **Radix** (base de shadcn/ui), **TanStack Table** (tablas), **Recharts** (gráficas), **sonner** (mensajes emergentes) y **cmdk** (buscador). Los formularios con esquemas (**zod**) son de la fase de lógica (`schemas/`): por ahora el formulario solo se maqueta. Los iconos son siempre de `react-icons`.

### 8.4 Estados de demostración en la URL

El diseño usa parámetros en la URL para mostrar cada estado de una pantalla. **Solo sirven en la fase de diseño:** al conectar la API se quitan y el estado sale de la respuesta. Para que sea fácil, cada estado se recibe como **prop** del componente (p. ej. `<LoginForm error="credentials" />`) y el parámetro solo elige qué prop mandar.

| Parámetro de demo | En la app real sale de |
|---|---|
| `/iniciar-sesion?estado=error` | Respuesta 401 del login (estado local del formulario) |
| `/iniciar-sesion?estado=verificar` | Respuesta del login con el correo sin verificar |
| `?token=demo&estado=vencido` / `usada` / `vencida` / `bloqueada` | Respuesta del `.../check` o del envío con el token real |
| `/registro?...&estado=enviado` | Estado local después de enviar con éxito |
| `/empresa/inicio?servicio=gracia` / `vencido` | `GET /api/company/plan` o el 403 `SERVICE_EXPIRED` |
| `?aviso-nuevo=1` | `pendingLegal` de `me` o el 403 `LEGAL_ACCEPTANCE_REQUIRED` |
| `/trabajador?estado=suspendida` / `vencido` | `isSuspended` de `me` o los 403 `COMPANY_SUSPENDED` / `SERVICE_EXPIRED` |
| `/trabajador?estado=sin-conexion` | `navigator.onLine` |
| `?cargando=1` | El estado de carga de la consulta (TanStack Query) |
| `.../semana?salario=vacio` | `pay.dailySalaryCents === null` del resumen |

**Se quedan como parámetros reales:** `?token=` (el del enlace), `?desde=&hasta=` del historial y `?semana=` (hoy la navegación entre semanas va en estado local; pasarla a la URL al conectar).

### 8.5 Rutas que agregó el diseño (aceptadas)

- `/empresa/datos/semana` (inicio de semana en su propia página).
- `/empresa/perfil/cuenta`, `/empresa/perfil/contrasena`, `/empresa/perfil/apariencia` y `/admin/mi-cuenta/contrasena`, `/admin/mi-cuenta/apariencia` (tema claro, oscuro o del sistema; se guarda en el navegador).
- **Quitadas (2026-12-16):** `/error/401`, `/error/403`, `/error/500`, `/error/503`. Solo quedan el 404 (`*`) y el 500 como `errorElement` de la raíz, sin ruta propia. La sesión vencida manda al login; los 403 ya tienen su destino (pantallas de estado de la empresa, modal legal, redirección al panel correcto); un error de la API es un toast o el 500.
- **Se queda:** "Descargar registros" (selección múltiple en la lista de trabajadores): exportar entra al MVP desde el 2026-12-15.
