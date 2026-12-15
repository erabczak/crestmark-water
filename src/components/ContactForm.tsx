'use client';
import { useState } from 'react';
import { getAttribution, newEventId, track } from '@/lib/tracking';
import { btn } from './ui';

export default function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '', website: '' });
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = 'Enter a valid email.';
    if (f.message.trim().length < 5) er.message = 'Enter a message.';
    setErr(er);
    if (Object.keys(er).length) return;
    setState('sending');
    const eventId = newEventId('contact');
    const r = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'contact', ...f, eventId, attribution: getAttribution() }) });
    if (!r.ok) return setState('error');
    track('Lead', { content_name: 'contact_form' }, eventId);
    setState('sent');
  };

  if (state === 'sent') return <div className="card"><h3 className="font-display text-2xl">Thanks — your message was sent.</h3><p className="mt-2 text-mute">We&apos;ll reply as soon as possible.</p></div>;
  const field = (k: 'name' | 'email' | 'phone', label: string, type: string, ac: string) => (
    <div className="mb-4"><label htmlFor={k} className="mb-1.5 block text-[14.5px] font-semibold">{label}</label><input id={k} type={type} autoComplete={ac} className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />{err[k] && <p className="err">{err[k]}</p>}</div>
  );
  return (
    <form noValidate onSubmit={submit} className="card">
      {field('name', 'Name', 'text', 'name')}{field('email', 'Email', 'email', 'email')}{field('phone', 'Phone (optional)', 'tel', 'tel')}
      <div className="mb-4"><label htmlFor="message" className="mb-1.5 block text-[14.5px] font-semibold">Message</label><textarea id="message" rows={5} className="input" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />{err.message && <p className="err">{err.message}</p>}</div>
      <input tabIndex={-1} aria-hidden autoComplete="off" className="hidden" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
      <button className={btn('navy')} disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
      {state === 'error' && <p className="err mt-3">Something went wrong. Please try again.</p>}
      <p className="mt-3.5 text-[13px] text-mute">By submitting, you agree to be contacted about your inquiry. See our <a className="underline" href="/privacy">Privacy Policy</a>.</p>
    </form>
  );
}
