import { NextResponse } from 'next/server';
import { z } from 'zod';
import { attributionSchema, contactSchema, propertySchema } from '@/lib/validation';
import { supabaseAdmin } from '@/lib/supabase/server';
import { supabaseConnected } from '@/lib/bookings';

/**
 * Calendly mode only: saves property + contact details (steps 1–2) before the
 * Calendly embed, so the webhook can attach the confirmed time to this lead.
 */
const schema = z.object({ property: propertySchema, contact: contactSchema, quiz: z.record(z.unknown()).nullable().optional(), attribution: attributionSchema });

export async function POST(req: Request) {
  if (!supabaseConnected) return NextResponse.json({ error: 'Not configured' }, { status: 503 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });
  const { property: p, contact: c, quiz, attribution: at } = parsed.data;
  const db = supabaseAdmin();
  const row = {
    first_name: c.firstName, last_name: c.lastName, email: c.email, phone: c.phone, sms_consent: c.smsConsent,
    sms_consent_at: c.smsConsent ? new Date().toISOString() : null, address: p.address, zip: p.zip, water_source: p.waterSource,
    bathrooms: p.bathrooms, existing_equipment: p.existingEquipment, concerns: p.concerns, quiz: quiz ?? null,
  };
  const { data: existing } = await db.from('customers').select('id').ilike('email', c.email).maybeSingle();
  if (existing) await db.from('customers').update(row).eq('id', existing.id);
  else await db.from('customers').insert({ ...row, ...at, lead_type: 'booking' });
  return NextResponse.json({ ok: true });
}
