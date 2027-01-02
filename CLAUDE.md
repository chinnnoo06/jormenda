# Jormenda — control de jornada laboral (SaaS) — MVP

> Contexto general del proyecto. Los detalles técnicos están en `backend/CLAUDE.md` (Express) y `frontend/CLAUDE.md` (React + Vite).

## Qué es

Aplicación web (PWA) para registrar electrónicamente la jornada laboral (entrada, salida y descansos), calcular horas ordinarias y extra (dobles y triples) y mostrar avisos preventivos cuando un trabajador se acerca a los límites legales.

- Primer cliente: por definir, de cualquier giro (decidido el 2026-12-18: ya no se diseña pensando en la empresa de transporte).
- Lanzamiento del MVP: enero de 2027.
- También es un proyecto de portafolio: código limpio, bien estructurado y documentado.
- Escala esperada: decenas de empresas, unos pocos miles de usuarios como máximo. No sobrediseñar (nada de microservicios).

## Estructura del repositorio

```
JORMENDA/
├── CLAUDE.md        ← este archivo
├── docs/            ← guías (hoy: landing.md, para pasar la landing de Next.js a este proyecto)
├── backend/         ← API en Express + PostgreSQL (ver backend/CLAUDE.md)
└── frontend/        ← SPA en React + Vite: landing pública + paneles del dueño, del trabajador y del admin, PWA
                       (ver frontend/CLAUDE.md)
```

- Stack: **React + Vite (SPA)** para la landing y los paneles + **Express** (API) + **PostgreSQL**.
- **La landing va dentro del mismo frontend** (decidido el 2026-12-05), con sus propios componentes (`components/landing/`), separados de los del dashboard. Se pierde algo de SEO frente a un HTML estático, porque el contenido se arma en el navegador: se compensa con title, meta description y Open Graph en `index.html` (y por ruta), `sitemap.xml` y `robots.txt`. Si hiciera falta más SEO, se pueden prerenderizar solo las rutas públicas en el build, sin cambiar de framework.
- **Por qué no Next.js:** Jormenda es un dashboard detrás de un login, con datos pedidos desde el cliente y una app del trabajador que debe abrir sin conexión. Una SPA encaja mejor, se sirve como archivos estáticos y escala solo escalando Express. Next.js no aporta aquí porque no hay contenido público dinámico que necesite SEO.
- **Todo bajo el mismo dominio con Nginx (HTTPS):** `/api/...` → Express (`127.0.0.1:4000`) · `/files/...` → la carpeta de uploads, directo desde Nginx (imágenes subidas: fotos y logos) · todo lo demás → la SPA (archivos estáticos, con fallback a `index.html`). Dentro de la SPA, React Router separa la landing (`/`, páginas públicas) de los paneles (`/app/...`). Mismo dominio = la cookie de sesión se comparte. Como el frontend es una SPA que llama a la API desde el navegador, Express usa `cors` con lista blanca (`FRONTEND_URL`) y `credentials: true`.
- Express y PostgreSQL escuchan solo en `127.0.0.1`; el firewall solo abre SSH y 80/443. Nginx es la única puerta y pasa la IP real a Express (`X-Forwarded-For`), que la usa con `app.set('trust proxy', 'loopback')` para el rate limit.
- Gestor de paquetes: pnpm. Todo en TypeScript (`strict: false`, con `strictNullChecks`).
- Interfaz en español de México; zona horaria de la empresa.

## Contexto legal (México)

- Reforma a la Ley Federal del Trabajo (DOF 1-may-2026, vigente desde ese día; revisada contra el texto oficial el 2026-12-09). Cada cifra aplica desde el 1 de enero de su año:
  - Jornada máxima semanal (art. 59, transitorio segundo): 2026: 48 h, 2027: 46, 2028: 44, 2029: 42, 2030 en adelante: 40.
  - Horas extra dobles por semana (art. 66, transitorio cuarto): 2026 y 2027: 9 h, 2028: 10, 2029: 11, 2030 en adelante: 12. Máximo 4 h de extra al día, en máximo 4 días por semana (art. 66). Se pagan con 100 % más (doble).
  - Lo que pase del tope de dobles se paga con 200 % más (triple) y no puede pasar de 4 h por semana (art. 68). Ordinarias + extra nunca más de 12 h al día (art. 68).
  - Sin cambios: tipos de jornada (art. 60: diurna 06:00–20:00, nocturna 20:00–06:00, mixta; 3.5 h nocturnas o más = nocturna) y límites diarios (art. 61: 8, 7 y 7.5 h); un descanso por cada 6 días (art. 69); prima dominical 25 % (art. 71); descanso trabajado = salario doble adicional (art. 73).
  - Menores (arts. 175–178, no se reformaron): menores de 16, máximo 6 h al día; menores de 18, prohibidas las horas extra (si ocurren, se pagan triples), el domingo y el trabajo después de las 22:00.
  - Transitorio séptimo: la reducción no puede bajar sueldos ni prestaciones.
- **Registro electrónico de jornada** (art. 132, fr. XXXIV). Lo vigila la STPS. Sus **disposiciones generales** se publicaron en el DOF el 16-dic-2026 (vigentes desde el 1-ene-2027; revisadas contra el texto oficial el 2026-12-18):
  - **Calendario por tamaño del centro de trabajo** (transitorio segundo): grandes (251 o más) desde el 1-may-2027; medianas (51 a 250) desde el 1-ene-2029; pequeñas (11 a 50) desde el 1-ene-2030.
  - **Exentos** (disposición Quinta): microempresas (centros de trabajo de 1 a 10); los trabajos especiales del Título Sexto de la LFT: buques, tripulaciones aeronáuticas, ferrocarrileros, **autotransporte** (cap. VI), maniobras de servicio público, deportistas, artistas, trabajo a domicilio, **trabajadoras del hogar**, industria familiar; minería en prospección y preparación; plataformas marítimas; agentes de comercio, seguros, vendedores y promotores que trabajan fuera del domicilio del patrón; y los trabajadores de confianza (art. 9) y directivos, gerentes, jefes y supervisores.
  - **La excepción es solo del registro electrónico:** no quita los límites de jornada, descansos, tiempo extraordinario ni la conservación documental. Los exentos pueden adoptar un sistema voluntariamente.
  - **Contenido** (Cuarta): fecha, hora de inicio y fin, horas ordinarias y extra, incidencias y descansos; patrón (razón social y RFC o registro patronal); trabajador (nombre, **CURP**, puesto o categoría).
  - **Incidencia** (Segunda, fr. VIII): hecho que impide o afecta el registro ordinario: fallas técnicas, omisiones de marcación, corrección de inconsistencias, inasistencias justificadas, vacaciones, incapacidades, comisiones de trabajo, entre otras.
  - **Consulta y corrección** (Sexta): el trabajador consulta sus registros y pide aclaración o corrección dentro de los **15 días** siguientes al registro.
  - **Sistema** (Séptima): fecha y hora automáticas por evento; identificación individual (contraseñas, dispositivos móviles, códigos, etc.); respaldo, **inalterabilidad y trazabilidad**; protección de datos (LFPDPPP); exportar documentos en **JSON o CSV, y PDF**; **registro alternativo** ante fallas de conectividad o energía, que se incorpora después conservando la hora en que se generó.
  - **Conservación** (Octava): por lo menos el último año y un año después de terminada la relación laboral.
  - **Documentos** (Novena): autenticidad, integridad, confidencialidad y **no repudio** (cada acción atribuible a quien la hizo).
  - Biométricos permitidos solo si son estrictamente necesarios, como datos sensibles (Décima); jornada híbrida y teletrabajo (Décima Primera).
  - **Implementación** (verificado en análisis de despachos el 2026-12-31, no contra el DOF): adecuar los contratos individuales y, en su caso, colectivos para incluir el uso del sistema (Décima Primera, fr. I) y capacitar a todas las personas trabajadoras para registrar, generar incidencias y consultar su información. Lo dice la Guía STPS de la landing.
  - **Qué significa para Jormenda:** sirve igual a una empresa obligada que a una exenta: las exentas siguen sujetas a los límites y al pago de extras, así que el valor es calcular bien las extras y tener evidencia (art. 784). Cubierto: incidencias, CURP, plazo de 15 días, exportación en CSV y PDF (la disposición Séptima pide **JSON o CSV**, y PDF: con CSV basta). Fuera del MVP (decidido el 2026-12-18): **registro alternativo / marcar sin conexión**.
- Transporte: la NOM-087-SCT-2-2017 limita la **conducción** a 14 h, con 8 h de descanso continuo y pausas de 30 min cada 5 h.
- Embarazo y lactancia (verificado contra la LFT vigente, última reforma DOF 14-05-2026, el 2026-12-15; la reforma de la jornada no tocó estos artículos): art. 166, si se pone en peligro su salud o la del producto, no pueden hacer horas extra, trabajo nocturno industrial ni trabajar en comercios o servicios después de las 22:00, sin perjuicio de su salario; art. 170, fr. IV, lactancia hasta 6 meses con dos reposos de media hora al día o, por acuerdo, la jornada reducida una hora; fr. I, nada de esfuerzos considerables durante el embarazo; fr. II, 6 semanas de descanso antes y 6 después del parto. **No codificar cifras legales en duro**: van en tablas de configuración (`reglas_anuales`).

