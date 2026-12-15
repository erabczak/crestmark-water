import { pricingDisclaimer } from '@/config/pricing';

export const trustPoints = [
  'Licensed Plumbing Professional',
  'Professional Installation',
  'Transparent Pricing',
  'Locally Operated',
  'Complimentary Consultations',
];

export const concerns = [
  'Hard water / scale',
  'Spots & residue',
  'Chlorine taste or odor',
  'Drinking water',
  'Dry skin or hair feel',
  'Not sure',
];

export type Illustration = 'tank' | 'carbon' | 'ro' | 'package';

export const problems: { title: string; body: string; fix: string; href: string; art: Illustration }[] = [
  { title: 'Hard water', body: 'Hardness comes from dissolved calcium and magnesium. Lake Michigan water supplied to most Chicago-area homes is considered moderately hard, and the effects show up gradually across fixtures, appliances and laundry.', fix: 'Water softening', href: '/water-softeners', art: 'tank' },
  { title: 'Mineral buildup', body: 'Hardness minerals can leave deposits inside pipes, valves and fixtures over time. A softener is designed to reduce those minerals before they reach the rest of the home.', fix: 'Water softening', href: '/water-softeners', art: 'tank' },
  { title: 'White residue on fixtures', body: 'Chalky film around faucets, showerheads and drains is typically left behind when hard water evaporates. Softened water reduces the minerals that form it, which can make cleaning easier.', fix: 'Water softening', href: '/water-softeners', art: 'tank' },
  { title: 'Spots on glassware', body: 'Spotting on glasses and shower doors is commonly caused by minerals left after water dries. Softening, and reverse osmosis for drinking glasses, can both help.', fix: 'Softening + reverse osmosis', href: '/packages', art: 'package' },
  { title: 'Chlorine taste & odor', body: 'Municipal water is disinfected, which can leave a noticeable chlorine taste or smell. Carbon filtration is commonly used to reduce chlorine taste and odor throughout the home.', fix: 'Whole-home carbon filtration', href: '/whole-home-filtration', art: 'carbon' },
  { title: 'Appliance scale', body: 'Water heaters, dishwashers, kettles and coffee makers can accumulate scale when supplied with hard water. Softening reduces the hardness minerals that form scale.', fix: 'Water softening', href: '/water-softeners', art: 'tank' },
  { title: 'Drinking water quality', body: 'Many homeowners want a dedicated source of filtered water for drinking and cooking. A reverse osmosis system at the kitchen sink provides filtered drinking water from its own faucet. We recommend reviewing your local water quality report, and we can help you read it.', fix: 'Reverse osmosis', href: '/reverse-osmosis', art: 'ro' },
];

export const systems = [
  { href: '/water-softeners', title: 'Water Softening', summary: 'Reduce hardness minerals and help minimize scale buildup throughout the home.', benefits: ['Helps reduce scale on fixtures and in appliances', 'Can reduce spotting and residue', 'Treats water at the point of entry, for every tap'], art: 'tank' as Illustration },
  { href: '/whole-home-filtration', title: 'Whole-Home Filtration', summary: 'Reduce chlorine taste and odor with appropriately selected filtration equipment.', benefits: ['Carbon media selected for municipal water', 'Treats water throughout the home', 'Pairs with softening in one system or dual tanks'], art: 'carbon' as Illustration },
  { href: '/reverse-osmosis', title: 'Reverse Osmosis', summary: 'Provide filtered drinking water directly from a dedicated kitchen faucet.', benefits: ['Multi-stage filtration at the kitchen sink', 'Dedicated faucet in your choice of finish', 'Tank and tankless options'], art: 'ro' as Illustration },
];

export const steps = [
  ['Schedule Your Free Consultation', 'Pick a time online in about two minutes.'],
  ['Evaluate Your Water and Existing Plumbing', 'We test your water and review your plumbing, space and existing equipment.'],
  ['Receive a Personalized Recommendation', 'A written recommendation and price. No pressure.'],
  ['Professional Installation', 'Installed by a licensed plumbing professional, then walked through with you.'],
] as const;

