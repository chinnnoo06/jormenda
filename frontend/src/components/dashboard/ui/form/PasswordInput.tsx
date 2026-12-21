import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2';
import { usePasswordVisibility } from '@/hooks/ui/usePasswordVisibility';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '../styles';
import { Input, type TInputProps } from './Input';

type TPasswordInputProps = Omit<TInputProps, 'type'>;

// Campo de contraseña con el botón del ojo para mostrarla u ocultarla. Lo usan todos los formularios.
export const PasswordInput = ({ className, ...props }: TPasswordInputProps) => {
  const { showPassword, handlePasswordVisibility, inputTypePassword } = usePasswordVisibility();

  return (
    <div className="relative">
      <Input {...props} type={inputTypePassword} className={cn('pr-12', className)} />
      <button
        type="button"
        onClick={handlePasswordVisibility}
        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        aria-pressed={showPassword}
        className={cn('absolute inset-y-0 right-4 flex cursor-pointer items-center text-secondary transition-colors duration-300 hover:text-main', FOCUS_RING)}
      >
        {showPassword ? <HiOutlineEyeSlash className="size-4 lg:size-4.5" aria-hidden /> : <HiOutlineEye className="size-4 lg:size-4.5" aria-hidden />}
      </button>
    </div>
  );
};
