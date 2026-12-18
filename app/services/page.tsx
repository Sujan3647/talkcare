import Link from 'next/link';
import PageShell from '../../components/site/PageShell';
import PageHero from '../../components/site/PageHero';
import CtaBand from '../../components/site/CtaBand';
import { services, sessionModes } from '../../lib/services';

export const metadata = {
  title: 'Services',
  description: 'Counselling for anxiety, depression, relationships, family, career, teens, cyber harassment and more — online and in person.',
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our services"
        title="Support for"
        accent="whatever you're facing"
        subtitle="Explore the areas we work in. Not sure which one fits? Book a session anyway — your counsellor will help you figure it out."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      >
        <div className="flex flex-wrap justify-center gap-2">
          {sessionModes.map((m) => (
            <span key={m.id} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm ring-1 ring-gray-200">{m.name}</span>
          ))}
        </div>
      </PageHero>

      <section className="px-5 pb-16 md:pb-24">
        <div className="mx-auto grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-gray-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F7FAFC]">
                <img src={s.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand backdrop-blur">
                  {s.items.length} areas
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-ink transition group-hover:text-brand">{s.name}</h2>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition group-hover:translate-x-1"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title="Not sure where to begin?" text="Book a short intro call. We'll listen, answer your questions and suggest the right kind of support." href="/appointment?type=intro" label="Book an intro call" />
    </PageShell>
  );
}
