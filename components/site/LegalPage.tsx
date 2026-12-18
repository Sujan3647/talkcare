import PageShell from './PageShell';
import PageHero from './PageHero';

export default function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: (string | string[])[] }[] }) {
  return (
    <PageShell>
      <PageHero title={title} subtitle={`Last updated ${updated}`} crumbs={[{ label: 'Home', href: '/' }, { label: title }]} />
      <section className="px-5 pb-20">
        <div className="tc-prose mx-auto max-w-[760px]">
          {sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((x, i) => (Array.isArray(x) ? <ul key={i}>{x.map((li) => <li key={li}>{li}</li>)}</ul> : <p key={i}>{x}</p>))}
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
