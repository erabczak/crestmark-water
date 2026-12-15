import Link from 'next/link';
import { supabaseServer } from '@/lib/supabase/server';
import { formatInTz, todayInTz } from '@/lib/availability';
import { STAGES } from './stages';
import { setStage, toggleTask } from './actions';

type Cust = { id: string; first_name: string; last_name: string; phone: string | null; zip: string | null; stage: string; utm_source: string | null; utm_campaign: string | null; created_at: string; water_source: string | null };
const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const phoneFmt = (p: string | null) => (p && p.length === 10 ? `(${p.slice(0, 3)}) ${p.slice(3, 6)}-${p.slice(6)}` : p ?? '');

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ q?: string; stage?: string }> }) {
  const sp = await searchParams;
  const db = await supabaseServer();
  const now = new Date().toISOString();
  const yearStart = `${todayInTz().slice(0, 4)}-01-01`;
  const monthStart = `${todayInTz().slice(0, 7)}-01`;

  let cq = db.from('customers').select('id, first_name, last_name, phone, zip, stage, utm_source, utm_campaign, created_at, water_source').order('created_at', { ascending: false }).limit(500);
  if (sp.q) { const s = sp.q.replace(/[%,()]/g, ''); cq = cq.or(`first_name.ilike.%${s}%,last_name.ilike.%${s}%,email.ilike.%${s}%,phone.ilike.%${s}%,address.ilike.%${s}%`); }
  const [{ data: customers }, { data: upcoming }, { data: installs }, { data: tasks }, { data: estimates }] = await Promise.all([
    cq,
    db.from('appointments').select('id, kind, starts_at, status, customers(id, first_name, last_name, address, zip)').in('status', ['pending', 'confirmed']).gte('starts_at', now).order('starts_at').limit(25),
    db.from('installations').select('id, scheduled_for, completed_on, sale_amount, customers(id, first_name, last_name)').order('scheduled_for', { ascending: true, nullsFirst: false }),
    db.from('tasks').select('id, title, kind, due_on, customer_id, customers(first_name, last_name)').eq('done', false).order('due_on').limit(30),
    db.from('estimates').select('id, amount, status, customers(id, first_name, last_name, stage)').eq('status', 'sent'),
  ]);

  const list = (customers ?? []) as Cust[];
  const by = (s: string) => list.filter((c) => c.stage === s);
  const completed = (installs ?? []).filter((i) => i.completed_on);
  const rev = (from: string) => completed.filter((i) => i.completed_on! >= from).reduce((t, i) => t + Number(i.sale_amount ?? 0), 0);
  const scheduledInstalls = (installs ?? []).filter((i) => i.scheduled_for && !i.completed_on);
  const outstanding = (estimates ?? []).filter((e) => { const c = e.customers as unknown as { stage: string }; return c?.stage === 'Estimate Sent'; });
  const sources = Object.entries(list.reduce<Record<string, { leads: number; won: number }>>((m, c) => {
    const k = c.utm_source || 'direct / unknown'; m[k] ??= { leads: 0, won: 0 }; m[k].leads++; if (c.stage === 'Completed') m[k].won++; return m;
  }, {})).sort((a, b) => b[1].leads - a[1].leads);
  const today = todayInTz();
  const shown = sp.stage ? list.filter((c) => c.stage === sp.stage) : list;

  const kpis = [
    ['New leads', by('New Lead').length], ['Upcoming consultations', (upcoming ?? []).filter((a) => a.kind === 'consultation').length],
    ['Outstanding estimates', outstanding.length], ['Scheduled installs', scheduledInstalls.length], ['Completed installs', completed.length],
    ['Revenue this month', money(rev(monthStart))], ['Revenue YTD', money(rev(yearStart))],
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
        {kpis.map(([l, v]) => <div key={l} className="bg-white p-4"><b className="block font-display text-3xl font-light">{v}</b><span className="text-xs text-mute">{l}</span></div>)}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Upcoming appointments">
          {(upcoming ?? []).length ? (upcoming ?? []).map((a) => { const c = a.customers as unknown as { id: string; first_name: string; last_name: string; address: string; zip: string }; return (
            <Link key={a.id} href={`/admin/customers/${c.id}`} className="flex justify-between gap-3 border-b border-line py-2.5 text-sm hover:bg-mist">
              <span><b>{formatInTz(a.starts_at, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</b> · {c.first_name} {c.last_name}<br /><span className="text-mute">{c.address} {c.zip} · {a.kind}</span></span>
              <span className={`h-fit px-2 py-1 text-xs font-semibold ${a.status === 'pending' ? 'bg-[#fff4d6] text-[#7a5200]' : 'bg-[#dff7f0] text-[#05603a]'}`}>{a.status === 'pending' ? 'Needs confirmation' : 'Confirmed'}</span>
            </Link>); }) : <Empty>No upcoming appointments.</Empty>}
        </Panel>
        <Panel title="Follow-ups & maintenance due">
          {(tasks ?? []).length ? (tasks ?? []).map((t) => { const c = t.customers as unknown as { first_name: string; last_name: string }; return (
            <div key={t.id} className="flex items-center justify-between gap-3 border-b border-line py-2.5 text-sm">
              <Link href={`/admin/customers/${t.customer_id}`}><b className={t.due_on <= today ? 'text-red-700' : ''}>{t.due_on}</b> · {t.title} — {c.first_name} {c.last_name} <span className="text-mute">({t.kind.replace('_', '-')})</span></Link>
              <form action={toggleTask.bind(null, t.id, true, t.customer_id)}><button className="border border-line px-2 py-1 text-xs">Done</button></form>
            </div>); }) : <Empty>Nothing due.</Empty>}
        </Panel>
      </div>

      <Panel title="Pipeline">
        <div className="mb-4 flex flex-wrap gap-1.5 text-[13px]">
          <Link href="/admin" className={`border px-2.5 py-1.5 ${!sp.stage ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`}>All {list.length}</Link>
          {STAGES.map((s) => <Link key={s} href={`/admin?stage=${encodeURIComponent(s)}`} className={`border px-2.5 py-1.5 ${sp.stage === s ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`}>{s} <b>{by(s).length}</b></Link>)}
        </div>
        <form className="mb-4 flex gap-2"><input name="q" defaultValue={sp.q} placeholder="Search name, email, phone, address" className="input max-w-md" />{sp.stage && <input type="hidden" name="stage" value={sp.stage} />}<button className="rounded bg-navy px-4 font-semibold text-white">Search</button></form>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-xs text-mute"><th className="p-2">Customer</th><th className="p-2">Phone</th><th className="p-2">ZIP</th><th className="p-2">Water</th><th className="p-2">Source</th><th className="p-2">Created</th><th className="p-2">Stage</th></tr></thead>
            <tbody>
              {shown.map((c) => (
                <tr key={c.id} className="border-t border-line bg-white">
                  <td className="p-2"><Link className="font-semibold underline" href={`/admin/customers/${c.id}`}>{c.first_name} {c.last_name}</Link></td>
                  <td className="p-2">{phoneFmt(c.phone)}</td><td className="p-2">{c.zip}</td><td className="p-2">{c.water_source}</td>
                  <td className="p-2">{c.utm_source ?? 'direct'}{c.utm_campaign ? ` / ${c.utm_campaign}` : ''}</td>
                  <td className="p-2">{formatInTz(c.created_at, { month: 'short', day: 'numeric' })}</td>
                  <td className="p-2">
                    <form action={async (f: FormData) => { 'use server'; await setStage(c.id, String(f.get('stage'))); }} className="flex gap-1">
                      <select name="stage" defaultValue={c.stage} className="border border-line p-1.5">{STAGES.map((s) => <option key={s}>{s}</option>)}</select>
                      <button className="border border-line px-2 text-xs">Save</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!shown.length && <Empty>No customers yet.</Empty>}
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Marketing sources">
          <table className="w-full text-sm"><thead><tr className="text-left text-xs text-mute"><th className="p-1.5">Source</th><th className="p-1.5">Leads</th><th className="p-1.5">Completed</th><th className="p-1.5">Close rate</th></tr></thead>
            <tbody>{sources.map(([s, v]) => <tr key={s} className="border-t border-line"><td className="p-1.5">{s}</td><td className="p-1.5">{v.leads}</td><td className="p-1.5">{v.won}</td><td className="p-1.5">{v.leads ? Math.round((v.won / v.leads) * 100) : 0}%</td></tr>)}</tbody></table>
        </Panel>
        <Panel title="Scheduled installations">
          {scheduledInstalls.length ? scheduledInstalls.map((i) => { const c = i.customers as unknown as { id: string; first_name: string; last_name: string }; return <Link key={i.id} href={`/admin/customers/${c.id}`} className="block border-b border-line py-2 text-sm"><b>{i.scheduled_for}</b> · {c.first_name} {c.last_name}</Link>; }) : <Empty>None scheduled.</Empty>}
        </Panel>
      </div>
    </div>
  );
}

const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="border border-line bg-white p-5"><h2 className="mb-3 font-display text-lg font-semibold">{title}</h2>{children}</section>;
const Empty = ({ children }: { children: React.ReactNode }) => <p className="py-3 text-sm text-mute">{children}</p>;
