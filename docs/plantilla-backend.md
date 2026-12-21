# Plantilla de backend — API REST con Express + TypeScript + Sequelize

Base genérica para arrancar una API nueva con la misma arquitectura, versiones y reglas. Sirve como `CLAUDE.md` inicial del backend: copia este archivo, cambia los nombres de dominio y agrega las reglas de negocio del proyecto.

## Stack (versiones fijas: no cambiar sin preguntar)

| Paquete | Versión | Para qué |
|---|---|---|
| Node.js + **pnpm** | pnpm ^11 | Gestor de paquetes. Nunca npm ni yarn |
| `typescript` | **6.0.3** (exacta) | Compilación (`tsc`) |
| `express` | ^5.3 | Servidor HTTP (Express 5: los errores de funciones `async` llegan solos al manejador) |
| `sequelize` + `sequelize-typescript` | ^6.37 / ^2.1 | ORM con modelos como clases y decoradores |
| `pg` + `pg-hstore` | ^8.23 / ^2.3 | PostgreSQL |
| `reflect-metadata` | ^0.2 | Metadatos de los decoradores (primer import de `src/index.ts`) |
| `express-validator` | ^7.3 | Validación de body, params y query |
| `express-rate-limit` | ^8.7 | Límite de peticiones por IP |
| `cookie-parser`, `cors` | ^1.4 / ^2.8 | Cookie de sesión y CORS con lista blanca |
| `jsonwebtoken`, `bcrypt` | ^9.0 / ^6.0 | Sesión (JWT) y contraseñas |
| `multer` + `sharp` | ^2.5 / ^0.35 | Subida de imágenes y conversión a WebP |
| `nodemailer` | ^10.6 | Correos |
| `node-cron` | ^4.6 | Tareas programadas |
| `morgan`, `colors`, `dotenv` | — | Logs en desarrollo, colores en consola y `.env` |

Desarrollo: `@swc-node/register` + `@swc/core` (ejecutan TypeScript con decoradores sin compilar), `nodemon`, `cross-env`, `jest` 30 + `@swc/jest` y los `@types/*` de cada paquete.

- **Nunca** `ts-node` ni `tsx`: `tsx` no soporta `emitDecoratorMetadata`, que Sequelize necesita.
- CommonJS (`"type": "commonjs"`).

### `package.json` (scripts)

```json
{
  "type": "commonjs",
  "main": "dist/index.js",
  "scripts": {
    "dev": "cross-env NODE_ENV=development nodemon --watch src --watch .env --ext ts,json --ignore src/uploads --exec \"node -r @swc-node/register src/index.ts\"",
    "build": "tsc",
    "start": "cross-env NODE_ENV=production node dist/index.js",
    "seed": "node -r @swc-node/register src/seeds/seed.ts",
    "test": "jest"
  }
}
```

### `tsconfig.json`

```json
{
    "compilerOptions": {
        "outDir": "./dist",
        "rootDir": "./src",
        "lib": ["esnext"],
        "target": "ESNext",
        "moduleResolution": "NodeNext",
        "module": "NodeNext",
        "strict": false,
        "strictNullChecks": true,
        "sourceMap": true,
        "esModuleInterop": true,
        "skipLibCheck": true,
        "declaration": true,
        "experimentalDecorators": true,
        "emitDecoratorMetadata": true,
        "isolatedModules": true
    },
    "include": ["src/**/*.ts"],
    "exclude": ["src/**/*.test.ts"]
}
```

- `strict: false` con `strictNullChecks: true`: obliga a manejar `null`/`undefined` sin el resto del modo estricto. No activar `strict`.
- `experimentalDecorators` + `emitDecoratorMetadata`: obligatorios para `sequelize-typescript`.

### `.swcrc` (lo usan `pnpm dev`, el seed y Jest)

```json
{
    "jsc": {
        "parser": { "syntax": "typescript", "decorators": true },
        "transform": { "decoratorMetadata": true, "legacyDecorator": true },
        "target": "es2021"
    },
    "module": { "type": "commonjs" }
}
```

