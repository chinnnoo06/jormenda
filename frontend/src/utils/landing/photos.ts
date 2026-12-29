/** Cada foto está en varios anchos: `nombre-800.webp`, `nombre-1600.webp`… */
const FILES = import.meta.glob<string>('@/assets/media/landing/photos/*.webp', { eager: true, query: '?url', import: 'default' });

const SOURCES = Object.entries(FILES).reduce<Record<string, { width: number; url: string }[]>>((all, [path, url]) => {
  const match = /([\w-]+)-(\d+)\.webp$/.exec(path);
  if (!match) return all;
  const [, name, width] = match;
  (all[name] ??= []).push({ width: Number(width), url });
  all[name].sort((a, b) => a.width - b.width);
  return all;
}, {});

/** `src` y `srcSet` de una foto; el navegador baja solo el ancho que necesita. */
export const photoSources = (name: string) => {
  const list = SOURCES[name] ?? [];
  return { src: list.at(-1)?.url, srcSet: list.map(({ url, width }) => `${url} ${width}w`).join(', ') };
};
