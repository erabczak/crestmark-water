'use client';
import Link from 'next/link';
import { useState } from 'react';
import { problems } from '@/content';
import Equipment from './Equipment';
import { btn, H2, Kicker, Lead } from './ui';

export default function WaterProblems() {
  const [i, setI] = useState(0);
  const p = problems[i];
  return (
    <section className="bg-mist py-16 md:py-28" id="problems">
      <div className="mx-auto max-w-site px-5 md:px-10">
        <Kicker>Common water problems</Kicker>
        <H2>What&apos;s in Your Water?</H2>
        <Lead>Select what you&apos;re noticing at home to see which type of treatment is typically used to address it.</Lead>
        <div className="mt-11 grid gap-10 md:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label="Water problems" className="flex snap-x gap-2 overflow-x-auto md:flex-col md:gap-0 md:border-t md:border-line">
            {problems.map((x, n) => (
              <button key={x.title} role="tab" aria-selected={n === i} aria-controls="problem-panel" onClick={() => setI(n)}
                className={`flex-none snap-start rounded-full border px-4 py-2.5 text-left font-display text-[15px] md:rounded-none md:border-0 md:border-b md:border-line md:px-1 md:py-4 md:text-[17px] ${n === i ? 'border-navy bg-navy font-bold text-white md:bg-transparent md:text-navy' : 'border-line font-medium'}`}>
                {x.title}
              </button>
            ))}
          </div>
          <div id="problem-panel" role="tabpanel" aria-live="polite" className="grid items-center gap-8 border border-line bg-white p-6 md:grid-cols-[1fr_180px] md:p-12">
            <div>
              <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-mute">{p.body}</p>
              <p className="my-5 inline-block border-l-[3px] border-turquoise bg-mist px-3.5 py-2.5 font-semibold text-navy">Typically addressed with: {p.fix}</p>
              <div><Link href={p.href} className={btn('navy')}>Learn more</Link></div>
            </div>
            <Equipment art={p.art} alt={p.fix} className="block max-w-[180px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
