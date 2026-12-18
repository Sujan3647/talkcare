import Link from 'next/link';

type Crumb = { label: string; href?: string };

export default function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-light via-white to-white pt-28 pb-12 md:pt-40 md:pb-20">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal/10 blur-3xl md:h-96 md:w-96" />
      <div aria-hidden className="pointer-events-none absolute top-40 -left-24 h-60 w-60 rounded-full bg-sun/20 blur-3xl" />
      <div className="relative mx-auto max-w-[1100px] px-5 text-center">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center justify-center gap-1.5 text-sm text-muted">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {c.href ? <Link href={c.href} className="hover:text-brand">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>}
        <h1 className="font-display mx-auto max-w-3xl text-[2.4rem] leading-[1.1] tracking-tight text-ink md:text-6xl">
          {title} {accent && <em className="text-brand">{accent}</em>}
        </h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
