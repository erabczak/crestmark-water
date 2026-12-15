/**
 * ============================================================================
 *  SITE COPY — edit wording here. Pages read from this file.
 *  Rule followed throughout: no invented years in business, customer counts,
 *  reviews, awards, certifications, warranties or health claims.
 * ============================================================================
 */

export const hero = {
  headline: "Better Water. Throughout Your Home.",
  subheadline:
    "Professional water softening, whole-home filtration and reverse osmosis systems installed throughout Chicago and surrounding suburbs.",
  primaryCta: "Schedule Your Free Consultation",
  secondaryCta: "Explore Our Systems",
};

export const trustPoints = [
  "Licensed Plumbing Professional",
  "Professional Installation",
  "Transparent Pricing",
  "Locally Operated",
  "Complimentary Consultations",
];

export type ConcernId =
  | "hard-water"
  | "mineral-buildup"
  | "white-residue"
  | "water-spots"
  | "chlorine"
  | "appliance-scale"
  | "drinking-water";

export const waterProblems: {
  id: ConcernId;
  title: string;
  what: string;
  why: string;
  helps: ("softening" | "filtration" | "ro")[];
  helpsText: string;
}[] = [
  {
    id: "hard-water",
    title: "Hard water",
    what: "Water that carries dissolved calcium and magnesium. Many Chicago-area homes on Lake Michigan water still see noticeable hardness at the tap.",
    why: "Hardness minerals come out of solution when water is heated or evaporates, which is where most of the everyday annoyances start.",
    helps: ["softening"],
    helpsText: "A water softener exchanges hardness minerals using an ion-exchange resin before water reaches your fixtures.",
  },
  {
    id: "mineral-buildup",
    title: "Mineral buildup",
    what: "Crusty deposits around faucet aerators, shower heads and drains.",
    why: "Each time hard water dries, it leaves a thin mineral layer behind. Over time the layers add up.",
    helps: ["softening"],
    helpsText: "Softening reduces the minerals that form these deposits, which can make fixtures easier to keep clean.",
  },
  {
    id: "white-residue",
    title: "White residue on fixtures",
    what: "A chalky white film on chrome, stone and glass surfaces.",
    why: "It is usually dried hardness minerals — the same calcium and magnesium that cause scale.",
    helps: ["softening"],
    helpsText: "A softener is the usual first step. We will look at your fixtures during the consultation to confirm the cause.",
  },
  {
    id: "water-spots",
    title: "Water spots on glass",
    what: "Cloudy spots on drinking glasses, shower doors and dishes after they dry.",
    why: "Spots are minerals left behind as water evaporates from the surface.",
    helps: ["softening", "ro"],
    helpsText: "Softening addresses spotting throughout the home. Reverse osmosis water at the kitchen sink is lower in dissolved solids for glasses and coffee.",
  },
  {
    id: "chlorine",
    title: "Chlorine taste and odor",
    what: "A pool-like taste or smell, most noticeable in drinking water and showers.",
    why: "Municipal utilities disinfect water with chlorine or chloramine. It does its job in the pipes, but many people dislike the taste and smell at home.",
    helps: ["filtration", "ro"],
    helpsText: "Whole-home carbon filtration reduces chlorine taste and odor at every tap. Homes on chloramine may need catalytic carbon, which we confirm during the consultation.",
  },
  {
    id: "appliance-scale",
    title: "Appliance scale buildup",
    what: "Scale inside water heaters, dishwashers, coffee makers and ice makers.",
    why: "Heating water drives hardness minerals out of solution, so scale tends to collect wherever water is heated.",
    helps: ["softening"],
    helpsText: "Softening reduces the hardness minerals that form scale, helping minimize buildup inside water-using appliances.",
  },
  {
    id: "drinking-water",
    title: "Drinking water quality",
    what: "You want better-tasting water for drinking, cooking and coffee without buying bottled water.",
    why: "Tap water can carry taste and odor from disinfection, along with dissolved minerals.",
    helps: ["ro", "filtration"],
    helpsText: "A reverse osmosis system delivers filtered drinking water from a dedicated kitchen faucet. We can review your utility's published water quality report with you.",
  },
];

