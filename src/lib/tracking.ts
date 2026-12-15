'use client';

/**
 * Browser-side tracking. Never pass names, emails, phones or addresses here:
 * customer identifiers are sent only server-side (hashed) via the Conversions API.
 *
 * Event policy:
 *   PageView    — every route change
 *   ViewContent — system / package / landing pages, quiz result
 *   Lead        — booking contact step completed + request submitted, contact form sent
 *   Schedule    — ONLY when the server returns status "confirmed" (or staff confirm → server CAPI)
 *   Purchase    — server-side only, when staff record a completed sale in the dashboard
 */
type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window { fbq?: Fbq; gtag?: (...args: unknown[]) => void; dataLayer?: Record<string, unknown>[] }
}

export const newEventId = (p: string) => `${p}-${crypto.randomUUID()}`;

export function track(event: 'PageView' | 'ViewContent' | 'Lead' | 'Schedule', params: Record<string, string | number> = {}, eventId?: string) {
  if (typeof window === 'undefined') return;
  window.fbq?.(event === 'PageView' ? 'track' : 'track', event, params, eventId ? { eventID: eventId } : undefined);
  const ga: Record<string, string> = { PageView: 'page_view', ViewContent: 'view_item', Lead: 'generate_lead', Schedule: 'schedule_appointment' };
  window.gtag?.('event', ga[event], params);
  window.dataLayer?.push({ event: `crestmark_${event.toLowerCase()}`, event_id: eventId, ...params });
}

const KEY = 'cm_attribution';
const FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'] as const;

/** First-touch attribution, captured on landing and sent with every form. */
export function captureAttribution() {
  try {
    const q = new URLSearchParams(location.search);
    const found = Object.fromEntries(FIELDS.filter((k) => q.get(k)).map((k) => [k, q.get(k)!.slice(0, 200)]));
    const prev = localStorage.getItem(KEY);
    if (Object.keys(found).length && !prev) {
      localStorage.setItem(KEY, JSON.stringify({ ...found, landing_page: location.pathname, referrer: document.referrer.slice(0, 300) }));
    } else if (!prev) {
      localStorage.setItem(KEY, JSON.stringify({ landing_page: location.pathname, referrer: document.referrer.slice(0, 300) }));
    }
  } catch { /* storage unavailable */ }
}

const cookie = (n: string) => document.cookie.split('; ').find((c) => c.startsWith(n + '='))?.split('=')[1];

export function getAttribution(): Record<string, string> {
  let a: Record<string, string> = {};
  try { a = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { /* ignore */ }
  const fbp = cookie('_fbp');
  let fbc = cookie('_fbc');
  if (!fbc && a.fbclid) fbc = `fb.1.${Date.now()}.${a.fbclid}`;
  return { ...a, ...(fbp ? { fbp } : {}), ...(fbc ? { fbc } : {}) };
}
