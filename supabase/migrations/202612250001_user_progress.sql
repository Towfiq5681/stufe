begin;
create table if not exists public.user_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null check (jsonb_typeof(payload) = 'object'),
 updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;
revoke all on public.user_progress from public, anon, authenticated;
grant select, insert, update on public.user_progress to authenticated;
drop policy if exists "Own study progress" on public.user_progress;
create policy "Own study progress" on public.user_progress
 for all to authenticated using ((select auth.uid()) = user_id)
 with check ((select auth.uid()) = user_id);

-- Reject a stale write even if another device saved between SELECT and UPSERT.
create or replace function public.check_progress_timestamp()
returns trigger language plpgsql set search_path = '' as $$
begin
 if new.updated_at < old.updated_at or
    (new.updated_at = old.updated_at and new.payload <> old.payload) then
    raise exception 'Progress changed on another device';
 end if;
 return new;
end;
$$;
drop trigger if exists check_progress_timestamp on public.user_progress;
create trigger check_progress_timestamp before update on public.user_progress
 for each row execute function public.check_progress_timestamp();
commit;
