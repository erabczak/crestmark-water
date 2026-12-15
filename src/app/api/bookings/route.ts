import { NextResponse } from 'next/server';
import { bookingSchema } from '@/lib/validation';
import { supabaseAdmin } from '@/lib/supabase/server';
import { canAutoConfirm, confirmAppointment, isSlotOpen, slotRange, supabaseConnected } from '@/lib/bookings';
import { emails } from '@/lib/notify';
import { sendCapiEvent } from '@/lib/meta-capi';
import { formatInTz } from '@/lib/availability';

export const dynamic = 'force-dynamic';

const SMS_CONSENT_TEXT =
  'Text me appointment reminders and updates from Crestmark Water Treatment. Message frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.';

export async function POST(req: Request) {
  if (!supabaseConnected) return NextResponse.json({ error: 'Online booking is not configured yet.' }, { status: 503 });

  const parsed = bookingSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please check the highlighted fields.', issues: parsed.error.flatten() }, { status: 400 });
  const { property: p, contact: c, slot, quiz, attribution: at, eventId } = parsed.data;

  if (!(await isSlotOpen(slot.date, slot.time))) {
    return NextResponse.json({ error: 'That time was just taken. Please choose another.' }, { status: 409 });
  }

  const db = supabaseAdmin();

  // Reuse an existing customer record with the same email (keeps first-touch attribution)
  const { data: existing } = await db.from('customers').select('id').ilike('email', c.email).maybeSingle();
  const customer = {
    first_name: c.firstName, last_name: c.lastName, email: c.email, phone: c.phone,
    sms_consent: c.smsConsent, sms_consent_at: c.smsConsent ? new Date().toISOString() : null, sms_consent_text: c.smsConsent ? SMS_CONSENT_TEXT : null,
    address: p.address, zip: p.zip, water_source: p.waterSource, bathrooms: p.bathrooms, existing_equipment: p.existingEquipment, concerns: p.concerns, quiz: quiz ?? null,
  };
  const attribution = {
    utm_source: at.utm_source, utm_medium: at.utm_medium, utm_campaign: at.utm_campaign, utm_content: at.utm_content, utm_term: at.utm_term,
    fbclid: at.fbclid, gclid: at.gclid, fbp: at.fbp, fbc: at.fbc, landing_page: at.landing_page, referrer: at.referrer,
  };
  const { data: cust, error: cErr } = existing
    ? await db.from('customers').update(customer).eq('id', existing.id).select('id').single()
    : await db.from('customers').insert({ ...customer, ...attribution, lead_type: 'booking' }).select('id').single();
  if (cErr || !cust) { console.error(cErr); return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 }); }

  const { start, end } = slotRange(slot.date, slot.time);
  const { data: appt, error: aErr } = await db.from('appointments')
    .insert({ customer_id: cust.id, kind: 'consultation', starts_at: start.toISOString(), ends_at: end.toISOString(), status: 'pending' })
    .select('id, manage_token, starts_at').single();
  if (aErr) {
    if (aErr.code === '23505') return NextResponse.json({ error: 'That time was just taken. Please choose another.' }, { status: 409 });
    console.error(aErr);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }

  const headers = req.headers;
  await sendCapiEvent('Lead', {
    eventId: eventId || `lead-${appt.id}`, sourceUrl: headers.get('referer') ?? undefined,
    user: { email: c.email, phone: c.phone, firstName: c.firstName, lastName: c.lastName, zip: p.zip, externalId: cust.id, fbp: at.fbp, fbc: at.fbc, ip: headers.get('x-forwarded-for')?.split(',')[0], userAgent: headers.get('user-agent') },
  });

  let status: 'pending' | 'confirmed' = 'pending';
  if (canAutoConfirm()) {
    try { await confirmAppointment(appt.id, 'website'); status = 'confirmed'; } catch (e) { console.error('Auto-confirm failed; left pending', e); }
  }
  if (status === 'pending') {
    await emails.requestReceived(c.email, { first_name: c.firstName, starts_at: appt.starts_at, address: `${p.address}, ${p.zip}`, manage_token: appt.manage_token });
  }
  await emails.staffNewLead(`New consultation ${status === 'confirmed' ? 'booked' : 'request'}: ${c.firstName} ${c.lastName}`, {
    When: formatInTz(appt.starts_at, { dateStyle: 'full', timeStyle: 'short' }), Phone: c.phone, Email: c.email, Address: `${p.address} ${p.zip}`,
    Water: p.waterSource, Concerns: p.concerns.join(', '), Source: at.utm_source ?? 'direct', Campaign: at.utm_campaign ?? '',
  });

  return NextResponse.json({ status, token: appt.manage_token, scheduleEventId: status === 'confirmed' ? `schedule-${appt.id}` : null });
}
