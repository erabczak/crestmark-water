import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/water-softeners', '/whole-home-filtration', '/reverse-osmosis', '/packages', '/about', '/service-areas', '/faq', '/schedule', '/contact', '/city-water-package', '/privacy'];
  return pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: 'monthly', priority: p === '' ? 1 : p === '/schedule' ? 0.9 : 0.7 }));
}
