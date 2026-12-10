begin;

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  type text not null check (type in ('need', 'offer')),
  category text not null check (category in ('water', 'food')),
  meeting_point text not null check (meeting_point in ('tarqui', 'murcielago', 'sanMateo')),
  status text not null default 'open' check (status in ('open', 'resolved')),
  created_at timestamptz not null default now()
);

alter table public.reports enable row level security;

revoke all on public.reports from public, anon, authenticated;
grant select on public.reports to authenticated;
grant insert (type, category, meeting_point) on public.reports to authenticated;
grant update (status) on public.reports to authenticated;

drop policy if exists reports_read on public.reports;
create policy reports_read on public.reports for select to authenticated using (true);

drop policy if exists reports_publish on public.reports;
create policy reports_publish on public.reports for insert to authenticated
  with check ((select auth.uid()) = user_id and status = 'open');

drop policy if exists reports_resolve on public.reports;
create policy reports_resolve on public.reports for update to authenticated
  using ((select auth.uid()) = user_id and status = 'open')
  with check ((select auth.uid()) = user_id and status = 'resolved');

create index if not exists reports_created_at_idx on public.reports (created_at desc);
create index if not exists reports_user_id_idx on public.reports (user_id);

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'reports'
  ) then
    alter publication supabase_realtime add table public.reports;
  end if;
end
$$;

commit;
