begin;
create table if not exists public.player_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 save jsonb not null check (jsonb_typeof(save)='object' and octet_length(save::text)<=1048576),
 revision bigint not null default 1 check (revision>0),
 updated_at timestamptz not null default now()
);
alter table public.player_progress enable row level security;
revoke all on public.player_progress from anon, authenticated;
grant select,insert,update on public.player_progress to authenticated;
drop policy if exists progress_read_own on public.player_progress;
create policy progress_read_own on public.player_progress for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists progress_insert_own on public.player_progress;
create policy progress_insert_own on public.player_progress for insert to authenticated with check ((select auth.uid())=user_id);
drop policy if exists progress_update_own on public.player_progress;
create policy progress_update_own on public.player_progress for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);

create table if not exists public.daily_scores (
 challenge_date date not null,
 user_id uuid not null references auth.users(id) on delete cascade,
 display_name text not null check (char_length(display_name) between 1 and 24),
 score integer not null check (score between 1 and 100000),
 updated_at timestamptz not null default now(),
 primary key (challenge_date,user_id)
);
alter table public.daily_scores enable row level security;
revoke all on public.daily_scores from anon,authenticated;
grant select(challenge_date,display_name,score) on public.daily_scores to anon,authenticated;
grant select,insert,update,delete on public.daily_scores to service_role;
drop policy if exists scores_public_read on public.daily_scores;
create policy scores_public_read on public.daily_scores for select to anon,authenticated using (true);
create index if not exists daily_scores_rank on public.daily_scores(challenge_date,score desc);

create or replace function public.submit_daily_score(p_date date,p_user uuid,p_name text,p_score integer)
returns integer language sql security invoker set search_path = '' as $$
 insert into public.daily_scores(challenge_date,user_id,display_name,score)
 values(p_date,p_user,p_name,p_score)
 on conflict(challenge_date,user_id) do update set
 score=greatest(public.daily_scores.score,excluded.score),
 display_name=case when excluded.score>=public.daily_scores.score then excluded.display_name else public.daily_scores.display_name end,
 updated_at=now()
 returning score;
$$;
revoke all on function public.submit_daily_score(date,uuid,text,integer) from public,anon,authenticated;
grant execute on function public.submit_daily_score(date,uuid,text,integer) to service_role;

create table if not exists public.push_subscriptions (
 endpoint text primary key check(length(endpoint)<=2048),
 user_id uuid not null references auth.users(id) on delete cascade,
 subscription jsonb not null check(octet_length(subscription::text)<=8192),
 last_sent date,
 updated_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon,authenticated;
grant select,insert,update,delete on public.push_subscriptions to service_role;
commit;
