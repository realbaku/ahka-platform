-- Phase 1: the shared profile.
-- One row per user. Deleted automatically when the auth user is deleted.
-- Data minimisation: no BSN, IBAN, document numbers or address beyond city.

create type public.leerweg as enum ('bbl', 'bol');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  birth_date date not null,
  first_name text not null default '',
  last_name text not null default '',
  email text not null default '',
  phone text not null default '',
  city text not null default '',
  -- Opleiding
  mbo_niveau smallint check (mbo_niveau between 1 and 4),
  richting text not null default '',
  crebo text not null default '' check (crebo ~ '^[0-9]{0,5}$'),
  leerweg public.leerweg,
  school text not null default '',
  -- Lists, stored as JSON arrays (shape validated in the app with zod)
  werkervaring jsonb not null default '[]'::jsonb check (jsonb_typeof(werkervaring) = 'array'),
  stages jsonb not null default '[]'::jsonb check (jsonb_typeof(stages) = 'array'),
  talen jsonb not null default '[]'::jsonb check (jsonb_typeof(talen) = 'array'),
  skills text[] not null default '{}',
  hobbies text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Shared profile reused by all tools. One row per auth user.';

-- Age gate and updated_at. A CHECK constraint cannot use current_date
-- reliably, so the 16+ rule is enforced in a trigger.
create function public.profiles_before_write()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.birth_date > (current_date - interval '16 years')::date then
    raise exception 'Je moet minimaal 16 jaar zijn.' using errcode = 'check_violation';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_before_write
before insert or update on public.profiles
for each row execute function public.profiles_before_write();

-- Row Level Security: a user can only see and change their own row.
alter table public.profiles enable row level security;

create policy "profiles: select own" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy "profiles: insert own" on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

create policy "profiles: update own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- No delete policy: deleting happens only through account deletion
-- (auth user delete cascades to this row).

grant select, insert, update on public.profiles to authenticated;
revoke all on public.profiles from anon;
