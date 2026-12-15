# Crestmark Water Treatment — Website, Booking & CRM

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Supabase · Vercel · Resend · Twilio · Google Calendar or Calendly

---

## 1. What's in this project

| Area | Where |
|---|---|
| **All editable business info** (phone, email, license, domain, images, reviews toggle) | `src/config/site.ts` |
| **All prices** + hide-unconfirmed switch | `src/config/pricing.ts` |
| **Appointment availability** (hours, duration, buffer, notice, blackout dates, provider) | `src/config/availability.ts` |
| **Site copy** (FAQ, problems, service areas, system pages) | `src/content/index.ts` |
| Public pages | `src/app/(site)/…` |
| Meta ad landing page `/city-water-package` | `src/app/(landing)/city-water-package` |
| Booking flow `/schedule` + manage/reschedule/cancel | `src/components/BookingFlow.tsx`, `src/app/(site)/schedule` |
| API (availability, bookings, contact, cron, Calendly webhook) | `src/app/api/…` |
| Admin CRM `/admin` | `src/app/admin/…` |
| Database schema + security policies | `supabase/schema.sql` |
| Tracking (Pixel, CAPI, GA4, GTM, UTM) | `src/components/Analytics.tsx`, `src/lib/tracking.ts`, `src/lib/meta-capi.ts` |

### Pages
`/` · `/water-softeners` · `/whole-home-filtration` · `/reverse-osmosis` · `/packages` · `/about` · `/service-areas` · `/faq` · `/schedule` · `/contact` · `/privacy` · `/city-water-package` · `/admin`

Every "Schedule Your Free Consultation" button links to `/schedule`.

---

## 2. Feature status: what works now vs. what needs credentials

| Feature | Works without credentials? | Needs |
|---|---|---|
| All pages, navigation, responsive layout, animations | ✅ Yes | — |
| Water problem explorer, system quiz + recommendation | ✅ Yes | — |
| Pricing (edit/hide from one file) | ✅ Yes | — |
| SEO: titles, descriptions, LocalBusiness + FAQ schema, sitemap.xml, robots.txt, Open Graph | ✅ Yes | Real domain in `NEXT_PUBLIC_SITE_URL`; `public/images/og.jpg` |
| Booking calendar (slots from your hours, 30 min + 45 min buffer, America/Chicago) | ⚠️ Shows slots | **Supabase** to save bookings |
| Appointment requests saved as **Pending** (never falsely confirmed) | ❌ | **Supabase** |
| Double-booking prevention | ❌ | **Supabase** (unique DB index + live re-check) |
| Instant confirmation + Google event creation + busy-time checking | ❌ | **Google Calendar** service account |
| Calendly instead of the built-in calendar | ❌ | Calendly URL + webhook key, `provider: 'calendly'` |
| Customer reschedule / cancel page | ❌ | **Supabase** |
| Confirmation, request-received, reminder, cancellation emails; staff alerts | ❌ | **Resend** + verified domain |
| SMS reminders (only for customers who opt in) | ❌ | **Twilio** + A2P 10DLC registration |
| Daily reminder + follow-up digest job | ❌ | `CRON_SECRET` on Vercel |
| Admin CRM (pipeline, notes, estimates, installs, revenue, maintenance, sources, CSV) | ❌ | **Supabase** + a staff account |
| Meta Pixel / GA4 / GTM | ❌ | IDs in env vars |
| Meta Conversions API (Lead, Schedule, Purchase; hashed, deduplicated) | ❌ | Pixel ID + CAPI token |
| Google reviews section | Hidden on purpose | Real reviews + `reviews.enabled = true` |

**Booking behavior, step by step:**
1. Without Google Calendar: every booking is saved as **Pending confirmation**. The customer sees and is emailed "request received, not yet confirmed." Staff press **Confirm & notify customer** in the CRM. Then the confirmation email/SMS goes out and Meta `Schedule` fires.
2. With Google Calendar and `autoConfirmWhenCalendarConnected: true`: the server re-checks Google free/busy and your database, creates the event, and confirms instantly. `Schedule` fires only then.
3. `Purchase` fires once, server-side, only when staff save an installation with a **completed date and a sale amount**.

---

## 3. Local setup

```bash
npm install
cp .env.example .env.local      # fill in what you have
npm run dev                      # http://localhost:3000
```

Requires Node 20+.

---

## 4. Database setup (Supabase)

1. Create a project at supabase.com (region: US East or US Central).
2. **SQL Editor** → paste all of `supabase/schema.sql` → Run.
3. **Project Settings → API**: copy the Project URL, `anon` key and `service_role` key into your env vars.
4. **Authentication → Users → Add user**: your email and a strong password, auto-confirm.
5. In the SQL Editor, make yourself owner:
   ```sql
   insert into public.staff (user_id, full_name, role)
   select id, 'Your Name', 'owner' from auth.users where email = 'you@example.com';
   ```
6. **Authentication → Providers → Email**: turn **off** "Allow new users to sign up."
7. Optional, recommended: enable MFA for staff accounts.

**Security model:** Row Level Security is on for every table, and the public role has no access at all. Website forms write only through server API routes that validate input. The service-role key never reaches the browser. Signed-in users see data only if they're listed in `staff`. Only owners can delete customers. `/admin` is blocked by middleware and re-checked server-side, and it's excluded from search engines.

---

## 5. Deployment (Vercel)

1. Push this folder to a private GitHub repository.
2. vercel.com → **Add New → Project** → import the repo (framework: Next.js, defaults are fine).
3. **Settings → Environment Variables**: add everything from `.env.example` that you have.
4. Deploy. Then **Settings → Domains** → add your domain and follow the DNS instructions.
5. Set `NEXT_PUBLIC_SITE_URL` to `https://www.yourdomain.com` and redeploy.
6. `vercel.json` schedules `/api/cron/reminders` daily at 9 AM Central (15:00 UTC; 10 AM during daylight time). Set `CRON_SECRET`.
7. Submit `https://www.yourdomain.com/sitemap.xml` in Google Search Console.

