/**
 * ============================================================
 *  BUSINESS INFORMATION — EDIT HERE
 *  Leave a field as '' until you have the real value.
 *  Blank fields are hidden on the site automatically; nothing is invented.
 * ============================================================
 */
export const site = {
  name: 'Crestmark Water Treatment',
  shortName: 'Crestmark',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',

  // TODO before launch
  phone: '(224) 935-7422',
  phoneE164: '+12249357422',
  email: '',            // public contact email (left blank: not shown on the site)
  /** Where ALL lead alerts, booking notices and customer replies go. Not displayed publicly. */
  notifyEmail: 'ejrbuilders11@gmail.com',
  licenseText: '',      // e.g. 'Illinois Licensed Plumber #055-XXXXXX' — exactly as it appears on the license
  streetAddress: '',    // optional; leave blank to operate as a service-area business

  region: 'IL',
  locality: 'Chicago',
  instagram: 'crestmarkwater',

  reviews: {
    // Keep false until you have real Google reviews. Never add sample testimonials.
    enabled: false,
    googlePlaceId: '',    // from Google Business Profile
    googleReviewUrl: '',  // "Ask for reviews" link from your Business Profile
  },

  images: {
    // Drop your supplied Crestmark photography into /public/images and set the paths.
    // When a path is '', a clean vector illustration is shown instead.
    hero: '',                  // luxury kitchen with running water, ~2400x1600
    signaturePackage: '',      // Crestmark-branded softener + RO set
    softener: '',              // City Water FilterSoft Pro
    dualTank: '',              // Dual Tank City Water FilterSoft MAX
    ro5Stage: '',              // PurePro 5-Stage RO
    roTankless: '',            // AlkaPro 800 Tankless RO
    ogImage: '/images/og.jpg', // 1200x630 social preview
    logo: '/images/logo.png',  // Crestmark C-wave mark (vector version: /images/logo-mark.svg; favicon: src/app/icon.svg)
  },
} as const;

export const nav = [
  { href: '/water-softeners', label: 'Softeners' },
  { href: '/whole-home-filtration', label: 'Filtration' },
  { href: '/reverse-osmosis', label: 'Reverse Osmosis' },
  { href: '/packages', label: 'Packages' },
  { href: '/about', label: 'About' },
  { href: '/service-areas', label: 'Service Areas' },
  { href: '/faq', label: 'FAQ' },
];
