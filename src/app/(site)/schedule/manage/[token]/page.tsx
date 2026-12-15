import { notFound } from 'next/navigation';
import ManageBooking from '@/components/ManageBooking';
import { supabaseAdmin } from '@/lib/supabase/server';
import { formatInTz } from '@/lib/availability';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Your Appointment', robots: { index: false, follow: false } };

export default async function Page({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ new?: string }> }) {
  const { token } = await params;
  if (!/^[0-9a-f]{48}$/.test(token)) notFound();
  const { data: a } = await supabaseAdmin().from('appointments').select('id, starts_at, status, customers(first_name, last_name, address, zip)').eq('manage_token', token).maybeSingle();
  if (!a) notFound();
  const c = a.customers as unknown as { first_name: string; last_name: string; address: string; zip: string };
  return (
    <section className="bg-mist px-5 py-14 md:px-10">
      <div className="mx-auto max-w-[860px]">
        <ManageBooking appt={{
          id: a.id, token, status: a.status, isNew: (await searchParams).new === '1',
          when: `${formatInTz(a.starts_at, { weekday: 'long', month: 'long', day: 'numeric' })} at ${formatInTz(a.starts_at, { hour: 'numeric', minute: '2-digit' })} CT`,
          first: c.first_name, last: c.last_name, address: `${c.address}, ${c.zip}`,
        }} />
      </div>
    </section>
  );
}
