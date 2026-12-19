create table public.island_duels (
 code text primary key, host uuid not null, guest uuid, state jsonb not null,
 rev int not null default 0, expires timestamptz default(now()+interval '1 day') not null
);
alter table public.island_duels enable row level security;
revoke all on public.island_duels from public,anon,authenticated;
grant select, insert, update, delete on public.island_duels to service_role;
create index duel_expiry on public.island_duels(expires);
