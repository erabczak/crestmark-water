import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { localBusinessJsonLd } from '@/lib/seo';
import { site } from '@/config/site';
import './globals.css';

const display = Manrope({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Water Softener & Filtration Installation Chicago | Crestmark Water Treatment', template: '%s | Crestmark Water Treatment' },
  description: 'Water softeners, whole-home filtration and reverse osmosis professionally installed in Chicago and surrounding suburbs. Free in-home consultation.',
};
export const viewport: Viewport = { themeColor: '#00152B', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">
        <JsonLd data={localBusinessJsonLd()} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
