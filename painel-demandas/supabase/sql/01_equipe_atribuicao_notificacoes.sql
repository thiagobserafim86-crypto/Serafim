-- nomes dos usuários
alter table public.acesso_permitido add column if not exists nome text;

-- colunas de atribuição e colaboração
alter table public.demandas add column if not exists responsavel_email text;
alter table public.demandas add column if not exists comentarios jsonb not null default '[]'::jsonb;
alter table public.demandas add column if not exists checklist jsonb not null default '[]'::jsonb;

update public.demandas set criado_por = 'thiago.barbosa@conectacargo.com.br' where criado_por is null;
update public.demandas set responsavel_email = lower(criado_por) where responsavel_email is null;
create index if not exists demandas_resp_idx on public.demandas (lower(responsavel_email));
create index if not exists demandas_criador_idx on public.demandas (lower(criado_por));

-- código sequencial no servidor (vários usuários criando ao mesmo tempo)
create sequence if not exists public.demandas_codigo_seq;
select setval('public.demandas_codigo_seq', greatest(1, coalesce((select max(codigo) from public.demandas), 0)), (select count(*) > 0 from public.demandas));
alter table public.demandas alter column codigo set default nextval('public.demandas_codigo_seq');
grant usage, select on sequence public.demandas_codigo_seq to authenticated;

-- helpers
create or replace function privado.meu_email() returns text language sql stable set search_path = public as $$
  select lower(coalesce(auth.jwt() ->> 'email', ''))
$$;
create or replace function privado.sou_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.acesso_permitido a where lower(a.email) = privado.meu_email() and a.admin)
$$;
create or replace function privado.ve_demanda(criador text, resp text, editar boolean default false) returns boolean
language sql stable security definer set search_path = public as $$
  select privado.sou_admin()
      or (privado.tem_acesso(editar) and lower(coalesce(criador,'')) = privado.meu_email())
      or (privado.tem_acesso(false) and lower(coalesce(resp,'')) = privado.meu_email())
$$;
revoke execute on function privado.meu_email(), privado.sou_admin(), privado.ve_demanda(text,text,boolean) from public, anon;
grant usage on schema privado to authenticated;
grant execute on function privado.meu_email(), privado.sou_admin(), privado.ve_demanda(text,text,boolean) to authenticated;

-- visibilidade: cada um vê o que criou ou o que recebeu; admin vê tudo
alter policy "demandas: ler" on public.demandas using (privado.ve_demanda(criado_por, responsavel_email));
alter policy "demandas: inserir" on public.demandas with check (privado.tem_acesso(true) and (privado.sou_admin() or lower(criado_por) = privado.meu_email()));
alter policy "demandas: alterar" on public.demandas using (privado.ve_demanda(criado_por, responsavel_email, true)) with check (privado.ve_demanda(criado_por, responsavel_email, true));
alter policy "demandas: excluir" on public.demandas using (privado.sou_admin() or (privado.tem_acesso(true) and lower(criado_por) = privado.meu_email()));

-- regras do responsável que não é o criador
create or replace function privado.guarda_demanda() returns trigger language plpgsql security definer set search_path = public as $$
declare eu text := privado.meu_email();
begin
  if tg_op = 'INSERT' then
    if new.criado_por is null or new.criado_por = '' then new.criado_por := eu; end if;
    new.criado_por := lower(new.criado_por);
    new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));
    return new;
  end if;
  if eu = '' or privado.sou_admin() then
    new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));
    return new;
  end if;
  if new.criado_por is distinct from old.criado_por then
    raise exception 'Só o administrador pode mudar o criador da demanda.';
  end if;
  if lower(coalesce(old.criado_por,'')) <> eu then
    if new.titulo is distinct from old.titulo or new.solicitante is distinct from old.solicitante
       or new.prazo is distinct from old.prazo or lower(coalesce(new.responsavel_email,'')) is distinct from lower(coalesce(old.responsavel_email,''))
       or new.tipo is distinct from old.tipo or new.prioridade is distinct from old.prioridade
       or new.data_entrada is distinct from old.data_entrada then
      raise exception 'Como responsável, você pode atualizar o andamento, comentar e enviar para revisão. Título, prazo, prioridade e responsável são definidos por quem criou a demanda.';
    end if;
    if new.status = 'Concluída' and old.status <> 'Concluída' then
      raise exception 'Envie a demanda para revisão. Quem criou a demanda é quem aprova a conclusão.';
    end if;
  end if;
  new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));
  return new;
end $$;
create trigger demandas_guarda before insert or update on public.demandas for each row execute function privado.guarda_demanda();