### `jest.config.js`

```js
/** @type {import('jest').Config} */
module.exports = {
    testEnvironment: 'node',
    roots: ['<rootDir>/src'],
    testMatch: ['**/*.test.ts'],
    transform: { '^.+\\.ts$': '@swc/jest' }
}
```

- Pruebas unitarias **solo de funciones puras** (cálculos, reglas de negocio), sin base de datos ni Express. Archivo junto a su servicio: `Calculo.service.test.ts`.
- `@swc/jest` no revisa tipos (eso lo hace `tsc`). Con TypeScript 6 cada archivo de prueba lleva `/// <reference types="jest" />` al inicio.

## Estructura de carpetas

```
src/
├── index.ts              import 'reflect-metadata' primero; levanta el servidor
├── server.ts             app de Express: middlewares globales, routers, errorHandler al final
├── config/               env.ts, db.ts, cors.ts, limiter.ts, nodemailer.ts
├── models/<dominio>/     clases de sequelize-typescript (se descubren por glob)
├── repositories/<dominio>/   única capa que toca los modelos
├── services/<dominio>/   lógica de negocio y transacciones
├── controllers/<dominio>/    leen req, llaman al service y responden
├── middleware/<dominio>/     validación, carga de recursos, auth
├── routes/<dominio>/     un router por recurso
├── types/
│   ├── <dominio>/        <entidad>.dtos.ts y <entidad>.types.ts
│   ├── enums/            <entidad>.enums.ts (common.enums.ts para los compartidos)
│   └── express/<dominio>/    Requests tipados (TRequestWith…)
├── emails/               plantillas y envíos de correo
├── jobs/                 tareas de node-cron (*.job.ts)
├── seeds/                seed de desarrollo
├── utils/                funciones sin estado (error.ts, jwt.ts, password.ts, date.ts, money.ts…)
└── uploads/              archivos subidos (no se sube al repo)
```

- **Por dominio, nunca archivos sueltos:** cada capa repite las mismas subcarpetas de dominio (p. ej. `user/`, `company/`, `billing/`). `auth`, `catalog` y lo transversal pueden ir en la raíz de cada capa.
- Dentro de un dominio, si una capa tiene **dos o más** archivos de una misma entidad o tipo de cuenta, van en su subcarpeta; con uno solo, se queda suelto.
- No crear carpetas ni archivos antes de que se necesiten.

## Idioma

- **Código en inglés:** modelos, tablas, columnas, variables, funciones, archivos, rutas, enums y tipos.
- **Todo lo que ve el usuario en español** (mensajes de error, de validación, correos y respuestas).
- **Pocos comentarios:** solo separadores de sección (`// --- Admin ---`) y explicaciones de algo no evidente (una carrera, un bloqueo, una consulta compleja). La documentación va en el `CLAUDE.md`.

## Variables de entorno

- Archivo `.env` (no se sube). **Todo acceso se centraliza en `src/config/env.ts`**; ningún otro archivo lee `process.env`.

```ts
import dotenv from "dotenv";
dotenv.config();

export const DATABASE_URL = process.env.DATABASE_URL!
export const SECRET_KEY = process.env.SECRET_KEY!
export const FRONTEND_URL = process.env.FRONTEND_URL!
export const PORT = process.env.PORT!
export const UPLOADS_PATH = process.env.UPLOADS_PATH || 'src/uploads'
export const IS_DEV = process.env.NODE_ENV === "development"
export const IS_PROD = process.env.NODE_ENV === "production"
```

- `config/db.ts` lanza error al arrancar si falta `DATABASE_URL` y carga los modelos por glob: `models/**/*.ts` en desarrollo y `models/**/*.js` en producción.
- En desarrollo `db.sync({ alter: true })`; antes de producción se pasa a migraciones.

## Arquitectura por capas

```
routes → middlewares (auth + validación + carga de recursos) → controller → service → repository → modelo
```

