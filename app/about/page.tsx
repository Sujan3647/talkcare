import Link from 'next/link';
import PageShell from '../../components/site/PageShell';
import PageHero from '../../components/site/PageHero';
import CtaBand from '../../components/site/CtaBand';
import { counsellingFormats } from '../../lib/services';

export const metadata = {
  title: 'About Us',
  description: 'TalkCare offers compassionate, confidential counselling for individuals, couples, families and teens — online and in person.',
};

const values = [
  { title: 'Confidential, always', text: 'What you share stays between you and your counsellor. Your records are private and never shared without your consent, except where the law requires it to keep someone safe.', icon: 'M12 1l9 4v6c0 5.5-3.8 10.7-9 12-5.2-1.3-9-6.5-9-12V5l9-4z' },
  { title: 'No judgement', text: 'Every background, identity, belief and story is welcome. We meet you where you are, not where anyone thinks you should be.', icon: 'M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z' },
  { title: 'Evidence-based care', text: 'Our counsellors draw on proven approaches such as CBT, emotionally focused therapy and mindfulness — adapted to you, not applied by the book.', icon: 'M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11' },
  { title: 'Care that fits your life', text: 'Video, voice, chat or in person. Evenings and weekends. Support should be easy to reach when you need it most.', icon: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2' },
];

const steps = [
  { n: '01', title: 'Book a time', text: 'Choose what you would like help with and a slot that suits you. It takes about two minutes.' },
  { n: '02', title: 'We match you', text: 'We pair you with a counsellor experienced in your concern and confirm your appointment by email.' },
  { n: '03', title: 'Talk it through', text: 'Your first session is about understanding you — what brings you here and what you hope will change.' },
  { n: '04', title: 'Grow at your pace', text: 'Together you set goals and a rhythm of sessions. You can pause, change counsellor or stop at any time.' },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About TalkCare"
        title="We listen, we understand,"
        accent="we support."
        subtitle="TalkCare exists so that anyone, anywhere, can talk to a trained professional without fear, judgement or long waiting lists."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Story */}
      <section className="px-5 py-12 md:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative">
            <img src="/images/aboutphoto1.png.png" alt="A counsellor listening to a client" className="aspect-[4/5] w-full rounded-[28px] object-cover shadow-xl md:w-[85%]" />
            <img src="/images/aboutsection2.png" alt="" aria-hidden className="absolute -bottom-6 right-0 hidden w-[45%] rounded-[22px] border-[6px] border-white object-cover shadow-xl md:block" />
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">Our story</p>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">A safe place to say what you have been <em className="text-brand">carrying alone</em></h2>
            <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-[#4A5568]">
              <p>Too many people wait years before talking to someone — because of stigma, cost, distance, or simply not knowing where to start. TalkCare was created to remove those barriers.</p>
              <p>We help people with everyday struggles and life-changing moments alike: anxiety and low mood, relationship and family difficulties, career pressure, online harassment, grief, and the many questions of growing up.</p>
              <p>Whatever brings you here, you will be met with warmth, patience and professional care.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/appointment" className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition hover:bg-brand-dark">Book a session</Link>
              <Link href="/services" className="inline-flex items-center justify-center rounded-full border-2 border-ink px-7 py-3 font-semibold text-ink transition hover:bg-ink hover:text-white">Explore services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F7FAFA] px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">What we stand for</p>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">Care built on <em className="text-brand">trust</em></h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={v.icon} /></svg>
                </div>
                <h3 className="mb-2 text-lg font-bold">{v.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">How it works</p>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">Getting started is <em className="text-brand">simple</em></h2>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="relative rounded-3xl bg-white p-7 ring-1 ring-gray-100">
                <span className="font-display text-5xl text-brand/30">{s.n}</span>
                <h3 className="mt-3 mb-2 text-lg font-bold">{s.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Formats */}
      <section className="px-5 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">Ways we help</p>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">Counselling for <em className="text-brand">every stage</em> of life</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {counsellingFormats.map((f) => (
              <div key={f.title} className="group text-center">
                <div className="mb-4 overflow-hidden rounded-3xl bg-[#F7FAFC]">
                  <img src={f.image} alt={`${f.title} counselling`} className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <h3 className="font-display text-2xl">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
