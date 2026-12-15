import type { Metadata } from 'next';
import { site } from '@/config/site';
import { allTowns } from '@/content';

export function meta(path: string, title: string, description: string): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: 'website', locale: 'en_US', images: site.images.ogImage ? [{ url: site.images.ogImage, width: 1200, height: 630 }] : [] },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/** LocalBusiness structured data. Only real, configured fields are emitted. */
export function localBusinessJsonLd() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    url: site.url,
    description: 'Residential water softening, whole-home water filtration and reverse osmosis installation in Chicago and surrounding suburbs.',
    areaServed: allTowns.map((t) => ({ '@type': 'City', name: `${t}, IL` })),
    sameAs: [`https://instagram.com/${site.instagram}`],
    address: { '@type': 'PostalAddress', addressLocality: site.locality, addressRegion: site.region, addressCountry: 'US', ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}) },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '16:00', closes: '19:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '14:00' },
    ],
    knowsAbout: ['Water softener installation', 'Whole house water filtration', 'Reverse osmosis installation', 'Residential water treatment'],
  };
  if (site.phoneE164) data.telephone = site.phoneE164;
  if (site.email) data.email = site.email;
  if (site.images.logo) data.logo = `${site.url}${site.images.logo}`;
  return data;
}

export function faqJsonLd(items: [string, string][]) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

