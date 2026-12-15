import Link from 'next/link';
import type { ReactNode } from 'react';

const styles = {
  primary: 'bg-turquoise text-midnight hover:bg-[#2bdcee]',
  navy: 'bg-navy text-white hover:bg-midnight',
  outline: 'border border-current bg-transparent hover:bg-black/5',
};
export const btn = (v: keyof typeof styles = 'primary') =>
  `inline-flex min-h-[52px] items-center justify-center gap-2 rounded px-6 font-semibold transition hover:-translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-turquoise ${styles[v]}`;

export function ScheduleButton({ variant = 'primary', className = '', label = 'Schedule Your Free Consultation' }: { variant?: keyof typeof styles; className?: string; label?: string }) {
  return <Link href="/schedule" className={`${btn(variant)} ${className}`}>{label}</Link>;
}

export function Section({ children, tone = 'white', id, className = '' }: { children: ReactNode; tone?: 'white' | 'mist' | 'navy' | 'midnight'; id?: string; className?: string }) {
  const bg = { white: 'bg-white', mist: 'bg-mist', navy: 'bg-navy text-white', midnight: 'bg-midnight text-white' }[tone];
  return <section id={id} className={`${bg} py-16 md:py-28 ${className}`}><div className="mx-auto max-w-site px-5 md:px-10">{children}</div></section>;
}

export const Kicker = ({ children, light }: { children: ReactNode; light?: boolean }) =>
  <p className={`mb-3.5 text-sm font-semibold ${light ? 'text-turquoise' : 'text-turquoise-dark'}`}>{children}</p>;

export const H2 = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <h2 className={`font-display text-[clamp(30px,4.4vw,48px)] font-light leading-[1.08] tracking-tight ${className}`}>{children}</h2>;

export const Lead = ({ children, light, className = '' }: { children: ReactNode; light?: boolean; className?: string }) =>
  <p className={`mt-4 max-w-[62ch] text-lg md:text-xl ${light ? 'text-[#c3d4e2]' : 'text-mute'} ${className}`}>{children}</p>;

export function PageHeader({ kicker, title, lead, children }: { kicker: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="bg-midnight py-16 text-white md:py-24">
      <div className="mx-auto max-w-site px-5 md:px-10">
        <Kicker light>{kicker}</Kicker>
        <h1 className="font-display text-[clamp(38px,6vw,64px)] font-light leading-[1.05] tracking-tight">{title}</h1>
        <Lead light>{lead}</Lead>
        {children}
      </div>
    </section>
  );
}

export const Check = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-3"><span aria-hidden className="mt-1.5 h-2.5 w-4 flex-none -rotate-45 border-b-2 border-l-2 border-turquoise" />{children}</li>
);
