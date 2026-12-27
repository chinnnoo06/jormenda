// Variables de entorno del frontend (públicas: Vite las mete en el bundle). Solo aquí se lee import.meta.env.

// Archivos subidos que sirve Express (express.static en /files). En desarrollo, el backend directo; en producción, /files del mismo dominio (Nginx → Express).
export const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL;

// Id del build (lo pone vite.config.ts): cada build nuevo descarta la caché guardada para leer sin conexión.
export const BUILD_ID = import.meta.env.VITE_BUILD_ID;
