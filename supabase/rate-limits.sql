-- Shared rate limiting, so limits hold across every server instance (Vercel).
-- Only the server (secret key) can call these functions.
create table if not exists public.rate_limits (
  key text not null,
  hit_at timestamptz not null default now()
);
create index if not exists rate_limits_key_hit_at on public.rate_limits (key, hit_at);
alter table public.rate_limits enable row level security;

-- Returns 0 when allowed (and records the hit if p_record), otherwise the
-- number of seconds until the caller may try again.
create or replace function public.rl_hit(p_key text, p_limit int, p_window_ms int, p_record boolean default true)
returns int language plpgsql security definer set search_path = public as $$
declare
  win interval := make_interval(secs => p_window_ms / 1000.0);
  n int;
  oldest timestamptz;
begin
  perform pg_advisory_xact_lock(hashtext(p_key));
  if random() < 0.02 then
    delete from rate_limits where hit_at < now() - interval '1 day';
  end if;
  select count(*), min(hit_at) into n, oldest from rate_limits where key = p_key and hit_at > now() - win;
  if n >= p_limit then
    return greatest(1, ceil(extract(epoch from (oldest + win - now())))::int);
  end if;
  if p_record then
    insert into rate_limits (key) values (p_key);
  end if;
  return 0;
end $$;

create or replace function public.rl_clear(p_key text)
returns void language sql security definer set search_path = public as $$
  delete from rate_limits where key = p_key;
$$;

revoke all on function public.rl_hit(text, int, int, boolean) from public, anon, authenticated;
revoke all on function public.rl_clear(text) from public, anon, authenticated;
grant execute on function public.rl_hit(text, int, int, boolean) to service_role;
grant execute on function public.rl_clear(text) to service_role;