## Principios de producto (no negociables)

1. **Preventivo, no restrictivo.** La app calcula, avisa y documenta; no bloquea al trabajador por límites legales ni garantiza cumplimiento. Texto fijo en la UI: "Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón."
2. **Un solo flujo para todos los giros:** entrada, inicio de descanso, fin de descanso y salida. Nada de botones específicos como "conduciendo" o "esperando carga". Lo específico de cada giro son avisos.
3. **Registros inmutables.** Los registros de jornada son de solo inserción. Toda corrección crea una entrada nueva en una bitácora (valor anterior, valor nuevo, autor, fecha, motivo). Nada se borra.
4. **Transparencia para el trabajador.** Si el patrón corrige un registro, el trabajador recibe aviso y puede aceptarlo o impugnarlo; la marca "en desacuerdo" es permanente.
5. **Reglas como datos.** Giros, avisos, reglas por año, plazos, motivos de corrección y tramos de precio viven en tablas, no en el código.
6. **Multiempresa desde el día uno.** Todo cuelga de `empresa_id` y cada consulta filtra por la empresa del usuario autenticado. La empresa y el trabajador salen siempre de la sesión, nunca de la URL.

## Roles

- **Administrador (yo):** panel mínimo. Valida (aprueba/rechaza) empresas, cambia la razón social de una empresa (con motivo), registra los pagos hechos fuera de la plataforma como periodos de servicio (lugares, ciclo y meses; anula los mal capturados), suspende/reactiva. Filtra empresas por estado de validación **o** por estado de servicio (para saber a quién cobrarle) y ve la bitácora de cada empresa, solo de la empresa y sus periodos (nunca de los trabajadores). Ve quién pidió la demo en video, solo en consulta (rehecho el 2027-01-02: ya no invita ni reenvía). Tabla y login propios.
- **Dueño / propietario (cliente):** registra su empresa solo (registro público, 15 días de prueba) y la activa con sus datos legales; da de alta trabajadores; ve horas, extras y alertas; ve la bitácora de su empresa (todo, salvo lo interno del admin: periodos anulados y notas de pago); aprueba, rechaza o realiza correcciones; ve sus lugares, vigencia y beneficios de fundadora; exporta reportes (PDF y Excel o CSV; dentro del MVP desde el 2026-12-15).
- **Trabajador:** activa su cuenta con enlace; marca su jornada; ve su resumen de horas (ordinarias y extras), avisos e historial, y descarga su historial (solo horas); solicita correcciones e impugna cambios. En el MVP **no ve salarios ni montos** (ni su salario ni el pago estimado).

## Flujo principal

Rehecho el 2026-12-30 (registro público y precios por lugares; ya no hay invitaciones ni planes fijos):

1. **Registro público:** el dueño llena un formulario corto: nombre de la empresa, giro, estado, zona horaria y día de inicio de semana + sus datos (correo y teléfono obligatorios) + contraseña + aceptación de aviso de privacidad y términos. Se crean la empresa y el dueño **en una sola transacción**. Estado de validación: `sin_enviar`. Sin datos legales todavía.
2. El dueño verifica su correo (no puede iniciar sesión antes; si lo intenta, se le reenvía). **Al verificarlo empieza la prueba de 15 días** (`prueba_termina_en` = hoy + 15 − 1, en la zona de la empresa).
3. **Prueba:** opera completo, con hasta 10 trabajadores activos, sin que nadie valide nada.
4. **Activar la cuenta:** cuando quiere contratar, captura sus datos legales (tipo de persona, razón social, RFC, domicilio y estado) y la manda a validación (`pendiente`). Puede hacerlo durante la prueba o después.
5. El admin valida (RFC en el portal del SAT, manual) y aprueba o rechaza con motivo. Aprobar ya no registra un periodo. Si la rechaza, el dueño ve el motivo, corrige y la vuelve a enviar.
6. **Pago (MVP: por fuera, WhatsApp o transferencia):** el admin registra el periodo pagado (lugares, mensual o anual, meses). Si se registra durante la prueba, empieza el día siguiente a que termine. Después del MVP, el pago será en línea y automático (sin que el admin registre nada).
7. **Si no paga:** al terminar la prueba queda **solo consulta** 30 días (consulta y exporta; no marca ni edita) y después **bloqueada** (solo ve su plan, activa su cuenta y acepta lo legal). Nunca se borran datos: al registrarse su pago vuelve a operar.
8. El dueño da de alta trabajadores y genera para cada uno un enlace de activación; el trabajador define su propia contraseña.
8. Uso diario: checks, avisos, correcciones, reportes.

## Modelo de datos (borrador)

