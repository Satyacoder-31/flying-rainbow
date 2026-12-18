-- Flying Rainbow — enquiries table
-- Apply with: supabase db push   (or paste into the SQL editor)

create extension if not exists "pgcrypto";

create table if not exists public.enquiries (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  parent_name    text not null,
  child_name     text not null,
  child_age      int  not null check (child_age between 2 and 16),
  phone          text not null,
  email          text not null,
  centre         text not null,
  programme      text not null,
  preferred_date date,
  message        text,
  status         text not null default 'new',
  notified       boolean not null default false,
  source         text not null default 'website'
);

comment on table public.enquiries is
  'Consultation enquiries from the landing page. Anonymous users have no direct access — all writes go through the enquiry Edge Function.';

-- Row Level Security: ON, and anonymous users get NO read access.
-- (No anon INSERT policy either — the service_role key is used by the
-- Edge Function to insert, so the browser never touches the table.)
alter table public.enquiries enable row level security;

-- Optional: allow authenticated staff (admins) to read/manage via the
-- Supabase dashboard or authenticated clients:
-- create policy "staff_read_enquiries"
--   on public.enquiries for select
--   to authenticated
--   using (true);

-- Helpful index for the admin queue
create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);
