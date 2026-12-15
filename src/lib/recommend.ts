import { getPackage, priceLabel, isPriceVisible, type PackageId } from '@/config/pricing';

export type QuizAnswers = {
  zip?: string;
  water?: 'City water' | 'Well water' | 'Not sure';
  people?: '1–2' | '3–4' | '5–6' | '7+';
  baths?: '1–2' | '2.5–3' | '3.5–4' | '5+';
  concerns?: string[];
  softener?: 'Yes' | 'No' | 'Not sure';
  drink?: 'Yes' | 'No' | 'Maybe';
};

export type Recommendation = { id: PackageId | 'well-consultation'; title: string; detail: string };

/** Preliminary, rules-based recommendation. Final recommendation always follows an in-home test. */
export function recommend(a: QuizAnswers): Recommendation {
  if (a.water === 'Well water') {
    return {
      id: 'well-consultation',
      title: 'Customized well water consultation',
      detail: 'Well water varies from property to property, so our city water packages are not the right starting point. We will test your water in person and recommend equipment specific to your well.',
    };
  }
  const large = a.people === '7+' || a.baths === '5+' || (a.people === '5–6' && a.baths !== '1–2');
  const onlyDrinking = a.concerns?.length === 1 && a.concerns[0] === 'Drinking water';
  const id: PackageId = onlyDrinking && a.drink !== 'No' ? 'ro' : large ? 'elite' : a.drink === 'No' ? 'essential' : 'signature';
  const p = getPackage(id);
  let detail = `Includes ${p.includes.join(', ').toLowerCase()}.`;
  if (id === 'elite') detail = `For larger households, a dual-tank system with dedicated carbon filtration and tankless RO is often a better fit. ${detail}`;
  if (isPriceVisible(p)) detail += ` ${priceLabel(p)}.`;
  if (a.water === 'Not sure') detail += ' We will confirm your water source at the consultation before finalizing anything.';
  return { id, title: id === 'signature' ? 'Signature — Crestmark City Water Package' : p.name, detail };
}
