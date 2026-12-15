import { scheduling } from '@/config/availability';

const pad = (n: number) => String(n).padStart(2, '0');
const tz = scheduling.timeZone;

/** 'YYYY-MM-DD' for "now" in America/Chicago */
export function todayInTz(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(now);
}

export function addDays(date: string, n: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const weekday = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();
const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const toTime = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

/** Convert a wall-clock time in America/Chicago to a UTC Date (DST-aware). */
export function zonedToUtc(date: string, time: string) {
  const [y, mo, d] = date.split('-').map(Number);
  const [h, mi] = time.split(':').map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(new Date(guess))
      .map((p) => [p.type, p.value]),
  );
  const asTz = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return new Date(guess - (asTz - guess));
}

export function formatInTz(d: Date | string, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', { timeZone: tz, ...opts }).format(new Date(d));
}

/** All configured slot start times for a date ('HH:MM'), before conflicts are removed. */
export function baseSlots(date: string): string[] {
  if (scheduling.blackoutDates.includes(date)) return [];
  const out: string[] = [];
  for (const [start, end] of scheduling.weeklyHours[weekday(date)] ?? []) {
    let t = toMin(start);
    while (t + scheduling.consultationMinutes <= toMin(end)) {
      out.push(toTime(t));
      t += scheduling.consultationMinutes + scheduling.travelBufferMinutes;
    }
  }
  return out;
}

export type Busy = { start: Date; end: Date };

/**
 * Open slots between two dates, excluding: minimum notice, existing bookings
 * (each padded by the travel buffer on both sides) and external busy times.
 */
export function openSlots(from: string, to: string, busy: Busy[], now = new Date()) {
  const result: Record<string, string[]> = {};
  const earliest = now.getTime() + scheduling.minimumNoticeHours * 3600_000;
  const pad = scheduling.travelBufferMinutes * 60_000;
  for (let d = from; d <= to; d = addDays(d, 1)) {
    const free = baseSlots(d).filter((t) => {
      const s = zonedToUtc(d, t).getTime();
      const e = s + scheduling.consultationMinutes * 60_000;
      if (s < earliest) return false;
      return !busy.some((b) => s < b.end.getTime() + pad && e > b.start.getTime() - pad);
    });
    if (free.length) result[d] = free;
  }
  return result;
}

export function bookingWindow(now = new Date()) {
  const today = todayInTz(now);
  return { from: today, to: addDays(today, scheduling.bookingWindowDays) };
}