```
empresas            id, tipo_persona? (fisica|moral), razon_social?, nombre_comercial (obligatorio), rfc?, giro_id,
                    domicilio?, estado_id, zona_horaria, logo?, estado_validacion (sin_enviar|pendiente|aprobada|rechazada),
                    motivo_rechazo?, validada_por (admin)?, validada_en?, suspendida, motivo_suspension?,
                    prueba_termina_en? (se llena al verificar el correo), fundadora_desde? (inicio de su primer periodo)
                    (los datos legales y el domicilio se capturan al activar la cuenta)
                    (sin public_id: la empresa nunca va en la URL)
inicio_semana       id, empresa_id, dia_inicio_semana, vigente_desde (fecha local)   (solo inserción; el vigente
(CompanyWeekStart)  en una fecha = el vigente_desde más reciente <= esa fecha; la primera fila, con el día que elige el
                    dueño en el registro, se crea al registrar la empresa; un cambio programado que aún no entra en vigor se puede reemplazar)
dueños (Owner)      id, empresa_id, nombre_completo, email (único, login), correo_pendiente? (cambio de correo sin
                    confirmar), telefono (obligatorio), avatar?, password,
                    verificado, activo, token_version, ultimo_acceso   (un solo dueño por empresa; "activo"
                    existe desde el 2026-12-14, pero todavía no hay forma de cambiarlo: para cortarle el
                    acceso se suspende la empresa),
                    aviso_privacidad_id, privacidad_aceptada_en, terminos_id, terminos_aceptados_en
trabajadores        id, public_id, empresa_id, numero_empleado? (interno del dueño, único por empresa),
(Worker)            nombre_completo, username (único, login; siempre lo captura el dueño),
                    telefono?, email?, avatar?, password (null hasta activar),
                    fecha_nacimiento, curp (obligatoria, única por empresa), puesto (obligatorio desde el 2026-12-24: la STPS lo pide en el registro), hora_entrada?, hora_salida? (horario pactado, opcional), dia_descanso,
                    fecha_alta, fecha_baja, activo, token_version, ultimo_acceso,
                    aviso_privacidad_id?, privacidad_aceptada_en? (al activar su cuenta; no acepta términos)
tokens_dueño        id, owner_id, tipo (email_verification|password_reset|email_change), token_hash, expira_en, usado_en,
                    revocado_en (se reemplazó por uno nuevo del mismo tipo)
tokens_trabajador   id, worker_id, tipo (account_activation), token_hash, expira_en, usado_en, revocado_en
tokens_admin        id, admin_id, tipo (password_reset|email_change), token_hash, expira_en, usado_en, revocado_en
periodos_condicion  trabajador_id, tipo (embarazo|lactancia), modalidad, fecha_inicio, fecha_fin
registros_jornada   id (uuid generado en el cliente), trabajador_id, empresa_id,
                    tipo (entrada|inicio_descanso|fin_descanso|salida),
                    hora_servidor (UTC), hora_dispositivo, hora_corregida, recibido_en,
                    zona_horaria, fecha_local   (ambos calculados al insertar),
                    origen (normal|sin_conexion|solicitud_trabajador|correccion_patron|cierre_automatico),
                    estado (ok|a_revisar|en_desacuerdo)
jornadas_diarias    trabajador_id, empresa_id, fecha, minutos_trabajados, minutos_ordinarios,
                    minutos_extra_dobles, minutos_extra_triples, minutos_descanso,
                    tipo_jornada_id (tipo REAL del día), minutos_max_diarios (snapshot del límite de ese día),
                    descanso_trabajado (snapshot: el día era su día de descanso), estado
                    (resumen calculado al cerrar/corregir; solo horas, sin dinero: el trabajador puede consultarlo)
salarios_semanales  id, trabajador_id, semana_inicio (fecha del primer día de la semana de la empresa),
(WeeklySalary)      salario_diario_centavos (diario ordinario, sin horas extra), capturado_por (dueño)
                    (único por trabajador + semana; opcional; solo lo ve el dueño; sin empresa_id:
                    se filtra a través del trabajador)
correcciones        id, public_id, empresa_id, trabajador_id, registro_id? (la marca corregida o la creada),
(Correction)        tipo (cambiar_hora|agregar_marca), origen (solicitud_trabajador|correccion_patron),
                    tipo_marca, fecha_local, zona_horaria, hora_anterior?, hora_pedida?, hora_aplicada?,
                    motivo_id, nota?, estado (pendiente|aprobada|rechazada|esperando_respuesta|aceptada|impugnada),
                    resuelto_por_dueño_id?, resuelto_en?, motivo_rechazo?, respondido_en?, comentario_respuesta?
periodos_servicio   id, empresa_id, tipo (renovacion|ampliacion), lugares, ciclo (mensual|anual), meses,
(ServicePeriod)     fecha_inicio, fecha_fin (inclusive), cortado_en?, precio_mensual_centavos (foto), descuento_porcentaje,
                    monto_centavos (subtotal sin IVA, calculado; no se captura), iva_porcentaje (foto), iva_centavos,
                    total_centavos (lo que se cobra), es_cortesia (sin costo), origen (manual|en_linea), referencia_pago?, nota?,
                    registrado_por (admin)? (null en pagos en línea), anulado_en?, anulado_por (admin)?, motivo_anulacion?
                    (solo inserción; sin encimarse; fin efectivo = cortado_en ?? fecha_fin; los anulados
                    no cuentan para nada; solo se edita la nota)
precios_por_tramo   id, min_trabajadores (único), max_trabajadores?, base_centavos?, por_trabajador_centavos?
(PricingTier)       (precio graduado, sin IVA; por seed: 1–10 base $299; 11–50 $27 por lugar; 51–250 $23; 251–500 $20;
                    más de 500: precio que captura el admin)
avisos_privacidad   id, audiencia (owner|worker), version, contenido (Markdown), publicado_en
(PrivacyNotice)     (versiones inmutables; la vigente es la de publicado_en más reciente <= ahora, por audiencia)
terminos            id, version, contenido (Markdown), publicado_en               (contrato de uso del dueño)
(TermsOfService)
giros               id, nombre, activo, exento_registro (trabajos especiales del Título Sexto)   (catálogo)
estados             id, nombre, clave, zona_horaria_default (IANA)   (catálogo fijo, sin activo)
tipos_jornada       id, nombre (diurna|nocturna|mixta), minutos_max_diarios (catálogo; límite diario de
                    horas ORDINARIAS, art. 61: 480 / 420 / 450; no cambia por año)
motivos_correccion  id, nombre, activo                                   (catálogo)
tipos_incidencia    id, nombre, activo                                   (catálogo; por seed: Vacaciones, Incapacidad,
(IncidentType)      Permiso, Falta justificada, Comisión de trabajo, Otro)
incidencias         id, public_id, empresa_id, trabajador_id, tipo_id, fecha_inicio, fecha_fin (fechas locales,
(Incident)          inclusive), nota?, registrada_por (dueño), anulada_en?, anulada_por (dueño)?, motivo_anulacion?
                    (solo inserción; sin encimarse entre las no anuladas; no se editan: se anulan y se registran de nuevo)
avisos (Warning)    id, llave (única; cada una tiene su detector en el código), nivel (general|giro|condicion),
                    giro_id?, condicion?, severidad (info|warning|critical), plantilla_trabajador?,
                    plantilla_dueño? (sin plantilla = esa cuenta no lo ve), fuente_legal?, umbral_minutos?, activo
reglas_registro     min_trabajadores (único), max_trabajadores?, obligatorio_desde? (null = exento), fuente_legal
(RecordObligationRule)  (calendario del registro electrónico por tamaño; por seed: 1–10 exento, 11–50 2030, 51–250 2029,
                    251+ 1-may-2027). giros.exento_registro (Transporte y Trabajo del hogar) lo complementa
reglas_anuales      anio (único; un año sin fila usa la del año más reciente anterior), por año: tope semanal de
(AnnualRule)        ordinarias (48/46/44/42/40 h) y de extra dobles (9/9/10/11/12 h); igual cada año: tope semanal
                    de triples (4 h), extra máx. por día (4 h), días con extra por semana (4), total diario (12 h),
                    franja nocturna (20:00–06:00) y umbral de nocturna (210 min), multiplicadores (2, 3),
                    prima dominical (25 %), días de trabajo por descanso (6; arts. 69 y 72), salarios adicionales
                    por descanso trabajado (2; art. 73), menores (mayoría 18, límite reducido debajo de 16 = 6 h,
                    sin trabajo desde las 22:00, extra × 3), reducción de la jornada por lactancia (60 min; art. 170, fr. IV), descansos de la jornada que cuentan como trabajados (hasta 60 min; art. 63 y jurisprudencia) y su tolerancia (5 min, decisión de producto), avisos (7 días seguidos; 3 semanas de descanso
                    trabajado: decisiones de producto, no cifras legales). Se carga por seed (2026–2030)
administradores     id, nombre, email, correo_pendiente? (cambio de correo sin confirmar), password, activo,
                    token_version, ultimo_acceso   (recupera y cambia su contraseña y cambia su correo igual que el dueño,
                    sin bitácora)
bitacora            empresa_id, entidad, entidad_id, accion, valor_anterior, valor_nuevo, motivo?,
(AuditLog)          actor_type (owner|worker|admin), actor_id, fecha   (solo inserción)
solicitudes_demo    id, nombre_completo, email (único: una fila por correo), telefono, empresa, trabajadores, giro_id,
(DemoRequest)       privacidad_aceptada_en, token_hash (único, no vence), vista_en? (la primera vez que abrió el video),
                    veces_vista   (rehecho el 2027-01-02: solo del formulario de la landing; el enlace llega por correo para
                    tener correos reales, no para proteger el video; pedirla otra vez actualiza sus datos y cambia el token;
                    el admin solo consulta)
configuracion       llave, valor (entero), descripcion   (configuración general: días "por vencer" (15),
(Setting)           días de gracia (7), prueba (15 días, 10 trabajadores, 30 días de solo consulta), meses pagados del anual (10),
                    fundadoras (10 lugares, 20 %, 24 meses, +20 % lugares hasta 50 por 12 meses, fecha límite)…;
                    las reglas legales por año van en reglas_anuales)
```

Notas:
- **Tres tablas de cuentas separadas**, cada una con sus propios datos de acceso: `Admin`, `Owner` (dueño) y `Worker` (trabajador: datos laborales y acceso en la misma tabla). No hay tabla `User` común.
- El dueño inicia sesión con su correo; el trabajador con su `username`, porque muchos no tienen correo. El `username` es obligatorio y siempre lo captura el dueño al dar de alta al trabajador (puede usar su teléfono, pero no se deduce de él: teléfono y correo son opcionales).
- `numero_empleado` es un identificador interno opcional del dueño (texto, p. ej. "0012"); si se captura, es único dentro de la empresa. Es lo que el dueño ve y usa para identificar al trabajador; el `id` y el `public_id` nunca se muestran como número de empleado.
- Al trabajador que olvida su contraseña, el dueño le genera un enlace de activación nuevo.
- El trabajador no edita nada de sí mismo: solo define su contraseña al activar su cuenta o después de "Restablecer acceso". Sí puede consultar todos sus datos en solo lectura (su perfil, sin salarios). El dueño edita todo (nombre, teléfono, correo, username, avatar y datos laborales). Van a la bitácora los datos laborales, el nombre completo (es el que aparece en los registros) y "Restablecer acceso"; no van teléfono, correo, username ni avatar.
- El dueño edita sus propios datos (nombre, teléfono, avatar y contraseña) y puede cambiar su correo: el correo nuevo queda pendiente y solo se aplica al confirmar el enlace que se le envía.
- Relaciones con autor claro: una corrección la solicita un `Worker` y la resuelve un `Owner`. La bitácora guarda `actorType` (owner|worker|admin) + `actorId`.
- **Duraciones en minutos y dinero en centavos** (enteros), para no perder precisión con decimales. El cliente manda los montos como texto exacto (`"1234.56"`) y el backend los convierte a centavos. Redondeo: al centavo más cercano (mitad hacia arriba), una sola vez al final de cada cálculo. Pasar a horas o pesos es solo de presentación.
- **Zona horaria:**
  - `domicilio` es la dirección completa y `estado_id` la ubicación. `zona_horaria` es una zona IANA de una **lista cerrada de zonas de México**.
  - Al registrar la empresa, `zona_horaria` se prellena con la `zona_horaria_default` de su estado y el dueño puede ajustarla. Después, el dueño puede cambiarla **en cualquier momento** desde su empresa, sin pasar por el admin.
  - Las marcas se guardan como instante UTC (hora del servidor); el servidor corre en UTC.
  - Cada registro de jornada guarda su propia `zona_horaria` y su `fecha_local`, calculadas al insertar. Los cálculos y la presentación de un registro usan **esos valores**, nunca la zona actual de la empresa. Todos ven la hora del registro, no la de su dispositivo.
  - Cambiar la zona solo afecta a los registros nuevos; los `jornadas_diarias` ya calculados no se recalculan. Si el cambio ocurre con una jornada abierta, toda esa jornada usa la zona de su entrada.