### Routes (`routes/<dominio>/<Recurso>.routes.ts`)

- Un router por recurso, montado en `server.ts` bajo `/api/<recurso>`. Se organizan **por recurso, no por rol**.
- Los middlewares comunes a todo el router van en `router.use(...)` (auth, permisos generales), no repetidos en cada ruta.
- Las rutas de listados y rutas fijas (`/today`, `/summary`) van **antes** que las rutas con parámetro (`/:id`).
- Orden de los middlewares en cada ruta:
  1. Permisos de la ruta (p. ej. "puede escribir").
  2. Validadores: `validate…Param` → `validate…QueryParams` / `validate…Input`.
  3. `handleInputErrors`.
  4. `validate…Exists` (carga el recurso de la URL y revisa que pertenezca al usuario).
  5. Controller.

```ts
const router: Router = Router()

router.use(authUser)

router.get('/', validateGetItemsQueryParams, handleInputErrors, ItemController.getItems)

router.patch('/:itemId',
    canWrite,
    validateItemIdParam,
    validateUpdateItemInput,
    handleInputErrors,
    validateItemExists,
    ItemController.updateItem
)

export default router
```

### Controllers (`controllers/<dominio>/<Entidad>.controller.ts`)

- Clases con **métodos estáticos**. Leen de `req`, llaman a **un** método del service y arman la respuesta. Sin lógica de negocio ni acceso a la base.
- Todo dentro de `try/catch` con `next(error)`.
- Respuesta de éxito: `{ status: "success", message }` o `{ status: "success", ...data }`.
- **Los endpoints de creación no devuelven la entidad creada**, solo un mensaje y el dato mínimo que haga falta (p. ej. un token).
- Nunca se pasa `req.body` directo al service: se pasan los campos.

```ts
export class ItemController {

    static updateItem = async (req: TRequestWithItem<TItemParams, {}, TUpdateItemDto>, res: Response, next: NextFunction) => {
        try {
            await ItemService.updateItem(req.item, req.body.name, req.body.price)
            return res.status(200).json({ status: "success", message: "Datos actualizados" })
        } catch (error) {
            next(error)
        }
    }
}
```

### Services (`services/<dominio>/<Entidad>.service.ts`)

- Clases con métodos estáticos y **toda la lógica de negocio**. Lanzan `HttpError`.
- Manejan las transacciones con `commit` / `rollback` explícitos:

```ts
const t = await db.transaction()
try {
    // ...
    await t.commit()
} catch (error) {
    await t.rollback()
    if (error instanceof UniqueConstraintError) throw new HttpError(409, "Ya existe")
    throw error
}
```

- Las funciones de apoyo que solo usa su clase llevan **`private static`**. Si otra clase la necesita, se le quita el `private`.
- Si algo falla después de subir un archivo, el service borra el archivo subido.
- **Lógica pura aparte:** los cálculos (fechas, montos, reglas) van en services sin base de datos ni Express, fáciles de probar con Jest.
- Dentro de una clase con métodos de varios roles, se agrupan por secciones (`// --- Admin ---`, `// --- Cliente ---`).

### Repositories (`repositories/<dominio>/<Entidad>.repository.ts`)

- Clases con métodos estáticos. **Única capa que toca los modelos.** Aceptan `transaction` opcional.
- Reciben filtros simples (`cursor`, `status`, `now`) y arman ellos el `where` con `Op`; el service nunca construye condiciones de Sequelize.
- Nombres:
  - `get<Algo>Query`: datos que **se devuelven al cliente**. Siempre con su tipo `T<Algo>Query` y `get({ plain: true })`, para que TypeScript solo ofrezca los campos que trae la consulta.
  - `find…`, `count…`, `create`, `update…`, `…ForUpdate`: consultas internas (validar, revisar duplicados, bloquear, cargar la entidad).
