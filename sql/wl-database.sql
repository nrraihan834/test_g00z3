-- g00z whitelist table for Supabase.
-- Run once: Supabase dashboard > SQL Editor > paste all of this > Run.

create table public.wl_applications (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  x_handle     text not null check (x_handle ~ '^[a-z0-9_]{1,15}$'),
  wallet       text not null check (wallet ~ '^0x[a-f0-9]{40}$'),
  comment_link text not null check (length(comment_link) <= 300),
  post_link    text not null check (length(post_link) <= 300),
  referred_by  text check (referred_by ~ '^[a-z0-9_]{1,15}$'),
  status       text not null default 'pending'
);

-- one application per X account and per wallet
create unique index wl_unique_handle on public.wl_applications (x_handle);
create unique index wl_unique_wallet on public.wl_applications (wallet);

-- the public website key can only ADD rows, never read, change or delete them
alter table public.wl_applications enable row level security;
create policy "anyone can apply" on public.wl_applications
  for insert to anon with check (status = 'pending');

-- To see applicants: Table Editor > wl_applications.
-- Referral ranking (SQL Editor):
-- select referred_by, count(*) from public.wl_applications
--   where referred_by is not null group by 1 order by 2 desc;