- Cambios de jornada aplican desde una fecha, sin recalcular el pasado. El salario se captura por semana (`salarios_semanales`), así que cada semana ya tiene el suyo.
- El estado del servicio se calcula: **prueba**, **prueba terminada (solo consulta, 30 días)**, **prueba bloqueada**, vigente, por vencer (15 días), en gracia (7 días), vencido, suspendido. Mientras no haya un periodo pagado ya iniciado, manda la prueba. Las cifras van en `configuracion`, no en el código.
- **Precios por lugares (rehecho el 2026-12-30; ya no hay planes fijos):**
  - La empresa contrata **lugares** (trabajadores activos a la vez). Precio mensual graduado por tramos (`precios_por_tramo`): los primeros 10 lugares cuestan $299 en total; del 11 al 50, $27 cada uno; del 51 al 250, $23; del 251 al 500, $20. Más de 500: el admin captura el precio mensual acordado. Ej.: 10 → $299, 50 → $1,379, 80 → $2,069.
  - **Precios sin IVA, cobro con IVA** (decidido el 2026-12-31): los tramos y el precio de lista se guardan sin IVA; cada periodo guarda el subtotal, la tasa (foto de `configuracion`: `vat_percent` = 16; la tasa la decide quien cobra, que está en Guadalajara, así que es la misma para todos los clientes, también los de la frontera), el IVA y el total. La UI dice «Precios en pesos mexicanos, más IVA». Mientras no haya alta en el SAT no se debe cobrar IVA a nadie: el primer cobro real va después del alta. La factura (CFDI) usará esas tres cifras tal cual (después del MVP).
  - **Cortesía** (decidido el 2026-12-31): el admin puede registrar un periodo sin costo (`es_cortesia`, con nota obligatoria): mismas reglas de fechas y lugares, total 0 y no cuenta para fundadoras. Lo registra siempre a mano, también cuando haya pagos en línea.
  - **Mensual o anual:** el anual paga 10 meses por cada 12 (solo 12, 24 o 36 meses). Mensual: de 1 a 36 meses.
  - **Fundadoras (automático):** las primeras 10 empresas cuyo primer pago se registra antes del 30-abr-2027. 20 % de descuento en los meses que caen dentro de los 24 meses desde su primer periodo (no se suma al anual: un mes con descuento = mensual × 0.8) y 20 % de lugares extra (máximo 50) durante 12 meses.
  - **El admin solo elige tipo, lugares, ciclo y meses** (y la referencia del pago): no captura monto ni fechas. Precio mensual, descuento y monto se guardan como foto al registrar, así que cambiar precios no altera el historial. El panel muestra una cotización antes de confirmar.
  - **Cotizar (2026-12-31):** el precio siempre lo calcula el backend, con las mismas funciones que al registrar. Cotizador público (landing, sin empresa: precio normal y el ejemplo de fundadora mientras la oferta siga abierta) y cotización del dueño en «Mi plan» (con sus fechas y su descuento de fundadora reales, sin estar aprobada). Más de 500 lugares: se acuerda por WhatsApp.
  - El fin siempre se calcula: inicio + meses − 1 día. **Inicio:** el primer pago empieza el día siguiente al fin de la prueba si sigue vigente, o hoy; una renovación, el día siguiente al fin del último periodo si todavía está vigente, por vencer o en gracia, o hoy si ya venció.
  - Solo inserción y sin periodos encimados: una empresa tiene un solo periodo vigente a la vez. Solo empresas aprobadas pueden registrar un pago.
  - **Ampliar lugares a mitad de periodo** (justo: no se vuelve a cobrar lo pagado): el periodo vigente se corta ayer y el nuevo va de hoy **al mismo fin**; se cobra la diferencia mensual × meses restantes (redondeados hacia arriba), con el factor del anual y el descuento de fundadora si aplica.
  - **Bajar de lugares solo al renovar**, y nunca por debajo de los trabajadores activos (409): el dueño primero da de baja a los que sobran (puede aunque su servicio esté vencido).
  - Detalles en `backend/CLAUDE.md`.
  - **Errores de captura (hecho el 2026-12-07):** un periodo no se edita. Si se capturó mal (lugares, meses, renovación duplicada, empresa equivocada, pago que no llegó), el admin lo **anula** con motivo (queda en la bitácora y en el historial del admin, marcado; deja de contar para todo y el dueño ya no lo ve) y registra el correcto. Solo se puede anular el último periodo; anular una ampliación le regresa su fin al periodo que cortó. Lo único editable es la nota, también con bitácora.
- En las URLs se usa `public_id` (UUID), no el ID numérico, solo en recursos que viajan en la URL (trabajadores, correcciones, incidencias y notificaciones). La empresa no lo lleva. Excepción: las rutas del admin (`/api/admin/companies/:companyId`) sí llevan el `id` numérico de la empresa, porque el admin gestiona todas y su ruta está protegida con `authAdmin`.
- Los nombres de este borrador están en español para describir; en el código todo va en inglés (ver `backend/CLAUDE.md`).

## Reglas de negocio clave

- **Datos legales de la empresa** (`tipo_persona`, `razon_social`, `rfc`):
  - Se capturan al **activar la cuenta** (no en el registro, desde el 2026-12-30), junto con el domicilio y el estado. La app valida el formato y el admin los valida manualmente antes de aprobar. Mientras no existen, los reportes dicen «Sin capturar».
  - Una vez **aprobada** la empresa, el dueño **no** puede editarlos ni solicitar su cambio desde la app (no hay formulario de solicitud; sale del MVP). Si necesita cambiar la razón social, contacta al admin por fuera (WhatsApp o correo).
  - **Única excepción: empresa rechazada.** Mientras su estado sea `rechazada` (o `sin_enviar`, que es la primera captura), el dueño puede corregir `tipo_persona`, `razon_social` y `rfc`, además de `domicilio` y `estado` (lo que puede motivar un rechazo; el giro y lo demás los corrige cuando ya esté aprobada), y volver a enviarla a revisión: vuelve a `pendiente` y se borra el motivo de rechazo. Misma validación que en el registro (formato según el tipo de persona). No va a la bitácora: los datos legales nunca operaron aprobados.
  - El admin puede cambiar **solo** la `razon_social` desde su panel, indicando un motivo; queda en la bitácora con valor anterior, nuevo y motivo (RF-ADM-12).
  - Una vez aprobada, `rfc` y `tipo_persona` nunca cambian, ni por el admin: si cambian, es otra empresa y otra cuenta.
  - **Una cuenta = una zona horaria, una semana y unos lugares contratados** (decidido el 2026-12-23). No hay centros de trabajo dentro de una cuenta: todo en ella comparte zona horaria, día de inicio de semana, domicilio, lugares (límite de trabajadores) y reportes. **No se limita a una sucursal:** un patrón puede llevar varias sucursales en la misma cuenta si comparten zona horaria (p. ej. dos en la misma ciudad, 10 y 10 trabajadores con 20 lugares); cómo las organiza es decisión suya. Si tiene sucursales con otra zona horaria (otro estado), se recomienda una cuenta por cada una, con un correo de dueño distinto (el correo es el login), y las distingue con el nombre comercial (p. ej. «Abarrotes Pérez – Centro»). No hay reportes consolidados entre cuentas. Limitaciones de agrupar sucursales en una cuenta: los reportes no las separan, y la leyenda de si el registro electrónico es obligatorio (`recordObligation`) cuenta a todos los activos de la cuenta, aunque la STPS cuenta por centro de trabajo (podría decir que es obligatorio antes de lo que le toca). **Esto se explica en la landing, los términos y las preguntas frecuentes** (pendiente).
  - Por eso `rfc` **no es único** (desde el 2026-12-23; antes sí lo era): varias cuentas pueden tener el mismo RFC. El admin ve en el detalle de la empresa las otras cuentas con ese RFC (`sameRfcCompanies`) y, si no son del mismo patrón, la rechaza con motivo.
  - Un trabajador que labora en dos sucursales se da de alta en cada cuenta, y cada una calcula sus horas y extras por separado (legalmente se sumarían: es decisión del patrón cómo lo maneja). Jormenda da las horas de cada centro de trabajo.
  - Si un cliente con servicio vencido regresa, se reactiva la cuenta de esa sucursal; no se crea otra para el mismo centro de trabajo.
  - Los reportes usan la razón social actual; los PDF ya generados no cambian.
  - El dueño sí puede editar: nombre comercial, giro, domicilio, estado, logo, zona horaria y día de inicio de semana, **siempre que pueda operar** (prueba o servicio vigente), aunque no esté validada. El domicilio, antes de la aprobación, solo se captura al activar la cuenta. La empresa no tiene teléfono (el de contacto es el del dueño). El giro no es un dato legal: solo decide qué avisos por giro aplican, y cambiarlo afecta los avisos desde ese momento.
- **Catálogos con `activo`** (giros, motivos de corrección): inactivo = ya no se ofrece para registros nuevos; nunca invalida lo que ya lo usa. Se filtra solo en las listas de los formularios y al validar un valor **nuevo** o que **cambia**; conservar el mismo valor al editar se acepta aunque esté inactivo. Estados y tipos de jornada son fijos (no tienen `activo`).

