import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '../../../components/site/PageShell';
import PageHero from '../../../components/site/PageHero';
import CtaBand from '../../../components/site/CtaBand';
import { services, getService } from '../../../lib/services';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.name, description: s.short + ' ' + s.intro.slice(0, 120) };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <PageShell>
      <PageHero
        eyebrow="Our services"
        title={service.name}
        subtitle={service.short}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: service.name }]}
      >
        <Link href={`/appointment?service=${service.slug}`} className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark">
          Book a session
        </Link>
      </PageHero>

      {/* Intro */}
      <section className="px-5 pb-12 md:pb-20">
        <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
          <div>
            <h2 className="font-display text-3xl leading-tight md:text-4xl">How we can <em className="text-brand">help</em></h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-[#4A5568]">{service.intro}</p>
          </div>
          <div className="rounded-3xl bg-brand-light p-7">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-brand">This may help if you're</h3>
            <ul className="space-y-3">
              {service.helpsWith.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[0.97rem] text-ink">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C7A7B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><polyline points="20 6 9 17 4 12" /></svg>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Items */}
      <section className="bg-[#F7FAFA] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display mb-10 text-center text-3xl md:text-4xl">Areas we <em className="text-brand">focus on</em></h2>
          <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${service.items.length === 3 ? 'lg:grid-cols-3' : service.items.length >= 4 ? 'lg:grid-cols-4' : ''}`}>
            {service.items.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-3xl bg-white ring-1 ring-gray-100">
                <div className="aspect-[4/3] overflow-hidden bg-[#F7FAFC]">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{item.desc}</p>
                  <Link href={`/appointment?service=${service.slug}&concern=${encodeURIComponent(item.title)}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark">
                    Book for this
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl md:text-4xl">Other services</h2>
            <Link href="/services" className="shrink-0 text-sm font-semibold text-brand hover:text-brand-dark">View all →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group flex min-w-0 items-center gap-4 rounded-2xl p-3 ring-1 ring-gray-100 transition hover:bg-brand-light">
                <img src={s.image} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-ink group-hover:text-brand">{s.name}</h3>
                  <p className="truncate text-sm text-muted">{s.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
