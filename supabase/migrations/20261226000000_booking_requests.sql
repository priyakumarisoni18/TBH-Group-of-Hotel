create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  booking_type text not null check (booking_type in ('room', 'table')),
  property_slug text not null check (property_slug in ('archie-regency', 'golden-leaf', 'the-hungry-bird')),
  guest_name text not null check (char_length(guest_name) between 2 and 100),
  guest_email text not null check (char_length(guest_email) <= 254),
  guest_phone text not null check (char_length(guest_phone) between 7 and 25),
  check_in date,
  check_out date,
  rooms smallint,
  guests smallint,
  booking_date date,
  booking_time time,
  status text not null default 'pending'
    check (status in ('pending', 'contacted', 'confirmed', 'declined')),
  created_at timestamptz not null default now(),
  constraint booking_request_details_match_type check (
    (
      booking_type = 'room'
      and property_slug in ('archie-regency', 'golden-leaf')
      and check_in is not null
      and check_out is not null
      and check_out > check_in
      and rooms is not null
      and rooms between 1 and 4
      and guests is not null
      and guests between 1 and 4
      and booking_date is null
      and booking_time is null
    )
    or (
      booking_type = 'table'
      and property_slug = 'the-hungry-bird'
      and booking_date is not null
      and booking_time is not null
      and guests is not null
      and guests between 1 and 5
      and check_in is null
      and check_out is null
      and rooms is null
    )
  )
);

create index if not exists booking_requests_created_at_idx
  on public.booking_requests (created_at desc);
create index if not exists booking_requests_status_idx
  on public.booking_requests (status);

create table if not exists public.booking_request_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

alter table public.booking_request_rate_limits enable row level security;
revoke all on public.booking_request_rate_limits from public, anon, authenticated;

create or replace function public.consume_booking_request_limit(
  p_ip_hash text,
  p_max_requests integer default 5,
  p_window_seconds integer default 900
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_count integer;
begin
  if p_max_requests < 1 or p_window_seconds < 1 then
    return false;
  end if;

  delete from public.booking_request_rate_limits
  where window_started_at < now() - interval '1 day';

  insert into public.booking_request_rate_limits (ip_hash, window_started_at, request_count)
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update
  set window_started_at = case
        when now() - public.booking_request_rate_limits.window_started_at
          >= make_interval(secs => p_window_seconds)
        then now()
        else public.booking_request_rate_limits.window_started_at
      end,
      request_count = case
        when now() - public.booking_request_rate_limits.window_started_at
          >= make_interval(secs => p_window_seconds)
        then 1
        else public.booking_request_rate_limits.request_count + 1
      end
  returning request_count into current_count;

  return current_count <= p_max_requests;
end;
$$;

revoke all on function public.consume_booking_request_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_booking_request_limit(text, integer, integer)
  to service_role;

alter table public.booking_requests enable row level security;

revoke all on public.booking_requests from public, anon, authenticated;
grant select on public.booking_requests to authenticated;
grant update (status) on public.booking_requests to authenticated;

create policy "Admins can view booking requests"
  on public.booking_requests
  for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update booking request status"
  on public.booking_requests
  for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
