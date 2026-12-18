import Link from 'next/link';

export default function CtaBand({
  title = 'Ready to take the first step?',
  text = 'Book a confidential session with one of our counsellors. Online or in person, at a time that suits you.',
  href = '/appointment',
  label = 'Book a session',
}: { title?: string; text?: string; href?: string; label?: string }) {
  return (
    <section className="px-5 pb-20 md:pb-28">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-center text-white md:px-16 md:py-16">
        <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/30 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative">
          <h2 className="font-display text-3xl leading-tight text-white md:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/80 md:text-lg">{text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={href} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sun px-8 py-3.5 font-semibold text-ink shadow-lg transition hover:-translate-y-0.5 sm:w-auto">
              {label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </Link>
            <Link href="/contact" className="inline-flex w-full items-center justify-center rounded-full border border-white/40 px-8 py-3.5 font-semibold text-white transition hover:bg-white/10 sm:w-auto">
              Ask a question
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
