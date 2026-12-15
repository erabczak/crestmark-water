import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/config/site';
import { packages, getPackage, isPriceVisible, formatPrice, pricingDisclaimer, signatureIncludes } from '@/config/pricing';
import { aboutPoints, faqs, serviceAreas, steps, systems, trustPoints } from '@/content';
import Equipment from './Equipment';
import ServiceAreaMap from './ServiceAreaMap';
import { btn, Check, H2, Kicker, Lead, ScheduleButton, Section } from './ui';

export function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-midnight text-white">
        <div className="mx-auto grid max-w-site items-center gap-10 px-5 py-12 md:px-10 lg:min-h-[min(86vh,780px)] lg:grid-cols-[1fr_1.05fr]">
          <div className="animate-rise">
            <h1 className="font-display text-[clamp(40px,6.4vw,68px)] font-light leading-[1.05] tracking-tight">Better Water. Throughout Your Home.</h1>
            <Lead light>Professional water softening, whole-home filtration and reverse osmosis systems installed throughout Chicago and surrounding suburbs.</Lead>
            <div className="mt-8 flex flex-wrap gap-3">
              <ScheduleButton />
              <Link href="#systems" className={btn('outline')}>Explore Our Systems</Link>
            </div>
          </div>
          <div className="animate-rise [animation-delay:.15s]">
            {site.images.hero
              ? <Image src={site.images.hero} alt="Modern kitchen with filtered water from a Crestmark system" width={1600} height={1200} priority className="h-auto w-full" sizes="(max-width:1024px) 100vw, 55vw" />
              : <HeroArt />}
          </div>
        </div>
      </section>
      <div className="border-t border-white/10 bg-navy text-[#dbe7f0]">
        <ul className="mx-auto flex max-w-site flex-wrap justify-between gap-x-7 gap-y-3 px-5 py-5 md:px-10">
          {trustPoints.map((t) => <li key={t} className="flex items-center gap-2.5 text-[14.5px] font-medium"><i className="h-[7px] w-[7px] rounded-full bg-turquoise" />{t}</li>)}
        </ul>
      </div>
    </>
  );
}

/** Vector stand-in until hero photography is supplied (site.images.hero). */
function HeroArt() {
  const towers = [[90, 200, 30, 90], [128, 170, 24, 120], [160, 215, 40, 75], [212, 150, 20, 140], [240, 190, 36, 100], [300, 120, 26, 170], [332, 178, 44, 112], [392, 205, 30, 85], [430, 160, 22, 130], [460, 195, 48, 95], [520, 182, 30, 108]];
  return (
    <svg viewBox="0 0 640 560" className="h-auto w-full" role="img" aria-label="Modern kitchen with running water and Crestmark equipment">
      <rect width="640" height="560" fill="#00152B" /><rect x="60" y="40" width="520" height="250" fill="#0a2c48" />
      {towers.map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} fill="#0e3a5a" />)}
      <rect y="290" width="640" height="26" fill="#e9eef3" /><rect y="316" width="640" height="244" fill="#0e2133" />
      <path d="M330 292 V190 Q330 150 290 150 Q262 150 262 176 V188" fill="none" stroke="#d6dee5" strokeWidth="9" strokeLinecap="round" />
      <rect x="320" y="270" width="22" height="22" fill="#d6dee5" />
      <path d="M384 292 V222 Q384 208 396 208 H404" fill="none" stroke="#00C7DC" strokeWidth="5" strokeLinecap="round" />
      <line x1="262" y1="192" x2="262" y2="290" stroke="#7fe6f2" strokeWidth="6" strokeDasharray="6 10" className="motion-safe:animate-flow" />
      <g transform="translate(90 360)"><rect width="160" height="10" fill="#0b1520" />{[0, 1, 2, 3].map((i) => <rect key={i} x={8 + i * 38} y={10} width={26} height={110} rx={8} fill="#dfe8ef" />)}<rect x="16" y="64" width="128" height="12" fill="#00C7DC" /></g>
      <g transform="translate(470 330) scale(.72)"><rect x="16" width="58" height="36" rx="4" fill="#0b1520" /><rect y="48" width="90" height="252" rx="45" ry="16" fill="#0a3556" /><rect x="7" y="150" width="76" height="30" fill="#00C7DC" /></g>
    </svg>
  );
}

