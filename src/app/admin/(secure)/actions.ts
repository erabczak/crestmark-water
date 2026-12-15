'use server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getStaff, supabaseServer } from '@/lib/supabase/server';
import { cancelAppointment, confirmAppointment } from '@/lib/bookings';
import { sendCapiEvent } from '@/lib/meta-capi';
import { STAGES } from './stages';

async function guard() {
  const s = await getStaff();
  if (!s) throw new Error('Not authorized');
  return { staff: s, db: await supabaseServer() }; // RLS-enforced client
}
const str = (f: FormData, k: string) => { const v = f.get(k); return v === null || v === '' ? null : String(v).trim(); };

export async function updateCustomer(id: string, f: FormData) {
  const { db } = await guard();
  const stage = z.enum(STAGES).parse(f.get('stage'));
  await db.from('customers').update({
    first_name: str(f, 'first_name') ?? '', last_name: str(f, 'last_name') ?? '', email: str(f, 'email'),
    phone: str(f, 'phone')?.replace(/\D/g, '').slice(-10) ?? null, address: str(f, 'address'), zip: str(f, 'zip'),
    water_source: str(f, 'water_source'), bathrooms: str(f, 'bathrooms'), existing_equipment: str(f, 'existing_equipment'),
    stage, lost_reason: stage === 'Lost Lead' ? str(f, 'lost_reason') : null,
  }).eq('id', id);
  revalidatePath(`/admin/customers/${id}`);
  revalidatePath('/admin');
}

export async function setStage(id: string, stage: string) {
  const { db } = await guard();
  await db.from('customers').update({ stage: z.enum(STAGES).parse(stage) }).eq('id', id);
  revalidatePath('/admin');
}

export async function addNote(id: string, f: FormData) {
  const { db, staff } = await guard();
  const body = str(f, 'body');
  if (body) await db.from('notes').insert({ customer_id: id, body: body.slice(0, 5000), author_id: staff.user_id });
  revalidatePath(`/admin/customers/${id}`);
}

export async function confirmAppt(apptId: string, customerId: string) {
  await guard();
  await confirmAppointment(apptId, 'system_generated'); // sends confirmation + Meta "Schedule"
  revalidatePath(`/admin/customers/${customerId}`);
}

export async function cancelAppt(apptId: string, customerId: string) {
  await guard();
  await cancelAppointment(apptId);
  revalidatePath(`/admin/customers/${customerId}`);
}

export async function markAppt(apptId: string, customerId: string, status: 'completed' | 'no_show') {
  const { db } = await guard();
  await db.from('appointments').update({ status }).eq('id', apptId);
  revalidatePath(`/admin/customers/${customerId}`);
}

export async function addEstimate(id: string, f: FormData) {
  const { db } = await guard();
  const amount = Number(f.get('amount'));
  if (!(amount > 0)) return;
  await db.from('estimates').insert({ customer_id: id, package_id: str(f, 'package_id'), amount, status: 'sent' });
  await db.from('customers').update({ stage: 'Estimate Sent' }).eq('id', id);
  revalidatePath(`/admin/customers/${id}`);
}

export async function saveInstallation(id: string, f: FormData) {
  const { db } = await guard();
  const row = {
    customer_id: id, package_id: str(f, 'package_id'),
    equipment: (str(f, 'equipment') ?? '').split(',').map((s) => s.trim()).filter(Boolean),
    scheduled_for: str(f, 'scheduled_for'), completed_on: str(f, 'completed_on'),
    sale_amount: f.get('sale_amount') ? Number(f.get('sale_amount')) : null,
  };
  const instId = str(f, 'installation_id');
  const { data: inst } = instId
    ? await db.from('installations').update(row).eq('id', instId).select().single()
    : await db.from('installations').insert(row).select().single();

  if (row.completed_on) {
    await db.from('customers').update({ stage: 'Completed' }).eq('id', id);
    const months = Number(f.get('maintenance_months') || 0);
    if (months > 0) {
      const due = new Date(row.completed_on); due.setMonth(due.getMonth() + months);
      await db.from('tasks').insert({ customer_id: id, kind: 'maintenance', title: 'Scheduled maintenance / filter service', due_on: due.toISOString().slice(0, 10) });
    }
  } else if (row.scheduled_for) {
    await db.from('customers').update({ stage: 'Installation Scheduled' }).eq('id', id);
  }

  // Meta "Purchase" fires ONLY when a real completed sale with an amount is recorded, once.
  if (inst && row.completed_on && row.sale_amount && !inst.purchase_event_sent) {
    const { data: c } = await db.from('customers').select('*').eq('id', id).single();
    if (c) {
      await sendCapiEvent('Purchase', { eventId: `purchase-${inst.id}`, actionSource: 'system_generated', value: row.sale_amount,
        user: { email: c.email, phone: c.phone, firstName: c.first_name, lastName: c.last_name, zip: c.zip, externalId: c.id, fbp: c.fbp, fbc: c.fbc } });
      await db.from('installations').update({ purchase_event_sent: true }).eq('id', inst.id);
    }
  }
  revalidatePath(`/admin/customers/${id}`);
  revalidatePath('/admin');
}

export async function addTask(id: string, f: FormData) {
  const { db } = await guard();
  const title = str(f, 'title'), due = str(f, 'due_on');
  if (title && due) await db.from('tasks').insert({ customer_id: id, title, due_on: due, kind: str(f, 'kind') === 'maintenance' ? 'maintenance' : 'follow_up' });
  revalidatePath(`/admin/customers/${id}`);
}

export async function toggleTask(taskId: string, done: boolean, customerId?: string) {
  const { db } = await guard();
  await db.from('tasks').update({ done }).eq('id', taskId);
  revalidatePath('/admin');
  if (customerId) revalidatePath(`/admin/customers/${customerId}`);
}
