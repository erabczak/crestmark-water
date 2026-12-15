'use client';
import { useState } from 'react';
import { concerns } from '@/content';
import { recommend, type QuizAnswers } from '@/lib/recommend';
import { track } from '@/lib/tracking';
import { ScheduleButton, btn } from './ui';

type Q = { key: keyof QuizAnswers; q: string; options?: string[]; multi?: boolean };
const QUESTIONS: Q[] = [
  { key: 'zip', q: 'What is your ZIP code?' },
  { key: 'water', q: 'Do you have city water or well water?', options: ['City water', 'Well water', 'Not sure'] },
  { key: 'people', q: 'How many people live in your home?', options: ['1–2', '3–4', '5–6', '7+'] },
  { key: 'baths', q: 'How many bathrooms do you have?', options: ['1–2', '2.5–3', '3.5–4', '5+'] },
  { key: 'concerns', q: 'What water concerns are you experiencing?', options: concerns, multi: true },
  { key: 'softener', q: 'Do you currently have a water softener?', options: ['Yes', 'No', 'Not sure'] },
  { key: 'drink', q: 'Are you interested in filtered drinking water?', options: ['Yes', 'No', 'Maybe'] },
];
export const QUIZ_KEY = 'cm_quiz';

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<QuizAnswers>({});
  const [err, setErr] = useState('');
  const q = QUESTIONS[step];

  const next = (answers = a) => {
    if (q.key === 'zip' && !/^\d{5}$/.test(answers.zip ?? '')) return setErr('Enter a 5-digit ZIP code.');
    const v = answers[q.key];
    if (q.key !== 'zip' && (!v || (Array.isArray(v) && !v.length))) return setErr('Choose an option to continue.');
    setErr('');
    if (step === QUESTIONS.length - 1) {
      const r = recommend(answers);
      // Saved locally and attached to the lead when the booking form is submitted.
      try { localStorage.setItem(QUIZ_KEY, JSON.stringify({ ...answers, recommendation: r.id })); } catch { /* ignore */ }
      track('ViewContent', { content_name: 'quiz_result', content_category: r.id });
    }
    setStep(step + 1);
  };

  if (step >= QUESTIONS.length) {
    const r = recommend(a);
    return (
      <div className="mx-auto mt-10 max-w-[780px] border border-line bg-white p-6 text-ink md:p-12">
        <div className="mb-7 h-[3px] bg-turquoise" />
        <p className="text-sm font-semibold text-turquoise-dark">Your preliminary recommendation</p>
        <div className="my-4 border-l-[3px] border-turquoise pl-5"><h3 className="font-display text-2xl font-semibold">{r.title}</h3><p className="mt-2 text-mute">{r.detail}</p></div>
        <p className="text-[13px] text-mute">This is a starting point. Your final recommendation follows an in-person water test and plumbing review. Your answers will be attached to your consultation request.</p>
        <div className="mt-6 flex flex-wrap justify-between gap-3"><button className={`${btn('outline')} text-navy`} onClick={() => { setStep(0); setA({}); }}>Start over</button><ScheduleButton /></div>
      </div>
    );
  }

  const selected = (o: string) => (q.multi ? ((a[q.key] as string[] | undefined) ?? []).includes(o) : a[q.key] === o);
  const pick = (o: string) => {
    if (q.multi) {
      const cur = (a[q.key] as string[] | undefined) ?? [];
      setA({ ...a, [q.key]: cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o] });
    } else {
      const n = { ...a, [q.key]: o };
      setA(n);
      next(n);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-[780px] border border-line bg-white p-6 text-ink md:p-12">
      <div className="mb-7 h-[3px] bg-line"><i className="block h-full bg-turquoise transition-all" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} /></div>
      <p className="text-[13px] text-mute">Question {step + 1} of {QUESTIONS.length}</p>
      <h3 className="mt-1 font-display text-[clamp(22px,3vw,28px)] font-medium">{q.q}</h3>
      {q.options ? (
        <div className="my-6 grid gap-2.5 sm:grid-cols-2">
          {q.options.map((o) => <button key={o} aria-pressed={selected(o)} onClick={() => pick(o)} className={`min-h-14 border px-4 text-left font-medium ${selected(o) ? 'border-navy bg-navy text-white' : 'border-line hover:border-navy'}`}>{o}</button>)}
        </div>
      ) : (
        <div className="my-6 max-w-[260px]">
          <label htmlFor="quiz-zip" className="mb-1.5 block text-sm font-semibold">ZIP code</label>
          <input id="quiz-zip" inputMode="numeric" maxLength={5} autoComplete="postal-code" value={a.zip ?? ''} onChange={(e) => setA({ ...a, zip: e.target.value.replace(/\D/g, '') })} className="input" />
        </div>
      )}
      {err && <p className="text-sm text-red-700" role="alert">{err}</p>}
      <div className="mt-3 flex justify-between gap-3">
        <button className={`${btn('outline')} text-navy ${step ? '' : 'invisible'}`} onClick={() => setStep(step - 1)}>Back</button>
        {(q.multi || !q.options) && <button className={btn('navy')} onClick={() => next()}>{step === QUESTIONS.length - 1 ? 'See my recommendation' : 'Next'}</button>}
      </div>
    </div>
  );
}
