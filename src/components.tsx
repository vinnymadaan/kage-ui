import { useEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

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

export function BentoGrid({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`bento-grid ${className}`} {...props}>{children}</div>;
}

export function BentoItem({ children, className = '', size = 'normal', ...props }: HTMLAttributes<HTMLDivElement> & { size?: 'normal' | 'wide' | 'tall' | 'large' }) {
  return <article className={`bento-item bento-${size} ${className}`} {...props}>{children}</article>;
}

export function FeatureCard({ icon, eyebrow, title, children, href, className = '' }: { icon?: ReactNode; eyebrow?: string; title: string; children: ReactNode; href?: string; className?: string }) {
  const content = <><span className="feature-icon" aria-hidden="true">{icon ?? '✳'}</span>{eyebrow && <span className="feature-eyebrow">{eyebrow}</span>}<h3>{title}</h3><p>{children}</p>{href && <span className="feature-arrow" aria-hidden="true">↗</span>}</>;
  return href ? <a className={`feature-card ${className}`} href={href}>{content}</a> : <article className={`feature-card ${className}`}>{content}</article>;
}

export function StatCard({ label, value, detail, trend }: { label: string; value: string; detail?: string; trend?: 'up' | 'down' | 'steady' }) {
  return <article className="stat-card"><span className="stat-label">{label}</span><strong>{value}</strong><span className={`stat-detail${trend ? ` trend-${trend}` : ''}`}>{trend === 'up' ? '↗ ' : trend === 'down' ? '↘ ' : ''}{detail}</span></article>;
}

export function QuoteCard({ quote, author, role, mark = '“' }: { quote: string; author: string; role: string; mark?: string }) {
  return <figure className="quote-card"><span className="quote-mark" aria-hidden="true">{mark}</span><blockquote>{quote}</blockquote><figcaption><strong>{author}</strong><span>{role}</span></figcaption></figure>;
}

export function PriceCard({ name, price, period = 'project', description, features, action = 'Choose this path', featured = false }: { name: string; price: string; period?: string; description: string; features: string[]; action?: string; featured?: boolean }) {
  return <article className={`price-card${featured ? ' price-featured' : ''}`}>{featured && <span className="price-ribbon">Recommended</span>}<p className="price-name">{name}</p><p className="price-value">{price}<span> / {period}</span></p><p className="price-description">{description}</p><ul>{features.map((item) => <li key={item}><span aria-hidden="true">✳</span>{item}</li>)}</ul><a className="button button-primary" href="#contact">{action}<span aria-hidden="true">↗</span></a></article>;
}

export function ArticleCard({ category, title, excerpt, date, href = '#work', readTime = '5 min read' }: { category: string; title: string; excerpt: string; date: string; href?: string; readTime?: string }) {
  return <a className="article-card" href={href}><div className="article-top"><span>{category}</span><span aria-hidden="true">↗</span></div><h3>{title}</h3><p>{excerpt}</p><div className="article-bottom"><time>{date}</time><span>{readTime}</span></div></a>;
}

export function SplitSection({ children, media, reverse = false, className = '' }: { children: ReactNode; media: ReactNode; reverse?: boolean; className?: string }) {
  return <section className={`split-section${reverse ? ' split-reverse' : ''} ${className}`}><div className="split-media">{media}</div><div className="split-content">{children}</div></section>;
}

export function ProgressMeter({ label, value, max = 100, tone = 'teal', showValue = true }: { label: string; value: number; max?: number; tone?: 'teal' | 'red' | 'gold'; showValue?: boolean }) {
  const safe = Math.max(0, Math.min(100, max > 0 ? (value / max) * 100 : 0));
  return <div className={`progress-meter meter-${tone}`} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)}><div className="meter-label"><span>{label}</span>{showValue && <span>{value} / {max}</span>}</div><span className="meter-track"><span style={{ width: `${safe}%` }} /></span></div>;
}

