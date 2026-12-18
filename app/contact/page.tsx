import Link from 'next/link';
import PageShell from '../../components/site/PageShell';
import PageHero from '../../components/site/PageHero';
import ContactForm from '../../components/contact/ContactForm';
import { site } from '../../lib/site';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with TalkCare. Ask a question, get help with a booking, or talk to us about workshops and partnerships.',
};

function Item({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-sm">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
      </div>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</div>
        <div className="mt-0.5 break-words font-medium text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="We'd love to"
        accent="hear from you"
        subtitle="Questions about our services, help with a booking, or something else — send us a message and we'll get back to you."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="px-4 pb-20 sm:px-5 md:pb-28">
        <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[1fr_400px]">
          <div className="rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-gray-100 sm:p-10">
            <h2 className="font-display mb-6 text-3xl md:text-4xl">Send us a message</h2>
            <ContactForm />
          </div>

          <div className="space-y-6">
            <div className="space-y-6 rounded-[28px] bg-brand-light p-6 sm:p-8">
              {site.email && <Item label="Email" icon="M4 4h16v16H4zM22 6l-10 7L2 6"><a href={`mailto:${site.email}`} className="hover:text-brand">{site.email}</a></Item>}
              {site.phone && <Item label="Phone" icon="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-brand">{site.phone}</a></Item>}
              {site.whatsapp && <Item label="WhatsApp" icon="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Chat with us</a></Item>}
              {site.address && <Item label="Visit us" icon="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z">{site.address}</Item>}
              <Item label="Hours" icon="M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2">{site.hours}</Item>
            </div>

            <div className="rounded-[28px] bg-navy p-6 text-white sm:p-8">
              <h3 className="font-display text-2xl text-white">Ready to talk to someone?</h3>
              <p className="mt-2 text-sm text-white/75">Skip the back-and-forth and pick a time that suits you.</p>
              <Link href="/appointment" className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-sun px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5">Book a session</Link>
            </div>

            <div className="rounded-[28px] border border-[#F6E3A8] bg-[#FFF8E6] p-6 text-sm leading-relaxed text-[#744210]">
              <strong className="block text-base">If you are in crisis</strong>
              Messages are not monitored around the clock. If you or someone else is in immediate danger, call <a href={`tel:${site.crisis.emergency}`} className="font-bold underline">{site.crisis.emergency}</a>. For free, 24×7 mental-health support call Tele-MANAS on <a href={`tel:${site.crisis.teleManas}`} className="font-bold underline">{site.crisis.teleManas}</a>.
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
