import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/supabase/server';
import { cancelAppointment, canAutoConfirm, confirmAppointment, isSlotOpen, slotRange } from '@/lib/bookings';
import { deleteEvent } from '@/lib/calendar';
import { emails } from '@/lib/notify';

export const dynamic = 'force-dynamic';
type Ctx = { params: Promise<{ token: string }> };

async function load(token: string) {
  if (!/^[0-9a-f]{48}$/.test(token)) return null;
  const { data } = await supabaseAdmin().from('appointments')
    .select('id, starts_at, status, manage_token, google_event_id, customers(first_name, last_name, address, zip, email)')
    .eq('manage_token', token).maybeSingle();
  return data;
}

export async function GET(_: Request, { params }: Ctx) {
  const a = await load((await params).token);
  if (!a) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const { id, google_event_id, ...safe } = a;
  return NextResponse.json({ ...safe, id });
}

const body = z.discriminatedUnion('action', [
  z.object({ action: z.literal('cancel') }),
  z.object({ action: z.literal('reschedule'), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), time: z.string().regex(/^\d{2}:\d{2}$/) }),
]);

export async function POST(req: Request, { params }: Ctx) {
  const a = await load((await params).token);
  if (!a) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (['cancelled', 'completed'].includes(a.status)) return NextResponse.json({ error: 'This appointment can no longer be changed.' }, { status: 400 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  if (parsed.data.action === 'cancel') {
    await cancelAppointment(a.id);
    return NextResponse.json({ status: 'cancelled' });
  }

  const { date, time } = parsed.data;
  if (!(await isSlotOpen(date, time, a.id))) return NextResponse.json({ error: 'That time is no longer available.' }, { status: 409 });
  const { start, end } = slotRange(date, time);
  if (a.google_event_id) await deleteEvent(a.google_event_id);
  const { error } = await supabaseAdmin().from('appointments')
    .update({ starts_at: start.toISOString(), ends_at: end.toISOString(), status: 'pending', google_event_id: null, reminder_sent_at: null }).eq('id', a.id);
  if (error) return NextResponse.json({ error: error.code === '23505' ? 'That time is no longer available.' : 'Could not reschedule.' }, { status: error.code === '23505' ? 409 : 500 });

  let status = 'pending';
  if (canAutoConfirm()) { try { await confirmAppointment(a.id, 'website'); status = 'confirmed'; } catch (e) { console.error(e); } }
  const c = a.customers as unknown as { first_name: string; address: string; zip: string; email: string };
  if (status === 'pending' && c.email) await emails.requestReceived(c.email, { first_name: c.first_name, starts_at: start.toISOString(), address: `${c.address}, ${c.zip}`, manage_token: a.manage_token });
  return NextResponse.json({ status });
}
