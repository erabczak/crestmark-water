import { FinalCta } from '@/components/sections';
import { H2, PageHeader, Section } from '@/components/ui';
import { aboutPoints } from '@/content';
import { meta } from '@/lib/seo';

export const metadata = meta('/about', 'About Crestmark Water Treatment', 'A locally operated Chicago-area water treatment company. Straightforward recommendations, transparent pricing and installation by a licensed plumbing professional.');
export default function Page() {
  return (
    <>
      <PageHeader kicker="About us" title="Better water, done properly." lead="A locally operated Chicago-area water treatment company. Independent, focused and straightforward." />
      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <H2>Why Crestmark exists.</H2>
          <div className="space-y-4 text-lg text-mute">
            <p>Too many homeowners get a one-size-fits-all pitch. Crestmark was created to offer something simpler: test the water, look at the plumbing, recommend what the home actually needs, and install it properly.</p>
            <p>Every installation is performed by a licensed plumbing professional. You get a written recommendation and price before any work begins, and a clear maintenance plan afterward. We use professionally supplied equipment and stay available long after installation.</p>
            <p>Crestmark Water Treatment is an independent company.</p>
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {aboutPoints.map(([t, d]) => <div key={t} className="border-t-2 border-turquoise pt-5"><h3 className="font-display text-xl font-semibold">{t}</h3><p className="mt-2 text-mute">{d}</p></div>)}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
