import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getStaff, supabaseServer } from '@/lib/supabase/server';
import { Wordmark } from '@/components/Header';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Crestmark CRM', robots: { index: false, follow: false } };

async function signOut() {
  'use server';
  const sb = await supabaseServer();
  await sb.auth.signOut();
  redirect('/admin/login');
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const staff = await getStaff();
  if (!staff) {
    const sb = await supabaseServer();
    await sb.auth.signOut();
    redirect('/admin/login?denied=1');
  }
  return (
    <div className="min-h-screen bg-mist">
      <header className="bg-midnight text-white">
        <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-5">
          <Link href="/admin"><Wordmark /></Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/admin">Dashboard</Link>
            <a href="/admin/export">Export CSV</a>
            <form action={signOut}><button className="text-[#b8cad9]">Sign out</button></form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-site px-5 py-8">{children}</main>
    </div>
  );
}
