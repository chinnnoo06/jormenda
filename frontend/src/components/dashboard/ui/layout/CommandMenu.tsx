import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import { HiOutlineArrowRight, HiOutlineComputerDesktop, HiOutlineMoon, HiOutlineSun, HiOutlineUser } from 'react-icons/hi2';
import { useTheme } from '@/hooks/useTheme';
import type { TNavGroup } from '@/types/dashboard/navigation';
import { Dialog } from '../modal/Dialog';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '../shadcn/command';
import { ScrollArea } from '../shadcn/scroll-area';

export type TCommandPerson = { name: string; detail: string; url: string; keywords?: string[] };

type TCommandMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nav: TNavGroup[];
  /** Enlaces que no están en la barra lateral (menú del perfil y de la empresa). */
  links?: { title: string; url: string }[];
  people?: TCommandPerson[];
  /** Cada vez que cambia lo escrito: para buscar a los trabajadores en el backend. */
  onSearchChange?: (value: string) => void;
};

// Estilos de cmdk (antes los ponía el CommandDialog de shadcn).
const COMMAND = '**:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-secondary **:[[cmdk-group]]:px-2 **:[[cmdk-input]]:h-12 **:[[cmdk-item]]:px-2 **:[[cmdk-item]]:py-2';

// Menú de comandos: ir a una sección, abrir a un trabajador o cambiar el tema.
export const CommandMenu = ({ open, onOpenChange, nav, links = [], people = [], onSearchChange }: TCommandMenuProps) => {
  const navigate = useNavigate();
  const { setTheme } = useTheme();

  const close = useCallback(() => {
    onOpenChange(false);
    onSearchChange?.('');
  }, [onOpenChange, onSearchChange]);

  const run = useCallback(
    (command: () => unknown) => {
      close();
      command();
    },
    [close],
  );

  return (
    <Dialog open={open} onClose={close} aria-label="Buscar una sección, un trabajador o cambiar el tema">
      <Command className={COMMAND}>
        <CommandInput placeholder="Escribe una sección o un nombre…" onValueChange={onSearchChange} />
        <CommandList>
          <ScrollArea type="hover" className="h-72 pr-1">
            <CommandEmpty>Sin resultados.</CommandEmpty>
            {nav.map((group) => (
              <CommandGroup key={group.title} heading={group.title}>
                {group.items.flatMap((item) => item.items?.map((sub) => ({ ...sub, title: `${item.title} › ${sub.title}` })) ?? [item]).map((item) => (
                  <CommandItem key={item.url} value={item.title} onSelect={() => run(() => navigate(item.url))}>
                    <HiOutlineArrowRight aria-hidden className="text-secondary" />
                    {item.title}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
            {links.length > 0 && (
              <CommandGroup heading="Más">
                {links.map((link) => (
                  <CommandItem key={link.url} value={link.title} onSelect={() => run(() => navigate(link.url))}>
                    <HiOutlineArrowRight aria-hidden className="text-secondary" />
                    {link.title}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {people.length > 0 && (
              <CommandGroup heading="Trabajadores">
                {people.map((person) => (
                  <CommandItem key={person.url} value={`${person.name} ${person.detail}`} keywords={person.keywords} onSelect={() => run(() => navigate(person.url))}>
                    <HiOutlineUser />
                    <span>{person.name}</span>
                    <span className="ml-auto truncate text-xs text-secondary">{person.detail}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            <CommandSeparator />
            <CommandGroup heading="Tema">
              <CommandItem onSelect={() => run(() => setTheme('light'))}>
                <HiOutlineSun /> <span>Claro</span>
              </CommandItem>
              <CommandItem onSelect={() => run(() => setTheme('dark'))}>
                <HiOutlineMoon /> <span>Oscuro</span>
              </CommandItem>
              <CommandItem onSelect={() => run(() => setTheme('system'))}>
                <HiOutlineComputerDesktop /> <span>Sistema</span>
              </CommandItem>
            </CommandGroup>
          </ScrollArea>
        </CommandList>
      </Command>
    </Dialog>
  );
};
