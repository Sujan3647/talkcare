import LegalPage from '../../components/site/LegalPage';
import { site } from '../../lib/site';

export const metadata = { title: 'Privacy Policy', description: 'How TalkCare collects, uses and protects your personal information.' };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="18 December 2026"
      sections={[
        { h: 'Our commitment', p: ['Your privacy is central to the care we provide. This policy explains what information we collect, why we collect it, and how we keep it safe.'] },
        { h: 'Information we collect', p: [
          'When you book a session, contact us or join our mailing list, we may collect:',
          ['Your name, email address and phone number', 'Your age group and preferred language', 'The area you would like support with and any notes you choose to share', 'Your appointment history and session format preferences'],
          'We do not record sessions without your explicit consent.',
        ] },
        { h: 'How we use it', p: [[
          'To schedule, confirm and manage your appointments',
          'To match you with a suitable counsellor',
          'To respond to your messages',
          'To send wellbeing updates if you subscribed (you can unsubscribe at any time)',
        ]] },
        { h: 'Confidentiality', p: ['What you discuss with your counsellor is confidential. We will only share information without your consent where there is a serious risk of harm to you or others, or where we are legally required to do so.'] },
        { h: 'Sharing', p: ['We never sell your personal information. We share it only with the counsellor assigned to you and trusted service providers who help us operate (for example, video-call or email providers), under appropriate confidentiality obligations.'] },
        { h: 'Security and retention', p: ['We use reasonable technical and organisational measures to protect your information, and keep it only for as long as needed to provide care and meet legal obligations.'] },
        { h: 'Your rights', p: [`You can ask to access, correct or delete your personal information, or withdraw consent, by emailing ${site.email}. We will respond within a reasonable time and in line with applicable law, including India's Digital Personal Data Protection Act, 2023.`] },
        { h: 'Contact', p: [`Questions about this policy? Email ${site.email}.`] },
      ]}
    />
  );
}