- **Tipo de jornada (real, por día).**
  - Los tipos legales son diurna, nocturna y mixta (art. 60 LFT). "Ordinaria" no es un tipo: es lo opuesto a "extra".
  - Límites diarios de horas **ordinarias** (art. 61): diurna 8 h, nocturna 7 h, mixta 7.5 h. No cambian por año.
  - El trabajador **no** tiene un tipo de jornada asignado. Horas, extras y pago dependen solo del tipo real de cada día; el aviso de horario base usa `hora_entrada`, `hora_salida` y `dia_descanso`.
  - El tipo **real** se calcula por cada jornada con las horas reales trabajadas (p. ej., un chofer puede manejar un día de día y otro de noche): se cuentan los minutos trabajados entre 20:00 y 06:00 (hora local del registro), sin contar los descansos no pagados (ver "Descansos dentro de la jornada"). 0 min → diurna; de 1 a 209 min → mixta; 210 min o más (3.5 h) → nocturna. La franja y el umbral son configurables (no en el código).
  - El tipo real definitivo se calcula al cerrar la jornada y se guarda en `jornadas_diarias` con el snapshot de sus minutos máximos de ese día.
  - Con la jornada abierta, el tipo es **proyectado**: los avisos en vivo usan el escenario más estricto (si sigue trabajando hasta el límite, en qué tipo caería), para avisar antes y no después.
  - Nota: si en el futuro se necesita un tipo "habitual", se deduce de `hora_entrada` y `hora_salida` con la misma función que clasifica los días; no se guarda en el trabajador.
- **Descansos dentro de la jornada (decidido el 2026-12-18, revisado contra la ley y la jurisprudencia):** si los descansos de una jornada (de una entrada a su salida) **suman 60 minutos o menos**, la jornada es continua y ese tiempo **cuenta como trabajado** (y se paga): art. 63 LFT (media hora por lo menos), jurisprudencia 2a./J. 84/2007 de la SCJN (la media hora forma parte de la jornada y se paga como salario ordinario, aunque el trabajador salga) y tesis II.1o.T. J/42 de un tribunal colegiado (hasta 60 min sigue siendo continua; más de una hora con permiso de salir es discontinua y ese descanso completo ya no cuenta). Si **suman más de 60**, no cuentan. Cuenta para todo: ordinarias, extra, tipo de jornada, límite de 12 h y pago. El 60 va en `reglas_anuales`.
  - **Tolerancia de 5 min (decidido el 2026-12-18; decisión de producto, no de la ley):** unos minutos de más al marcar el regreso no vuelven discontinua la jornada: hasta 65 min siguen contando como trabajados. También va en `reglas_anuales`. No se modela el art. 64 (si el trabajador no puede salir, todo su descanso cuenta): la app no lo sabe.
- **Límites diario y semanal.** Hay dos límites de horas ordinarias, independientes:
  1. Diario: según el tipo real de ese día.
  2. Semanal: un solo número para la semana sin importar el tipo de cada día; sale de `reglas_anuales` según el año (46 h en 2027, 44 en 2028, 42 en 2029, 40 en 2030).
  - Pasar cualquiera de los dos **no** es una violación: es el punto donde las horas empiezan a contar como extra.
  - Las horas extra tienen sus propios máximos según `reglas_anuales`. Pasar cualquiera sí se marca como alerta (informativa, nunca bloquea):
    - Por semana: el tope de dobles del año (9 h en 2027) → aviso "pasó el tope de dobles" (lo siguiente es triple); dobles + 4 h triples (13 h en 2027) → **aviso fuerte**: "excede lo permitido por la ley" (se sigue pagando triple).
    - Por día: más de 4 h de extra, o más de 12 h en total (ordinarias + extra).
    - Más de 4 días con extra en la semana.
    - Para los límites por día y de días con extra cuentan **todas** las horas extra, dobles y triples (decidido el 2026-12-09: la lectura más cuidadosa; el art. 66 podría leerse como solo las dobles).
  - Repartir las horas en la semana es decisión del patrón (el art. 59 permite repartirlas). Basta con respetar el límite diario, el tope semanal y al menos un día de descanso por cada seis trabajados. Que el tope baje cada año solo hace que un mismo horario genere más horas extra.
- **Cálculo de ordinarias y extra** (por semana de la empresa, día por día en orden):
  ```
  ordinarias del día     = min(trabajado, límite diario del tipo real)
  ordinarias que caben   = min(ordinarias del día, lo que queda del tope semanal)
  extra del día          = trabajado − ordinarias que caben
  ```
  - Una hora es extra por pasar el límite del día **o** porque ya se llenó el tope semanal; nunca se cuenta dos veces.
  - Una jornada que cruza la medianoche cuenta completa para la fecha local de su entrada.
  - **Regla del año:** una semana que cruza el cambio de año usa las `reglas_anuales` del año de su **primer día** (según el día de inicio de semana) para todas las cifras semanales: tope de ordinarias, máximos de extra y dobles/triples. Caso de prueba: semana del lunes 27-dic-2027 al domingo 2-ene-2028 → tope de 46 h (2027), no 44.
  - Los festivos se tratan como un día normal (descartado calcularlos; ver "Fuera del MVP").
  - Las horas trabajadas en su **día de descanso** no entran al acumulado semanal de ordinarias ni de horas extra: ya se pagan aparte (ver "Día de descanso trabajado").
  - Dobles y triples se clasifican en orden conforme avanza la semana: las primeras horas extra acumuladas en la semana son dobles hasta el tope del año y todo lo demás triple (las 4 h permitidas del art. 68 y lo que exceda), con las cifras de `reglas_anuales`. **No** dependen del tipo de jornada: el tipo solo decide qué parte de cada día es ordinaria (y cuánto vale el minuto en el estimado).
  - **Menores de 18:** toda su extra se paga triple desde la primera hora (art. 178), aunque no haya llenado el tope de dobles.
  - Ejemplo (2027, diurno, lun–sáb, descansa el domingo): lun 12 h (8 + 4 dobles), mar 12 h (8 + 4 dobles), mié 11 h (8 + 1 doble + 2 triples), jue 9 h (8 + 1 triple), vie 8 h (8), sáb 8 h (solo caben 6 ordinarias de las 46: 6 + 1 triple + 1 que excede). Total: 46 ordinarias, 9 dobles, 5 triples (la última excede las 13 h: aviso fuerte). Hubo extra en 5 días (aviso). Con $500 diarios: $3,000 + $500 descanso + $1,125 dobles + $937.50 triples = **$5,562.50**.
  - La extra siempre se calcula por **semana de la empresa**, igual que el pago estimado.
  - Se guarda por día en `jornadas_diarias` (minutos ordinarios, dobles y triples). Al cerrar la semana los números ya son definitivos, sin un proceso extra.
  - Si un día se corrige, se recalculan ese día y los siguientes de la misma semana.
  - Toda esta lógica va en un solo servicio de funciones puras (p. ej. `classifyDay()` y `calculateWeek()`) que reciben registros y reglas y devuelven minutos, para probarla con casos fijos y ajustarla si la STPS publica reglas distintas.
- **Semana de la empresa:** el dueño elige **un solo** día de inicio de semana para su empresa: lo captura en el registro (la UI prellena lunes) y aplica desde ese día, sin semana corta; después lo cambia con el flujo programado. Ese corte se usa para todo: la captura del salario semanal, el pago estimado, el tope semanal de jornada y la división de extras dobles y triples, para todos los trabajadores. Si el dueño lo cambia, aplica hacia adelante: la semana en curso termina con el corte anterior y las semanas y resúmenes ya calculados no se recalculan.
  - **Entra en vigor en el siguiente inicio de semana** (la UI lo avisa con la fecha). Se guarda como historial con fecha de vigencia (`CompanyWeekStart`: empresa, día, `effectiveFrom`), porque al recalcular una semana pasada hay que saber qué corte tenía; un cambio programado que aún no entra en vigor se reemplaza. Va a la bitácora.
  - **Tramo de transición:** los días entre el fin de la semana en curso y el primer nuevo día de inicio (p. ej. de lunes a jueves: lunes, martes y miércoles sueltos) forman una **semana corta**. Sus límites semanales son **proporcionales** a sus días (tope de ordinarias, máximo de extra por semana y división de dobles/triples × días/7; p. ej. 46 h × 3/7 ≈ 19.7 h), para que el cambio no sirva para estirar una semana y evitar horas extra. Usa las `reglas_anuales` del año de su primer día, como cualquier semana. **Pago en el estimado** (decidido el 2026-12-09): la misma fórmula de cualquier semana (ordinario por día con registros; descanso = diario × días con registros ÷ 6), que ya es proporcional a lo trabajado: no lleva nada especial.
  - No confundir con el **cambio de año**: ahí la semana no se corta (sigue de 7 días); solo usa las reglas del año de su primer día.
  - La zona horaria y el giro, en cambio, aplican de inmediato (con bitácora): la zona solo cambia la hora local de las marcas nuevas, no las duraciones.
- **Salario (captura semanal):** el salario **no** se guarda en el trabajador. Al cierre de cada semana de la empresa, el dueño captura por trabajador un **salario diario ordinario (sin horas extra)** para esa semana, que calcula por fuera como siempre lo hace. Así funciona igual para salario fijo, variable (según lo trabajado o vendido) o mixto, sin que la app necesite saber el tipo de salario (no hay campo de tipo).
  - Un solo valor por trabajador y semana, en centavos (`salarios_semanales`). Etiqueta en la UI: "Salario diario ordinario (sin horas extra)", para que no se cuenten las extras dos veces.
  - Opcional y nunca bloquea: si no se captura, la semana muestra solo el desglose de horas.
  - Prellenado: siempre con el valor de la semana anterior de ese trabajador (vacío si es su primera semana); el dueño confirma o cambia. Opcional en la UI: "Usar el mismo para todos".
  - Modificar un salario ya capturado queda en la bitácora (valor anterior y nuevo).
