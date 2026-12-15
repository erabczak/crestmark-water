'use client';
import { useState } from 'react';
import { townGeo } from '@/content';

const X = (lo: number) => ((lo + 88.22) / 0.72) * 600;
const Y = (la: number) => ((42.32 - la) / 0.62) * 520;
const shore: [number, number][] = [[42.32, -87.8], [42.2, -87.79], [42.12, -87.72], [42.05, -87.67], [41.97, -87.64], [41.88, -87.61], [41.8, -87.58], [41.7, -87.52]];
const lake = `M${X(-87.8)},0 ` + shore.map(([a, o]) => `L${X(o).toFixed(1)},${Y(a).toFixed(1)}`).join(' ') + ' L600,520 L600,0 Z';
const ALWAYS = ['Chicago', 'Naperville', 'Schaumburg', 'Lake Forest', 'Barrington', 'Elmhurst'];

export default function ServiceAreaMap({ regions }: { regions: Record<string, string[]> }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
      <svg viewBox="0 0 600 520" className="h-auto w-full bg-[#eef3f7]" role="img" aria-label="Map of the Crestmark service area around Chicago">
        <path d={lake} fill="#cfe6ee" />
        <text x={X(-87.56)} y={Y(42.12)} fontSize="15" fontWeight="600" fill="#5c8aa0">Lake Michigan</text>
        {Object.entries(townGeo).map(([t, [la, lo]]) => {
          const on = active === t;
          return (
            <g key={t}>
              <circle cx={X(lo)} cy={Y(la)} r={on ? 10 : t === 'Chicago' ? 9 : 6} fill={t === 'Chicago' ? '#00243F' : '#00C7DC'} stroke="#fff" strokeWidth="2" />
              {(on || ALWAYS.includes(t)) && <text x={X(lo) + 10} y={Y(la) + 4} fontSize="13" fontWeight="600" fill="#00243F">{t}</text>}
            </g>
          );
        })}
      </svg>
      <div>
        {Object.entries(regions).map(([region, towns]) => (
          <div key={region} className="mb-6">
            <h3 className="mb-2.5 font-display font-semibold text-navy">{region}</h3>
            <div className="flex flex-wrap gap-2">
              {towns.map((t) => (
                <button key={t} onClick={() => setActive(t)} className={`border px-3.5 py-2 text-[14.5px] ${active === t ? 'border-navy bg-navy text-white' : 'border-line bg-white hover:border-navy'}`}>{t}</button>
              ))}
            </div>
          </div>
        ))}
        <p className="text-[13px] text-mute">Don&apos;t see your town? Nearby communities are often served. Enter your ZIP when scheduling and we&apos;ll confirm.</p>
      </div>
    </div>
  );
}