export const aboutPoints: [string, string][] = [
  ['Local ownership', 'Owned and operated in the Chicago area, serving the city and surrounding suburbs.'],
  ['Professional workmanship', 'Installed by a licensed plumbing professional, with care for your home.'],
  ['Transparent pricing', 'Written pricing before any work is scheduled. No surprises.'],
  ['Personalized recommendations', 'Equipment selected for your water, household and plumbing.'],
  ['Quality equipment', 'Professionally supplied softening, filtration and reverse osmosis systems.'],
  ['Long-term relationships', 'Maintenance reminders and support for the life of your system.'],
];

export const serviceAreas: Record<string, string[]> = {
  Chicago: ['Chicago'],
  'North Shore': ['Wilmette', 'Winnetka', 'Glencoe', 'Highland Park', 'Lake Forest', 'Northfield', 'Glenview', 'Northbrook', 'Deerfield', 'Skokie'],
  'Northwest Suburbs': ['Park Ridge', 'Niles', 'Arlington Heights', 'Mount Prospect', 'Palatine', 'Schaumburg', 'Buffalo Grove', 'Vernon Hills', 'Barrington'],
  'Western Suburbs': ['Naperville', 'Hinsdale', 'Oak Brook', 'Elmhurst', 'Downers Grove'],
};
export const allTowns = Object.values(serviceAreas).flat();

/** Approximate coordinates for the service-area map */
export const townGeo: Record<string, [number, number]> = {
  Chicago: [41.88, -87.63], Glenview: [42.07, -87.79], Northbrook: [42.13, -87.83], Northfield: [42.1, -87.78], Wilmette: [42.07, -87.71], Winnetka: [42.11, -87.74], Glencoe: [42.14, -87.76], 'Highland Park': [42.18, -87.8], 'Lake Forest': [42.26, -87.84], Deerfield: [42.17, -87.85], 'Park Ridge': [42.01, -87.84], Niles: [42.03, -87.8], Skokie: [42.03, -87.74], 'Arlington Heights': [42.09, -87.98], 'Mount Prospect': [42.07, -87.94], Palatine: [42.11, -88.04], Schaumburg: [42.03, -88.08], 'Buffalo Grove': [42.15, -87.96], 'Vernon Hills': [42.22, -87.96], Barrington: [42.15, -88.14], Naperville: [41.75, -88.15], Hinsdale: [41.8, -87.94], 'Oak Brook': [41.83, -87.95], Elmhurst: [41.9, -87.94], 'Downers Grove': [41.81, -88.01],
};

export const faqs: [string, string][] = [
  ['How much does a water softener cost?', 'It depends on your home, your water and the equipment selected. Our Crestmark City Water Package, which includes softening, filtration and reverse osmosis, is $2,850 installed for qualifying city-water homes. Other systems are priced after a free in-home consultation, and you receive a written recommendation and price before any work is scheduled.'],
  ['What is included in the $2,850 package?', `The Crestmark City Water Package includes whole-home water softening, whole-home carbon filtration, a 5-stage reverse osmosis drinking water system with a dedicated faucet, standard professional installation and a complimentary in-home consultation. ${pricingDisclaimer}`],
  ['What is the difference between softening and filtration?', 'Softening reduces hardness minerals (calcium and magnesium) that cause scale and spotting. Carbon filtration addresses different things, such as chlorine taste and odor. Many city-water homes benefit from both, which is why our packages pair them.'],
  ['How does reverse osmosis work?', 'Water passes through sediment and carbon pre-filters, then is pushed through a semi-permeable membrane that separates out many dissolved substances. The filtered water is delivered to a dedicated faucet at your kitchen sink. Some systems store filtered water in a small tank; tankless systems produce it on demand.'],
  ['How long does installation take?', 'It depends on the system and the plumbing at your property. You will receive an expected installation timeframe along with your written recommendation, so you can plan around it.'],
  ['How often do filters need replacement?', 'Replacement intervals depend on the specific equipment, your water and how much you use. We provide a maintenance schedule for your system at installation and can send reminders when service is due.'],
  ['How much salt does a water softener use?', 'Salt use depends on your water hardness, household size, water usage and how the softener is programmed. We set up your system for your home and explain what to expect, including how to check and refill the brine tank.'],
  ['Can you replace an existing system?', 'Yes. We evaluate your existing equipment and plumbing during the consultation and include removal and replacement in your written recommendation when it makes sense.'],
  ['Do you service well water?', 'Well water varies widely from property to property, so we do not apply our city water package to well-water homes. We start with a customized consultation and recommend equipment based on your specific water.'],
  ['Is the consultation free?', 'Yes. The in-home consultation is complimentary and comes with no obligation to purchase.'],
  ['What qualifies as standard installation?', 'Standard installation generally means municipal water, an accessible main water line near the point of entry, space for the equipment, a nearby drain and electrical outlet, and a kitchen sink suitable for the drinking water system and faucet. If your home needs additional plumbing work, we will tell you before anything is scheduled and provide a separate estimate.'],
];