- **Salarios y montos solo para el dueño (MVP):** el salario, el pago estimado y cualquier monto en dinero solo los ve el dueño. El trabajador ve sus horas (ordinarias, extras dobles y triples, descansos), nunca montos. Como el salario vive en su propia tabla, `jornadas_diarias` solo tiene horas y el trabajador puede consultarla sin riesgo; el trabajador nunca consulta `salarios_semanales`.
- **Pago estimado de la semana:** Jormenda solo calcula un **estimado bruto**; no maneja ISR, IMSS, deducciones, prestaciones ni salario mínimo.
  - El periodo del estimado es siempre la **semana de la empresa**. Quien paga quincenal consulta dos semanas.
  - Solo se calcula si la semana tiene salario capturado; si no, se muestran solo las horas. Se calcula al momento (no se guarda) con los `jornadas_diarias` de la semana y su salario:
    ```
    diario             = salario diario ordinario capturado para esa semana
    días con registros = jornadas_diarias con minutos_trabajados > 0, sin contar descanso_trabajado
    ordinario          = diario × días con registros
    descanso           = diario × min(días con registros ÷ dias_laborables_por_descanso (6), 1)
    extra              = minutos × (diario ÷ minutos máximos diarios del tipo real del día) × 2 (dobles) o × 3 (triples)
    descanso trabajado = 2 × diario (ese día no paga ordinario ni extra)
    prima dominical    = prima_dominical_porcentaje de reglas_anuales (25 %) × diario, por domingo trabajado
    total              = suma de todo, sin redondeos intermedios; un solo redondeo al final al centavo
    ```
  - **Días con registros** (para el ordinario y para la fracción del descanso): los `jornadas_diarias` de la semana con `minutos_trabajados > 0`, sin contar los de `descanso_trabajado` (se pagan aparte). Es el mismo criterio de `minutos_trabajados > 0` que usa el aviso "días seguidos sin descanso".
  - **Ordinario:** cada día con registros paga **un salario diario completo**, sin importar cuántas horas ordinarias tuvo. Así, la reducción de la jornada semanal no baja el salario: una semana legal completa paga lo mismo que antes.
  - No se calculan descuentos por días incompletos: se muestran como aviso (es política del patrón), igual que los días sin registro.
  - **Descanso** (art. 72 LFT): se paga en proporción a los días trabajados de la semana, `diario × min(días con registros ÷ 6, 1)`. Un día incompleto cuenta como día con registros; los días de descanso trabajado no cuentan en la fracción (se pagan aparte). La proporción ya cubre entradas y salidas a mitad de semana y las faltas, así que no se revisan `fecha_alta` ni `fecha_baja` aparte. El 6 (días laborables por semana con un descanso) es `dias_laborables_por_descanso` en `reglas_anuales`, no fijo en el código.
    - Casos de prueba: semana completa (6 días) → 1 descanso; entra el miércoles y trabaja 4 días → 4/6; sale el jueves tras trabajar 4 días → 4/6; falta 1 día → 5/6.
  - **Extra:** todos los minutos extra del día (por límite diario o por tope semanal) se pagan aparte, encima del salario del día. Como un día completo de cualquier tipo equivale a un salario diario, el minuto extra nocturno (÷ 420) vale más que el diurno (÷ 480). Multiplicadores en `reglas_anuales`.
  - **Día de descanso trabajado** (art. 73 LFT): además del salario del descanso, se pagan **2 salarios diarios adicionales** (total 3). Ese día **no** paga además el salario de "día con registros" ni extras: sus horas quedan fuera del acumulado semanal de ordinarias, dobles y triples, y se pagan aparte en su propia línea (más la prima dominical si es domingo).
    - **Pago fijo sin importar las horas** (decidido el 2026-12-09): aunque ese día trabaje más que su límite diario (p. ej. 12 h), se paga igual (2 salarios adicionales), sin horas extra. Jurisprudencia I.13o.T. J/6 (10a.), registro 2007014 (julio 2014): el tiempo extra no procede en días de descanso laborados, son "situaciones distintas con prestaciones diferentes". Si pasa su límite diario o las 12 h, **aviso** al dueño (sin pago). Sí cuenta para el aviso de días seguidos sin descanso.
  - **Prima dominical** (art. 71): si trabaja en domingo, sea o no su día de descanso, suma el porcentaje de `reglas_anuales` de su salario diario.
  - Los días sin registros no suman; el reporte los señala solo como aviso y se resuelven con el flujo de correcciones.
  - El reporte muestra cada concepto en su propia línea.
  - Leyenda del pago estimado (en pantalla y en el reporte PDF): "Estimado bruto e informativo. No incluye ISR, IMSS, deducciones, prestaciones (aguinaldo, vacaciones, prima vacacional, PTU), salario mínimo ni el pago adicional por días de descanso obligatorio (festivos). Si el trabajador laboró en alguno, calcúlalo aparte. El cálculo de la nómina es responsabilidad del patrón."
  - Ejemplos (2027, salario diario ordinario capturado de $500, descansa el domingo, semana de lunes a domingo; las primeras 9 h extra dobles):
    - **46 h exactas** (8 h de lunes a viernes + 6 h el sábado, todo diurno): 6 días × $500 + domingo $500 = **$3,500**. Sin extras.
    - **55 h con un día nocturno:** lun, mar, jue y vie 9 h diurnas (8 ordinarias + 1 extra cada uno); mié 18:00–04:00 sin descanso = 10 h nocturnas (7 ordinarias + 3 extra); sáb 9 h diurnas, pero el tope de 46 h solo deja 7 ordinarias (2 extra). Extra total = 9 h, justo en el tope de dobles (aviso). Hubo extra en 6 días: pasa el máximo de 4 (aviso).
      - Ordinario: 6 días × $500 = $3,000.
      - Dobles: 4 × 1 h diurna ($125 c/u) = $500; mié 3 h nocturnas = $428.57; sáb 2 h diurnas = $250 (el sábado queda $500 + $250 = $750). Total dobles = $1,178.57.
      - Descanso: $500. **Total = $4,678.57.**
    - **46 h + domingo de descanso trabajado** (8 h diurnas el domingo): las 8 h del domingo no cuentan para el tope semanal ni para extras.
      - Ordinario: 6 días × $500 = $3,000. Descanso: $500.
      - Descanso trabajado: 2 × $500 = $1,000. Prima dominical: 25 % × $500 = $125.
      - **Total = $4,625.**
    - **Semana sin salario capturado:** no hay estimado; se muestran solo las horas (ordinarias, dobles, triples, descansos) y el aviso de que falta capturar el salario.
- **Edad:** menores de 15 no se pueden dar de alta; de 15 a 17 se marcan como menores, con sus avisos (se calcula con la fecha de nacimiento).
  - **Menores de 16** (en la práctica, los de 15): límite diario de 6 h (art. 177), el más bajo entre ese y el de su tipo real. Los de 16 y 17 tienen los límites normales.
  - **Menores de 18:** las horas extra están prohibidas (art. 178). Si ocurren, se calculan igual (por límite diario o semanal), pero **todas se pagan triples desde la primera hora** en el estimado (art. 178: "doscientos por ciento más"), con aviso de que están prohibidas. También es aviso si trabajan en domingo (art. 178) o después de las 22:00 (arts. 175 y 176). Decidido el 2026-12-09.
  - **Después del MVP:** aviso de que la jornada de un menor de 16 debe ir en tramos de máximo 3 h con al menos 1 h de descanso entre ellos (art. 177). En el MVP solo se revisa el límite de 6 h.
- **Lactancia (decidido el 2026-12-12):** las pausas de lactancia cuentan como tiempo trabajado (art. 170, fr. IV). **No hay regla automática en el cálculo**: la trabajadora simplemente no las marca como descanso, y la UI lo indica con una leyenda ("Si tienes pausas de lactancia, no las marques como descanso: cuentan como tiempo trabajado."): al dueño, al capturar o ver una condición de lactancia (para que se lo diga), y al trabajador, como nota general en la ayuda del botón de descanso (el trabajador no ve su propia condición). La condición se sigue capturando: sirve para los avisos de embarazo y lactancia (hechos el 2026-12-15: ver "Avisos en tres niveles"). Si la marca como descanso, se corrige como cualquier marca.
- **Incidencias (decidido el 2026-12-18):** justifican **días sin marcas** (disposición Segunda, fr. VIII, de la STPS): vacaciones, incapacidad, permiso, falta justificada, comisión de trabajo, otro.
  - Las incidencias que afectan una marca (fallas técnicas, omisiones de marcación, corrección de inconsistencias) son **correcciones**: no se duplican en esta tabla. Se juntan solo en reportes y exportación.
  - Las registra **solo el dueño**, siempre. El trabajador las ve (sin las anuladas) y recibe una notificación en la app al registrarse o anularse una.
  - No hay "falta injustificada": un día sin marcas ni incidencia ya lo dice.
  - Un rango de fechas (máximo 366 días), dentro de la fecha de alta y la de baja del trabajador; **se permiten fechas futuras** (vacaciones programadas).
  - Sin encimarse con otra no anulada del mismo trabajador. No se editan: se **anulan** con motivo y se registran de nuevo. Todo va a la bitácora.
  - Si el periodo ya tiene marcas se permite (p. ej. una comisión), pero se avisa al dueño.
  - **No cambian horas ni el estimado:** solo marcan el día.
