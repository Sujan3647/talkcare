-- TalkCare database schema for Supabase.
-- Run once: Supabase dashboard → SQL Editor → New query → paste → Run.

create extension if not exists pgcrypto;

-- ───────────── Appointments ─────────────
create table if not exists public.appointments (
  id            uuid primary key default gen_random_uuid(),
  ref           text not null unique,
  created_at    timestamptz not null default now(),
  status        text not null default 'pending'
                check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  service       text not null,
  concern       text not null default '',
  session_type  text not null,
  mode          text not null,
  date          date not null,
  time          text not null check (time ~ '^\d{2}:\d{2}$'),   -- 'HH:MM', IST
  name          text not null,
  email         text not null,
  phone         text not null,
  age_group     text not null default '',
  language      text not null default 'English',
  first_time    boolean not null default true,
  notes         text not null default ''
);

-- One active booking per slot. This is what prevents double-booking,
-- even when two people press "Confirm" at the same moment.
create unique index if not exists appointments_active_slot
  on public.appointments (date, time)
  where status <> 'cancelled';

create index if not exists appointments_date_idx on public.appointments (date);

-- Link bookings to user accounts (Supabase Auth). Null = booked as a guest.
alter table public.appointments
  add column if not exists user_id uuid references auth.users (id) on delete set null;
create index if not exists appointments_user_idx on public.appointments (user_id);

-- ───────────── Contact messages ─────────────
create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  phone       text not null default '',
  subject     text not null default '',
  message     text not null
);

-- ───────────── Newsletter subscribers ─────────────
create table if not exists public.subscribers (
  email       text primary key,
  created_at  timestamptz not null default now()
);

-- ───────────── Security ─────────────
-- Row Level Security on, with NO public policies: the browser (anon key)
-- can't read or write anything. Only the website's server, which uses the
-- service-role key, can access these tables. Personal health data stays private.
alter table public.appointments     enable row level security;
alter table public.contact_messages enable row level security;
alter table public.subscribers      enable row level security;
