import { Suspense } from 'react';
import PageShell from '../../components/site/PageShell';
import PageHero from '../../components/site/PageHero';
import BookingForm from '../../components/appointment/BookingForm';

export const metadata = {
  title: 'Book an Appointment',
  description: 'Book a confidential counselling session with TalkCare — online by video, voice or chat, or in person.',
};

export default function AppointmentPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Book a session"
        title="Let's find a time"
        accent="to talk"
        subtitle="Booking takes about two minutes. Everything you share is private."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Book a session' }]}
      />
      <section className="px-4 pb-20 sm:px-5 md:pb-28">
        <div className="mx-auto max-w-[1200px]">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-[28px] bg-gray-50" />}>
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </PageShell>
  );
}
