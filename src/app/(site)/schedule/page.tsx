import BookingFlow from '@/components/BookingFlow';
import { meta } from '@/lib/seo';

export const metadata = meta('/schedule', 'Schedule a Free Water Consultation', 'Book a complimentary in-home water treatment consultation in Chicago or surrounding suburbs. Weekday evenings and Saturdays available.');

export default function Page() {
  return (
    <>
      <section className="bg-midnight pb-10 pt-14 text-white md:pt-20">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <p className="mb-3 text-sm font-semibold text-turquoise">Free in-home consultation</p>
          <h1 className="font-display text-[clamp(36px,5.5vw,60px)] font-light leading-[1.05]">Schedule your consultation.</h1>
          <p className="mt-3 text-lg text-[#c3d4e2]">About two minutes. Evenings and Saturdays available.</p>
        </div>
      </section>
      <section className="bg-mist px-5 py-12 md:px-10"><BookingFlow /></section>
    </>
  );
}
