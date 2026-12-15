'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { concerns as CONCERNS } from '@/content';
import { scheduling } from '@/config/availability';
import { getAttribution, newEventId, track } from '@/lib/tracking';
import { btn } from './ui';
import { QUIZ_KEY } from './Quiz';

type Slots = Record<string, string[]>;
type Errors = Record<string, string>;
const pad = (n: number) => String(n).padStart(2, '0');
export const fmtTime = (t: string) => { const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`; };
export const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SMS_TEXT = 'Text me appointment reminders and updates from Crestmark Water Treatment at the number above. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.';

const initial = { zip: '', address: '', waterSource: '', bathrooms: '', existingEquipment: '', concerns: [] as string[], firstName: '', lastName: '', phone: '', email: '', smsConsent: false, website: '' };

export default function BookingFlow() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [d, setD] = useState(initial);
  const [err, setErr] = useState<Errors>({});
  const set = (k: keyof typeof initial, v: unknown) => setD((x) => ({ ...x, [k]: v }));

  const validate1 = () => {
    const e: Errors = {};
    if (!/^\d{5}$/.test(d.zip)) e.zip = 'Enter a 5-digit ZIP code.';
    else if (!/^6[0-2]\d{3}$/.test(d.zip)) e.zip = 'This ZIP looks outside our Illinois service area.';
    if (d.address.trim().length < 6) e.address = 'Enter the property street address.';
    if (!d.waterSource) e.waterSource = 'Select your water source.';
    if (!d.bathrooms) e.bathrooms = 'Select a number.';
    if (!d.existingEquipment) e.existingEquipment = 'Select one.';
    if (!d.concerns.length) e.concerns = 'Choose at least one.';
    return e;
  };
  const validate2 = () => {
    const e: Errors = {};
    if (!d.firstName.trim()) e.firstName = 'Enter your first name.';
    if (!d.lastName.trim()) e.lastName = 'Enter your last name.';
    if (!/^[2-9]\d{9}$/.test(d.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''))) e.phone = 'Enter a 10-digit US phone number.';
    if (!EMAIL.test(d.email.trim())) e.email = 'Enter a valid email address.';
    return e;
  };
  const go = (e: Errors, to: number) => {
    setErr(e);
    if (Object.keys(e).length) { document.getElementById(Object.keys(e)[0])?.focus(); return; }
    if (to === 3) track('Lead', { content_name: 'booking_contact' });
    setStep(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const payloadBase = () => {
    let quiz = null;
    try { quiz = JSON.parse(localStorage.getItem(QUIZ_KEY) || 'null'); } catch { /* ignore */ }
    return {
      property: { zip: d.zip, address: d.address.trim(), waterSource: d.waterSource, bathrooms: d.bathrooms, existingEquipment: d.existingEquipment, concerns: d.concerns },
      contact: { firstName: d.firstName.trim(), lastName: d.lastName.trim(), phone: d.phone, email: d.email.trim(), smsConsent: d.smsConsent },
      quiz, attribution: getAttribution(),
    };
  };

  const labels = ['Property', 'Contact', 'Appointment', 'Confirmation'];
  return (
    <div className="mx-auto max-w-[860px]">
      <ol className="mb-8 flex gap-1.5">
        {labels.map((l, i) => <li key={l} className={`flex-1 border-t-[3px] pt-2.5 text-[13px] font-semibold ${i + 1 === step ? 'border-turquoise text-navy' : i + 1 < step ? 'border-navy text-navy' : 'border-line text-mute'}`}>{i + 1}. {l}</li>)}
      </ol>

      {step === 1 && (
        <form noValidate className="card" onSubmit={(e) => { e.preventDefault(); go(validate1(), 2); }}>
          <h2 className="h-form">Tell us about your property</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="zip" label="ZIP code" err={err.zip}><input id="zip" className="input" inputMode="numeric" maxLength={5} autoComplete="postal-code" value={d.zip} onChange={(e) => set('zip', e.target.value.replace(/\D/g, ''))} /></Field>
            <Field id="address" label="Property address" err={err.address}><input id="address" className="input" autoComplete="street-address" value={d.address} onChange={(e) => set('address', e.target.value)} /></Field>
            <Field id="waterSource" label="Water source" err={err.waterSource}>
              <select id="waterSource" className="input" value={d.waterSource} onChange={(e) => set('waterSource', e.target.value)}>
                <option value="">Select…</option><option value="city">City water</option><option value="well">Well water</option><option value="unknown">Not sure</option>
              </select>
            </Field>
            <Field id="bathrooms" label="Number of bathrooms" err={err.bathrooms}>
              <select id="bathrooms" className="input" value={d.bathrooms} onChange={(e) => set('bathrooms', e.target.value)}>
                <option value="">Select…</option>{['1', '1.5', '2', '2.5', '3', '3.5', '4', '5+'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
          </div>
          <Field id="existingEquipment" label="Existing water treatment equipment" err={err.existingEquipment}>
            <select id="existingEquipment" className="input" value={d.existingEquipment} onChange={(e) => set('existingEquipment', e.target.value)}>
              <option value="">Select…</option>{['None', 'Water softener', 'Whole-home filter', 'Reverse osmosis', 'Multiple systems', 'Not sure'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <fieldset className="mb-6">
            <legend className="mb-2.5 text-sm font-semibold">Main water concerns</legend>
            <div className="flex flex-wrap gap-2" id="concerns" tabIndex={-1}>
              {CONCERNS.map((c) => (
                <label key={c} className="flex min-h-11 cursor-pointer items-center gap-2 border border-line px-3.5 text-[15px]">
                  <input type="checkbox" className="h-[18px] w-[18px] accent-navy" checked={d.concerns.includes(c)} onChange={() => set('concerns', d.concerns.includes(c) ? d.concerns.filter((x) => x !== c) : [...d.concerns, c])} />{c}
                </label>
              ))}
            </div>
            {err.concerns && <p className="err">{err.concerns}</p>}
          </fieldset>
          {d.waterSource === 'well' && <p className="mb-5 border-l-[3px] border-turquoise pl-3 text-[13px] text-mute">Well water homes receive a customized consultation. Our city water package pricing does not apply.</p>}
          <button className={btn('navy')} type="submit">Continue</button>
        </form>
      )}

      {step === 2 && (
        <form noValidate className="card" onSubmit={(e) => { e.preventDefault(); go(validate2(), 3); }}>
          <h2 className="h-form">How can we reach you?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="firstName" label="First name" err={err.firstName}><input id="firstName" className="input" autoComplete="given-name" value={d.firstName} onChange={(e) => set('firstName', e.target.value)} /></Field>
            <Field id="lastName" label="Last name" err={err.lastName}><input id="lastName" className="input" autoComplete="family-name" value={d.lastName} onChange={(e) => set('lastName', e.target.value)} /></Field>
            <Field id="phone" label="Phone number" err={err.phone}><input id="phone" className="input" type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={(e) => set('phone', e.target.value)} /></Field>
            <Field id="email" label="Email address" err={err.email}><input id="email" className="input" type="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} /></Field>
          </div>
          {/* Honeypot: hidden from people, bots fill it */}
          <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={d.website} onChange={(e) => set('website', e.target.value)} name="website" />
          <label className="my-3 flex cursor-pointer gap-3 text-[14.5px]">
            <input type="checkbox" className="mt-0.5 h-[22px] w-[22px] flex-none accent-navy" checked={d.smsConsent} onChange={(e) => set('smsConsent', e.target.checked)} />
            <span><b>Optional:</b> {SMS_TEXT}</span>
          </label>
          <p className="text-[13px] text-mute">By continuing, you agree to be contacted by phone or email about your consultation. See our <a className="underline" href="/privacy">Privacy Policy</a>.</p>
          <div className="mt-6 flex justify-between gap-3"><button type="button" className={`${btn('outline')} text-navy`} onClick={() => setStep(1)}>Back</button><button className={btn('navy')} type="submit">Choose a time</button></div>
        </form>
      )}

      {step === 3 && (scheduling.provider === 'calendly'
        ? <CalendlyStep d={d} onBack={() => setStep(2)} base={payloadBase} />
        : <SlotPicker onBack={() => setStep(2)} onSubmit={async (slot) => {
            const eventId = newEventId('lead');
            const res = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payloadBase(), slot, eventId, website: d.website }) });
            const out = await res.json();
            if (!res.ok) return out.error || 'Something went wrong. Please try again.';
            track('Lead', { content_name: 'consultation_request' }, eventId);
            if (out.status === 'confirmed') track('Schedule', {}, out.scheduleEventId); // only when truly confirmed
            router.push(`/schedule/manage/${out.token}?new=1`);
            return null;
          }} />)}
    </div>
  );
}

function Field({ id, label, err, children }: { id: string; label: string; err?: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-[14.5px] font-semibold">{label}</label>
      {children}
      {err && <p className="err" id={`${id}-err`}>{err}</p>}
    </div>
  );
}

/** Calendar + time slots. Also used by the manage page for rescheduling. */
export function SlotPicker({ onBack, onSubmit, exclude, cta = 'Request this time' }: { onBack?: () => void; onSubmit: (s: { date: string; time: string }) => Promise<string | null>; exclude?: string; cta?: string }) {
  const [slots, setSlots] = useState<Slots | null>(null);
  const [mode, setMode] = useState<'instant' | 'request'>('request');
  const [loadErr, setLoadErr] = useState('');
  const [month, setMonth] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = () => fetch(`/api/availability${exclude ? `?exclude=${exclude}` : ''}`, { cache: 'no-store' }).then((r) => r.json()).then((j) => {
    if (j.error) return setLoadErr(j.error);
    setSlots(j.slots); setMode(j.mode);
    const first = Object.keys(j.slots)[0];
    setMonth((m) => m ?? (first ? first.slice(0, 7) : null));
  }).catch(() => setLoadErr('Could not load availability. Please refresh.'));
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const days = useMemo(() => Object.keys(slots ?? {}), [slots]);
  if (loadErr) return <div className="card"><p className="err">{loadErr}</p></div>;
  if (!slots) return <div className="card">Loading available times…</div>;
  if (!days.length || !month) return <div className="card"><h2 className="h-form">No openings right now</h2><p className="text-mute">Please check back soon or use our contact form.</p></div>;

  const [y, m] = month.split('-').map(Number);
  const dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const lead = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const shift = (n: number) => setMonth(new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7));

  const submit = async () => {
    if (!date || !time) return;
    setBusy(true); setMsg('');
    const e = await onSubmit({ date, time });
    setBusy(false);
    if (e) { setMsg(e); setTime(null); load(); }
  };

  return (
    <div className="card">
      <h2 className="h-form">Choose a date and time</h2>
      <p className="text-mute">30-minute consultation · Times shown in Central Time</p>
      <div className="mt-6 grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <button type="button" aria-label="Previous month" className="h-11 w-11 border border-line disabled:opacity-30" disabled={month <= days[0].slice(0, 7)} onClick={() => shift(-1)}>‹</button>
            <b>{new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</b>
            <button type="button" aria-label="Next month" className="h-11 w-11 border border-line disabled:opacity-30" disabled={month >= days[days.length - 1].slice(0, 7)} onClick={() => shift(1)}>›</button>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x, i) => <div key={i} className="py-1.5 text-xs font-semibold text-mute">{x}</div>)}
            {Array.from({ length: lead }, (_, i) => <div key={`b${i}`} />)}
            {Array.from({ length: dim }, (_, i) => {
              const ds = `${month}-${pad(i + 1)}`;
              const n = slots[ds]?.length ?? 0;
              return (
                <button key={ds} type="button" disabled={!n} aria-label={`${fmtDate(ds)}${n ? `, ${n} times available` : ', unavailable'}`} onClick={() => { setDate(ds); setTime(null); }}
                  className={`flex aspect-square min-h-[42px] flex-col items-center justify-center text-[15px] ${!n ? 'font-normal text-[#b5c1cc]' : date === ds ? 'border border-navy bg-navy font-semibold text-white' : 'border border-line font-semibold hover:border-navy'}`}>
                  {i + 1}{n > 0 && <small className={`text-[10px] ${date === ds ? 'text-turquoise' : 'text-turquoise-dark'}`}>{n} open</small>}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold">{date ? fmtDate(date) : 'Select a date'}</h3>
          {date ? (
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-2">
              {slots[date]?.map((t) => <button key={t} type="button" onClick={() => setTime(t)} className={`min-h-12 border font-semibold ${time === t ? 'border-navy bg-navy text-white' : 'border-line hover:border-navy'}`}>{fmtTime(t)}</button>)}
            </div>
          ) : <p className="mt-2 text-mute">Weekday evenings and Saturdays.</p>}
        </div>
      </div>
      {msg && <p className="err mt-4" role="alert">{msg}</p>}
      {mode === 'request' && <p className="mt-4 text-[13px] text-mute">You&apos;re requesting this time. We&apos;ll contact you to confirm it.</p>}
      <div className="mt-7 flex justify-between gap-3">
        {onBack ? <button type="button" className={`${btn('outline')} text-navy`} onClick={onBack}>Back</button> : <span />}
        <button type="button" className={`${btn('primary')} disabled:opacity-40`} disabled={!time || busy} onClick={submit}>{busy ? 'Submitting…' : mode === 'instant' ? cta.replace('Request', 'Book') : cta}</button>
      </div>
    </div>
  );
}

/** Calendly mode: saves the lead, then embeds the Calendly event with prefilled details. */
function CalendlyStep({ d, onBack, base }: { d: typeof initial; onBack: () => void; base: () => unknown }) {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL;
  useEffect(() => { fetch('/api/intake', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(base()) }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!url) return <div className="card"><p className="err">Calendly is selected but NEXT_PUBLIC_CALENDLY_URL is not set.</p></div>;
  const a = getAttribution();
  const src = `${url}?embed_type=Inline&hide_gdpr_banner=1&name=${encodeURIComponent(`${d.firstName} ${d.lastName}`)}&email=${encodeURIComponent(d.email)}&utm_source=${encodeURIComponent(a.utm_source ?? '')}&utm_campaign=${encodeURIComponent(a.utm_campaign ?? '')}`;
  return (
    <div className="card">
      <iframe title="Choose a time" src={src} className="h-[720px] w-full border-0" />
      <button type="button" className={`${btn('outline')} mt-4 text-navy`} onClick={onBack}>Back</button>
    </div>
  );
}
