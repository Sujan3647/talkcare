import LegalPage from '../../components/site/LegalPage';
import { site } from '../../lib/site';

export const metadata = { title: 'Terms of Use', description: 'The terms that apply when you use TalkCare and book counselling sessions.' };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="18 December 2026"
      sections={[
        { h: 'About these terms', p: ['By using the TalkCare website or booking a session, you agree to these terms. Please read them carefully.'] },
        { h: 'Not an emergency service', p: [`TalkCare provides counselling and emotional support. It is not an emergency or crisis service. If you or someone else is at immediate risk, call ${site.crisis.emergency} or the Tele-MANAS helpline on ${site.crisis.teleManas}.`] },
        { h: 'Nature of our services', p: ['Counselling supports emotional wellbeing but does not replace medical diagnosis or treatment. Where appropriate, your counsellor may recommend that you also consult a psychiatrist or medical doctor.'] },
        { h: 'Bookings', p: [
          'A booking request is confirmed only once you receive a confirmation from us. Please provide accurate contact details so we can reach you.',
          'If you need to reschedule or cancel, contact us as early as possible using your booking reference.',
        ] },
        { h: 'Young people', p: ['Clients under 18 need the consent of a parent or legal guardian to begin counselling, except where the law provides otherwise.'] },
        { h: 'Respectful use', p: ['We ask that you treat counsellors and staff with respect. We may decline or end services in cases of abusive behaviour.'] },
        { h: 'Website content', p: ['Articles and resources on this website are for general information only and are not professional advice for your specific situation.'] },
        { h: 'Changes', p: ['We may update these terms from time to time. The latest version will always be available on this page.'] },
        { h: 'Contact', p: [`Questions? Email ${site.email}.`] },
      ]}
    />
  );
}
