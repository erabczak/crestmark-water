import ContactForm from '@/components/ContactForm';
import { PageHeader, ScheduleButton, Section } from '@/components/ui';
import { site } from '@/config/site';
import { meta } from '@/lib/seo';

export const metadata = meta('/contact', 'Contact Crestmark Water Treatment', 'Questions about water softening, filtration or reverse osmosis in the Chicago area? Send Crestmark a message.');
export default function Page() {
  return (
    <>
      <PageHeader kicker="Contact us" title="Talk to Crestmark." lead="Questions about your water or an existing system? Send a message and we will reply promptly." />
      <Section>
        <div className="grid items-start gap-14 md:grid-cols-2">
          <ContactForm />
          <div>
            <h2 className="font-display text-2xl font-semibold">Prefer to book directly?</h2>
            <p className="mb-5 mt-2 text-mute">The fastest way to get answers is a free in-home consultation.</p>
            <ScheduleButton variant="navy" />
            <div className="mt-10 space-y-2">
              <h2 className="font-display text-2xl font-semibold">Reach us</h2>
              {site.phone && <p>Phone: <a className="underline" href={`tel:${site.phoneE164}`}>{site.phone}</a></p>}
              {site.email && <p>Email: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
              <p>Instagram: <a className="underline" href={`https://instagram.com/${site.instagram}`}>@{site.instagram}</a></p>
              <p className="text-mute">Serving Chicago and surrounding suburbs, Illinois.</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
