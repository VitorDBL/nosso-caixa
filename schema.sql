-- Nosso Caixa: estrutura do banco (rodar uma vez no SQL Editor do Supabase)
create extension if not exists pgcrypto;

create table if not exists casais (
  id uuid primary key default gen_random_uuid(),
  nome text,
  codigo text unique not null default upper(substr(md5(random()::text), 1, 6)),
  criado_em timestamptz default now()
);

create table if not exists membros (
  casal_id uuid references casais on delete cascade,
  user_id uuid references auth.users on delete cascade,
  slot text check (slot in ('p1','p2')),
  criado_em timestamptz default now(),
  primary key (casal_id, user_id),
  unique (casal_id, slot)
);

create table if not exists itens (
  id uuid primary key default gen_random_uuid(),
  casal_id uuid not null references casais on delete cascade,
  tipo text not null,
  dados jsonb not null default '{}'::jsonb,
  criado_em timestamptz default now(),
  atualizado_em timestamptz default now()
);
create index if not exists itens_casal_idx on itens (casal_id);

alter table casais enable row level security;
alter table membros enable row level security;
alter table itens enable row level security;

create or replace function meus_casais() returns setof uuid
language sql security definer stable set search_path = public as $$
  select casal_id from membros where user_id = auth.uid()
$$;

drop policy if exists casais_ler on casais;
create policy casais_ler on casais for select using (id in (select meus_casais()));
drop policy if exists casais_editar on casais;
create policy casais_editar on casais for update using (id in (select meus_casais()));
drop policy if exists membros_ler on membros;
create policy membros_ler on membros for select using (casal_id in (select meus_casais()));
drop policy if exists itens_tudo on itens;
create policy itens_tudo on itens for all
  using (casal_id in (select meus_casais()))
  with check (casal_id in (select meus_casais()));

create or replace function criar_casal(p_nome text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if auth.uid() is null then raise exception 'Faça login primeiro'; end if;
  select casal_id into cid from membros where user_id = auth.uid() limit 1;
  if cid is not null then return cid; end if;
  insert into casais (nome) values (p_nome) returning id into cid;
  insert into membros (casal_id, user_id, slot) values (cid, auth.uid(), 'p1');
  return cid;
end $$;

create or replace function entrar_casal(p_codigo text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid; n int;
begin
  if auth.uid() is null then raise exception 'Faça login primeiro'; end if;
  select id into cid from casais where codigo = upper(trim(p_codigo));
  if cid is null then raise exception 'Código não encontrado'; end if;
  if exists (select 1 from membros where casal_id = cid and user_id = auth.uid()) then return cid; end if;
  select count(*) into n from membros where casal_id = cid;
  if n >= 2 then raise exception 'Este caixa já tem duas pessoas'; end if;
  insert into membros (casal_id, user_id, slot) values (cid, auth.uid(), 'p2');
  return cid;
end $$;

grant usage on schema public to anon, authenticated;
grant select, update on casais to authenticated;
grant select on membros to authenticated;
grant select, insert, update, delete on itens to authenticated;
grant execute on function meus_casais() to authenticated;
grant execute on function criar_casal(text) to authenticated;
grant execute on function entrar_casal(text) to authenticated;

do $$ begin
  alter publication supabase_realtime add table itens;
exception when others then null; end $$;
do $$ begin
  alter publication supabase_realtime add table membros;
exception when others then null; end $$;
