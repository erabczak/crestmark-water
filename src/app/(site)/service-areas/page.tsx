import { FinalCta, ServiceAreas } from '@/components/sections';
import { PageHeader, Section } from '@/components/ui';
import { serviceAreas } from '@/content';
import { meta } from '@/lib/seo';

export const metadata = meta('/service-areas', 'Water Treatment Service Areas: Chicago & Suburbs', 'Water softener, whole house filtration and reverse osmosis installation in Chicago, Glenview, Northbrook, Winnetka, Naperville, Schaumburg and surrounding suburbs.');
export default function Page() {
  return (
    <>
      <PageHeader kicker="Service areas" title="Water treatment across Chicago and its suburbs." lead="Water softener, whole-home filtration and reverse osmosis installation from the city to the North Shore, Northwest and Western suburbs." />
      <ServiceAreas />
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          {Object.entries(serviceAreas).map(([region, towns]) => (
            <div key={region}>
              <h2 className="font-display text-2xl font-semibold">Water treatment in {region === 'Chicago' ? 'Chicago' : `the ${region}`}</h2>
              <p className="mt-2 text-mute">Water softener installation, whole house water filtration and reverse osmosis installation in {towns.join(', ')}, Illinois.</p>
            </div>
          ))}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
