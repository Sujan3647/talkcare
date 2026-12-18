import Link from 'next/link';
import PageShell from '../../components/site/PageShell';
import PageHero from '../../components/site/PageHero';
import CtaBand from '../../components/site/CtaBand';
import { articles } from '../../lib/articles';
import { formatDate } from '../../lib/slots';

export const metadata = {
  title: 'Resources',
  description: 'Practical articles on anxiety, stress, relationships and wellbeing from the TalkCare team.',
};

export default function BlogPage() {
  const [featured, ...rest] = articles;
  return (
    <PageShell>
      <PageHero
        eyebrow="Resources"
        title="Ideas for"
        accent="hope and healing"
        subtitle="Gentle, practical reading on mental health, relationships and everyday wellbeing."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Resources' }]}
      />
      <section className="px-5 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1200px]">
          <Link href={`/blog/${featured.slug}`} className="group mb-8 grid overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg md:grid-cols-2">
            <div className="aspect-[16/10] overflow-hidden bg-[#F7FAFC] md:aspect-auto">
              <img src={featured.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <span className="mb-3 w-fit rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">{featured.category}</span>
              <h2 className="font-display text-3xl leading-tight transition group-hover:text-brand md:text-4xl">{featured.title}</h2>
              <p className="mt-3 text-muted">{featured.excerpt}</p>
              <p className="mt-5 text-sm text-muted">{formatDate(featured.date, { day: 'numeric', month: 'short', year: 'numeric' })} · {featured.readMinutes} min read</p>
            </div>
          </Link>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-[16/10] overflow-hidden bg-[#F7FAFC]">
                  <img src={a.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">{a.category}</span>
                  <h2 className="text-xl font-bold leading-snug transition group-hover:text-brand">{a.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{a.excerpt}</p>
                  <p className="mt-4 text-xs text-muted">{formatDate(a.date, { day: 'numeric', month: 'short', year: 'numeric' })} · {a.readMinutes} min read</p>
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