export const systems = [
  {
    id: "softening" as const,
    href: "/water-softeners",
    title: "Water Softening",
    lead: "Reduce hardness minerals and help minimize scale buildup throughout the home.",
    explain:
      "Hard water passes through a tank of ion-exchange resin. The resin holds on to calcium and magnesium and releases sodium in their place. When the resin is full, the control valve rinses it with brine from the salt tank and the cycle starts again.",
    benefits: ["Less scale on fixtures and in appliances", "Fewer spots on glass and shower doors", "Soap and shampoo lather more easily"],
    products: ["filtersoft-pro", "filtersoft-max"],
  },
  {
    id: "filtration" as const,
    href: "/whole-home-filtration",
    title: "Whole-Home Filtration",
    lead: "Reduce chlorine taste and odor with appropriately selected filtration equipment.",
    explain:
      "Activated carbon has an enormous internal surface area that attracts and holds chlorine and many taste- and odor-causing compounds. Installed at the main water line, it treats the water for every faucet and shower in the house.",
    benefits: ["Reduced chlorine taste and odor at every tap", "Treats showers, laundry and kitchen alike", "Media selected for your utility's disinfectant"],
    products: ["filtersoft-pro", "filtersoft-max"],
  },
  {
    id: "ro" as const,
    href: "/reverse-osmosis",
    title: "Reverse Osmosis",
    lead: "Provide filtered drinking water directly from a dedicated kitchen faucet.",
    explain:
      "Water is pre-filtered for sediment and chlorine, then pushed through a semi-permeable membrane with extremely fine pores. Filtered water goes to the faucet; the concentrated remainder rinses the membrane and goes to the drain.",
    benefits: ["Filtered water for drinking, cooking and coffee", "Dedicated faucet in your choice of finish", "Tank and tankless options"],
    products: ["purepro-5", "alkapro-800"],
  },
];

export const processSteps = [
  { title: "Schedule Your Free Consultation", text: "Pick a time online in under two minutes. Evenings and Saturdays available." },
  { title: "Evaluate Your Water and Existing Plumbing", text: "We test your water at the tap and look at your main line, drain, power and available space." },
  { title: "Receive a Personalized Recommendation", text: "You get a clear, written recommendation and price — no pressure and no obligation." },
  { title: "Professional Installation", text: "Your system is installed by a licensed plumbing professional, then set up and explained before we leave." },
];

export const about = {
  title: "Straightforward water treatment, backed by real plumbing experience.",
  paragraphs: [
    "Crestmark Water Treatment was created to give Chicago-area homeowners a simpler way to get better water: an honest evaluation, a clear recommendation and a clean, professional installation.",
    "Every system we install is installed by a licensed plumbing professional. That matters. Water treatment equipment ties directly into your main water line, your drain and your water heater, and it should be installed with the same care as any other plumbing work in your home.",
    "We are locally owned and operated, and independent. We recommend only what your water and your household actually need, we put the price in writing before any work begins, and we stay available after the installation for maintenance and questions.",
  ],
  values: [
    { title: "Local ownership", text: "A Chicago-area business serving the city and surrounding suburbs." },
    { title: "Professional workmanship", text: "Installed by a licensed plumbing professional, to code, with clean and serviceable connections." },
    { title: "Transparent pricing", text: "Published package pricing and a written quote before any work begins." },
    { title: "Personalized recommendations", text: "Based on a water test and a look at your plumbing — not a sales script." },
    { title: "Quality equipment", text: "Programmable ceramic-disc control valves, coconut shell carbon and multi-stage reverse osmosis." },
    { title: "Long-term relationships", text: "Maintenance reminders and follow-up long after installation day." },
  ],
};

/** Review before publishing — this defines what the published price covers. */
export const standardInstallation = {
  intro:
    "Our published prices assume a standard installation. Most homes on city water qualify. A standard installation generally means:",
  items: [
    "The home is on municipal (city) water.",
    "The main water line is accessible near the planned equipment location, typically in a basement or utility room.",
    "There is a suitable drain and a standard 110 V outlet near the equipment.",
    "There is enough floor space for the treatment tank and salt tank.",
    "There is room under the kitchen sink for a reverse osmosis system, and the countertop or sink can accept a dedicated faucet.",
    "No relocation of existing water lines, new drain runs, electrical work or correction of existing code issues is needed.",
  ],
  outro:
    "If your home needs additional plumbing work, we will explain exactly what and why, and give you a separate written estimate before anything is done.",
};

