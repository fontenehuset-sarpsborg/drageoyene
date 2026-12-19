create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;
create table public.island_delivery (
 id boolean primary key default true check(id),
 token uuid not null default gen_random_uuid(),
 vapid jsonb
);
alter table public.island_delivery enable row level security;
revoke all on public.island_delivery from public,anon,authenticated;
grant select,update on public.island_delivery to service_role;
insert into public.island_delivery(id) values(true);
select cron.schedule('island-morning','0 8 * * *',$job$
 select net.http_post(
 url:='https://rdxcxruoqluttdgrmugh.supabase.co/functions/v1/game-api/send-daily',
 headers:=jsonb_build_object('Content-Type','application/json','Authorization','Bearer '||token::text),
 body:='{}'::jsonb,timeout_milliseconds:=30000)
 from public.island_delivery where id and exists(select 1 from public.push_subscriptions);
 delete from public.island_duels where expires<now();
$job$);
