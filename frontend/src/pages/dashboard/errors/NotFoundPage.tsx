import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// 404: la ruta `*` y el detalle de una entidad que no existe (`embedded`, dentro del panel).
export const NotFoundPage = ({ embedded = false }: { embedded?: boolean }) => (
  <ErrorScreen
    code="404"
    title="No encontramos esta página"
    description="Puede que el enlace esté mal escrito o que lo que buscas ya no exista."
    icon={HiOutlineMagnifyingGlass}
    steps={['Revisa que el enlace esté bien escrito.', 'Regresa a la pantalla anterior.', 'Si te lo mandaron por WhatsApp, pide que te lo reenvíen.']}
    embedded={embedded}
  />
);
