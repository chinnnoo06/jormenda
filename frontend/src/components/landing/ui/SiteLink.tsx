import { Link, type LinkProps } from 'react-router';

/** Enlace del sitio. Con `target="_blank"` avisa a los lectores de pantalla. */
export function SiteLink({ href, target, children, ...props }: Omit<LinkProps, 'to'> & { href: string }) {
  const apart = target === '_blank';
  // Las descargas no son páginas: van en un enlace normal.
  if (/\.(xlsx|docx|ics)$/.test(href)) return <a href={href} download className={props.className}>{children}</a>;
  return (
    <Link to={href} {...props} {...(apart && { target, rel: 'noopener' })}>
      {children}
      {apart && !props['aria-label'] && <span className="sr-only"> (se abre en otra pestaña)</span>}
    </Link>
  );
}
