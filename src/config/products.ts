/**
 * ============================================================================
 *  EQUIPMENT — specifications taken from the supplier's public product pages
 *  (American Water Warehouse, reviewed Dec 2026). Only published figures are
 *  listed. Where the supplier publishes nothing (warranty terms, filter
 *  intervals, flow rate on some models) we say nothing.
 *
 *  image: put Crestmark-branded photos in /public/images/equipment/ and set
 *  the path, e.g. "/images/equipment/filtersoft-pro.webp". While null, the
 *  site shows a neutral rendered placeholder — never a stock photo of a
 *  different brand.
 * ============================================================================
 */

export interface Product {
  id: string;
  name: string;
  category: "softening" | "filtration" | "ro";
  summary: string;
  specs: { label: string; value: string }[];
  image: string | null;
  supplierUrl: string;
  notes?: string;
}

const CITY_NOTE =
  "Designed for municipal (city) water. Not intended for use with water that is microbiologically unsafe or of unknown quality without adequate disinfection before or after the system.";

export const products: Product[] = [
  {
    id: "filtersoft-pro",
    name: "City Water FilterSoft Pro",
    category: "softening",
    summary:
      "A single-tank, mixed-bed system that pairs softening resin with coconut shell carbon to reduce hardness, chlorine taste and odor, and sediment in city water.",
    specs: [
      { label: "Configuration", value: "Single tank, mixed bed" },
      { label: "Softening capacity", value: "36,000 grain (48,000 with XL upgrade)" },
      { label: "Resin", value: "CG10, 1.125 cu ft" },
      { label: "Carbon", value: "Granular activated coconut shell" },
      { label: "Valve", value: "Programmable ceramic-disc valve, 72-hour memory backup" },
      { label: "Valve flow rate", value: "25.5 GPM" },
      { label: "Media tank", value: '10" × 54"' },
      { label: "Brine tank", value: '15" × 17" × 36", 150 lb salt storage' },
      { label: "Salt per regeneration", value: "9 lb" },
      { label: "Electrical", value: "110 V" },
    ],
    image: null,
    supplierUrl: "https://americanwaterwarehouse.com/products/wh-l-city-water-mixed-bed-large",
    notes: CITY_NOTE,
  },
  {
    id: "filtersoft-max",
    name: "Dual Tank City Water FilterSoft MAX",
    category: "softening",
    summary:
      "Two dedicated tanks — one for coconut shell carbon filtration, one for softening resin — for city homes that want separate filtration and softening stages.",
    specs: [
      { label: "Configuration", value: "Dual tank: carbon + softening resin" },
      { label: "Softening capacity", value: "48,000 grain (64,000 with XL upgrade)" },
      { label: "Resin tank", value: 'CG10, 1.5 cu ft, 10" × 54"' },
      { label: "Carbon tank", value: 'Coconut shell carbon, 1.5 cu ft, 10" × 54"' },
      { label: "Optional media", value: "Catalytic carbon for chloramine" },
      { label: "Valve", value: "Programmable ceramic-disc valve, 72-hour memory backup" },
      { label: "Brine tank", value: '15" × 17" × 36", 150 lb salt storage' },
      { label: "Salt per regeneration", value: "9 lb" },
      { label: "Electrical", value: "110 V" },
    ],
    image: null,
    supplierUrl: "https://americanwaterwarehouse.com/products/wh-l-dual-tank-city-water-whole-home-system",
    notes: CITY_NOTE,
  },
  {
    id: "purepro-5",
    name: "PurePro 5-Stage Reverse Osmosis",
    category: "ro",
    summary:
      "An under-sink reverse osmosis system with sediment and carbon pre-filtration, an RO membrane and a pressurized storage tank, so drinking water is ready at a dedicated faucet.",
    specs: [
      { label: "Stages", value: "5" },
      { label: "Rated production", value: "100 gallons per day" },
      { label: "Type", value: "Under-sink, pressurized storage tank" },
      { label: "Electrical", value: "None required" },
      { label: "Faucet", value: "Dedicated faucet, four finishes" },
    ],
    image: null,
    supplierUrl: "https://americanwaterwarehouse.com/products/ro-5-stage-reverse-osmosis-tank",
  },
  {
    id: "alkapro-800",
    name: "AlkaPro 800 Tankless Reverse Osmosis",
    category: "ro",
    summary:
      "A compact tankless reverse osmosis system with a coconut shell carbon block and an integrated alkaline remineralization stage.",
    specs: [
      { label: "Stages", value: "7" },
      { label: "Rated production", value: "800 gallons per day (0.53 GPM)" },
      { label: "Design", value: "Tankless, under-sink" },
      { label: "Pure-to-drain ratio", value: "2:1 (manufacturer rating)" },
      { label: "Remineralization", value: "Integrated alkaline stage" },
      { label: "Electrical", value: "110 V outlet" },
      { label: "Faucet", value: "Dedicated faucet, four finishes" },
    ],
    image: null,
    supplierUrl: "https://americanwaterwarehouse.com/products/ro-7-stage-reverse-osmosis-tankless",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
