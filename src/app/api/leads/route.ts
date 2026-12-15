import { NextResponse } from 'next/server';
import { leadSchema } from '@/lib/validation';
import { supabaseAdmin } from '@/lib/supabase/server';
import { supabaseConnected } from '@/lib/bookings';
import { emails } from '@/lib/notify';
import { sendCapiEvent } from '@/lib/meta-capi';

/** Contact form submissions → customer record (stage "New Lead") + note + staff email. */
export async function POST(req: Request) {
  const parsed = leadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !parsed.data.email || !parsed.data.name) return NextResponse.json({ error: 'Please check the form.' }, { status: 400 });
  if (!supabaseConnected) return NextResponse.json({ error: 'Messaging is not configured yet.' }, { status: 503 });
  const d = parsed.data;
  const [first, ...rest] = d.name!.split(/\s+/);
  const phone = d.phone?.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '') || null;
  const db = supabaseAdmin();

  const { data: existing } = await db.from('customers').select('id').ilike('email', d.email!).maybeSingle();
  const at = d.attribution;
  const id = existing?.id ?? (await db.from('customers').insert({
    first_name: first, last_name: rest.join(' '), email: d.email, phone, lead_type: 'contact', zip: d.zip,
    utm_source: at.utm_source, utm_medium: at.utm_medium, utm_campaign: at.utm_campaign, utm_content: at.utm_content, utm_term: at.utm_term,
    fbclid: at.fbclid, gclid: at.gclid, fbp: at.fbp, fbc: at.fbc, landing_page: at.landing_page, referrer: at.referrer,
  }).select('id').single()).data?.id;
  if (!id) return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });

  if (d.message) await db.from('notes').insert({ customer_id: id, body: `Website message: ${d.message}` });
  await emails.staffNewLead(`New website message from ${d.name}`, { Name: d.name, Email: d.email, Phone: phone, Message: d.message });
  await sendCapiEvent('Lead', { eventId: d.eventId || `contact-${id}-${Date.now()}`, user: { email: d.email, phone, firstName: first, externalId: id, fbp: at.fbp, fbc: at.fbc } });
  return NextResponse.json({ ok: true });
}
