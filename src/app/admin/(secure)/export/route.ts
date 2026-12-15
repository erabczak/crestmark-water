import { getStaff, supabaseServer } from '@/lib/supabase/server';

/** CSV export of all customer records (staff only; RLS enforced). */
export async function GET() {
  if (!(await getStaff())) return new Response('Unauthorized', { status: 401 });
  const db = await supabaseServer();
  const { data } = await db.from('customers').select('*, installations(package_id, equipment, scheduled_for, completed_on, sale_amount)').order('created_at', { ascending: false });
  const cols = ['created_at', 'stage', 'first_name', 'last_name', 'email', 'phone', 'sms_consent', 'address', 'zip', 'water_source', 'bathrooms', 'existing_equipment', 'concerns', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'landing_page', 'lead_type', 'lost_reason', 'package', 'equipment', 'install_scheduled', 'install_completed', 'sale_amount'];
  const q = (v: unknown) => {
    let s = Array.isArray(v) ? v.join('; ') : v == null ? '' : String(v);
    if (/^[=+\-@]/.test(s)) s = `'${s}`; // guard against spreadsheet formula injection
    return `"${s.replace(/"/g, '""')}"`;
  };
  const rows = (data ?? []).map((c) => {
    const i = (c.installations as { package_id: string; equipment: string[]; scheduled_for: string; completed_on: string; sale_amount: number }[])?.[0];
    return [...cols.slice(0, 20).map((k) => c[k]), i?.package_id, i?.equipment, i?.scheduled_for, i?.completed_on, i?.sale_amount].map(q).join(',');
  });
  return new Response([cols.join(','), ...rows].join('\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="crestmark-customers-${new Date().toISOString().slice(0, 10)}.csv"`, 'Cache-Control': 'no-store' },
  });
}
