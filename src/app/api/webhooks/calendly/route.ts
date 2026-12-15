import { NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';
import { supabaseAdmin } from '@/lib/supabase/server';
import { sendCapiEvent } from '@/lib/meta-capi';

/**
 * Only used when scheduling.provider = 'calendly'.
 * Calendly confirms bookings itself, so invitee.created = a real, confirmed appointment.
 * Create the webhook (events: invitee.created, invitee.canceled) pointing to
 * https://YOUR-DOMAIN/api/webhooks/calendly with a signing key.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  const key = process.env.CALENDLY_WEBHOOK_SIGNING_KEY;
  const header = req.headers.get('calendly-webhook-signature') ?? '';
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  if (!key || !parts.t || !parts.v1) return new NextResponse('Unauthorized', { status: 401 });
  const expected = createHmac('sha256', key).update(`${parts.t}.${raw}`).digest('hex');
  if (expected.length !== parts.v1.length || !timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1))) return new NextResponse('Unauthorized', { status: 401 });

  const evt = JSON.parse(raw);
  const p = evt.payload;
  const db = supabaseAdmin();
  if (evt.event === 'invitee.created') {
    const start = p.scheduled_event?.start_time, end = p.scheduled_event?.end_time;
    // Steps 1–2 of the booking flow already saved the customer via /api/intake; match by email.
    const { data: match } = p.email ? await db.from('customers').select('id').ilike('email', p.email).maybeSingle() : { data: null };
    let customerId: string | undefined = match?.id;
    if (!customerId) {
      const [first, ...rest] = (p.name ?? '').split(' ');
      customerId = (await db.from('customers').insert({ first_name: first || 'Unknown', last_name: rest.join(' '), email: p.email, lead_type: 'calendly', utm_source: p.tracking?.utm_source, utm_campaign: p.tracking?.utm_campaign }).select('id').single()).data?.id;
    }
    if (customerId) {
      await db.from('appointments').insert({ customer_id: customerId, starts_at: start, ends_at: end, status: 'confirmed', google_event_id: `calendly:${p.uri}` });
      await db.from('customers').update({ stage: 'Consultation Scheduled' }).eq('id', customerId);
      await sendCapiEvent('Schedule', { eventId: `schedule-calendly-${p.uri}`, actionSource: 'system_generated', user: { email: p.email, externalId: customerId } });
    }
  }
  if (evt.event === 'invitee.canceled') {
    await db.from('appointments').update({ status: 'cancelled' }).eq('google_event_id', `calendly:${p.uri}`);
  }
  return NextResponse.json({ ok: true });
}
