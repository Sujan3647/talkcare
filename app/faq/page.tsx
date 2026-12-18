import Link from 'next/link';
import PageShell from '../../components/site/PageShell';
import PageHero from '../../components/site/PageHero';
import CtaBand from '../../components/site/CtaBand';
import { site } from '../../lib/site';

export const metadata = {
  title: 'FAQs',
  description: 'Answers to common questions about counselling with TalkCare — booking, confidentiality, session formats and more.',
};

const groups = [
  {
    title: 'Getting started',
    items: [
      { q: 'How do I book a session?', a: 'Go to the Book a Session page, choose what you need help with, pick a date and time, and add your details. We will confirm your appointment by email.' },
      { q: "I'm not sure what kind of help I need. Can I still book?", a: 'Yes. Choose “Not sure yet” when booking, or book a short intro call. Your counsellor will help you understand what kind of support fits best.' },
      { q: 'Do I need a referral or diagnosis?', a: 'No. You can book directly. You do not need a diagnosis to benefit from counselling.' },
      { q: 'What happens in the first session?', a: 'The first session is about getting to know you: what brings you here, what is going on in your life, and what you would like to change. There is no pressure to share anything before you are ready.' },
    ],
  },
  {
    title: 'Sessions',
    items: [
      { q: 'Are sessions online or in person?', a: 'Both. You can meet by video call, voice call, chat, or in person at our centre. Choose the format when you book, and you can change it for later sessions.' },
      { q: 'How long is a session?', a: 'Individual and child sessions are about 50 minutes, couple sessions about 60 minutes, family sessions about 75 minutes and group sessions about 90 minutes. Intro calls are 15 minutes.' },
      { q: 'How many sessions will I need?', a: 'It varies. Some people find a few sessions enough; others prefer ongoing support. You and your counsellor will review progress together, and you are always free to pause or stop.' },
      { q: 'Which languages do you offer?', a: 'Sessions are available in English and Hindi, and in some other languages on request. Let us know your preference when booking.' },
    ],
  },
  {
    title: 'Privacy & safety',
    items: [
      { q: 'Is everything I share confidential?', a: 'Yes. What you discuss stays between you and your counsellor. The only exception is if there is a serious risk to your safety or someone else’s, or where the law requires disclosure — and we would talk to you about it first wherever possible.' },
      { q: 'Can parents see what their teenager discusses?', a: 'For young people we involve parents in a way that protects trust. Parents are kept informed about attendance and general progress, while the details of what a young person shares remain private unless there is a safety concern.' },
      { q: 'Is TalkCare an emergency service?', a: `No. If you or someone else is in immediate danger, call ${site.crisis.emergency}. For free 24×7 mental-health support, call Tele-MANAS on ${site.crisis.teleManas}.` },
    ],
  },
  {
    title: 'Changes',
    items: [
      { q: 'How do I reschedule or cancel?', a: 'Reply to your confirmation email or contact us with your booking reference. Please let us know as early as possible so the time can be offered to someone else.' },
      { q: 'Can I change my counsellor?', a: 'Of course. Feeling comfortable with your counsellor matters. Just let us know and we will arrange a change — no explanation needed.' },
    ],
  },
];

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups.flatMap((g) => g.items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } }))),
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="FAQs"
        title="Questions,"
        accent="answered"
        subtitle="Everything you might want to know before your first session."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]}
      />
      <section className="px-5 pb-16 md:pb-24">
        <div className="mx-auto max-w-[860px] space-y-10">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-brand">{g.title}</h2>
              <div className="divide-y divide-gray-100 overflow-hidden rounded-3xl bg-white ring-1 ring-gray-100">
                {g.items.map((it) => (
                  <details key={it.q} className="group px-5 sm:px-7">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      {it.q}
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-light text-brand transition group-open:rotate-45">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                      </span>
                    </summary>
                    <p className="pb-5 leading-relaxed text-[#4A5568]">{it.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <p className="text-center text-muted">Still have a question? <Link href="/contact" className="font-semibold text-brand underline">Contact us</Link>.</p>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
