'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/config/site';

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="44" height="32" viewBox="245 350 765 560" aria-hidden><path fill="#fff" d="M988 363H610C520 363 440 392 390 460C350 515 300 620 275 680C245 750 262 800 298 828C420 778 540 775 668 768L712 722H490C455 722 445 705 458 680C480 635 505 590 520 560C555 500 590 483 632 483H907Z" /><path fill="#00B4D4" d="M998 695C850 770 700 800 600 805C450 820 320 845 255 898C330 875 430 880 520 888C720 905 880 830 998 695Z" /></svg>
      <span><b className="block font-display text-lg tracking-[.14em]">CRESTMARK</b><small className="block text-[10.5px] tracking-[.22em] text-turquoise">WATER TREATMENT</small></span>
    </span>
  );
}

export default function Header({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-midnight/95 text-white backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-site items-center justify-between gap-5 px-5 md:px-10">
        <Link href="/" aria-label="Crestmark Water Treatment home"><Wordmark /></Link>
        {!minimal && (
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {nav.map((n) => <Link key={n.href} href={n.href} className={`text-[14.5px] ${path === n.href ? 'text-white' : 'text-[#d5e2ec] hover:text-white'}`}>{n.label}</Link>)}
            <Link href="/schedule" className="rounded bg-turquoise px-4 py-3 text-[14.5px] font-semibold text-midnight">Free Consultation</Link>
          </nav>
        )}
        {minimal ? (
          <Link href="/schedule" className="rounded bg-turquoise px-4 py-3 text-sm font-semibold text-midnight">Book Free Consultation</Link>
        ) : (
          <button className="h-11 w-11 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="26" height="26" viewBox="0 0 26 26" className="mx-auto"><path d={open ? 'M5 5l16 16M21 5L5 21' : 'M3 8h20M3 13h20M3 18h20'} stroke="#fff" strokeWidth="1.8" /></svg>
          </button>
        )}
      </div>
      {open && (
        <nav className="fixed inset-x-0 bottom-0 top-[72px] overflow-auto bg-midnight px-5 pb-10 pt-5 lg:hidden" aria-label="Mobile">
          {[...nav, { href: '/contact', label: 'Contact' }].map((n) => <Link key={n.href} href={n.href} className="block border-b border-white/10 py-3 font-display text-2xl font-light">{n.label}</Link>)}
          {site.phone && <a href={`tel:${site.phoneE164}`} className="block border-b border-white/10 py-3 font-display text-2xl font-light">Call {site.phone}</a>}
          <Link href="/schedule" className="mt-6 flex min-h-[52px] items-center justify-center rounded bg-turquoise font-semibold text-midnight">Schedule Your Free Consultation</Link>
        </nav>
      )}
    </header>
  );
}
