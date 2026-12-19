-- ZZP Kickstart hub, fase 1: profielen, voortgang en check-ins.
-- Inloggen gaat via Supabase Auth met een e-mailcode (OTP). Zet in de mailtemplate
-- "Magic Link" zowel {{ .Token }} (de code) als {{ .ConfirmationURL }} (de knop).

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  profiel jsonb not null,
  startweek smallint not null check (startweek between 1 and 12),
  startdatum date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.task_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  task_id text not null,
  klaar boolean not null default true,
  door text not null check (door in ('startcheck', 'zelf')),
  datum date not null,
  primary key (user_id, task_id)
);

create table if not exists public.checkins (
  user_id uuid not null references auth.users (id) on delete cascade,
  week smallint not null check (week between 1 and 12),
  checkin jsonb not null,
  created_at timestamptz not null default now(),
  primary key (user_id, week)
);

alter table public.profiles enable row level security;
alter table public.task_progress enable row level security;
alter table public.checkins enable row level security;

-- Iedereen ziet en wijzigt alleen zijn eigen rijen.
create policy "eigen profiel" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "eigen voortgang" on public.task_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "eigen check-ins" on public.checkins for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger profiles_updated before update on public.profiles for each row execute function public.touch_updated_at();

-- "Verwijder mijn account": wist het account; de cascade wist profiel, voortgang en check-ins.
create or replace function public.verwijder_mijn_account() returns void
language sql security definer set search_path = public, auth as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.verwijder_mijn_account() from public;
grant execute on function public.verwijder_mijn_account() to authenticated;

-- ---------------------------------------------------------------------------
-- Fase 1b: inhoud in de database in plaats van in src/content.
-- Leesbaar voor iedereen, alleen te wijzigen door de redactie (service role).
-- ---------------------------------------------------------------------------

create table if not exists public.weeks (
  nr smallint primary key check (nr between 1 and 12),
  titel text not null,
  doel text not null,
  klaar_als text not null,
  sjabloon text not null
);

create table if not exists public.tasks (
  id text primary key,
  week smallint not null references public.weeks (nr),
  volgorde smallint not null,
  titel text not null,
  minuten smallint not null check (minuten <= 20),
  waarom text not null,
  stappen text[] not null,
  knop_label text,
  knop_url text,
  bronnen jsonb not null default '[]', -- [{label, url}]
  klaar_als text not null,
  voorwaarde text, -- bijvoorbeeld "naast=baan"
  status text not null default 'actief' check (status in ('actief', 'wordt nagekeken')),
  gewijzigd_door text,
  gewijzigd_op timestamptz default now()
);

create table if not exists public.bedragen (
  key text primary key,
  label text not null,
  waarde numeric not null,
  eenheid text not null,
  jaar smallint not null,
  bron_label text not null,
  bron_url text not null,
  nagelezen date not null,
  volgende_controle date not null
);

alter table public.weeks enable row level security;
alter table public.tasks enable row level security;
alter table public.bedragen enable row level security;
create policy "inhoud lezen" on public.weeks for select using (true);
create policy "inhoud lezen" on public.tasks for select using (true);
create policy "inhoud lezen" on public.bedragen for select using (true);
