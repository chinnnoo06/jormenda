import { ServerCrash } from 'lucide-react';
import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// errorElement de la ruta raíz: algo falló de nuestro lado o una pantalla se rompió.
export const ServerErrorPage = () => (
  <ErrorScreen icon={<ServerCrash />} steps={["Espera un minuto e intenta de nuevo.", "Tus marcas ya guardadas no se pierden.", "Si sigue pasando, escríbenos por WhatsApp."]} code="500" title="Algo falló de nuestro lado">
    No es tu culpa y tus marcas están a salvo. Intenta de nuevo en un momento; si sigue pasando, escríbenos por WhatsApp.
  </ErrorScreen>
);
