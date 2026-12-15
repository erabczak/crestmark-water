import { PageHeader, Section } from '@/components/ui';
import { site } from '@/config/site';
import { meta } from '@/lib/seo';

export const metadata = meta('/privacy', 'Privacy Policy', 'How Crestmark Water Treatment collects, uses and protects your information.');

// DRAFT — have an attorney review before launch, and set the effective date.
const sections: [string, string][] = [
  ['Information we collect', 'Information you provide when you request a consultation, complete our questionnaire or contact us: name, phone, email, property address, ZIP code, details about your water and plumbing, and appointment preferences. We also collect technical information such as pages visited, device type and advertising attribution (for example UTM parameters) through cookies and similar technologies.'],
  ['How we use it', 'To schedule and perform consultations and installations, send appointment confirmations and reminders, respond to inquiries, provide maintenance reminders, improve our website and measure the effectiveness of our advertising.'],
  ['Text messages', 'We send text messages only if you separately opt in. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent to texts is not a condition of purchase. We do not sell or share your mobile number or SMS consent with third parties for their marketing purposes.'],
  ['Advertising and analytics', 'We use tools such as Meta Pixel, Meta Conversions API, Google Analytics and Google Tag Manager to understand site usage and advertising results. Contact details shared with advertising platforms are hashed before transmission. We do not place your personal information in page URLs.'],
  ['Sharing', 'We share information with service providers that help us operate (hosting, database, scheduling, email and SMS delivery) under obligations to protect it. We do not sell your personal information.'],
  ['Security and retention', 'Customer records are stored in access-controlled systems available only to authorized Crestmark staff. We retain records as long as needed for service, warranty and legal purposes.'],
  ['Your choices', 'You may request access to, correction of or deletion of your information, and opt out of marketing messages at any time by contacting us.'],
];

export default function Page() {
  return (
    <>
      <PageHeader kicker="Privacy policy" title="Privacy Policy" lead={`How ${site.name} collects, uses and protects your information.`} />
      <Section>
        <div className="mx-auto max-w-[820px]">
          <p className="text-sm text-mute">Effective date: [set at publication]</p>
          {sections.map(([h, t]) => <div key={h}><h2 className="mt-8 font-display text-xl font-semibold">{h}</h2><p className="mt-2 text-mute">{t}</p></div>)}
          <h2 className="mt-8 font-display text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-mute">Questions about this policy: {site.email || 'use our Contact page'}.</p>
        </div>
      </Section>
    </>
  );
}
