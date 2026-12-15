import Link from 'next/link';
import { site } from '@/config/site';
import { Wordmark } from './Header';

const cols = [
  ['Systems', [['/water-softeners', 'Water Softeners'], ['/whole-home-filtration', 'Whole-Home Filtration'], ['/reverse-osmosis', 'Reverse Osmosis'], ['/packages', 'Packages & Pricing']]],
  ['Company', [['/about', 'About Us'], ['/service-areas', 'Service Areas'], ['/faq', 'FAQ'], ['/contact', 'Contact']]],
  ['Get started', [['/schedule', 'Schedule a Free Consultation'], ['/city-water-package', 'City Water Package'], ['/privacy', 'Privacy Policy']]],
] as const;

export default function Footer() {
  return (
    <footer className="bg-midnight pb-10 pt-16 text-[14.5px] text-[#b8cad9]">
      <div className="mx-auto max-w-site px-5 md:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-white"><Wordmark /></Link>
            <p className="mt-4">Residential water softening, whole-home filtration and reverse osmosis for Chicago and surrounding suburbs.</p>
            <a className="mt-2 block hover:text-white" href={`https://instagram.com/${site.instagram}`}>Instagram @{site.instagram}</a>
            {site.phone && <a className="block hover:text-white" href={`tel:${site.phoneE164}`}>{site.phone}</a>}
            {site.email && <a className="block hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>}
          </div>
          {cols.map(([h, links]) => (
            <div key={h}><h4 className="mb-3 font-display font-semibold text-white">{h}</h4>{links.map(([href, l]) => <Link key={href} href={href} className="block py-1 hover:text-white">{l}</Link>)}</div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-[13px]">
          <span>© {new Date().getFullYear()} {site.name}. Locally operated in the Chicago area.</span>
          {site.licenseText && <span>{site.licenseText}</span>}
        </div>
      </div>
    </footer>
  );
}