- **Modificar una entidad que ya tienes:** cambia sus campos y `entity.save({ transaction })` en el service. No hace falta un `update…` en el repo.
- El repo solo tiene `update…` cuando es **condicional** contra carreras (`WHERE status = 'pending'`, devuelve las filas afectadas: 0 → 409), **masivo**, o cuando no tienes la entidad.
- **Bloqueos** (`lock: transaction.LOCK.UPDATE`, métodos `…ForUpdate`): solo para proteger una regla que cuenta o revisa algo antes de insertar (límites, usar un token una sola vez). Para cambios de estado basta un `UPDATE` condicional.
- **Cuál usar:**
  - Cambiar de estado solo si sigue en el esperado → `UPDATE` condicional + filas afectadas.
  - Necesitas el valor actual (para la bitácora o para calcular sobre él) → `entity.reload({ transaction, lock })` dentro de una transacción.
  - Solo reemplazar campos, sin carrera → asignar + `save()`.
- Columnas: lista blanca `attributes: [...]` en lo que va al cliente y **siempre** en tablas de cuentas (para que una columna sensible nueva no se filtre); `exclude` solo para quitar llaves foráneas o `updatedAt` en consultas internas.
- Sin N+1: varias filas → una consulta con `where: { id: ids }` y un `Map`, nunca una consulta por fila.

```ts
export class ItemRepository {

    static async findById(id: Item['id']) {
        return Item.findByPk(id)
    }

    static async findByIdForUpdate(id: Item['id'], transaction: Transaction) {
        return Item.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE })
    }

    static async getItemQuery(id: Item['id']) {
        const item = await Item.findByPk(id, { attributes: ['id', 'name', 'price'] })
        return item?.get({ plain: true }) as TItemQuery | undefined
    }
}
```

### Models (`models/<dominio>/<Entidad>.ts`)

```ts
@Table({ tableName: 'Item' })
class Item extends Model<InferAttributes<Item>, InferCreationAttributes<Item, { omit: 'category' }>> {
    @Column({ primaryKey: true, autoIncrement: true, type: DataType.INTEGER })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({ type: DataType.STRING(120) })
    declare name: string

    @ForeignKey(() => Category)
    @AllowNull(false)
    @Column({ type: DataType.INTEGER })
    declare categoryId: number

    @BelongsTo(() => Category, { foreignKey: 'categoryId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare category?: NonAttribute<Category>
}
export default Item
```

- `tableName` en singular y PascalCase. `id` siempre explícito como `CreationOptional<number>`.
- **Siempre un `DataType` explícito** en `@Column`. Restricciones con decoradores (`@AllowNull`, `@Unique`, `@Default`, `@Index`, `@ForeignKey`).
- `CreationOptional<...>` en toda columna con valor por defecto o que acepte `null`.
- Relaciones con `NonAttribute<...>` y listadas en el `omit` de `InferCreationAttributes`.
- `@BelongsTo` siempre con `foreignKey`, `onDelete` y `onUpdate: 'CASCADE'`. `onDelete: 'RESTRICT'` en catálogos y registros que no deben desaparecer; `'CASCADE'` en datos que solo existen por su padre (tokens).
- Dos relaciones al mismo modelo: `foreignKey` + `as` en cada una.
- **Enums** en `types/enums/<entidad>.enums.ts`, usados como `DataType.ENUM(...Object.values(MiEnum))`. Un ENUM único va como índice en `@Table({ indexes: [{ fields: [...], unique: true }] })`, nunca con `@Unique` (Sequelize genera SQL inválido al hacer `alter`).
- **ENUM o STRING:** `DataType.ENUM` solo para listas fijas que nunca cambian (la base rechaza cualquier otro valor). Si la lista puede crecer o cambiar (zonas horarias, tipos de bitácora, llaves de configuración), `STRING` + enum de TypeScript, con `@IsIn([Object.values(MiEnum)])` cuando haya que restringir el valor: en PostgreSQL quitar o renombrar un valor de un ENUM obliga a recrear el tipo. `@IsIn` es validación de Sequelize (corre en `create` y `save`, no en `update` masivo ni en SQL directo), así que el valor también se valida con express-validator en la ruta.
- **Dinero en centavos** (`INTEGER`, sufijo `Cents`) y **duraciones en minutos** (`INTEGER`, sufijo `Minutes`). Nunca `FLOAT` ni `DECIMAL`.
- Fechas: instantes como `DATE` (timestamptz, en UTC); días sin hora como `DATEONLY`; horas del día como `TIME`.
- **IDs públicos:** en recursos que viajan en la URL, un `publicId` UUID (`@Unique`); el `id` numérico nunca se expone salvo en paneles internos.

