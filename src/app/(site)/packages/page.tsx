import { FeaturedOffer, FinalCta, Pricing } from '@/components/sections';
import { PageHeader } from '@/components/ui';
import { meta } from '@/lib/seo';

export const metadata = meta('/packages', 'Water Treatment Packages & Pricing Chicago', 'Installed water softening, whole-home filtration and reverse osmosis packages for Chicago-area homes, including the $2,850 Crestmark City Water Package.');
export default function Page() {
  return (<><PageHeader kicker="Water treatment packages" title="Complete systems. Clear pricing." lead="Packages pair softening, filtration and drinking water treatment, professionally installed." /><Pricing /><FeaturedOffer id="signature" /><FinalCta /></>);
}
