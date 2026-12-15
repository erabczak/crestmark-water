import Link from 'next/link';

/** Mobile-only sticky booking bar for the paid-ad landing page. */
export default function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-midnight/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 md:hidden">
      <Link href="/schedule" className="flex min-h-[52px] items-center justify-center rounded bg-turquoise font-semibold text-midnight">Schedule Your Free Consultation</Link>
    </div>
  );
}
