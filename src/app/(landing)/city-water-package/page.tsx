import { FeaturedOffer, FaqList, HowItWorks } from '@/components/sections';
import Equipment from '@/components/Equipment';
import { H2, Lead, ScheduleButton, Section } from '@/components/ui';
import { allTowns, faqs, trustPoints } from '@/content';
import { site } from '@/config/site';
import { meta } from '@/lib/seo';

export const metadata = {
  ...meta('/city-water-package', 'City Water Package: Softener, Filtration & RO $2,850 Installed', 'Whole-home water softening, carbon filtration and 5-stage reverse osmosis professionally installed for $2,850 in Chicago and surrounding suburbs. Free consultation.'),
};

export default function Page() {
  return (
    <>
      <section className="bg-midnight text-white">
        <div className="mx-auto grid max-w-site items-center gap-10 px-5 py-12 md:px-10 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="mb-3 text-sm font-semibold text-turquoise">Chicago &amp; surrounding suburbs</p>
            <h1 className="font-display text-[clamp(34px,5.6vw,60px)] font-light leading-[1.06]">Softened, filtered water at every tap. Pure drinking water at the sink.</h1>
            <Lead light>The Crestmark City Water Package: whole-home softening, carbon filtration and 5-stage reverse osmosis, professionally installed for $2,850.</Lead>
            <div className="mt-7"><ScheduleButton /></div>
            <p className="mt-4 text-[13px] text-[#93a9bc]">Free in-home consultation · No obligation</p>
          </div>
          <Equipment art="package" photo={site.images.signaturePackage} alt="Crestmark City Water Package equipment" />
        </div>
      </section>
      <div className="bg-navy text-[#dbe7f0]">
        <ul className="mx-auto flex max-w-site flex-wrap gap-x-7 gap-y-2 px-5 py-4 md:px-10">{trustPoints.slice(0, 4).map((t) => <li key={t} className="flex items-center gap-2 text-sm"><i className="h-1.5 w-1.5 rounded-full bg-turquoise" />{t}</li>)}</ul>
      </div>
      <FeaturedOffer id="offer" />
      <Section>
        <H2>What you&apos;ll notice.</H2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[['Less scale and spotting', 'Softening reduces the hardness minerals behind residue on fixtures and glass.'], ['Less chlorine taste and odor', 'Whole-home carbon filtration for every tap and shower.'], ['Filtered drinking water', 'A dedicated faucet at your kitchen sink for drinking and cooking.']].map(([t, d]) => (
            <div key={t} className="border-t-2 border-turquoise pt-5"><h3 className="font-display text-xl font-semibold">{t}</h3><p className="mt-2 text-mute">{d}</p></div>
          ))}
        </div>
      </Section>
      <HowItWorks />
      <Section tone="mist"><H2>Serving Chicago and surrounding suburbs.</H2><Lead>{allTowns.join(' · ')}</Lead></Section>
      <Section><div className="mx-auto max-w-[900px]"><H2>Questions</H2><FaqList items={[faqs[1], faqs[10], faqs[9], faqs[8]]} /><div className="mt-10"><ScheduleButton /></div></div></Section>
    </>
  );
}
