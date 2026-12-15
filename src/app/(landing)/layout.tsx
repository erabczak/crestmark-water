import Header from '@/components/Header';
import StickyCta from '@/components/StickyCta';
import { site } from '@/config/site';

/** Paid-ad landing layout: logo + booking button only, no navigation distractions. */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header minimal />
      <main className="pb-20 md:pb-0">{children}</main>
      <footer className="bg-midnight px-5 py-8 text-center text-[13px] text-[#93a9bc]">© {new Date().getFullYear()} {site.name} · <a href="/privacy" className="underline">Privacy Policy</a></footer>
      <StickyCta />
    </>
  );
}
