-- Website forms (contact, volunteer, event registration) are saved here.
-- Run once in Supabase → SQL Editor. Safe to re-run.
-- View the entries in Supabase → Table Editor → form_submissions.

do $$ begin
  create type submission_type as enum ('book_session', 'contact', 'callback');
exception when duplicate_object then null; end $$;

do $$ begin
  create type submission_status as enum ('new', 'contacted', 'closed');
exception when duplicate_object then null; end $$;

create table if not exists public.form_submissions (
  id          uuid primary key default gen_random_uuid(),
  type        submission_type not null,
  name        text not null,
  email       text,
  phone       text,
  message     text,
  meta        jsonb,                                  -- source, event, city, attendees, passId
  status      submission_status not null default 'new',
  admin_notes text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists form_submissions_created_idx on public.form_submissions (created_at desc);

-- Read and written only by the server (service-role key). No public access.
alter table public.form_submissions enable row level security;
grant select, insert, update, delete on public.form_submissions to service_role;

-- Make the API notice the new table straight away.
notify pgrst, 'reload schema';
