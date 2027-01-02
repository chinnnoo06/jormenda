import { HiOutlineArrowDownTray, HiOutlineCheck } from 'react-icons/hi2';
import { useInstallApp } from '@/hooks/dashboard/useInstallApp';
import { ActionButton } from '../ui/buttons/ActionButton';
import { Notice } from '../ui/feedback/Notice';

const BENEFITS = ['Un ícono en tu pantalla de inicio o en tu escritorio', 'Se abre en su propia ventana, sin las barras del navegador', 'La misma cuenta y los mismos datos: no tienes que registrarte otra vez'];

// Instalar Jormenda como app (PWA). Lo comparten los tres paneles.
export const InstallAppPanel = () => {
  const { status, handleInstall, loading } = useInstallApp();

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-2">
        {BENEFITS.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2 text-xs text-main lg:text-sm">
            <HiOutlineCheck className="mt-px size-4 shrink-0 text-success lg:size-4.5" aria-hidden />
            {benefit}
          </li>
        ))}
      </ul>
      {status === 'available' && (
        <ActionButton onClick={handleInstall} loading={loading} className="self-start">
          <HiOutlineArrowDownTray aria-hidden />
          Instalar Jormenda
        </ActionButton>
      )}
      {status === 'standalone' && (
        <Notice tone="active" title="Ya estás usando la app">
          Jormenda está instalada en este dispositivo y la abriste como app.
        </Notice>
      )}
      {status === 'installed' && (
        <Notice tone="active" title="Jormenda quedó instalada">
          Ábrela desde su ícono en tu pantalla de inicio o en tu escritorio.
        </Notice>
      )}
      {status === 'ios' && (
        <Notice tone="neutral" title="Instálala desde Safari">
          Toca el botón Compartir y elige «Agregar a inicio». Si estás en otro navegador, abre Jormenda primero en Safari.
        </Notice>
      )}
      {status === 'unavailable' && (
        <Notice tone="neutral" title="Tu navegador no la ofrece desde aquí">
          Si ya la instalaste, ábrela desde su ícono. Si no, abre Jormenda en Chrome o Edge y usa «Instalar» en la barra de direcciones o en el menú del navegador.
        </Notice>
      )}
    </div>
  );
};
