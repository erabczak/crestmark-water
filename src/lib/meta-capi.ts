import 'server-only';
import { createHash } from 'crypto';
import { site } from '@/config/site';

/**
 * Meta Conversions API (server-side). Customer identifiers are normalized and
 * SHA-256 hashed before leaving the server, as Meta requires. Nothing sensitive
 * is ever put in a URL. event_id matches the browser Pixel event for deduplication.
 */
const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const token = process.env.META_CAPI_ACCESS_TOKEN;
export const capiConnected = Boolean(pixel && token);

const h = (v?: string | null) => (v ? createHash('sha256').update(v.trim().toLowerCase()).digest('hex') : undefined);

export type CapiUser = {
  email?: string | null; phone?: string | null; firstName?: string | null; lastName?: string | null;
  zip?: string | null; fbp?: string | null; fbc?: string | null; ip?: string | null; userAgent?: string | null; externalId?: string | null;
};

export async function sendCapiEvent(name: 'Lead' | 'Schedule' | 'Purchase' | 'ViewContent', opts: {
  eventId: string; user: CapiUser; sourceUrl?: string; value?: number; actionSource?: 'website' | 'system_generated';
}) {
  if (!capiConnected) return { skipped: true };
  const u = opts.user;
  const body = {
    data: [{
      event_name: name,
      event_time: Math.floor(Date.now() / 1000),
      event_id: opts.eventId,
      action_source: opts.actionSource ?? 'website',
      event_source_url: opts.sourceUrl ?? site.url,
      user_data: {
        em: h(u.email), ph: h(u.phone?.replace(/\D/g, '').replace(/^(?!1)/, '1')), fn: h(u.firstName), ln: h(u.lastName),
        zp: h(u.zip), ct: undefined, st: h('il'), country: h('us'), external_id: h(u.externalId),
        fbp: u.fbp || undefined, fbc: u.fbc || undefined, client_ip_address: u.ip || undefined, client_user_agent: u.userAgent || undefined,
      },
      custom_data: opts.value ? { currency: 'USD', value: opts.value } : undefined,
    }],
    ...(process.env.META_CAPI_TEST_EVENT_CODE ? { test_event_code: process.env.META_CAPI_TEST_EVENT_CODE } : {}),
  };
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${pixel}/events?access_token=${token}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    if (!res.ok) console.error('Meta CAPI', await res.text());
    return { ok: res.ok };
  } catch (e) {
    console.error('Meta CAPI', e);
    return { ok: false };
  }
}
