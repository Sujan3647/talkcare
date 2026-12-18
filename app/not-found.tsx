import Link from 'next/link';
import PageShell from '../components/site/PageShell';

export default function NotFound() {
  return (
    <PageShell>
      <section className="px-5 pt-36 pb-24 text-center md:pt-48">
        <p className="font-display text-7xl text-brand md:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-bold md:text-3xl">We couldn&apos;t find that page</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">It may have moved, or the link might be mistyped. Let&apos;s get you somewhere helpful.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-full bg-brand px-7 py-3.5 font-semibold text-white hover:bg-brand-dark">Go home</Link>
          <Link href="/appointment" className="rounded-full border-2 border-ink px-7 py-3 font-semibold text-ink hover:bg-ink hover:text-white">Book a session</Link>
        </div>
      </section>
    </PageShell>
  );
}
