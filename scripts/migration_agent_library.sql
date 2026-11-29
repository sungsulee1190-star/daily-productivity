create schema if not exists agent_library_private;
revoke all on schema agent_library_private from public, anon, authenticated;
create table agent_library_private.owner_identity (provider_id text primary key);
create function public.can_read_agent_library() returns boolean
language sql stable security definer set search_path = '' as $$
 select exists (select 1 from auth.identities i join agent_library_private.owner_identity o using(provider_id)
 where i.provider='google' and i.user_id=(select auth.uid()))
 and coalesce((select auth.jwt())->'amr' @> '[{"method":"oauth"}]'::jsonb,false)
$$;
revoke all on function public.can_read_agent_library() from public, anon;
grant execute on function public.can_read_agent_library() to authenticated;
create table public.agent_library_documents (
 slug text primary key, family text not null, title text not null, source text not null,
 revision text not null, content text not null, updated_at timestamptz not null default now()
);
alter table public.agent_library_documents enable row level security;
revoke all on public.agent_library_documents from public, anon, authenticated;
grant select on public.agent_library_documents to authenticated;
create policy owner_read on public.agent_library_documents for select to authenticated using ((select public.can_read_agent_library()));
create table public.agent_library_suggestions (
 id uuid primary key default gen_random_uuid(), slug text not null references public.agent_library_documents(slug),
 base_revision text not null, body text not null check (length(trim(body)) between 1 and 8000),
 user_id uuid not null default auth.uid(), created_at timestamptz not null default now()
);
alter table public.agent_library_suggestions enable row level security;
revoke all on public.agent_library_suggestions from public, anon, authenticated;
grant select,insert on public.agent_library_suggestions to authenticated;
grant update(body) on public.agent_library_suggestions to authenticated;
create policy owner_suggestions on public.agent_library_suggestions for all to authenticated using (user_id=(select auth.uid()) and (select public.can_read_agent_library())) with check (user_id=(select auth.uid()) and (select public.can_read_agent_library()));
