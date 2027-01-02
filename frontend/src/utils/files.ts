import { UPLOADS_URL } from '@/config/env';

// Carpetas de uploads del backend.
type TUploadFolder = 'owners' | 'companies' | 'workers';

// La URL de un archivo del backend a partir de su ruta dentro de los uploads: «<VITE_UPLOADS_URL>/demo/jormenda-demo.mp4».
export const getFileUrl = (path: string) => `${UPLOADS_URL}/${path}`;

// La URL de una imagen subida: «<VITE_UPLOADS_URL>/owners/abc.webp». Sin archivo, undefined (se muestran las iniciales).
export const getUploadUrl = (folder: TUploadFolder, filename: string | null) => (filename ? getFileUrl(`${folder}/${filename}`) : undefined);