### Integrations
- **Resend:** add and verify your domain (DNS records), create an API key, and set `EMAIL_FROM` to an address on that domain.
- **Google Calendar:** in Google Cloud, create a project, enable the Calendar API and create a service account with a JSON key. Share your appointment calendar with the service-account email ("Make changes to events"). Set the 3 `GOOGLE_*` vars, putting the private key on one line with `\n`.
- **Calendly (alternative):** set `scheduling.provider = 'calendly'`, set `NEXT_PUBLIC_CALENDLY_URL`, and create a webhook subscription (invitee.created, invitee.canceled) to `/api/webhooks/calendly` with a signing key.
- **Twilio:** buy a local number and complete **A2P 10DLC** brand and campaign registration (required for business texting in the US). Use the opt-in wording from the booking form in the campaign.
- **Meta:** create the Pixel in Events Manager → Settings → generate a Conversions API token. Use `META_CAPI_TEST_EVENT_CODE` while testing, then remove it. Verify your domain in Business Manager.
- **GA4 / GTM:** set one or both. If GA4 runs inside GTM, leave `NEXT_PUBLIC_GA4_ID` blank to avoid double counting. The site pushes `crestmark_lead`, `crestmark_schedule` and similar events to `dataLayer`.
- **UTM:** Ads should use `?utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`. First-touch attribution plus `fbclid`, `_fbp` and `_fbc` are saved with each lead and shown in the CRM's Marketing sources panel. No personal data is ever put in URLs.

---

## 6. Go-live checklist: information and accounts I need from you

**Business details** (`src/config/site.ts`)
- [x] Business phone number: (224) 935-7422
- [x] Notification email: ejrbuilders11@gmail.com (lead alerts and customer replies; not shown publicly)
- [ ] Optional public email on your own domain
- [ ] Domain name
- [ ] Plumbing license text, exactly as it should appear (or leave blank)
- [ ] Business address, or confirm a service-area-only business
- [ ] Google Business Profile link / Place ID (for reviews later)

**Images** (put in `/public/images`, set paths in `site.ts`)
- [x] Crestmark logo (added: header, footer, favicon, structured data)
- [ ] Hero photo: luxury kitchen with running water
- [ ] Crestmark-branded equipment photos: FilterSoft Pro, FilterSoft MAX, PurePro 5-Stage, AlkaPro 800
- [ ] Signature package composite image
- [ ] Social preview image, 1200×630 (`og.jpg`)
- Until these are supplied, clean vector illustrations are shown.

**Pricing and offer** (`src/config/pricing.ts`)
- [ ] **Publishing mode is ON**: Essential, Elite and RO-only show "Custom quote". To show a price, confirm it and set `confirmed: true` on that package (or set `showUnconfirmedPrices = true`).
- [ ] Confirm which equipment goes in each package (current mapping is listed in the file)
- [ ] Confirm the **AlkaPro 800 Tankless RO** complete system with American Water Warehouse. Their public catalog listing showed AlkaPro 800 GPD *replacement filters* and a separate "7 Stage Reverse Osmosis (Tankless)" system, not a complete "AlkaPro 800" unit.
- [ ] Review the "standard installation" definition (FAQ) so it matches how you actually quote

**Content review**
- [ ] FAQ answers (installation time, salt and filter answers are intentionally general; add specifics you stand behind)
- [ ] Privacy Policy draft: attorney review and effective date
- [ ] Confirm the service-area list and that you serve every town listed

**Accounts and keys**
- [ ] Supabase project (URL, anon key, service role key) + your staff login
- [ ] Vercel account + GitHub repository
- [ ] Resend + DNS access to verify your domain (emails must be sent FROM your domain; Gmail can't be the sender, but replies go to your Gmail)
- [ ] Google Calendar service account **or** Calendly (paid plan for webhooks)
- [ ] Twilio number + A2P 10DLC registration (optional)
- [ ] Meta Pixel ID + CAPI access token; domain verification
- [ ] GA4 measurement ID and/or GTM container ID
- [ ] `CRON_SECRET`

**Before launch, test**
- [ ] Book → shows Pending → appears in CRM → Confirm → confirmation email/SMS arrives
- [ ] Try booking the same slot in two browsers → second gets "just taken"
- [ ] Reschedule and cancel from the emailed link
- [ ] Events Manager Test Events: PageView, ViewContent, Lead (browser + server, deduplicated); Schedule only after confirmation
- [ ] Record a completed installation with an amount → one Purchase event
- [ ] Mobile check on iPhone and Android; Lighthouse ≥ 90

---

## 7. Common edits
- **Change a price:** `src/config/pricing.ts` → `price`.
- **Hide unconfirmed prices:** `showUnconfirmedPrices = false`.
- **Change hours:** `src/config/availability.ts` → `weeklyHours`. Add vacation days to `blackoutDates`.
- **Turn on reviews:** only once you have real Google reviews, set `site.reviews.enabled = true` and render them in `Reviews()` (`src/components/sections.tsx`) from the Google Places API.
- **Add a town:** `src/content/index.ts` → `serviceAreas` and `townGeo`.

## 8. Notes
- This code was written and syntax-checked without installing dependencies, so the first `npm install && npm run build` is the real compile. Fix any type nits it reports. The logic is complete.
- Equipment names come from the American Water Warehouse catalog. Specs, certifications and warranties are deliberately not stated anywhere, because the public catalog shows none and dealer pricing requires login.
