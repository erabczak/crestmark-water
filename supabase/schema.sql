-- =====================================================================
-- Crestmark Water Treatment — Supabase schema
-- Run once in Supabase > SQL Editor. Safe to re-run (idempotent where practical).
-- Security model:
--   * Row Level Security is ON for every table.
--   * The public (anon) role has NO policies → cannot read or write anything.
--   * Website forms write through server API routes using the service-role key.
--   * Signed-in users can access data ONLY if they are listed in public.staff.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Staff ----------
create table if not exists public.staff (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  role       text not null default 'staff' check (role in ('owner','staff')),
  created_at timestamptz not null default now()
);

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff where user_id = auth.uid());
$$;

create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff where user_id = auth.uid() and role = 'owner');
$$;

-- ---------- Customers / leads ----------
create table if not exists public.customers (
  id                 uuid primary key default gen_random_uuid(),
  first_name         text not null,
  last_name          text not null default '',
  email              text,
  phone              text,                    -- 10 digits, US
  sms_consent        boolean not null default false,
  sms_consent_at     timestamptz,
  sms_consent_text   text,
  address            text,
  city               text,
  zip                text,
  water_source       text check (water_source in ('city','well','unknown')),
  bathrooms          text,
  existing_equipment text,
  concerns           text[] not null default '{}',
  quiz               jsonb,
  stage              text not null default 'New Lead' check (stage in
                     ('New Lead','Contacted','Consultation Scheduled','Estimate Sent',
                      'Installation Scheduled','Completed','Follow-Up','Lost Lead')),
  lead_type          text not null default 'booking' check (lead_type in ('booking','contact','calendly','manual')),
  lost_reason        text,
  -- marketing attribution (first touch)
  utm_source text, utm_medium text, utm_campaign text, utm_content text, utm_term text,
  fbclid text, gclid text, fbp text, fbc text, landing_page text, referrer text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index if not exists customers_stage_idx on public.customers(stage);
create index if not exists customers_email_idx on public.customers(lower(email));

-- ---------- Appointments ----------
create table if not exists public.appointments (
  id               uuid primary key default gen_random_uuid(),
  customer_id      uuid not null references public.customers(id) on delete cascade,
  kind             text not null default 'consultation' check (kind in ('consultation','installation','maintenance')),
  starts_at        timestamptz not null,
  ends_at          timestamptz not null,
  status           text not null default 'pending' check (status in ('pending','confirmed','cancelled','completed','no_show')),
  google_event_id  text,
  manage_token     text not null unique default encode(gen_random_bytes(24),'hex'),
  reminder_sent_at timestamptz,
  created_at       timestamptz not null default now()
);
-- Hard guarantee against double booking of the same consultation slot.
create unique index if not exists appointments_no_double_booking
  on public.appointments(starts_at) where kind = 'consultation' and status in ('pending','confirmed');
create index if not exists appointments_starts_idx on public.appointments(starts_at);

-- ---------- Notes ----------
create table if not exists public.notes (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  author_id   uuid references auth.users(id),
  body        text not null,
  created_at  timestamptz not null default now()
);

-- ---------- Estimates ----------
create table if not exists public.estimates (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  package_id  text,
  amount      numeric(10,2) not null,
  status      text not null default 'sent' check (status in ('draft','sent','accepted','declined')),
  sent_on     date default current_date,
  created_at  timestamptz not null default now()
);

-- ---------- Installations / sales ----------
create table if not exists public.installations (
  id                  uuid primary key default gen_random_uuid(),
  customer_id         uuid not null references public.customers(id) on delete cascade,
  package_id          text,
  equipment           text[] not null default '{}',
  scheduled_for       date,
  completed_on        date,
  sale_amount         numeric(10,2),
  purchase_event_sent boolean not null default false,
  created_at          timestamptz not null default now()
);

-- ---------- Follow-ups & maintenance reminders ----------
create table if not exists public.tasks (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  kind        text not null default 'follow_up' check (kind in ('follow_up','maintenance')),
  title       text not null,
  due_on      date not null,
  done        boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists tasks_due_idx on public.tasks(due_on) where not done;

-- ---------- updated_at trigger ----------
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists customers_touch on public.customers;
create trigger customers_touch before update on public.customers for each row execute function public.touch_updated_at();

-- ---------- Row Level Security ----------
alter table public.staff         enable row level security;
alter table public.customers     enable row level security;
alter table public.appointments  enable row level security;
alter table public.notes         enable row level security;
alter table public.estimates     enable row level security;
alter table public.installations enable row level security;
alter table public.tasks         enable row level security;

drop policy if exists staff_read on public.staff;
create policy staff_read on public.staff for select to authenticated using (public.is_staff());
drop policy if exists staff_owner_write on public.staff;
create policy staff_owner_write on public.staff for all to authenticated using (public.is_owner()) with check (public.is_owner());

do $$
declare t text;
begin
  foreach t in array array['customers','appointments','notes','estimates','installations','tasks'] loop
    execute format('drop policy if exists %I_staff_all on public.%I', t, t);
    execute format('create policy %I_staff_all on public.%I for all to authenticated using (public.is_staff()) with check (public.is_staff())', t, t);
  end loop;
end $$;

-- Customer deletion limited to owners
drop policy if exists customers_staff_all on public.customers;
create policy customers_staff_select on public.customers for select to authenticated using (public.is_staff());
create policy customers_staff_insert on public.customers for insert to authenticated with check (public.is_staff());
create policy customers_staff_update on public.customers for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy customers_owner_delete on public.customers for delete to authenticated using (public.is_owner());

-- =====================================================================
-- AFTER RUNNING: make yourself the owner.
-- 1. Supabase > Authentication > Users > "Add user" (email + password, auto-confirm).
-- 2. Run, with your email:
--    insert into public.staff (user_id, full_name, role)
--    select id, 'Your Name', 'owner' from auth.users where email = 'you@example.com';
-- 3. Authentication > Providers > Email: turn OFF "Allow new users to sign up".
-- =====================================================================