### Índices

- Una columna: `@Index`. Compuestos (únicos o no): en `@Table({ indexes: [...] })`.
- `@Unique`, los únicos compuestos y la llave primaria ya crean índice: no duplicarlos.
- PostgreSQL **no** indexa llaves foráneas solas: toda FK usada en un `WHERE` necesita índice (propio o como primera columna de un compuesto).
- Un compuesto `(a, b)` sirve también para filtrar por `a`. No sobreindexar.
- Documentar en el `CLAUDE.md` una tabla con cada índice y la consulta que lo usa.

## Middlewares

Arrow functions con todo el cuerpo en `try/catch` y `next(error)`. Van por **entidad** (`middleware/<dominio>/<entidad>.ts`), no por rol.

### Validación: un validador por fuente (regla importante)

**Nunca** un mismo middleware valida varias fuentes. Cada fuente tiene el suyo:

| Fuente | Nombre | Ejemplo |
|---|---|---|
| `req.body` | `validate<Acción>Input` | `validateCreateItemInput` |
| `req.params` | `validate<Recurso>IdParam` / `validate<Campo>Param` | `validateItemIdParam` |
| `req.query` | `validate<Acción>QueryParams` | `validateGetItemsQueryParams` |

- Cada validador ejecuta cada campo con `await body(...).run(req)` (o `param`, `query`) y al final `next()`. **`handleInputErrors`** junta los errores y responde 400 `{ errors: [...] }` (y borra archivos subidos si hay).
- Si dos rutas validan los mismos campos, se extrae una función de campos compartida (`validateItemFields(req, prefix?)`) que usan los dos validadores.
- **Toda** validación lleva `.withMessage(...)` en español. Nunca el mensaje por defecto.
- Orden en cada campo:
  1. Sanitizadores de entrada (`trim()`).
  2. `notEmpty()` primero (u `optional()`).
  3. Longitud (`isLength`).
  4. Formato (`isEmail`, `isInt`, `isDate`, `isIn`, `matches`…).
  5. Sanitizadores de salida (`toLowerCase()`).
- `.bail()` después de cada validación que deje sin sentido las siguientes (un solo error por campo).

```ts
export const validateCreateItemInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('name').trim()
        .notEmpty().withMessage('El nombre es obligatorio').bail()
        .isLength({ max: 120 }).withMessage('Máximo 120 caracteres')
        .run(req)
    await body('price').trim()
        .notEmpty().withMessage('El precio es obligatorio').bail()
        .matches(/^\d+(\.\d{1,2})?$/).withMessage('Escribe el precio con máximo 2 decimales')
        .run(req)
    next()
}

export const validateItemIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param('itemId').isUUID(4).withMessage('El ID no es válido').run(req)
    next()
}
```

### Carga de recursos (`validate…Exists`)

- **Toda ruta con un recurso en la URL lleva su `validate…Exists`**, después de `handleInputErrors`: busca por `publicId` **y** por el dueño de la sesión (p. ej. `organizationId`), responde 404 si no existe o no es suyo, y deja la **entidad completa** en `req` (`req.item`).
- El service recibe la entidad o su `id` interno, nunca el parámetro de la URL.
- Las propiedades nuevas de `req` se declaran con `declare global { namespace Express { interface Request { item?: Item } } }` en el archivo del middleware, y los controllers usan un Request tipado de `types/express/<dominio>/`:

