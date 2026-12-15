import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import { emails, sendSms, smsText } from '@/lib/notify';
import { scheduling } from '@/config/availability';
import { todayInTz } from '@/lib/availability';

export const dynamic = 'force-dynamic';

/**
 * Runs daily (vercel.json). Sends appointment reminders for confirmed appointments
 * in the next reminder window and a staff digest of follow-ups / maintenance due today.
 */
export async function GET(req: Request) {
  if (req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) return new NextResponse('Unauthorized', { status: 401 });
  const db = supabaseAdmin();
  const now = new Date();
  const until = new Date(now.getTime() + (scheduling.reminderHoursBefore + 24) * 3600_000); // daily cron → cover next day

  const { data: appts } = await db.from('appointments')
    .select('id, starts_at, manage_token, customers(first_name, email, phone, sms_consent, address, zip)')
    .eq('status', 'confirmed').is('reminder_sent_at', null).gte('starts_at', now.toISOString()).lte('starts_at', until.toISOString());

  let sent = 0;
  for (const a of appts ?? []) {
    const c = a.customers as unknown as { first_name: string; email: string; phone: string; sms_consent: boolean; address: string; zip: string };
    const info = { first_name: c.first_name, starts_at: a.starts_at, address: `${c.address}, ${c.zip}`, manage_token: a.manage_token };
    if (c.email) await emails.reminder(c.email, info);
    if (c.sms_consent && c.phone) await sendSms(`+1${c.phone}`, smsText.reminder(info));
    await db.from('appointments').update({ reminder_sent_at: new Date().toISOString() }).eq('id', a.id);
    sent++;
  }

  const { data: tasks } = await db.from('tasks').select('title, kind, due_on, customers(first_name, last_name)').eq('done', false).lte('due_on', todayInTz());
  if (tasks?.length) {
    await emails.staffNewLead(`${tasks.length} follow-up / maintenance task(s) due`, Object.fromEntries(
      tasks.map((t, i) => { const c = t.customers as unknown as { first_name: string; last_name: string }; return [`${i + 1}. ${t.kind}`, `${t.title} — ${c.first_name} ${c.last_name} (due ${t.due_on})`]; }),
    ));
  }
  return NextResponse.json({ reminders: sent, tasksDue: tasks?.length ?? 0 });
}