- **Jornada sin salida:** cierre automático tras un tiempo configurable, marcada "a revisar", sin calcular extras hasta confirmarse.
- **Correcciones** (decidido el 2026-12-10): el trabajador solicita (con motivo); el dueño aprueba o rechaza; si el dueño corrige directamente, el trabajador acepta o impugna.
  - Una corrección cambia la hora de una marca, **agrega la que falta** (olvidó marcar) o **agrega una jornada completa** que no se marcó (entrada y salida juntas; los descansos se agregan después como marcas sueltas). Una marca suelta que sobra no se anula.
  - **Anular una jornada** (decidido y hecho el 2026-12-18): se anula la jornada **completa** (entrada, sus descansos y su salida), nunca una marca suelta. Igual que las demás correcciones: el trabajador lo pide (dentro de los 15 días) y el dueño aprueba o rechaza, o el dueño lo aplica directo y el trabajador acepta o impugna (impugnar no la revive: sus marcas quedan "en desacuerdo"). Las marcas no se borran: quedan con `anulada_en` y dejan de contar para todo (cálculo, panel, secuencia, cierre automático); se siguen viendo en el historial y en los reportes como "anulada". No se puede deshacer: si se anuló por error, se agrega de nuevo como jornada completa.
  - La corrección del dueño (directa, o al aprobar con otra hora) **se aplica de inmediato**; el trabajador puede impugnarla y la marca queda "en desacuerdo" para siempre, con la hora corregida y la original a la vista.
  - Plazo para que el trabajador **pida** una corrección: 15 días contados desde el día de la jornada (disposición Sexta de la STPS; configurable en `correction_request_days`). El dueño no tiene plazo; impugnar tampoco.
- **Servicio vencido tras la gracia o prueba terminada** (se calcula): el dueño solo consulta y exporta; los trabajadores no pueden marcar. La prueba, además, pasa a **bloqueada** a los 30 días (solo su plan, activar la cuenta y lo legal). Nunca se borran datos.
- **Empresa suspendida** (`suspendida`, la pone el administrador a mano): no puede operar ni consultar hasta que la reactive (`companyAccess` la bloquea en el servidor).
- **Límite de lugares:** frena nuevas altas y reactivaciones de trabajadores, nunca los checks de los que ya están dados de alta. Solo cuentan trabajadores activos. En prueba, 10; con periodo, sus lugares + el bono de fundadora vigente, sin pasar de un periodo ya registrado con menos lugares que empieza después. El admin no puede registrar menos lugares que los trabajadores activos (409); para bajar, el dueño primero da de baja a los que sobran, y puede hacerlo aunque su servicio esté vencido (decidido el 2026-12-15).
- **Avisos en tres niveles:** generales, por giro (Transporte, General, Restaurantes/comercio, Trabajo del hogar) y por condición del trabajador. Cada aviso es una plantilla con datos reales y un umbral opcional. Avisos de jornada:
  - Diario: acercarse al límite ordinario del día (con el tipo proyectado).
  - Semanal: acercarse al tope semanal de ordinarias.
  - Horas extra: acercarse o pasar el tope de dobles del año, pasar dobles + triples permitidas (el aviso fuerte), pasar 4 h de extra en un día, 12 h en total en un día o 4 días con extra en la semana.
  - **Tolerancia de 15 min en los avisos de extra de un día (decidido el 2026-12-18):** un día con 15 min de extra o menos (p. ej. marcó la salida unos minutos tarde) no dispara los avisos de extra de menores, embarazo y lactancia, ni cuenta como "día con extra" para el aviso de más de 4 días. **Solo cambia el aviso:** esos minutos siguen contando en el cálculo, los topes semanales (y sus avisos), el pago estimado, el resumen y los reportes. Es el umbral de cada aviso (tabla `avisos`), no está en el código.
  - Menores: cualquier hora extra (prohibida), trabajar en domingo, trabajar después de las 22:00 y, si tiene menos de 16, pasar 6 h en el día.
  - Embarazo y lactancia (solo para el dueño; hechos el 2026-12-15): horas extra o trabajo después de las 22:00 con la condición vigente ese día (art. 166; el texto es condicional: "si pone en riesgo su salud…", porque la app no sabe si hay riesgo), y con lactancia en modalidad de jornada reducida, trabajar más que su límite diario menos una hora (art. 170, fr. IV). No se detectan los esfuerzos considerables (fr. I) ni el descanso pre y posnatal (no se guarda la fecha de parto): descartado el 2026-12-18.
  - "Trabajó en su día de descanso", con el costo adicional estimado si la semana tiene salario capturado (solo para el dueño).
  - "Días seguidos sin descanso" (solo para el dueño): el trabajador acumula `dias_seguidos_aviso` (7) o más días consecutivos con minutos trabajados (> 0), sin importar la semana ni el día de descanso configurado.
  - "Descanso trabajado frecuente" (solo para el dueño): trabaja su día de descanso `semanas_descanso_trabajado_aviso` (3, ajustable) semanas seguidas. Texto: el descanso semanal es un derecho irrenunciable (art. 69 LFT); trabajarlo debe ser voluntario y excepcional (art. 73).
  - Ninguno de estos avisos bloquea nada: solo se avisa y queda registrado.
  - Días incompletos: un día con registros pero con menos horas que su límite (con una tolerancia de 15 min, umbral del aviso) se paga completo en el estimado; se señala como aviso para que el patrón decida. Como los descansos de hasta 60 min ya cuentan como trabajados, sale cuando llegó tarde, se fue antes o la jornada fue discontinua.
  - **Día sin registro** (hecho el 2026-12-18; dueño y trabajador, con textos distintos): un día que ya terminó, sin marcas, con el trabajador dado de alta, que no es su día de descanso y sin incidencia. Al dueño le sugiere corregir o registrar una incidencia; al trabajador, solicitar una corrección (tiene 15 días). Se calcula al momento; sale en el resumen y en los reportes.
  - Horario base: al crear o editar un trabajador, si su horario base (`hora_entrada`, `hora_salida`, `dia_descanso`; solo si capturó el horario) excede el tope semanal del año, avisar al patrón. Ej.: "Con este horario (8 h × 6 días = 48 h), 2 h por semana serán extra en 2027." Como el trabajador tiene un solo horario por día, es solo una estimación. En diciembre también se avisa con el tope del año siguiente (decidido el 2026-12-18), porque baja el 1 de enero.

## Notificaciones (definido; se construye después)

- **Avisos ≠ notificaciones.** Los avisos ("te acercas al límite semanal") se calculan al momento y no se guardan. Las notificaciones son eventos guardados para leerse después.
- **Canales:**
  - Dueño, de su cuenta y su empresa (empresa aprobada o rechazada, servicio por vencer o vencido, prueba terminada o bloqueada, nuevas políticas): en la app **y** por correo.
  - Dueño, de sus trabajadores (corrección solicitada, impugnación, jornada sin cerrar, máximo de extra rebasado): **solo en la app**, para no saturar el correo.
  - Trabajador: **siempre solo en la app** (su correo es opcional y no está verificado).
- **Modelo:** tabla `notificaciones` (destinatario owner|worker + id, empresa, tipo, datos JSON para la plantilla del texto, fecha, leída_en). Un solo servicio crea la notificación y decide si también manda correo. Sin duplicados del mismo evento (p. ej. una "jornada sin cerrar" por jornada).
- **Entrega en el MVP:** la app consulta las no leídas al abrirse y cada cierto tiempo; push al celular (dueño y trabajador), después del MVP.
- **Nuevas versiones del aviso de privacidad o de los términos:** no es una notificación sino un paso obligatorio, con **dos reglas paralelas e independientes** (una no afecta a la otra):
  - **Dueño:** debe tener aceptadas las versiones vigentes de los **términos** y del **aviso de privacidad del dueño**.
  - **Trabajador:** debe tener aceptada la versión vigente del **aviso de privacidad del trabajador**.
  - Mientras tenga algo pendiente, el servidor le responde 403 en **todas** sus acciones (leer y editar; el trabajador tampoco puede marcar). Solo quedan libres el login, `me`, el logout, el endpoint para aceptar y la lectura del texto vigente. Decisión de producto: aceptar es un solo paso en el aviso, así que el bloqueo del trabajador no debería dejar días sin registro.
  - Se compara la versión aceptada con la vigente. El frontend se entera por dos caminos y muestra el mismo aviso que no deja avanzar: al entrar, `me` trae `pendingLegal`; a media sesión, cualquier petición responde 403 con el code `LEGAL_ACCEPTANCE_REQUIRED`. Un endpoint registra la aceptación (el dueño acepta el aviso y los términos de una vez). Al dueño también se le avisa por correo (fase de notificaciones).
  - **Construido (dic-2026; detalles en `backend/CLAUDE.md`, "Aceptación legal"):** versiones legales en memoria, recargadas cada 10 minutos (la vigente se calcula con `publishedAt <= ahora`); la sesión del dueño y la del trabajador traen las versiones que aceptaron; dos middlewares separados, `ownerLegalAccepted` y `workerLegalAccepted`, justo después de su `auth` en los routers de cada uno (nunca en `/api/auth` ni en `/api/legal`); todo lo legal en `/api/legal`: `GET /privacy-notice?audience=owner|worker` y `GET /terms` (públicos, también para los formularios de registro y activación), `POST /owner/accept` y `POST /worker/accept`. **Pendiente:** seed del aviso y los términos v1.0 (por ahora `pnpm seed` carga una versión `0.1-prueba` para desarrollo).

