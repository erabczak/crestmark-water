import 'server-only';
import { scheduling } from '@/config/availability';
import { site } from '@/config/site';
import { addDays, openSlots, zonedToUtc, bookingWindow, type Busy } from './availability';
import { createEvent, deleteEvent, getBusy, googleCalendarConnected } from './calendar';
import { emails, sendSms, smsText } from './notify';
import { sendCapiEvent } from './meta-capi';
import { supabaseAdmin } from './supabase/server';

export const supabaseConnected = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
export const canAutoConfirm = () => scheduling.autoConfirmWhenCalendarConnected && googleCalendarConnected;

/** Busy periods from our own database (pending + confirmed) and Google Calendar. */
async function busyBetween(start: Date, end: Date, excludeId?: string): Promise<Busy[]> {
  const busy: Busy[] = [];
  if (supabaseConnected) {
    let q = supabaseAdmin().from('appointments').select('id, starts_at, ends_at')
      .in('status', ['pending', 'confirmed']).gte('starts_at', start.toISOString()).lte('starts_at', end.toISOString());
    if (excludeId) q = q.neq('id', excludeId);
    const { data, error } = await q;
    if (error) throw error;
    data?.forEach((a) => busy.push({ start: new Date(a.starts_at), end: new Date(a.ends_at) }));
  }
  busy.push(...(await getBusy(start, end)));
  return busy;
}

export async function getOpenSlots(excludeId?: string) {
  const { from, to } = bookingWindow();
  const busy = await busyBetween(zonedToUtc(from, '00:00'), zonedToUtc(addDays(to, 1), '00:00'), excludeId);
  return openSlots(from, to, busy);
}

export async function isSlotOpen(date: string, time: string, excludeId?: string) {
  const busy = await busyBetween(zonedToUtc(date, '00:00'), zonedToUtc(addDays(date, 1), '00:00'), excludeId);
  return (openSlots(date, date, busy)[date] ?? []).includes(time);
}

export const slotRange = (date: string, time: string) => {
  const start = zonedToUtc(date, time);
  return { start, end: new Date(start.getTime() + scheduling.consultationMinutes * 60_000) };
};

type CustomerRow = { id: string; first_name: string; last_name: string; email: string | null; phone: string | null; sms_consent: boolean; address: string | null; zip: string | null; fbp?: string | null; fbc?: string | null };
type ApptRow = { id: string; starts_at: string; ends_at: string; manage_token: string; google_event_id: string | null; status: string };

const e164 = (p?: string | null) => (p ? `+1${p}` : '');

/**
 * Confirms an appointment: re-checks the calendar, creates the Google event,
 * marks it confirmed, notifies the customer and records the Meta "Schedule" event.
 * Called automatically (when auto-confirm is on) or by staff from the dashboard.
 */
export async function confirmAppointment(apptId: string, source: 'website' | 'system_generated') {
  const db = supabaseAdmin();
  const { data: a, error } = await db.from('appointments').select('*, customers(*)').eq('id', apptId).single();
  if (error || !a) throw new Error('Appointment not found');
  const c = a.customers as CustomerRow;
  if (a.status === 'confirmed') return a;

  if (googleCalendarConnected) {
    const busy = await getBusy(new Date(a.starts_at), new Date(a.ends_at));
    if (busy.length) throw new Error('That time is now busy on the Google Calendar.');
  }
  const eventId = await createEvent({
    summary: `Consultation — ${c.first_name} ${c.last_name}`,
    description: `Free in-home water consultation\nPhone: ${c.phone ?? ''}\nEmail: ${c.email ?? ''}\nDashboard: ${site.url}/admin/customers/${c.id}`,
    location: `${c.address ?? ''} ${c.zip ?? ''}`.trim(),
    start: new Date(a.starts_at),
    end: new Date(a.ends_at),
  }).catch((e) => { console.error(e); return null; });

  const { data: updated } = await db.from('appointments').update({ status: 'confirmed', google_event_id: eventId }).eq('id', apptId).select().single();
  await db.from('customers').update({ stage: 'Consultation Scheduled' }).eq('id', c.id);

  const info = { first_name: c.first_name, starts_at: a.starts_at, address: `${c.address ?? ''}, ${c.zip ?? ''}`, manage_token: a.manage_token };
  if (c.email) await emails.confirmed(c.email, info);
  if (c.sms_consent && c.phone) await sendSms(e164(c.phone), smsText.confirmed(info));
  await sendCapiEvent('Schedule', {
    eventId: `schedule-${apptId}`, actionSource: source,
    user: { email: c.email, phone: c.phone, firstName: c.first_name, lastName: c.last_name, zip: c.zip, externalId: c.id, fbp: c.fbp, fbc: c.fbc },
  });
  return updated as ApptRow;
}

export async function cancelAppointment(apptId: string, notify = true) {
  const db = supabaseAdmin();
  const { data: a } = await db.from('appointments').select('*, customers(*)').eq('id', apptId).single();
  if (!a) throw new Error('Appointment not found');
  if (a.google_event_id) await deleteEvent(a.google_event_id);
  await db.from('appointments').update({ status: 'cancelled', google_event_id: null }).eq('id', apptId);
  const c = a.customers as CustomerRow;
  if (notify && c.email) await emails.cancelled(c.email, { first_name: c.first_name, starts_at: a.starts_at, address: c.address ?? '', manage_token: a.manage_token });
}
