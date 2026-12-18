import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '../../../components/site/PageShell';
import CtaBand from '../../../components/site/CtaBand';
import { articles, getArticle } from '../../../lib/articles';
import { formatDate } from '../../../lib/slots';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <PageShell>
      <article className="px-5 pt-28 pb-12 md:pt-40">
        <div className="mx-auto max-w-[760px]">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
            <Link href="/blog" className="hover:text-brand">← All resources</Link>
          </nav>
          <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">{article.category}</span>
          <h1 className="font-display mt-4 text-4xl leading-[1.1] md:text-6xl">{article.title}</h1>
          <p className="mt-4 text-sm text-muted">{formatDate(article.date)} · {article.readMinutes} min read · TalkCare Team</p>
        </div>
        <div className="mx-auto my-8 max-w-[1000px] overflow-hidden rounded-[28px] bg-[#F7FAFC] md:my-12">
          <img src={article.image} alt="" className="aspect-[16/9] w-full object-cover" />
        </div>
        <div className="tc-prose mx-auto max-w-[760px] text-[1.05rem]">
          <p className="!text-lg !text-ink">{article.excerpt}</p>
          {article.body.map((b, i) =>
            b.type === 'h2' ? <h2 key={i}>{b.text}</h2>
            : b.type === 'ul' ? <ul key={i}>{b.items!.map((it) => <li key={it}>{it}</li>)}</ul>
            : <p key={i}>{b.text}</p>,
          )}
          <p className="mt-10 rounded-2xl bg-[#F7FAFA] p-5 !text-sm">
            This article is for general information and is not a substitute for professional advice. If you are struggling, <Link href="/appointment" className="font-semibold text-brand underline">talk to one of our counsellors</Link>.
          </p>
        </div>
      </article>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="font-display mb-6 text-3xl">Keep reading</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {more.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex min-w-0 gap-4 rounded-2xl p-3 ring-1 ring-gray-100 transition hover:bg-brand-light">
                <img src={a.image} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24" />
                <div className="min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">{a.category}</span>
                  <h3 className="text-base mt-1 font-bold leading-snug group-hover:text-brand">{a.title}</h3>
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