export function FeaturedOffer({ id = 'offer' }: { id?: string }) {
  const p = getPackage('signature');
  return (
    <section id={id} className="bg-navy py-16 text-white md:py-28">
      <div className="mx-auto grid max-w-site items-center gap-14 px-5 md:px-10 lg:grid-cols-[1.1fr_1fr]">
        <Equipment art="package" photo={site.images.signaturePackage} alt="Crestmark softener and filtration system with reverse osmosis unit" />
        <div>
          <Kicker light>Our signature package</Kicker>
          <H2>Crestmark City Water Package</H2>
          <p className="mt-4 font-display text-[clamp(64px,10vw,120px)] font-light leading-none tracking-tighter"><sup className="mr-1 align-[.9em] text-[.36em]">$</sup>{p.price.toLocaleString()}</p>
          <p className="mt-3 text-sm font-semibold tracking-[.16em] text-turquoise">INSTALLED</p>
          <ul className="my-7 grid gap-3">{signatureIncludes.map((i) => <Check key={i}>{i}</Check>)}</ul>
          <ScheduleButton />
          <p className="mt-5 text-[13px] leading-relaxed text-[#93a9bc]">{pricingDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}

export function Systems() {
  return (
    <Section id="systems">
      <Kicker>Our systems</Kicker>
      <H2>Treatment matched to your home.</H2>
      <Lead>Every recommendation starts with your water and your plumbing. These are the three systems we install most.</Lead>
      <div className="mt-11 grid gap-9 md:grid-cols-3">
        {systems.map((s) => (
          <article key={s.href} className="flex flex-col border-t border-line pt-7">
            <div className="mb-6 flex aspect-[4/3] items-center justify-center bg-mist p-6"><Equipment art={s.art} alt={s.title} /></div>
            <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-mute">{s.summary}</p>
            <ul className="mb-6 mt-3 list-disc pl-5 text-mute">{s.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
            <Link href={s.href} className={`${btn('outline')} mt-auto self-start`}>Learn More</Link>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Pricing() {
  const visible = packages.filter((p) => p.visible);
  return (
    <Section tone="mist" id="pricing">
      <Kicker>Pricing &amp; packages</Kicker>
      <H2>Clear pricing, professionally installed.</H2>
      <Lead>Every package includes a complimentary consultation and a written recommendation before any work is scheduled.</Lead>
      <div className="mt-11 grid border border-line bg-white md:grid-cols-2 xl:grid-cols-4">
        {visible.map((p) => (
          <div key={p.id} className={`relative flex flex-col border-b border-line p-7 md:border-r ${p.featured ? 'bg-navy text-white' : ''}`}>
            {p.featured && <span className="absolute left-7 top-0 -translate-y-1/2 bg-turquoise px-2.5 py-1.5 text-xs font-bold tracking-wider text-midnight">MOST POPULAR</span>}
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <p className={`mt-3 font-display font-light tracking-tight ${isPriceVisible(p) ? 'text-5xl' : 'text-3xl leading-[48px]'}`}>{isPriceVisible(p) ? formatPrice(p.price) : 'Custom quote'}</p>
            <p className={`text-[13px] ${p.featured ? 'text-[#9fdbe4]' : 'text-mute'}`}>{isPriceVisible(p) ? (p.startingAt ? 'Starting at, installed' : 'Installed') : 'Pricing provided at consultation'}</p>
            <ul className="mb-7 mt-5 grid gap-2.5 text-[15px]">{p.includes.map((i) => <li key={i} className="relative pl-[18px] before:absolute before:left-0 before:top-2.5 before:h-0.5 before:w-2 before:bg-turquoise">{i}</li>)}</ul>
            <ScheduleButton variant={p.featured ? 'primary' : 'navy'} className="mt-auto" />
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] text-mute">{pricingDisclaimer} &quot;Starting at&quot; prices vary with equipment sizing and site conditions.</p>
    </Section>
  );
}

export function HowItWorks() {
  return (
    <Section>
      <Kicker>How it works</Kicker>
      <H2>Four simple steps.</H2>
      <ol className="mt-11 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([t, d], i) => (
          <li key={t} className="border-t-2 border-turquoise pt-5"><b className="mb-3 block font-display text-4xl font-light text-turquoise-dark">{i + 1}</b><h3 className="font-display text-xl font-semibold">{t}</h3><p className="mt-2 text-mute">{d}</p></li>
        ))}
      </ol>
      <div className="mt-10"><ScheduleButton variant="navy" /></div>
    </Section>
  );
}

export function AboutTeaser() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-2">
        <div><Kicker>About Crestmark</Kicker><H2>Straightforward water treatment, backed by hands-on plumbing experience.</H2></div>
        <div>
          <Lead className="mt-0">Crestmark Water Treatment was created to give homeowners a clear, honest path to better water. Every system is recommended for your specific home and installed by a licensed plumbing professional.</Lead>
          <ul className="my-6 grid gap-3">{aboutPoints.map(([t]) => <Check key={t}>{t}</Check>)}</ul>
          <Link href="/about" className={btn('outline')}>More about us</Link>
        </div>
      </div>
    </Section>
  );
}

export function ServiceAreas() {
  return (
    <Section tone="mist" id="areas">
      <Kicker>Service areas</Kicker>
      <H2>Serving Chicago and the North, Northwest and Western suburbs.</H2>
      <ServiceAreaMap regions={serviceAreas} />
    </Section>
  );
}

/** Hidden until site.reviews.enabled is true. Connect Google reviews in /lib (see README). */
export function Reviews() {
  if (!site.reviews.enabled) return null;
  return (
    <Section id="reviews">
      <Kicker>Reviews</Kicker>
      <H2>What homeowners say.</H2>
      {/* Render real reviews from the Google Places API here. Never add sample testimonials. */}
      {site.reviews.googleReviewUrl && <a className={`${btn('outline')} mt-8`} href={site.reviews.googleReviewUrl}>Read our Google reviews</a>}
    </Section>
  );
}

export function FaqList({ limit, items = faqs }: { limit?: number; items?: [string, string][] }) {
  return (
    <div className="mt-7 border-t border-line">
      {items.slice(0, limit).map(([q, a]) => (
        <details key={q} className="group border-b border-line">
          <summary className="relative cursor-pointer list-none py-5 pr-10 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {q}<span aria-hidden className="absolute right-2 top-7 h-3 w-3 rotate-45 border-b-2 border-r-2 border-navy transition group-open:-rotate-[135deg]" />
          </summary>
          <p className="max-w-[72ch] pb-6 text-mute">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ limit }: { limit?: number }) {
  return (
    <Section id="faqs">
      <div className="mx-auto max-w-[900px]">
        <Kicker>Frequently asked questions</Kicker>
        <H2>Answers, up front.</H2>
        <FaqList limit={limit} />
        {limit && <Link href="/faq" className="mt-6 inline-block underline">See all questions</Link>}
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <Section tone="midnight" className="text-center">
      <H2>See what your water needs.</H2>
      <Lead light className="mx-auto mb-8">A complimentary, no-obligation in-home consultation. Evenings and Saturdays available.</Lead>
      <ScheduleButton />
    </Section>
  );
}
