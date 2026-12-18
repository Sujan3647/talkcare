import Link from 'next/link';
import { redirect } from 'next/navigation';
import PageShell from '../../components/site/PageShell';
import { AppointmentList, ProfileForm, SignOutButton } from '../../components/account/AccountClient';
import { currentUser } from '../../lib/supabase/server';
import { db } from '../../lib/db';
import { isPastSlot } from '../../lib/slots';

export const metadata = { title: 'My account', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ updated?: string }> }) {
  const user = await currentUser();
  if (!user) redirect('/login?next=/account');
  const { updated } = await searchParams;

  const meta = (user.user_metadata || {}) as { full_name?: string; name?: string; phone?: string };
  const name = meta.full_name || meta.name || '';
  const all = await db().listAppointmentsForUser(user.id);
  const isUpcoming = (a: (typeof all)[number]) => (a.status === 'pending' || a.status === 'confirmed') && !isPastSlot(a.date, a.time);
  const upcoming = all.filter(isUpcoming);
  const past = all.filter((a) => !isUpcoming(a)).reverse();

  return (
    <PageShell>
      <section className="bg-gradient-to-b from-brand-light via-white to-white px-4 pt-28 pb-20 sm:px-5 md:pt-36">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">My account</p>
              <h1 className="font-display text-4xl leading-tight text-ink md:text-5xl">Hello{name ? `, ${name.split(' ')[0]}` : ''}</h1>
            </div>
            <div className="flex gap-2">
              <Link href="/appointment" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Book a session</Link>
              <SignOutButton />
            </div>
          </div>
          {updated === 'password' && <p role="status" className="mb-6 rounded-xl bg-brand-light p-3 text-sm text-ink">Your password has been updated.</p>}

          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <AppointmentList upcoming={upcoming} past={past} />
            <aside className="h-fit rounded-[24px] bg-white p-6 ring-1 ring-gray-100">
              <h2 className="mb-4 text-lg font-bold">Your details</h2>
              <ProfileForm initialName={name} initialPhone={meta.phone || ''} email={user.email || ''} />
            </aside>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