export function NinjaLoader({ label = 'Moving in silence', size = 'medium' }: { label?: string; size?: 'small' | 'medium' | 'large' }) {
  return <div className={`ninja-loader loader-${size}`} role="status"><span className="loader-ring"><span>忍</span></span><span className="loader-label">{label}<i aria-hidden="true">...</i></span></div>;
}

export function Skeleton({ width = '100%', height = 16, circle = false, className = '' }: { width?: string | number; height?: number; circle?: boolean; className?: string }) {
  return <span aria-hidden="true" className={`skeleton${circle ? ' skeleton-circle' : ''} ${className}`} style={{ width, height, borderRadius: circle ? '50%' : undefined }} />;
}

export function GameHUD({ children, level = 'MISSION 01', score = '008420', className = '' }: { children?: ReactNode; level?: string; score?: string; className?: string }) {
  return <section className={`game-hud ${className}`} aria-label="Game status"><div className="hud-top"><span className="hud-emblem" aria-hidden="true">忍</span><div><span className="hud-kicker">{level}</span><strong>SHADOW PATH</strong></div><div className="hud-score"><span>SCORE</span><strong>{score}</strong></div></div><div className="hud-body">{children ?? <><ProgressMeter label="Vitality" value={78} tone="red" /><ProgressMeter label="Ki energy" value={54} tone="teal" /></>}</div><div className="hud-bottom"><span><i />STEALTH ACTIVE</span><span>◈ 03 LIVES</span><span>◉ 02 SCROLLS</span></div></section>;
}

export function GameTile({ title, subtitle, icon = '⛩', state = 'ready', onClick }: { title: string; subtitle: string; icon?: ReactNode; state?: 'ready' | 'locked' | 'complete'; onClick?: () => void }) {
  return <button type="button" className={`game-tile tile-${state}`} onClick={onClick} disabled={state === 'locked'}><span className="tile-icon" aria-hidden="true">{icon}</span><span className="tile-copy"><strong>{title}</strong><small>{subtitle}</small></span><span className="tile-status">{state === 'locked' ? 'LOCKED' : state === 'complete' ? 'CLEARED' : 'ENTER ↗'}</span></button>;
}

export function CooldownSlot({ name, keyHint, progress = 0, icon = '✦' }: { name: string; keyHint: string; progress?: number; icon?: ReactNode }) {
  const complete = progress >= 100;
  return <div className={`cooldown-slot${complete ? ' cooldown-ready' : ''}`}><span className="cooldown-icon" aria-hidden="true">{icon}</span><span className="cooldown-shade" style={{ transform: `scaleY(${1 - Math.max(0, Math.min(100, progress)) / 100})` }} /><kbd>{keyHint}</kbd><span className="cooldown-name">{name}</span></div>;
}

export function KunaiIcon({ className = '', ...props }: React.SVGProps<SVGSVGElement>) {
  return <svg className={`kunai-icon ${className}`} viewBox="0 0 40 76" fill="none" aria-hidden="true" {...props}><path d="M20 2 7 28l13 9 13-9L20 2Z" fill="currentColor"/><path d="M20 8v28M7 28l13 9 13-9" stroke="rgba(255,255,255,.54)" strokeWidth="1.5"/><path d="M20 37v23" stroke="currentColor" strokeWidth="7"/><path d="M20 59c-8 0-12 5-12 9 0 4 5 6 12 6s12-2 12-6c0-4-4-9-12-9Z" stroke="currentColor" strokeWidth="4"/></svg>;
}

