import { UPLOADS_URL } from '@/config/env';

// Carpetas de uploads del backend.
type TUploadFolder = 'owners' | 'companies' | 'workers';

// La URL de una imagen subida: «<VITE_UPLOADS_URL>/owners/abc.webp». Sin archivo, undefined (se muestran las iniciales).
export const getUploadUrl = (folder: TUploadFolder, filename: string | null) => (filename ? `${UPLOADS_URL}/${folder}/${filename}` : undefined);