## Sesión (resumen; detalles en cada proyecto)

- Un solo JWT en cookie `httpOnly` (sin refresh token en el MVP). Duración por rol: administrador 2 h, dueño 12 h, trabajador 30 días.
- `token_version` en cada tabla de cuentas, incluido en el JWT, para cortar todas las sesiones de una cuenta (baja, restablecer acceso, cambio o recuperación de contraseña, empresa suspendida; rechazar no la incrementa: el dueño debe entrar a corregir y reenviar).
- Tres logins centralizados en `/api/auth`: `/api/auth/owner/...`, `/api/auth/worker/...` y `/api/auth/admin/...`. El JWT indica el tipo de cuenta para saber en qué tabla buscar.
- Migración futura a access + refresh token solo si el volumen lo justifica.
- **Futura app móvil:** usará la misma API de Express. En lugar de cookie, recibirá el token en el cuerpo del login, lo guardará en el almacenamiento seguro del teléfono y lo mandará como `Authorization: Bearer ...` (el middleware `auth` ya acepta ambas formas).

## Sin conexión

- MVP: PWA instalable + lectura sin conexión para el trabajador.
- Marcar sin conexión queda para después del MVP (mientras, correcciones con motivo "sin señal"), pero el endpoint de checks es idempotente desde el inicio.

## Infraestructura

- Monolito en un VPS Hostinger KVM 1 (1 vCPU, 4 GB RAM) compartido con otros sitios mientras sea MVP; VPS propio al pasar de ~5 clientes.
- Base de datos y usuario de PostgreSQL propios (solo en `127.0.0.1`), bloque de Nginx propio (SPA con la landing y los paneles, `/api` y `/files`), HTTPS. Express solo en `127.0.0.1`.
- La SPA se compila con `vite build` (local o GitHub Actions) y se suben solo los archivos estáticos.
- **Imágenes subidas (`/files/`):** van aparte de `/api` (son archivos estáticos: sin sesión ni rate limit) y en producción las sirve **Nginx directo del disco**, sin pasar por Express: `location /files/ { alias <UPLOADS_PATH>/; expires 30d; }`. En desarrollo las sirve Express (`express.static`) y el frontend las pide al backend con `VITE_UPLOADS_URL`.
- PM2 o Docker Compose para reinicio automático. Respaldo diario con `pg_dump` fuera del VPS.

## Privacidad y legal

- Pedir solo datos necesarios. Embarazo y lactancia son datos sensibles: solo los ve el dueño.
- El admin no ve por defecto datos personales ni salarios de trabajadores; accesos de soporte registrados.
- Respecto a los datos de los trabajadores, la plataforma es **encargada** del patrón (el patrón es el responsable).
- Guardar qué versión y en qué fecha aceptó cada usuario (llave a `avisos_privacidad` / `terminos`, no un texto suelto). Cada versión publicada es inmutable: para cambiar el texto se publica una versión nueva.
  - Dueño: aviso de privacidad (audiencia `owner`, Jormenda es responsable de sus datos) **y** términos y condiciones (su contrato con Jormenda).
  - Trabajador: solo aviso de privacidad (audiencia `worker`): el patrón es el responsable de sus datos y Jormenda el encargado; el aviso se muestra en nombre del patrón. No acepta términos.
  - Al registrarse o activar la cuenta siempre se acepta la versión vigente.
  - El texto se guarda completo en la base, en Markdown (el frontend lo muestra con `react-markdown`). Se escribe en archivos `.md` del repositorio y se carga por seed; no hay interfaz para editarlo. Una versión nueva es un archivo y una fila nuevos.

## Fuera del MVP

Para después del MVP (lista revisada el 2026-12-18; el registro público entró al MVP el 2026-12-30): pagos en línea (el periodo se crearía solo, con `origen = en_linea`, sin que el admin registre nada; al pagar, el frontend manda el total que le mostró al cliente y el backend lo recalcula: si no coincide —p. ej. se acabaron los lugares de fundadora— responde 409 «El precio cambió» con la cotización nueva, sin cobrar, y el frontend la muestra para confirmar otra vez; decidido el 2026-12-31), facturación, varios dueños por empresa (ver abajo), avisos por giro (con la NOM-087 para transporte), marcar sin conexión / registro alternativo (desfase del dispositivo, marcas pendientes de enviar, sesión caducada sin conexión), recordatorio de correcciones sin resolver (en el MVP solo el contador del menú), notificaciones push (para el dueño y el trabajador, decidido el 2026-12-18: el dueño recibe por correo solo las de su cuenta y su empresa, así que las de sus trabajadores también le sirven por push), prima dominical configurable por empresa (abajo), tramos de 3 h para menores de 16 (art. 177), panel de admin completo (con su resumen y cambiar el correo de un dueño), verificación en dos pasos del admin, refresh token, store compartido del rate limit (solo con varias instancias) y prerenderizar la landing (solo si hace falta SEO).

**Descartado por completo (decidido el 2026-12-18; no se construye):** un dueño con varias empresas; que el trabajador solicite una incidencia (solo la registra el dueño); días de descanso obligatorio (festivos, arts. 74 y 75: sus horas cuentan como un día normal y la leyenda del estimado aclara que no incluye su pago adicional); detectar esfuerzos considerables y el descanso pre y posnatal en embarazo y lactancia; exportación en JSON.

- **Varios dueños por empresa (decidido el 2026-12-14, para después):** hoy una empresa tiene un solo dueño. `Owner.isActive` ya existe y se respeta (hecho el 2026-12-14), pero nada lo cambia todavía (para cortarle el acceso se suspende la empresa). Al agregar varios:
  - `Company` → lista de dueños (`@HasMany`) y los endpoints para desactivar y reactivar. **Nunca se borra un dueño**: es autor en la bitácora, en correcciones y en salarios; se desactiva.
  - Rol del dueño (`principal` | `additional`). El principal invita (con su propia invitación; la tabla `Invitation` se borró el 2026-12-30 con el registro público) y desactiva o reactiva a los adicionales. El admin también puede hacerlo como soporte (el principal perdió acceso, pleito entre socios, cambiar quién es el principal), con motivo y bitácora.
  - Desactivar: `tokenVersion + 1` (cierra sus sesiones); `authOwner` y el login lo rechazan con 403 `ACCOUNT_DISABLED`, igual que al admin y al trabajador.
  - **Nunca se puede desactivar al último dueño activo** de una empresa.
  - Versión mínima posible: solo el admin desactiva (sin rol ni pantalla de gestión de dueños).
- **Prima dominical configurable por empresa:** en el MVP es fija en el mínimo de ley (25 %, `reglas_anuales`). Después, un porcentaje opcional por empresa que la reemplace, nunca por debajo del 25 % (si la empresa paga más, hoy el estimado le sale por debajo).

## Pendientes

- Explicar en la landing, los términos y las preguntas frecuentes para qué es una cuenta (una zona horaria, una semana y unos lugares) y cuándo conviene otra cuenta (sucursales en otra zona horaria), con sus limitaciones (ver «Una cuenta = una zona horaria…» en Reglas de negocio). Hecho en las preguntas de `/precios` y en `/preguntas` (2026-12-31); faltan los términos.

- Verificar y registrar el dominio .com.mx y la marca Jormenda en MARCia (IMPI).
- Disposiciones de la STPS: decidido el 2026-12-18. JSON no se hará (basta CSV); marcar sin conexión, después del MVP.
- **CURP del trabajador:** backend hecho el 2026-12-18, también en los reportes (PDF, Excel y CSV); frontend hecho (campo con máscara en el alta y la edición, esquema de zod igual al validador, en el detalle del trabajador y en su perfil). Falta: mencionarla en el aviso de privacidad del trabajador.
- **Incidencias:** backend hecho el 2026-12-18, también en `/summary` (cada día trae su `incident`), en los reportes (PDF, Excel y CSV) y quitando el aviso de "día sin registro". Frontend hecho: el dueño las registra y anula en el detalle del trabajador y el trabajador las ve en su Historial.
- **Avisos por giro (decidido el 2026-12-18): se quedan, pero se hacen después del MVP.** Se conservan el giro y el nivel `giro` de los avisos (el de transporte saldría de la NOM-087). La leyenda de si el registro electrónico es obligatorio para la empresa ya está hecha (2026-12-18): `recordObligation` en `GET /api/company/legal-warnings` (ver `backend/CLAUDE.md`).
- Aviso de privacidad y términos.
- Confirmar los precios por tramo y las condiciones de fundadoras (se ve al final, antes del lanzamiento) (cargados en el seed como propuesta; referencia de competencia: ~$50 MXN por persona al mes + IVA).
- Admin (después): cambiar el correo de un dueño que perdió acceso al suyo (con motivo y bitácora); resumen del panel.
- Darse de alta en el SAT antes de emitir la primera factura (consultar con un contador; persona física, posiblemente RESICO). Desde ese momento todos los cobros llevan IVA.
