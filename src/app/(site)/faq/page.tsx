import { FaqSection, FinalCta } from '@/components/sections';
import { PageHeader } from '@/components/ui';
import JsonLd from '@/components/JsonLd';
import { faqs } from '@/content';
import { faqJsonLd, meta } from '@/lib/seo';

export const metadata = meta('/faq', 'Water Softener & Filtration FAQ', 'Answers about water softener cost, the $2,850 City Water Package, reverse osmosis, installation, maintenance, salt use and well water.');
export default function Page() {
  return (<><PageHeader kicker="FAQ" title="Frequently asked questions." lead="Straight answers about systems, pricing, installation and maintenance." /><FaqSection /><FinalCta /><JsonLd data={faqJsonLd(faqs)} /></>);
}
