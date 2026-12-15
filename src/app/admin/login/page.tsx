import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import { Wordmark } from '@/components/Header';

export const metadata = { title: 'Staff Login', robots: { index: false } };

async function signIn(formData: FormData) {
  'use server';
  const sb = await supabaseServer();
  const { error } = await sb.auth.signInWithPassword({ email: String(formData.get('email')), password: String(formData.get('password')) });
  if (error) redirect('/admin/login?e=1');
  redirect('/admin');
}

export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string; denied?: string }> }) {
  const sp = await searchParams;
  return (
    <main className="grid min-h-screen place-items-center bg-midnight px-5">
      <form action={signIn} className="w-full max-w-sm bg-white p-8">
        <div className="mb-6 bg-midnight p-4 text-white"><Wordmark /></div>
        <h1 className="mb-5 font-display text-2xl font-semibold">Staff sign in</h1>
        {sp.e && <p className="err mb-3">Incorrect email or password.</p>}
        {sp.denied && <p className="err mb-3">This account does not have staff access.</p>}
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" className="input mb-4" />
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="input mb-6" />
        <button className="min-h-[52px] w-full rounded bg-navy font-semibold text-white">Sign in</button>
      </form>
    </main>
  );
}
