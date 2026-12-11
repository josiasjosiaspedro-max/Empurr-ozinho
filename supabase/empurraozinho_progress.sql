-- Já aplicada no projeto Supabase compartilhado. Execute apenas em um projeto novo.
create table public.empurraozinho_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 progress jsonb not null check (jsonb_typeof(progress)='object' and octet_length(progress::text) <= 2000000),
 revision bigint not null default 1 check(revision>0),
 updated_at timestamptz not null default now()
);
alter table public.empurraozinho_progress enable row level security;
revoke all on public.empurraozinho_progress from public, anon, authenticated;
grant select, insert, update, delete on public.empurraozinho_progress to authenticated;
create policy empurrao_select on public.empurraozinho_progress for select to authenticated using ((select auth.uid())=user_id);
create policy empurrao_insert on public.empurraozinho_progress for insert to authenticated with check ((select auth.uid())=user_id);
create policy empurrao_update on public.empurraozinho_progress for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy empurrao_delete on public.empurraozinho_progress for delete to authenticated using ((select auth.uid())=user_id);