```ts
export interface TRequestWithItem<P = {}, ResB = unknown, ReqB = unknown, Q = {}> extends Request<P, ResB, ReqB, Q> {
    item: Item
}
```

- **Qué se guarda en `req`:** las **sesiones** (`req.user`) son consultas ligeras con solo los campos de sesión (tipo `…SessionQuery`); las **entidades** que cargan los middlewares son siempre la instancia completa del modelo (sin `attributes`), para que el service la modifique sin otra consulta.

### Auth y sesión

- Un JWT en cookie `httpOnly` (`Secure` en producción, `SameSite=Lax`); `maxAge` de la cookie = `expiresIn` del JWT (en `res.cookie` va en milisegundos). Sin refresh token salvo que el volumen lo justifique.
- El middleware lee el token de la cookie y, si no hay, de `Authorization: Bearer` (para una futura app móvil).
- **Un middleware por tipo de cuenta** (`authAdmin`, `authUser`…), cada uno con su tabla: busca la cuenta con una consulta ligera, revisa `tokenVersion` y que esté activa, y deja `req.<cuenta>`.
- `tokenVersion` en cada tabla de cuentas, incluido en el JWT: incrementarlo cierra todas las sesiones (cambio de contraseña, baja, suspensión).
- Login, registro y enlaces que se abren sin sesión van en `/api/auth`; lo que se hace con sesión va en el router de la cuenta.
- Tokens de un solo uso (verificar correo, recuperar contraseña): tabla por tipo de cuenta, solo se guarda el **hash**, con `expiresAt`, `usedAt` y `revokedAt` (generar uno nuevo revoca los anteriores del mismo tipo). Un enlace que abre un formulario tiene su `POST …/check`.
- Mensaje de login genérico ("Correo o contraseña incorrectos"); "olvidé mi contraseña" responde igual exista o no el correo.

## Errores (`utils/error.ts` + `middleware/error.ts`)

```ts
export class HttpError extends Error {
    statusCode: number
    code?: ErrorCode
    constructor(statusCode: number, message: string, code?: ErrorCode) {
        super(message)
        this.statusCode = statusCode
        this.code = code
    }
}
```

- Debajo del controller se lanza `new HttpError(status, mensaje, code?)`. El `errorHandler` global (registrado **al final** en `server.ts`):
  - borra los archivos subidos de la petición;
  - `MulterError` → 400 con mensaje en español;
  - `HttpError` → `{ status: "error", message }` + `code` si lo trae;
  - cualquier otro → `console.error` y 500 "Error interno del servidor".
- **`code` (enum `ErrorCode`) solo en errores de acceso**, cuando el frontend tiene que cambiar de pantalla (cuenta desactivada, suscripción vencida, aceptación legal pendiente…). Validación y negocio normal: solo mensaje.
- 400 = datos inválidos · 401 = sin sesión o sesión inválida · 403 = identificado sin permiso · 404 = no existe o no es suyo · 409 = conflicto o alguien se adelantó · 429 = rate limit · 500 = inesperado.
- Los errores de validación de `handleInputErrors` usan la forma `{ errors: [{ msg, path… }] }`.

## Convenciones transversales