-- notificações
create table if not exists public.notificacoes (
  id uuid primary key default gen_random_uuid(),
  para_email text not null,
  de_email text,
  demanda_id uuid references public.demandas(id) on delete cascade,
  codigo int,
  titulo text,
  tipo text not null,
  texto text,
  lida boolean not null default false,
  criado_em timestamptz not null default now()
);
create index if not exists notificacoes_para_idx on public.notificacoes (lower(para_email), criado_em desc);
create index if not exists notificacoes_demanda_idx on public.notificacoes (demanda_id);
alter table public.notificacoes enable row level security;
create policy "notificacoes: ver as minhas" on public.notificacoes for select to authenticated using (lower(para_email) = privado.meu_email());
create policy "notificacoes: marcar as minhas" on public.notificacoes for update to authenticated using (lower(para_email) = privado.meu_email()) with check (lower(para_email) = privado.meu_email());
grant select, update on public.notificacoes to authenticated;

create or replace function privado.notificar() returns trigger language plpgsql security definer set search_path = public as $$
declare
  eu text := privado.meu_email();
  criador text := lower(coalesce(new.criado_por,''));
  resp text := lower(coalesce(new.responsavel_email,''));
  c jsonb;
begin
  if tg_op = 'INSERT' then
    if resp <> '' and resp <> eu then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (resp, eu, new.id, new.codigo, new.titulo, 'atribuida', 'atribuiu esta demanda a você');
    end if;
    return new;
  end if;
  if resp <> '' and resp is distinct from lower(coalesce(old.responsavel_email,'')) and resp <> eu then
    insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
    values (resp, eu, new.id, new.codigo, new.titulo, 'atribuida', 'atribuiu esta demanda a você');
  end if;
  if new.status is distinct from old.status then
    if new.status = 'Em revisão' then
      if criador <> eu then
        insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
        values (criador, eu, new.id, new.codigo, new.titulo, 'revisao', 'finalizou e enviou para sua revisão');
      end if;
    elsif old.status = 'Em revisão' and new.status = 'Concluída' then
      if resp <> eu then
        insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
        values (resp, eu, new.id, new.codigo, new.titulo, 'aprovada', 'aprovou a entrega e concluiu a demanda');
      end if;
    elsif old.status = 'Em revisão' then
      if resp <> eu then
        insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
        values (resp, eu, new.id, new.codigo, new.titulo, 'devolvida', 'devolveu a demanda para ajustes');
      end if;
    elsif criador <> eu and resp = eu then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (criador, eu, new.id, new.codigo, new.titulo, 'status', 'mudou o status para ' || new.status);
    elsif resp <> eu and resp <> criador and resp <> '' then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (resp, eu, new.id, new.codigo, new.titulo, 'status', 'mudou o status para ' || new.status);
    end if;
  end if;
  if jsonb_array_length(coalesce(new.comentarios,'[]'::jsonb)) > jsonb_array_length(coalesce(old.comentarios,'[]'::jsonb)) then
    c := new.comentarios -> (jsonb_array_length(new.comentarios) - 1);
    insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
    select distinct x, eu, new.id, new.codigo, new.titulo, 'comentario', left(coalesce(c->>'texto',''), 280)
    from unnest(array[criador, resp]) x where x <> '' and x <> eu;
  end if;
  return new;
end $$;
create trigger demandas_notificar after insert or update on public.demandas for each row execute function privado.notificar();

-- equipe (para escolher o responsável) e nome do usuário
create or replace function public.equipe() returns table(email text, nome text, nome_real text, admin boolean)
language sql stable security definer set search_path = public as $$
  select lower(a.email), coalesce(nullif(a.nome,''), split_part(a.email,'@',1)), a.nome, a.admin
  from public.acesso_permitido a where privado.tem_acesso(false) order by 2
$$;
create or replace function public.salvar_nome(p_nome text, p_email text default null) returns void
language plpgsql security definer set search_path = public as $$
declare alvo text := lower(coalesce(nullif(p_email,''), privado.meu_email()));
begin
  if not privado.tem_acesso(false) then raise exception 'Sem acesso.'; end if;
  if alvo <> privado.meu_email() and not privado.sou_admin() then raise exception 'Sem permissão.'; end if;
  update public.acesso_permitido set nome = nullif(trim(p_nome),'') where lower(email) = alvo;
end $$;
revoke execute on function public.equipe(), public.salvar_nome(text,text) from public, anon;
grant execute on function public.equipe(), public.salvar_nome(text,text) to authenticated;
revoke execute on function privado.guarda_demanda(), privado.notificar() from public, anon, authenticated;

update public.acesso_permitido set nome = 'Thiago Serafim' where lower(email) = 'thiago.barbosa@conectacargo.com.br' and nome is null;

-- tempo real para o sino
alter publication supabase_realtime add table public.notificacoes;
