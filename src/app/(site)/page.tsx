import { AboutTeaser, FaqSection, FeaturedOffer, FinalCta, Hero, HowItWorks, Pricing, Reviews, ServiceAreas, Systems } from '@/components/sections';
import WaterProblems from '@/components/WaterProblems';
import Quiz from '@/components/Quiz';
import { H2, Kicker } from '@/components/ui';
import JsonLd from '@/components/JsonLd';
import { faqJsonLd, meta } from '@/lib/seo';
import { faqs } from '@/content';

export const metadata = meta('/', 'Water Softener & Filtration Installation Chicago | Crestmark Water Treatment',
  'Professional water softening, whole-home filtration and reverse osmosis installed throughout Chicago and surrounding suburbs. Book a free in-home consultation.');

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedOffer />
      <WaterProblems />
      <Systems />
      <Pricing />
      <HowItWorks />
      <section id="quiz" className="bg-navy py-16 text-white md:py-28">
        <div className="mx-auto max-w-site px-5 text-center md:px-10">
          <Kicker light>Two-minute questionnaire</Kicker>
          <H2>Find the Right System for Your Home.</H2>
          <div className="text-left"><Quiz /></div>
        </div>
      </section>
      <AboutTeaser />
      <ServiceAreas />
      <Reviews />
      <FaqSection limit={5} />
      <FinalCta />
      <JsonLd data={faqJsonLd(faqs.slice(0, 5))} />
    </>
  );
}
