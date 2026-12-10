begin;

-- Extend category values
alter table public.reports
  drop constraint if exists reports_category_check;
alter table public.reports
  add constraint reports_category_check
  check (category in ('water','food','medical','rescue','shelter','transport','energy','other'));

-- Extend meeting_point values
alter table public.reports
  drop constraint if exists reports_meeting_point_check;
alter table public.reports
  add constraint reports_meeting_point_check
  check (meeting_point in ('tarqui','murcielago','sanMateo','barbasquillo','losEsteros','centro'));

-- Extend type values
alter table public.reports
  drop constraint if exists reports_type_check;
alter table public.reports
  add constraint reports_type_check
  check (type in ('need','offer','safe'));

-- Extend status values
alter table public.reports
  drop constraint if exists reports_status_check;
alter table public.reports
  add constraint reports_status_check
  check (status in ('open','claimed','resolved'));

-- New columns
alter table public.reports
  add column if not exists note text,
  add column if not exists latitude double precision,
  add column if not exists longitude double precision;

-- Grant insert on new columns
grant insert (note, latitude, longitude) on public.reports to authenticated;

-- Allow claim (update to 'claimed') by any authenticated user, not just the owner
drop policy if exists reports_claim on public.reports;
create policy reports_claim on public.reports for update to authenticated
  using (status = 'open')
  with check (status = 'claimed');

-- Keep original resolve policy (owner only)
drop policy if exists reports_resolve on public.reports;
create policy reports_resolve on public.reports for update to authenticated
  using ((select auth.uid()) = user_id and status in ('open','claimed'))
  with check ((select auth.uid()) = user_id and status = 'resolved');

commit;
