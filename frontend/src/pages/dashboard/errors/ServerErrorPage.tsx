import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// errorElement de la ruta raíz: una consulta falló (throwOnError) o una pantalla se rompió.
export const ServerErrorPage = () => (
  <ErrorScreen
    code="500"
    title="Algo falló de nuestro lado"
    description="No es tu culpa y tus marcas ya guardadas están a salvo."
    icon={HiOutlineExclamationTriangle}
    steps={['Espera un minuto e intenta de nuevo.', 'Si estabas capturando algo, revisa que se haya guardado.', 'Si sigue pasando, escríbenos por WhatsApp.']}
    retry
  />
);