export const systemPages = {
  'water-softeners': {
    title: 'Water Softener Installation Chicago & Suburbs',
    description: 'Professional water softener installation in Chicago, Glenview, Naperville and surrounding suburbs. Free in-home consultation from a licensed plumbing professional.',
    kicker: 'Water softeners · Chicago & suburbs',
    h1: 'Water softener installation in Chicago.',
    lead: 'Reduce hardness minerals at the point of entry and help minimize scale buildup on fixtures, glass and appliances throughout your home.',
    art: 'tank' as Illustration,
    how: [['Hard water enters', 'Water enters the softener tank at the point of entry, where it meets ion-exchange resin.'], ['Minerals are exchanged', 'Calcium and magnesium ions are captured by the resin and exchanged for sodium ions.'], ['Softened water flows', 'Softened water continues to every tap, shower and appliance in your home.'], ['Automatic regeneration', 'Periodically the system rinses the resin with brine from the salt tank and returns to service.']],
    equipment: ['City Water FilterSoft Pro', 'Dual Tank City Water FilterSoft MAX'],
    faq: [0, 2, 6, 7],
  },
  'whole-home-filtration': {
    title: 'Whole House Water Filtration Chicago',
    description: 'Whole-home carbon filtration for Chicago-area city water. Reduce chlorine taste and odor at every tap. Serving Northbrook, Winnetka and surrounding suburbs.',
    kicker: 'Whole-home filtration · Chicago & suburbs',
    h1: 'Whole house water filtration for city water.',
    lead: 'Reduce chlorine taste and odor at every tap with carbon filtration selected for municipal water.',
    art: 'carbon' as Illustration,
    how: [['Point-of-entry treatment', 'The system is installed on your main water line so every fixture receives filtered water.'], ['Carbon filtration', 'Water flows through carbon media commonly used to reduce chlorine taste and odor.'], ['Paired with softening', 'Carbon can share a tank with softening resin or run in its own dedicated tank.'], ['Ongoing maintenance', 'Media replacement intervals depend on your equipment and usage; we schedule reminders.']],
    equipment: ['City Water FilterSoft Pro', 'Dual Tank City Water FilterSoft MAX (dedicated carbon tank)'],
    faq: [2, 5, 10],
  },
  'reverse-osmosis': {
    title: 'Reverse Osmosis Installation Chicago',
    description: 'Under-sink reverse osmosis drinking water systems professionally installed in Chicago and suburbs. Tank and tankless options with a dedicated faucet.',
    kicker: 'Reverse osmosis · Chicago & suburbs',
    h1: 'Reverse osmosis installation in Chicago.',
    lead: 'Filtered drinking and cooking water from a dedicated faucet at your kitchen sink.',
    art: 'ro' as Illustration,
    how: [['Pre-filtration', 'Sediment and carbon stages prepare the water and protect the membrane.'], ['Membrane', 'Water is pushed through a semi-permeable membrane that separates out many dissolved substances.'], ['Polishing', 'A final stage conditions the water before it reaches your faucet.'], ['Dedicated faucet', 'Filtered water is delivered from its own faucet, available in several finishes.']],
    equipment: ['PurePro 5-Stage Reverse Osmosis', 'AlkaPro 800 Tankless Reverse Osmosis'],
    faq: [3, 5, 7],
  },
} as const;
export type SystemSlug = keyof typeof systemPages;
