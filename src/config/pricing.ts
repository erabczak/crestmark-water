/**
 * ============================================================
 *  PRICING — ONE PLACE TO EDIT EVERY PRICE ON THE SITE
 *  confirmed: false  → price is a proposal. It is shown only while
 *                      showUnconfirmedPrices is true.
 *  Set showUnconfirmedPrices = false to hide all unconfirmed prices
 *  before publishing ("Pricing provided at consultation" is shown instead).
 * ============================================================
 */
export const showUnconfirmedPrices = false; // PUBLISHING MODE: unconfirmed prices hidden

export type PackageId = 'essential' | 'signature' | 'elite' | 'ro';

export type Package = {
  id: PackageId;
  name: string;
  price: number;
  startingAt: boolean;
  confirmed: boolean;
  featured?: boolean;
  visible: boolean;        // hide a package entirely
  equipment: string[];     // supplier product names (American Water Warehouse)
  includes: string[];
};

export const packages: Package[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: 2495,
    startingAt: true,
    confirmed: false,
    visible: true,
    equipment: ['City Water FilterSoft Pro'],
    includes: ['Water softening', 'Carbon filtration', 'Standard installation'],
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 2850,
    startingAt: false,
    confirmed: true,
    featured: true,
    visible: true,
    equipment: ['City Water FilterSoft Pro', 'PurePro 5-Stage Reverse Osmosis'],
    includes: [
      'Water softening',
      'Whole-home carbon filtration',
      '5-stage reverse osmosis',
      'Dedicated drinking water faucet',
      'Standard installation',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 4495,
    startingAt: true,
    confirmed: false,
    visible: true,
    equipment: ['Dual Tank City Water FilterSoft MAX', 'AlkaPro 800 Tankless Reverse Osmosis'],
    includes: [
      'Dual-tank water treatment system',
      'Dedicated carbon filtration tank',
      'Water softening',
      'Tankless reverse osmosis',
      'Standard installation',
    ],
  },
  {
    id: 'ro',
    name: 'Reverse Osmosis Only',
    price: 895,
    startingAt: true,
    confirmed: false,
    visible: true,
    equipment: ['PurePro 5-Stage Reverse Osmosis'],
    includes: ['Under-sink reverse osmosis', 'Dedicated drinking water faucet', 'Standard installation'],
  },
];

export const signatureIncludes = [
  'Whole-home water softening',
  'Whole-home carbon filtration',
  '5-stage reverse osmosis drinking water system',
  'Dedicated drinking water faucet',
  'Standard professional installation',
  'Complimentary in-home consultation',
];

export const pricingDisclaimer =
  'Pricing applies to qualifying municipal (city) water properties with standard installation conditions. Additional plumbing modifications may require a separate estimate.';

export const getPackage = (id: PackageId) => packages.find((p) => p.id === id)!;
export const isPriceVisible = (p: Package) => p.confirmed || showUnconfirmedPrices;
export const formatPrice = (n: number) => `$${n.toLocaleString('en-US')}`;
export const priceLabel = (p: Package) =>
  isPriceVisible(p) ? `${p.startingAt ? 'Starting at ' : ''}${formatPrice(p.price)} installed` : 'Pricing provided at consultation';
