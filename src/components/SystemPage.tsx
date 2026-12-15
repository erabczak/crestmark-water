import Link from 'next/link';
import { site } from '@/config/site';
import { faqs, systemPages, type SystemSlug } from '@/content';
import Equipment from './Equipment';
import JsonLd from './JsonLd';
import { FaqList, FinalCta } from './sections';
import { btn, Check, H2, Kicker, PageHeader, ScheduleButton, Section } from './ui';
import { faqJsonLd } from '@/lib/seo';

const photos: Record<SystemSlug, string> = { 'water-softeners': site.images.softener, 'whole-home-filtration': site.images.dualTank, 'reverse-osmosis': site.images.ro5Stage };

export default function SystemPage({ slug }: { slug: SystemSlug }) {
  const d = systemPages[slug];
  const items = d.faq.map((i) => faqs[i]);
  return (
    <>
      <PageHeader kicker={d.kicker} title={d.h1} lead={d.lead}><div className="mt-7"><ScheduleButton /></div></PageHeader>
      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="flex aspect-[5/4] items-center justify-center bg-mist p-8"><Equipment art={d.art} photo={photos[slug]} alt={d.equipment[0]} /></div>
          <div>
            <Kicker>How it works</Kicker>
            <H2>Simple, proven treatment.</H2>
            <ol className="mt-6 grid gap-5">
              {d.how.map(([t, x], i) => <li key={t} className="flex gap-4"><b className="min-w-7 font-display text-3xl font-light text-turquoise-dark">{i + 1}</b><div><h3 className="font-display text-lg font-semibold">{t}</h3><p className="text-mute">{x}</p></div></li>)}
            </ol>
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <div className="grid gap-12 md:grid-cols-2">
          <div><Kicker>Equipment we install</Kicker><H2>Professionally supplied equipment.</H2><p className="mt-4 text-mute">Final equipment selection and sizing are confirmed at your consultation based on your water and household.</p></div>
          <div><ul className="mb-7 grid gap-3">{d.equipment.map((e) => <Check key={e}>{e}</Check>)}</ul><Link href="/packages" className={btn('navy')}>View packages</Link></div>
        </div>
      </Section>
      <Section><div className="mx-auto max-w-[900px]"><H2>Questions</H2><FaqList items={items} /></div></Section>
      <FinalCta />
      <JsonLd data={faqJsonLd(items)} />
    </>
  );
}
