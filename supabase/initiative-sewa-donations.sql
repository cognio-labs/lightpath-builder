-- Donation records for Gau Sewa, Swasthya Sewa and Prachar-Prasar Sewa checkout forms.
-- Run in Supabase SQL Editor after donations.sql and before deploying the updated checkout.

create extension if not exists pgcrypto;

create table if not exists gau_sewa_donations (
  id uuid primary key default gen_random_uuid(),
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'INR',
  status text not null default 'created',
  razorpay_order_id text unique not null,
  razorpay_payment_id text unique,
  payment_method text,
  donor_name text,
  donor_email text,
  donor_phone text,
  donor_pan text,
  failure_reason text,
  paid_at timestamptz,
  notes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists swasthya_seva_donations (
  id uuid primary key default gen_random_uuid(),
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'INR',
  status text not null default 'created',
  razorpay_order_id text unique not null,
  razorpay_payment_id text unique,
  payment_method text,
  donor_name text,
  donor_email text,
  donor_phone text,
  donor_pan text,
  failure_reason text,
  paid_at timestamptz,
  notes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists prachar_prasar_sewa_donations (
  id uuid primary key default gen_random_uuid(),
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'INR',
  status text not null default 'created',
  razorpay_order_id text unique not null,
  razorpay_payment_id text unique,
  payment_method text,
  donor_name text,
  donor_email text,
  donor_phone text,
  donor_pan text,
  failure_reason text,
  paid_at timestamptz,
  notes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists gau_sewa_donations_status_idx on gau_sewa_donations (status, paid_at desc);
create index if not exists swasthya_seva_donations_status_idx on swasthya_seva_donations (status, paid_at desc);
create index if not exists gau_sewa_donations_email_idx on gau_sewa_donations (lower(donor_email));
create index if not exists swasthya_seva_donations_email_idx on swasthya_seva_donations (lower(donor_email));
create index if not exists prachar_prasar_sewa_donations_status_idx on prachar_prasar_sewa_donations (status, paid_at desc);
create index if not exists prachar_prasar_sewa_donations_email_idx on prachar_prasar_sewa_donations (lower(donor_email));

alter table gau_sewa_donations enable row level security;
alter table swasthya_seva_donations enable row level security;
alter table prachar_prasar_sewa_donations enable row level security;

create or replace view sewa_donation_totals
with (security_invoker = true) as
select 'shiksha' as sewa, count(*) as donations, coalesce(sum(amount), 0) as total_raised,
       (select count(*) from shiksha_sewa_subscriptions where status = 'active') as active_monthly_donors
  from shiksha_sewa_donations where status = 'paid'
union all
select 'annapurna', count(*), coalesce(sum(amount), 0), 0
  from annapurna_sewa_donations where status = 'paid'
union all
select 'nirman', count(*), coalesce(sum(amount), 0), 0
  from nirman_sewa_donations where status = 'paid'
union all
select 'gita', count(*), coalesce(sum(amount), 0), 0
  from living_the_gita_donations where status = 'paid'
union all
select 'session', count(*), coalesce(sum(amount), 0), 0
  from personal_session_bookings where status = 'paid'
union all
select 'gau', count(*), coalesce(sum(amount), 0), 0
  from gau_sewa_donations where status = 'paid'
union all
select 'swasthya', count(*), coalesce(sum(amount), 0), 0
  from swasthya_seva_donations where status = 'paid'
union all
select 'prachar', count(*), coalesce(sum(amount), 0), 0
  from prachar_prasar_sewa_donations where status = 'paid';