export const faqs: { q: string; a: string; tags?: string[] }[] = [
  {
    q: "How much does a water softener cost?",
    a: "Our packages that include water softening start at the published price shown on our Packages page, installed. The right system depends on your household size, water usage and plumbing, which is why every quote is confirmed in writing after a free in-home consultation.",
    tags: ["pricing"],
  },
  {
    q: "What is included in the $2,850 package?",
    a: "The Crestmark City Water Package includes whole-home water softening, whole-home carbon filtration, a 5-stage reverse osmosis drinking water system, a dedicated drinking water faucet, standard professional installation and a complimentary in-home consultation. Pricing applies to qualifying municipal water properties with standard installation conditions.",
    tags: ["pricing", "landing"],
  },
  {
    q: "What is the difference between softening and filtration?",
    a: "Softening removes hardness minerals — calcium and magnesium — that cause scale and spotting. Filtration, typically with activated carbon, reduces chlorine taste and odor. They solve different problems, which is why many city homes benefit from both. Our single-tank systems combine the two; our dual-tank system gives each its own tank.",
  },
  {
    q: "How does reverse osmosis work?",
    a: "Water is first pre-filtered to remove sediment and chlorine, then pushed through a semi-permeable membrane with extremely fine pores. The filtered water goes to a dedicated faucet at your kitchen sink, and the remaining water carries what the membrane rejected down the drain.",
  },
  {
    q: "How long does installation take?",
    a: "It depends on the system and your plumbing layout. We will give you an expected installation time for your home during the consultation, before you commit to anything.",
    tags: ["landing"],
  },
  {
    q: "How often do filters need replacement?",
    a: "It depends on the system, the filter stage and how much water your household uses. We give you a replacement schedule for your specific equipment and can send maintenance reminders when it is time.",
  },
  {
    q: "How much salt does a water softener use?",
    a: "Our softeners use about 9 pounds of salt per regeneration, and the salt tank holds up to 150 pounds. How often it regenerates depends on your water hardness and daily usage, so we program the valve for your household at installation and show you how to check the salt level.",
  },
  {
    q: "Can you replace an existing system?",
    a: "Yes. We can remove an existing softener, filter or reverse osmosis system and install new equipment in its place. Removal and any changes to the existing connections are reviewed during the consultation and included in your written quote.",
  },
  {
    q: "Do you service well water?",
    a: "Yes, we evaluate well water homes, but well water needs a customized recommendation. Our published city water packages do not apply. Well water can contain iron, sulfur or other issues that call for different equipment, so we test first and then quote.",
    tags: ["landing"],
  },
  {
    q: "Is the consultation free?",
    a: "Yes. The in-home consultation is complimentary and there is no obligation to buy.",
    tags: ["landing"],
  },
  {
    q: "What qualifies as standard installation?",
    a: "A home on city water with an accessible main line, a nearby drain and 110 V outlet, space for the equipment, and room under the kitchen sink for reverse osmosis — with no line relocation, new drain runs, electrical work or code corrections needed. Anything beyond that is quoted separately in writing before work begins.",
    tags: ["pricing", "landing"],
  },
];

/* --------------------------------------------------------- Service areas */

export interface City {
  name: string;
  slug: string;
  region: string;
  lat: number;
  lng: number;
}

const c = (name: string, region: string, lat: number, lng: number): City => ({
  name,
  slug: name.toLowerCase().replace(/\s+/g, "-"),
  region,
  lat,
  lng,
});

export const regions = [
  { id: "chicago", name: "City of Chicago" },
  { id: "north-shore", name: "North Shore" },
  { id: "near-north", name: "Near North Suburbs" },
  { id: "northwest", name: "Northwest Suburbs" },
  { id: "west", name: "Western Suburbs" },
];

export const cities: City[] = [
  c("Chicago", "chicago", 41.8781, -87.6298),
  c("Wilmette", "north-shore", 42.0723, -87.7228),
  c("Winnetka", "north-shore", 42.1081, -87.7359),
  c("Glencoe", "north-shore", 42.135, -87.7581),
  c("Highland Park", "north-shore", 42.1817, -87.8003),
  c("Lake Forest", "north-shore", 42.2586, -87.8406),
  c("Northfield", "north-shore", 42.0997, -87.7809),
  c("Glenview", "north-shore", 42.0698, -87.7878),
  c("Northbrook", "north-shore", 42.1275, -87.829),
  c("Deerfield", "north-shore", 42.1711, -87.8445),
  c("Skokie", "near-north", 42.0324, -87.7416),
  c("Niles", "near-north", 42.0189, -87.8028),
  c("Park Ridge", "near-north", 42.0111, -87.8406),
  c("Arlington Heights", "northwest", 42.0884, -87.9806),
  c("Mount Prospect", "northwest", 42.0664, -87.9373),
  c("Palatine", "northwest", 42.1103, -88.0342),
  c("Schaumburg", "northwest", 42.0334, -88.0834),
  c("Buffalo Grove", "northwest", 42.1514, -87.9598),
  c("Vernon Hills", "northwest", 42.2192, -87.9795),
  c("Barrington", "northwest", 42.1539, -88.1362),
  c("Elmhurst", "west", 41.8995, -87.9403),
  c("Oak Brook", "west", 41.8328, -87.929),
  c("Hinsdale", "west", 41.8009, -87.937),
  c("Downers Grove", "west", 41.8089, -88.0112),
  c("Naperville", "west", 41.7508, -88.1535),
];

/** Approximate Lake Michigan shoreline for the service-area map. [lat, lng] */
export const shoreline: [number, number][] = [
  [42.32, -87.83], [42.26, -87.82], [42.2, -87.79], [42.15, -87.75], [42.1, -87.71],
  [42.06, -87.67], [42.0, -87.66], [41.95, -87.64], [41.9, -87.62], [41.86, -87.61],
  [41.8, -87.58], [41.76, -87.55], [41.72, -87.52], [41.68, -87.52],
];

/** Chicagoland ZIP prefixes considered inside the service area for instant answers. */
export const serviceZipPrefixes = ["600", "601", "602", "604", "605", "606", "607"];

export const isServiceZip = (zip: string) =>
  /^\d{5}$/.test(zip) && serviceZipPrefixes.some((p) => zip.startsWith(p));