- **Multiempresa / aislamiento:** todo cuelga del dueño de la sesión (p. ej. `organizationId`) y **toda** consulta filtra por él. Nunca sale de la URL.
- **Paginación por cursor:** traer `limit + 1`, responder `{ items, hasMore, nextCursor, totalCount? }`. Los listados siempre acotados por cursor o rango de fechas.
- **Idempotencia:** repetir la misma petición nunca cambia el resultado. Acciones sí/no sin bitácora → 200 "ya estaba así"; cambios de estado con datos o bitácora → 409.
- **Bitácora** (si el proyecto la lleva): solo inserción, en la **misma transacción** que el cambio, con valor anterior y nuevo solo de los campos que cambiaron, autor (`actorType` + `actorId`) y motivo.
- **Registros inmutables** donde aplique: las correcciones crean filas nuevas; nada se borra.
- **Reglas como datos:** cifras de negocio y configuración en tablas (cargadas por seed), no en el código. Lo que se lee en cada petición se cachea en memoria y se recarga cada 10 minutos (se guarda la promesa para que varias peticiones esperen la misma consulta).
- **Dinero:** el cliente lo manda como texto (`"1234.56"`) y el backend lo convierte a centavos sin pasar por `float`. Un solo helper de redondeo, aplicado una vez al final de cada cálculo.
- **Fechas:** el servidor corre en UTC; los instantes se guardan en UTC y "hoy" se calcula en la zona horaria del usuario o la organización.
- **Tipos:** `types/<dominio>/<entidad>.dtos.ts` (solo lo que manda el cliente: `T<Acción>Dto`, `T<Recurso>Params`, `T<Acción>QueryParams`) y `<entidad>.types.ts` (formas internas, resultados `…Query`, respuestas). Los tipos de services, controllers y repositories van siempre en `types/`, aunque los use un solo archivo. Prefijo `T`.
- **Nombres:** el controller y el service dicen **qué hacen**, no quién los llama (`approveOrder`, no `adminApproveOrder`). Sufijo `ForAdmin` / `ForUser` solo cuando la **misma lectura** existe para varios actores con distinta forma (`getOrderForAdmin` / `getOrderForUser`), y el mismo sufijo en controller, service, repo y tipo.
- **Rutas:** singular = la cuenta de quien tiene la sesión (`/api/user`); plural = lo que gestiona (`/api/users`).
- **Archivos:** multer + sharp (`convertToWebP`): se revisa que sea una imagen real con `sharp().metadata()` (el mimetype se puede falsificar). Si la transacción falla se borra el archivo nuevo; al reemplazar, se borra el anterior.

## Rate limit (`config/limiter.ts`)

Todos responden 429 `{ message, code: 'RATE_LIMIT_EXCEEDED' }`, con límites más altos en desarrollo:

| Limiter | Dónde | Producción |
|---|---|---|
| `generalLimiter` | toda la API (`server.use('/api', …)`) | 300 / min |
| `loginLimiter` | logins | 20 / 15 min, solo fallidas (`skipSuccessfulRequests`) |
| `accountLimiter` | registro, recuperar contraseña, enlaces con token | 10 / 15 min |

- Detrás de Nginx: `server.set('trust proxy', 'loopback')` para que `req.ip` sea la del visitante. Sin eso todos comparten la IP del proxy.
- Store en memoria: una sola instancia del proceso (PM2 modo fork).

## `server.ts` (orden)

1. `trust proxy`, `cookieParser()`.
2. `connectDB()` y los jobs (cada uno con su función `schedule…`, `noOverlap: true` y su propio `try/catch`).
3. `express.json()`, `cors(corsOptions)` (lista blanca de un solo origen, `FRONTEND_URL`, `credentials: true`), `morgan('dev')` solo en desarrollo.
4. Archivos estáticos de `uploads`.
5. `generalLimiter` y los routers bajo `/api/...`.
6. `errorHandler` al final.

## Despliegue

- Express escucha solo en `127.0.0.1`; Nginx es la única puerta (HTTPS) y manda `/api/...` a Express y el resto al frontend, en el **mismo dominio** (la cookie se comparte).
- PostgreSQL solo en `127.0.0.1`. Firewall: SSH y 80/443.
- PM2 (o Docker Compose) para reinicio automático. Respaldo diario con `pg_dump` fuera del servidor.

## Reglas para trabajar con Claude

- No cambiar versiones de dependencias, activar `strict`, agregar orígenes de CORS ni frameworks sin preguntar. Preguntar antes de pasar a migraciones.
- No leer ni imprimir el `.env`. No tocar la base directo: los seeds los corre el usuario.
- Después de cada cambio: `pnpm exec tsc --noEmit -p .` y, si hay lógica pura, `pnpm test`. Actualizar el `CLAUDE.md` con lo decidido.
