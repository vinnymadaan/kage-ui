import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

export type NavLink = { label: string; href: string };

export function SiteNav({ brand = 'KAGE', links = [], actionLabel = 'Start a project', actionHref = '#contact' }: {
  brand?: string; links?: NavLink[]; actionLabel?: string; actionHref?: string;
}) {
  const [open, setOpen] = useState(false);
  return <header className={`site-nav${open ? ' menu-open' : ''}`}><a className="brand" href="#top" aria-label={`${brand} home`}><span className="brand-mark" aria-hidden="true">影</span>{brand}</a>
    <nav aria-label="Main navigation"><ul>{links.map((link) => <li key={link.href}><a href={link.href} onClick={() => setOpen(false)}>{link.label}</a></li>)}</ul></nav>
    <a className="nav-action" href={actionHref}>{actionLabel}<span aria-hidden="true">↗</span></a>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen(!open)}><span /><span /></button>
    <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}><ul>{links.map((link) => <li key={link.href}><a href={link.href} onClick={() => setOpen(false)}>{link.label}<span aria-hidden="true">↗</span></a></li>)}</ul><a className="mobile-nav-action" href={actionHref} onClick={() => setOpen(false)}>{actionLabel} ↗</a></nav>
  </header>;
}

export function Hero({ eyebrow, title, description, primaryLabel, primaryHref = '#work', secondaryLabel, secondaryHref = '#about', children }: {
  eyebrow: string; title: ReactNode; description: string; primaryLabel: string; primaryHref?: string;
  secondaryLabel?: string; secondaryHref?: string; children?: ReactNode;
}) {
  return <section className="hero" id="top"><div className="hero-art" aria-hidden="true"><span className="moon" /><span className="horizon" /><span className="hero-kanji">忍</span></div>
    <div className="hero-copy"><p className="eyebrow"><span />{eyebrow}</p><h1>{title}</h1><p className="hero-description">{description}</p>
      <div className="hero-actions"><a className="button button-primary" href={primaryHref}>{primaryLabel}<span aria-hidden="true">↗</span></a>{secondaryLabel && <a className="button button-quiet" href={secondaryHref}>{secondaryLabel}<span aria-hidden="true">↓</span></a>}</div>{children}</div>
    <span className="hero-index" aria-hidden="true">01 / 04</span><span className="hero-side-note" aria-hidden="true">静かに、速く。</span>
  </section>;
}

export function SectionHeading({ index, eyebrow, title, children }: { index: string; eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><span className="section-index">{index}</span><div><p className="eyebrow"><span />{eyebrow}</p><h2>{title}</h2></div>{children && <p className="section-aside">{children}</p>}</div>;
}

export function Container({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`container ${className}`} {...props}>{children}</div>;
}

export function Grid({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`kage-grid ${className}`} {...props}>{children}</div>;
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.dataset.revealed = 'true'; observer.disconnect(); }
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}>{children}</div>;
}

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const move = (event: PointerEvent) => {
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      node.style.opacity = '1';
    };
    const leave = () => { node.style.opacity = '0'; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

export function ProjectCard({ number, title, category, description, href = '#contact', visual = 'teal' }: {
  number: string; title: string; category: string; description: string; href?: string; visual?: 'teal' | 'red' | 'violet';
}) {
  return <a className={`project-card project-${visual}`} href={href}><div className="project-visual"><span className="project-number">{number}</span><span className="project-symbol" aria-hidden="true">卍</span><span className="project-open" aria-hidden="true">↗</span></div>
    <div className="project-meta"><div><p className="project-category">{category}</p><h3>{title}</h3></div><p className="project-description">{description}</p></div></a>;
}

export function SiteFooter({ brand = 'KAGE', links = [], copyright = '© 2026 Kage UI. Built with intent.' }: { brand?: string; links?: NavLink[]; copyright?: string }) {
  return <footer className="site-footer" id="contact"><div className="footer-main"><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">影</span>{brand}</a><p>Make your presence<br /><em>impossible to ignore.</em></p><a className="footer-contact" href="mailto:hello@example.com">hello@example.com <span>↗</span></a></div>
    <div className="footer-bottom"><span>{copyright}</span><nav aria-label="Footer navigation">{links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}</nav><a href="#top">Back to top ↑</a></div></footer>;
}
