import { ModuleCarousel } from '@/components/landing/home/modules/ModuleCarousel';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { useModuleTabs } from '@/hooks/landing/useModuleTabs';
import { cn } from '@/utils/cn';
import { MODULE_TABS } from '@/utils/data/landing/modules';

export const Modules = () => {
  const { active, pill, bar, tabs, actions } = useModuleTabs({ count: MODULE_TABS.length });

  return (
    <section id="modulos" className="mt-24 flex flex-col gap-8 lg:mt-32">
      <Reveal className="mx-auto w-full max-w-[1700px] px-4 lg:px-8">
        <SectionTitle highlight="al reporte final">Del primer registro</SectionTitle>
      </Reveal>
      <div
        ref={bar}
        role="tablist"
        aria-label="Categorías de funcionalidades"
        onKeyDown={actions.onKeyDown}
        className="scrollbar-none relative mx-auto flex w-full max-w-[1700px] gap-2 overflow-x-auto px-4 lg:px-8"
      >
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-y-0 left-0 rounded-xl border border-main transition-[transform,width] duration-300 ease-landing-tab',
            !pill.w && 'opacity-0',
          )}
          style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
        />
        {MODULE_TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => actions.select(i)}
            className={cn(
              'z-10 flex h-10 shrink-0 cursor-pointer items-center rounded-xl px-4 text-sm leading-none font-medium whitespace-nowrap outline-none transition-colors duration-300 lg:text-base',
              i === active ? 'text-main' : 'text-secondary hover:text-main focus-visible:text-main',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {MODULE_TABS.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={i !== active}
          className={cn(i === active && 'animate-landing-overlay')}
        >
          <ModuleCarousel tab={t} />
        </div>
      ))}
    </section>
  );
};
