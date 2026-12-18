-- Listening Map Sprint · Interactive Classroom Supabase Setup
-- 请在 Supabase Dashboard -> SQL Editor 中粘贴并执行本脚本（支持重复执行，幂等安全）。

-- 1. 课堂房间会话表：map_sessions
create table if not exists public.map_sessions (
  id text primary key,
  current_map_id text,
  target_type text not null default 'north',
  status text not null default 'waiting' check (status in ('waiting', 'active', 'revealed')),
  created_at timestamptz not null default now()
);

-- 2. 学生答题提交表：map_submissions
create table if not exists public.map_submissions (
  id uuid primary key default gen_random_uuid(),
  session_id text not null references public.map_sessions(id) on delete cascade,
  student_name text not null,
  map_id text not null,
  is_correct boolean not null,
  reaction_ms integer not null check (reaction_ms >= 0),
  click_x double precision not null,
  click_y double precision not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_map_submissions_session_map_time
  on public.map_submissions (session_id, map_id, created_at asc);

-- 3. 开启行级安全 (RLS)
alter table public.map_sessions enable row level security;
alter table public.map_submissions enable row level security;

-- 基础表权限（由 RLS 细粒度控制）
grant usage on schema public to anon, authenticated;
grant select on public.map_sessions to anon;
grant select, insert, update, delete on public.map_sessions to authenticated;
grant select, insert on public.map_submissions to anon;
grant select, insert, update, delete on public.map_submissions to authenticated;

-- 4. map_sessions RLS 策略
-- anon 仅允许 SELECT；authenticated 允许 INSERT / UPDATE / DELETE / SELECT
drop policy if exists "map_sessions_anon_select" on public.map_sessions;
create policy "map_sessions_anon_select"
  on public.map_sessions
  for select
  to anon
  using (true);

drop policy if exists "map_sessions_auth_all" on public.map_sessions;
create policy "map_sessions_auth_all"
  on public.map_sessions
  for all
  to authenticated
  using (true)
  with check (true);

-- 5. map_submissions RLS 策略
-- anon 允许 INSERT（需关联有效 session_id）与按需 SELECT；DELETE 仅限 authenticated
drop policy if exists "map_submissions_anon_insert" on public.map_submissions;
create policy "map_submissions_anon_insert"
  on public.map_submissions
  for insert
  to anon
  with check (
    length(trim(student_name)) > 0
    and exists (
      select 1 from public.map_sessions s where s.id = session_id
    )
  );

drop policy if exists "map_submissions_anon_select" on public.map_submissions;
create policy "map_submissions_anon_select"
  on public.map_submissions
  for select
  to anon
  using (
    exists (
      select 1 from public.map_sessions s where s.id = session_id
    )
  );

drop policy if exists "map_submissions_auth_all" on public.map_submissions;
create policy "map_submissions_auth_all"
  on public.map_submissions
  for all
  to authenticated
  using (true)
  with check (true);

-- 6. 开启 Realtime Publication
do $$
begin
  alter publication supabase_realtime add table public.map_sessions;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.map_submissions;
exception
  when duplicate_object then null;
end $$;
