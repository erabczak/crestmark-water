'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SlotPicker } from './BookingFlow';
import { btn } from './ui';

type Appt = { id: string; token: string; status: string; when: string; first: string; last: string; address: string; isNew: boolean };

export default function ManageBooking({ appt }: { appt: Appt }) {
  const [status, setStatus] = useState(appt.status);
  const [when, setWhen] = useState(appt.when);
  const [mode, setMode] = useState<'view' | 'reschedule' | 'confirmCancel'>('view');
  const [err, setErr] = useState('');

  const post = (body: object) => fetch(`/api/bookings/${appt.token}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(async (r) => ({ ok: r.ok, j: await r.json() }));

  if (mode === 'reschedule') {
    return <SlotPicker exclude={appt.id} cta="Request this time" onBack={() => setMode('view')} onSubmit={async (s) => {
      const { ok, j } = await post({ action: 'reschedule', ...s });
      if (!ok) return j.error || 'Could not reschedule.';
      setStatus(j.status);
      setWhen(`${new Date(`${s.date}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })} at ${(() => { const [h, m] = s.time.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; })()} CT`);
      setMode('view');
      return null;
    }} />;
  }

  const badges: Record<string, [string, string]> = { pending: ['Pending confirmation', 'bg-[#fff4d6] text-[#7a5200]'], confirmed: ['Confirmed', 'bg-[#dff7f0] text-[#05603a]'], cancelled: ['Cancelled', 'bg-[#fde8e8] text-[#912018]'], completed: ['Completed', 'bg-mist text-navy'] };
  const badge = badges[status] ?? [status, 'bg-mist'];
  const active = status === 'pending' || status === 'confirmed';

  return (
    <div className="card">
      <span className={`inline-block px-3 py-2 text-sm font-semibold ${badge[1]}`}>{badge[0]}</span>
      <h2 className="mt-4 font-display text-3xl font-light">
        {status === 'cancelled' ? 'Your appointment has been cancelled.' : status === 'confirmed' ? `You're confirmed, ${appt.first}.` : `Thank you, ${appt.first}. We've received your request.`}
      </h2>
      {status === 'pending' && <p className="mt-3 text-mute">Your requested time is held while we confirm it. We will contact you to confirm your appointment. <b>It is not confirmed until you hear from us.</b></p>}
      {status === 'confirmed' && <p className="mt-3 text-mute">A confirmation has been sent to your email.</p>}
      <dl className="my-6 grid gap-x-5 gap-y-2 sm:grid-cols-[150px_1fr]">
        <dt className="text-sm text-mute">Name</dt><dd className="font-medium">{appt.first} {appt.last}</dd>
        <dt className="text-sm text-mute">{status === 'pending' ? 'Requested time' : 'Date & time'}</dt><dd className="font-medium">{when}</dd>
        <dt className="text-sm text-mute">Property</dt><dd className="font-medium">{appt.address}</dd>
        <dt className="text-sm text-mute">Appointment</dt><dd className="font-medium">Free in-home water consultation, about 30 minutes</dd>
      </dl>
      {err && <p className="err">{err}</p>}
      {active && mode === 'view' && (
        <div className="flex flex-wrap gap-2.5">
          <button className={btn('navy')} onClick={() => setMode('reschedule')}>Reschedule</button>
          <button className={`${btn('outline')} text-red-700`} onClick={() => setMode('confirmCancel')}>Cancel appointment</button>
        </div>
      )}
      {mode === 'confirmCancel' && (
        <div className="border border-line p-4">
          <p className="mb-3 font-medium">Cancel this appointment?</p>
          <div className="flex flex-wrap gap-2.5">
            <button className={`${btn('primary')} bg-red-700 text-white hover:bg-red-800`} onClick={async () => { const { ok, j } = await post({ action: 'cancel' }); if (!ok) return setErr(j.error); setStatus('cancelled'); setMode('view'); }}>Yes, cancel</button>
            <button className={`${btn('outline')} text-navy`} onClick={() => setMode('view')}>Keep it</button>
          </div>
        </div>
      )}
      {status === 'cancelled' && <Link href="/schedule" className={btn('navy')}>Book a new time</Link>}
      <p className="mt-6 text-[13px] text-mute">Save this page to manage your appointment. The link is also in your email.</p>
    </div>
  );
}
