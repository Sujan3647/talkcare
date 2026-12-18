import { Suspense } from 'react';
import PageShell from '../site/PageShell';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <section className="bg-gradient-to-b from-brand-light via-white to-white px-4 pt-24 pb-20 sm:px-5 md:pt-36">
        <div className="mx-auto grid max-w-[1000px] overflow-hidden rounded-[28px] bg-white shadow-xl ring-1 ring-gray-100 md:grid-cols-2">
          <div className="relative hidden bg-navy md:block">
            <img src="/images/aboutsection2.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
            <div className="relative flex h-full flex-col justify-end p-10 text-white">
              <p className="font-display text-3xl leading-tight text-white">&ldquo;You don&apos;t have to face it alone.&rdquo;</p>
              <ul className="mt-6 space-y-2 text-sm text-white/85">
                <li>✓ See all your sessions in one place</li>
                <li>✓ Book faster with saved details</li>
                <li>✓ Cancel or reschedule easily</li>
              </ul>
            </div>
          </div>
          <div className="p-6 sm:p-10">
            <Suspense fallback={<div className="h-80 animate-pulse rounded-2xl bg-gray-50" />}>{children}</Suspense>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
