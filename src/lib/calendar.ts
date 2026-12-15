import 'server-only';
import { JWT } from 'google-auth-library';
import type { Busy } from './availability';

/**
 * Google Calendar via a service account.
 * Share the Crestmark calendar with the service account email ("Make changes to events").
 */
const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const key = process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.replace(/\\n/g, '\n');
const calendarId = process.env.GOOGLE_CALENDAR_ID;

export const googleCalendarConnected = Boolean(email && key && calendarId);

let client: JWT | null = null;
async function token() {
  client ??= new JWT({ email, key, scopes: ['https://www.googleapis.com/auth/calendar'] });
  const { token } = await client.getAccessToken();
  return token!;
}

async function gcal(path: string, init: RequestInit = {}) {
  const res = await fetch(`https://www.googleapis.com/calendar/v3${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Google Calendar ${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

export async function getBusy(start: Date, end: Date): Promise<Busy[]> {
  if (!googleCalendarConnected) return [];
  const data = await gcal('/freeBusy', {
    method: 'POST',
    body: JSON.stringify({ timeMin: start.toISOString(), timeMax: end.toISOString(), items: [{ id: calendarId }] }),
  });
  return (data.calendars?.[calendarId!]?.busy ?? []).map((b: { start: string; end: string }) => ({ start: new Date(b.start), end: new Date(b.end) }));
}

export async function createEvent(e: { summary: string; description: string; location: string; start: Date; end: Date }) {
  if (!googleCalendarConnected) return null;
  // Note: no customer attendees are added, so Google does not send its own invites;
  // Crestmark's branded confirmation emails are sent by Resend instead.
  const data = await gcal(`/calendars/${encodeURIComponent(calendarId!)}/events`, {
    method: 'POST',
    body: JSON.stringify({
      summary: e.summary,
      description: e.description,
      location: e.location,
      start: { dateTime: e.start.toISOString(), timeZone: 'America/Chicago' },
      end: { dateTime: e.end.toISOString(), timeZone: 'America/Chicago' },
    }),
  });
  return data.id as string;
}

export async function deleteEvent(id: string) {
  if (!googleCalendarConnected || !id) return;
  await gcal(`/calendars/${encodeURIComponent(calendarId!)}/events/${id}`, { method: 'DELETE' }).catch(() => undefined);
}