export function BlossomField({ count = 20, className = '' }: { count?: number; className?: string }) {
  const blossoms = useMemo(() => Array.from({ length: Math.max(0, Math.min(count, 60)) }, (_, index) => ({
    left: `${(index * 37 + 11) % 100}%`, delay: `${-((index * 13) % 18)}s`, duration: `${14 + ((index * 7) % 13)}s`, drift: `${((index * 17) % 160) - 80}px`, scale: 0.55 + ((index * 19) % 65) / 100,
  })), [count]);
  return <div className={`blossom-field ${className}`} aria-hidden="true">{blossoms.map((petal, index) => <span className="blossom" key={index} style={{ left: petal.left, animationDelay: petal.delay, animationDuration: petal.duration, '--drift-x': petal.drift, '--petal-scale': petal.scale } as React.CSSProperties} />)}</div>;
}

export function SwordSlashCursor({ enabled = true, density = 1 }: { enabled?: boolean; density?: number }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!enabled || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const node = element.current;
    if (!node) return;
    let frame = 0;
    let ready = false;
    let x = -120;
    let y = -120;
    let angle = 0;
    let targetX = x;
    let targetY = y;
    let targetAngle = 0;
    let lastActive = 0;
    let trailStrength = 0;
    const easing = 0.2 * Math.max(0.55, Math.min(1.3, density));
    const animate = () => {
      const now = performance.now();
      x += (targetX - x) * easing;
      y += (targetY - y) * easing;
      const angleDelta = ((targetAngle - angle + 540) % 360) - 180;
      angle += angleDelta * easing;
      const idleFor = now - lastActive;
      trailStrength = idleFor < 100 ? Math.min(0.72, trailStrength + 0.1) : Math.max(0, trailStrength - 0.075);
      node.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
      node.style.opacity = `${Math.min(1, trailStrength * 1.7)}`;
      node.style.setProperty('--trail-strength', `${trailStrength}`);
      if (idleFor < 340 || Math.hypot(targetX - x, targetY - y) > 0.5 || trailStrength > 0.01) frame = window.requestAnimationFrame(animate);
      else frame = 0;
    };
    const move = (event: PointerEvent) => {
      const now = performance.now();
      const dx = event.clientX - targetX;
      const dy = event.clientY - targetY;
      if (Math.hypot(dx, dy) > 1) targetAngle = Math.atan2(dy, dx) * (180 / Math.PI);
      targetX = event.clientX;
      targetY = event.clientY;
      lastActive = now;
      if (!ready) { x = targetX; y = targetY; angle = targetAngle; ready = true; }
      if (!frame) frame = window.requestAnimationFrame(animate);
    };
    const leave = () => { lastActive = performance.now() - 160; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); if (frame) window.cancelAnimationFrame(frame); };
  }, [enabled, density]);
  return <div className="sword-cursor" ref={element} aria-hidden="true"><svg viewBox="0 0 104 22" focusable="false"><path className="sword-cursor-glow" d="M18 11 90 5l12 6-12 6-72-5Z" /><path className="sword-cursor-edge" d="M20 11 90 6l10 5-10 5-70-5Z" /><path className="sword-cursor-guard" d="m16 5 3 6-3 6M19 11 6 8m13 3L6 14" /></svg></div>;
}

/** @deprecated Use SwordSlashCursor for the sword combat pointer trail. */
export function KunaiCursor(props: { enabled?: boolean; density?: number }) { return <SwordSlashCursor {...props} />; }

export function NinjaAtmosphere({ blossoms = 20, swordSlashes = true, className = '' }: { blossoms?: number; swordSlashes?: boolean; className?: string }) {
  return <><BlossomField count={blossoms} className={className} /><SwordSlashCursor enabled={swordSlashes} /></>;
}

export function Marquee({ children, repeat = 4, reverse = false, className = '' }: { children: ReactNode; repeat?: number; reverse?: boolean; className?: string }) {
  return <div className={`marquee${reverse ? ' marquee-reverse' : ''} ${className}`} aria-label={typeof children === 'string' ? children : undefined}><div className="marquee-track" aria-hidden="true">{Array.from({ length: Math.max(2, repeat) }, (_, index) => <span key={index}>{children}<i>✳</i></span>)}</div></div>;
}
