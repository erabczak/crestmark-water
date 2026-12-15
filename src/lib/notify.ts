import 'server-only';
import { Resend } from 'resend';
import { site } from '@/config/site';
import { formatInTz } from './availability';

/* ---------------- Email (Resend) ---------------- */
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const from = process.env.EMAIL_FROM || 'Crestmark Water Treatment <onboarding@resend.dev>';
export const emailConnected = Boolean(resend);

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);

function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#F4F7FA;font-family:Helvetica,Arial,sans-serif;color:#0D1B2A">
  <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
  <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff">
  <tr><td style="background:#00152B;padding:24px 32px;color:#fff;font-weight:700;letter-spacing:3px">CRESTMARK<div style="font-size:10px;letter-spacing:3px;color:#00C7DC;font-weight:500;margin-top:4px">WATER TREATMENT</div></td></tr>
  <tr><td style="padding:32px"><h1 style="font-size:22px;font-weight:600;margin:0 0 16px">${title}</h1>${body}</td></tr>
  <tr><td style="padding:20px 32px;border-top:1px solid #DFE6EE;font-size:12px;color:#56677A">${site.name} · Chicago &amp; surrounding suburbs${site.phone ? ` · ${site.phone}` : ''}</td></tr>
  </table></td></tr></table></body></html>`;
}

type Appt = { first_name: string; starts_at: string; address: string; manage_token: string };
const when = (a: Appt) => formatInTz(a.starts_at, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' CT';
const manageUrl = (a: Appt) => `${site.url}/schedule/manage/${a.manage_token}`;
const details = (a: Appt) => `<table style="font-size:15px;line-height:1.6;margin:16px 0"><tr><td style="color:#56677A;padding-right:16px">When</td><td>${esc(when(a))}</td></tr><tr><td style="color:#56677A;padding-right:16px">Where</td><td>${esc(a.address)}</td></tr><tr><td style="color:#56677A;padding-right:16px">What</td><td>Free in-home water consultation (about 30 minutes)</td></tr></table>
<p><a href="${manageUrl(a)}" style="display:inline-block;background:#00C7DC;color:#00152B;padding:12px 20px;text-decoration:none;font-weight:600">Reschedule or cancel</a></p>`;

async function send(to: string, subject: string, html: string) {
  if (!resend) return { skipped: true };
  const { error } = await resend.emails.send({ from, to, subject, html, replyTo: site.notifyEmail }); // customer replies go to your inbox
  if (error) console.error('Resend error', error);
  return { ok: !error };
}

export const emails = {
  requestReceived: (to: string, a: Appt) =>
    send(to, 'We received your consultation request', layout(`Thanks, ${esc(a.first_name)}. Your request is in.`, `<p>We received your request for the time below. <b>It is not confirmed yet.</b> We'll contact you shortly to confirm.</p>${details(a)}`)),
  confirmed: (to: string, a: Appt) =>
    send(to, 'Your Crestmark consultation is confirmed', layout(`You're confirmed, ${esc(a.first_name)}.`, `<p>Your free in-home water consultation is confirmed.</p>${details(a)}<p style="font-size:14px;color:#56677A">Please have access to your main water line, water heater and kitchen sink.</p>`)),
  reminder: (to: string, a: Appt) =>
    send(to, 'Reminder: your Crestmark consultation', layout('See you soon.', `<p>This is a reminder of your upcoming consultation.</p>${details(a)}`)),
  cancelled: (to: string, a: Appt) =>
    send(to, 'Your consultation has been cancelled', layout('Your appointment was cancelled.', `<p>Your consultation on ${esc(when(a))} has been cancelled. You can book a new time any time at <a href="${site.url}/schedule">${site.url.replace(/^https?:\/\//, '')}/schedule</a>.</p>`)),
  staffNewLead: (subject: string, rows: Record<string, unknown>) => {
    const to = process.env.STAFF_NOTIFY_EMAIL || site.notifyEmail;
    if (!to) return Promise.resolve({ skipped: true });
    const body = `<table style="font-size:14px">${Object.entries(rows).map(([k, v]) => `<tr><td style="color:#56677A;padding:4px 16px 4px 0">${esc(k)}</td><td>${esc(String(v ?? ''))}</td></tr>`).join('')}</table><p><a href="${site.url}/admin">Open dashboard</a></p>`;
    return send(to, subject, layout(subject, body));
  },
};

/* ---------------- SMS (Twilio REST, no SDK needed) ---------------- */
const sid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_FROM_NUMBER;
export const smsConnected = Boolean(sid && authToken && fromNumber);

/** Only call for customers with sms_consent = true. */
export async function sendSms(toE164: string, body: string) {
  if (!smsConnected) return { skipped: true };
  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(`${sid}:${authToken}`).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ To: toE164, From: fromNumber!, Body: `${body} Reply STOP to opt out.` }),
  });
  if (!res.ok) console.error('Twilio error', await res.text());
  return { ok: res.ok };
}
export const smsText = {
  confirmed: (a: Appt) => `Crestmark Water Treatment: your free consultation is confirmed for ${when(a)}. Manage: ${manageUrl(a)}`,
  reminder: (a: Appt) => `Crestmark Water Treatment reminder: consultation ${when(a)}. Manage: ${manageUrl(a)}`,
};
