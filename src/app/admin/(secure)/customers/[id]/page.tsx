import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import { formatInTz } from '@/lib/availability';
import { packages } from '@/config/pricing';
import { STAGES } from '../../stages';
import { addEstimate, addNote, addTask, cancelAppt, confirmAppt, markAppt, saveInstallation, toggleTask, updateCustomer } from '../../actions';

export default async function Customer({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await supabaseServer();
  const { data: c } = await db.from('customers').select('*, appointments(*), notes(*), estimates(*), installations(*), tasks(*)').eq('id', id).maybeSingle();
  if (!c) notFound();
  type A = { id: string; kind: string; starts_at: string; status: string };
  const appts = ((c.appointments ?? []) as A[]).sort((a, b) => b.starts_at.localeCompare(a.starts_at));
  const notes = ((c.notes ?? []) as { id: string; body: string; created_at: string }[]).sort((a, b) => b.created_at.localeCompare(a.created_at));
  const inst = (c.installations ?? [])[0] as { id: string; package_id: string; equipment: string[]; scheduled_for: string; completed_on: string; sale_amount: number; purchase_event_sent: boolean } | undefined;
  const tasks = (c.tasks ?? []) as { id: string; title: string; due_on: string; kind: string; done: boolean }[];
  const f = (name: string, label: string, val: unknown, type = 'text') => (
    <label className="block text-sm"><span className="mb-1 block font-semibold">{label}</span><input name={name} type={type} defaultValue={(val as string) ?? ''} className="input min-h-11 py-2" /></label>
  );

  return (
    <div className="space-y-6">
      <Link href="/admin" className="text-sm underline">← Dashboard</Link>
      <h1 className="font-display text-3xl font-light">{c.first_name} {c.last_name} <span className="ml-2 align-middle bg-navy px-2 py-1 text-sm font-semibold text-white">{c.stage}</span></h1>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="border border-line bg-white p-5">
          <h2 className="mb-4 font-display text-lg font-semibold">Customer &amp; property</h2>
          <form action={updateCustomer.bind(null, id)} className="grid gap-3 sm:grid-cols-2">
            {f('first_name', 'First name', c.first_name)}{f('last_name', 'Last name', c.last_name)}
            {f('email', 'Email', c.email, 'email')}{f('phone', 'Phone', c.phone, 'tel')}
            {f('address', 'Address', c.address)}{f('zip', 'ZIP', c.zip)}
            <label className="block text-sm"><span className="mb-1 block font-semibold">Water source</span><select name="water_source" defaultValue={c.water_source ?? ''} className="input min-h-11 py-2"><option value="">—</option><option value="city">City</option><option value="well">Well</option><option value="unknown">Unknown</option></select></label>
            {f('bathrooms', 'Bathrooms', c.bathrooms)}
            {f('existing_equipment', 'Existing equipment', c.existing_equipment)}
            <label className="block text-sm"><span className="mb-1 block font-semibold">Stage</span><select name="stage" defaultValue={c.stage} className="input min-h-11 py-2">{STAGES.map((s) => <option key={s}>{s}</option>)}</select></label>
            {f('lost_reason', 'Lost reason (if lost)', c.lost_reason)}
            <div className="sm:col-span-2"><button className="rounded bg-navy px-5 py-3 font-semibold text-white">Save changes</button></div>
          </form>
          <dl className="mt-5 grid grid-cols-[140px_1fr] gap-1 text-sm">
            <dt className="text-mute">Concerns</dt><dd>{(c.concerns ?? []).join(', ') || '—'}</dd>
            <dt className="text-mute">SMS consent</dt><dd>{c.sms_consent ? `Yes (${formatInTz(c.sms_consent_at, { dateStyle: 'medium' })})` : 'No'}</dd>
            <dt className="text-mute">Source</dt><dd>{[c.utm_source, c.utm_medium, c.utm_campaign, c.utm_content].filter(Boolean).join(' / ') || 'direct / unknown'}</dd>
            <dt className="text-mute">Landing page</dt><dd>{c.landing_page ?? '—'}</dd>
            <dt className="text-mute">Quiz</dt><dd className="break-words">{c.quiz ? Object.entries(c.quiz).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join(' · ') : '—'}</dd>
            <dt className="text-mute">Created</dt><dd>{formatInTz(c.created_at, { dateStyle: 'medium', timeStyle: 'short' })}</dd>
          </dl>
        </section>

        <div className="space-y-6">
          <section className="border border-line bg-white p-5">
            <h2 className="mb-3 font-display text-lg font-semibold">Appointments</h2>
            {appts.length ? appts.map((a) => (
              <div key={a.id} className="border-b border-line py-2.5 text-sm">
                <b>{formatInTz(a.starts_at, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</b> · {a.kind} · <span className="font-semibold">{a.status}</span>
                {['pending', 'confirmed'].includes(a.status) && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {a.status === 'pending' && <form action={confirmAppt.bind(null, a.id, id)}><button className="bg-turquoise px-2.5 py-1.5 text-xs font-semibold text-midnight">Confirm &amp; notify customer</button></form>}
                    <form action={markAppt.bind(null, a.id, id, 'completed')}><button className="border border-line px-2.5 py-1.5 text-xs">Mark completed</button></form>
                    <form action={markAppt.bind(null, a.id, id, 'no_show')}><button className="border border-line px-2.5 py-1.5 text-xs">No-show</button></form>
                    <form action={cancelAppt.bind(null, a.id, id)}><button className="border border-line px-2.5 py-1.5 text-xs text-red-700">Cancel</button></form>
                  </div>
                )}
              </div>
            )) : <p className="text-sm text-mute">None.</p>}
          </section>

          <section className="border border-line bg-white p-5">
            <h2 className="mb-3 font-display text-lg font-semibold">Estimate</h2>
            {(c.estimates ?? []).map((e: { id: string; amount: number; package_id: string; status: string; sent_on: string }) => <p key={e.id} className="text-sm">${Number(e.amount).toLocaleString()} · {e.package_id ?? 'custom'} · {e.status} · {e.sent_on}</p>)}
            <form action={addEstimate.bind(null, id)} className="mt-3 flex flex-wrap gap-2">
              <select name="package_id" className="input min-h-11 w-auto py-2"><option value="">Custom</option>{packages.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
              <input name="amount" type="number" step="0.01" min="1" placeholder="Amount" className="input min-h-11 w-32 py-2" required />
              <button className="rounded bg-navy px-4 text-sm font-semibold text-white">Record estimate sent</button>
            </form>
          </section>
        </div>
      </div>

      <section className="border border-line bg-white p-5">
        <h2 className="mb-3 font-display text-lg font-semibold">Installation &amp; sale</h2>
        <form action={saveInstallation.bind(null, id)} className="grid gap-3 sm:grid-cols-3">
          {inst && <input type="hidden" name="installation_id" value={inst.id} />}
          <label className="block text-sm"><span className="mb-1 block font-semibold">Package</span><select name="package_id" defaultValue={inst?.package_id ?? ''} className="input min-h-11 py-2"><option value="">Custom</option>{packages.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          {f('equipment', 'Equipment installed (comma-separated)', inst?.equipment?.join(', '))}
          {f('scheduled_for', 'Installation date', inst?.scheduled_for, 'date')}
          {f('completed_on', 'Completed on', inst?.completed_on, 'date')}
          {f('sale_amount', 'Sale amount ($)', inst?.sale_amount, 'number')}
          {f('maintenance_months', 'Maintenance reminder in (months)', '', 'number')}
          <div className="sm:col-span-3">
            <button className="rounded bg-navy px-5 py-3 font-semibold text-white">Save installation</button>
            <p className="mt-2 text-xs text-mute">Saving with a completed date and sale amount records revenue and sends one Meta &quot;Purchase&quot; event{inst?.purchase_event_sent ? ' (already sent for this installation)' : ''}.</p>
          </div>
        </form>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border border-line bg-white p-5">
          <h2 className="mb-3 font-display text-lg font-semibold">Notes</h2>
          <form action={addNote.bind(null, id)} className="mb-4"><textarea name="body" rows={3} className="input" required /><button className="mt-2 rounded bg-navy px-4 py-2.5 text-sm font-semibold text-white">Add note</button></form>
          {notes.map((n) => <div key={n.id} className="border-t border-line py-2.5 text-sm"><span className="text-xs text-mute">{formatInTz(n.created_at, { dateStyle: 'medium', timeStyle: 'short' })}</span><p className="whitespace-pre-wrap">{n.body}</p></div>)}
        </section>
        <section className="border border-line bg-white p-5">
          <h2 className="mb-3 font-display text-lg font-semibold">Follow-ups &amp; maintenance</h2>
          <form action={addTask.bind(null, id)} className="mb-4 flex flex-wrap gap-2">
            <input name="title" placeholder="e.g. Call to follow up on estimate" className="input min-h-11 flex-1 py-2" required />
            <input name="due_on" type="date" className="input min-h-11 w-auto py-2" required />
            <select name="kind" className="input min-h-11 w-auto py-2"><option value="follow_up">Follow-up</option><option value="maintenance">Maintenance</option></select>
            <button className="rounded bg-navy px-4 text-sm font-semibold text-white">Add</button>
          </form>
          {tasks.sort((a, b) => a.due_on.localeCompare(b.due_on)).map((t) => (
            <div key={t.id} className="flex items-center justify-between border-t border-line py-2 text-sm">
              <span className={t.done ? 'text-mute line-through' : ''}>{t.due_on} · {t.title} <span className="text-mute">({t.kind.replace('_', '-')})</span></span>
              <form action={toggleTask.bind(null, t.id, !t.done, id)}><button className="border border-line px-2 py-1 text-xs">{t.done ? 'Reopen' : 'Done'}</button></form>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
