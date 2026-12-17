-- aprovadores configurados na administração
alter table public.acesso_permitido add column if not exists aprovador boolean not null default false;
update public.acesso_permitido set aprovador = true where (gestor or admin) and not aprovador;

-- quem foi escolhido para aprovar a entrega
alter table public.demandas add column if not exists aprovador_email text;
create index if not exists demandas_aprov_idx on public.demandas (lower(aprovador_email));

create or replace function privado.pode_aprovar2(criador text, resp text, solic text, aprov text) returns boolean
language sql stable security definer set search_path = public as $$
  select lower(coalesce(resp,'')) <> privado.meu_email() and (
    privado.sou_admin()
    or (coalesce(aprov,'') <> '' and lower(aprov) = privado.meu_email() and privado.tem_acesso(false))
    or (coalesce(aprov,'') = '' and privado.pode_aprovar(criador, resp, solic))
  )
$$;
create or replace function privado.ve_como_aprovador(aprov text) returns boolean
language sql stable security definer set search_path = public as $$
  select privado.tem_acesso(false) and coalesce(aprov,'') <> '' and lower(aprov) = privado.meu_email()
$$;
revoke execute on function privado.pode_aprovar2(text,text,text,text), privado.ve_como_aprovador(text) from public, anon;
grant execute on function privado.pode_aprovar2(text,text,text,text), privado.ve_como_aprovador(text) to authenticated;

alter policy "demandas: ler" on public.demandas using (
  privado.ve_demanda(criado_por, responsavel_email) or privado.ve_como_solicitante(solicitante_email)
  or privado.gestor_ve(criado_por, responsavel_email, solicitante_email) or privado.ve_como_aprovador(aprovador_email));
alter policy "demandas: alterar" on public.demandas
  using (privado.ve_demanda(criado_por, responsavel_email, true)
         or (status = 'Em revisão' and privado.pode_aprovar2(criado_por, responsavel_email, solicitante_email, aprovador_email)))
  with check (privado.ve_demanda(criado_por, responsavel_email, true)
         or privado.pode_aprovar2(criado_por, responsavel_email, solicitante_email, aprovador_email));

create or replace function privado.guarda_demanda() returns trigger language plpgsql security definer set search_path = public as $$
declare eu text := privado.meu_email(); aprov text;
begin
  if tg_op = 'INSERT' then
    if new.criado_por is null or new.criado_por = '' then new.criado_por := eu; end if;
    new.criado_por := lower(new.criado_por);
    new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));
    if eu <> '' and not privado.tem_acesso(true) then
      new.tipo := 'Solicitada'; new.solicitacao := true; new.recorrente := false;
      if new.responsavel_email = eu then raise exception 'Escolha para quem é a solicitação.'; end if;
    end if;
    if new.status = 'Em revisão' then new.status := 'A fazer'; end if;
    return new;
  end if;

  new.aprovador_email := lower(nullif(trim(coalesce(new.aprovador_email,'')),''));
  new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));

  if eu <> '' and not privado.sou_admin() then
    if new.criado_por is distinct from old.criado_por then
      raise exception 'Só o administrador pode mudar o criador da demanda.';
    end if;
    if lower(coalesce(old.criado_por,'')) <> eu and lower(coalesce(old.responsavel_email,'')) <> eu then
      -- aprovador (escolhido, solicitante ou gestor)
      if not privado.pode_aprovar2(old.criado_por, old.responsavel_email, old.solicitante_email, old.aprovador_email) then
        raise exception 'Você não tem permissão para alterar esta demanda.';
      end if;
      if old.status <> 'Em revisão' then
        raise exception 'Você só pode aprovar ou devolver quando a demanda estiver aguardando aprovação.';
      end if;
      if new.status not in ('Em revisão','Concluída','Em andamento','A fazer') then
        raise exception 'Use Aprovar ou Devolver.';
      end if;
      if new.titulo is distinct from old.titulo or new.prazo is distinct from old.prazo
         or new.responsavel_email is distinct from lower(coalesce(old.responsavel_email,''))
         or new.aprovador_email is distinct from lower(nullif(old.aprovador_email,'')) then
        raise exception 'Como aprovador, você aprova ou devolve a entrega.';
      end if;
    elsif lower(coalesce(old.criado_por,'')) <> eu then
      -- responsável que não criou a demanda
      if new.titulo is distinct from old.titulo or new.solicitante is distinct from old.solicitante
         or new.prazo is distinct from old.prazo or new.responsavel_email is distinct from lower(coalesce(old.responsavel_email,''))
         or new.tipo is distinct from old.tipo or new.prioridade is distinct from old.prioridade
         or new.data_entrada is distinct from old.data_entrada then
        raise exception 'Título, prazo, prioridade e responsável são definidos por quem criou a demanda.';
      end if;
      if new.status = 'Concluída' and old.status <> 'Concluída' then
        raise exception 'Envie a demanda para aprovação: arraste para Aguardando aprovação e escolha o gestor.';
      end if;
    end if;
    -- aguardando aprovação: só o aprovador (ou o administrador) tira a demanda dessa coluna
    if old.status = 'Em revisão' and new.status is distinct from old.status
       and not privado.pode_aprovar2(old.criado_por, old.responsavel_email, old.solicitante_email, old.aprovador_email) then
      raise exception 'A demanda está aguardando aprovação de %.',
        coalesce((select coalesce(nullif(a.nome,''), a.email) from public.acesso_permitido a where lower(a.email) = lower(old.aprovador_email)), 'quem aprova');
    end if;
  end if;

  -- entrada em aprovação: gestor escolhido + arquivo ou link da entrega
  if eu <> '' and new.status = 'Em revisão' and old.status is distinct from 'Em revisão' then
    if new.aprovador_email is null then
      raise exception 'Escolha o gestor que vai aprovar a entrega.';
    end if;
    if new.aprovador_email = new.responsavel_email then
      raise exception 'Quem aprova precisa ser outra pessoa, não o responsável pela demanda.';
    end if;
    if not exists (select 1 from public.acesso_permitido a where lower(a.email) = new.aprovador_email and (a.aprovador or a.admin)) then
      raise exception 'Essa pessoa não está cadastrada como aprovadora. Peça ao administrador para marcá-la na aba Administração.';
    end if;
    if jsonb_array_length(coalesce(new.anexos,'[]'::jsonb)) <= jsonb_array_length(coalesce(old.anexos,'[]'::jsonb)) then
      raise exception 'Para enviar para aprovação, anexe o arquivo da entrega ou informe o link.';
    end if;
  end if;

  -- devolução: novo prazo de 48 horas a partir de agora
  if old.status = 'Em revisão' and new.status not in ('Em revisão','Concluída') then
    new.prazo := (now() at time zone 'America/Sao_Paulo')::date + 2;
    new.data_conclusao := null;
  end if;
  return new;
end $$;

create or replace function privado.notificar() returns trigger language plpgsql security definer set search_path = public as $$
declare
  eu text := privado.meu_email();
  criador text := lower(coalesce(new.criado_por,''));
  resp text := lower(coalesce(new.responsavel_email,''));
  solic text := lower(coalesce(new.solicitante_email,''));
  aprov text := lower(coalesce(new.aprovador_email,''));
  c jsonb;
begin
  if tg_op = 'INSERT' then
    if resp <> '' and resp <> eu then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (resp, eu, new.id, new.codigo, new.titulo,
        case when new.solicitacao then 'solicitada' else 'atribuida' end,
        case when new.solicitacao then 'solicitou uma demanda a você' else 'atribuiu esta demanda a você' end);
    end if;
    if solic <> '' and solic not in (eu, resp, criador) and not new.solicitacao and new.tipo = 'Solicitada' then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (solic, eu, new.id, new.codigo, new.titulo, 'registrada', 'registrou a sua demanda');
    end if;
    return new;
  end if;
  if resp <> '' and resp is distinct from lower(coalesce(old.responsavel_email,'')) and resp <> eu then
    insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
    values (resp, eu, new.id, new.codigo, new.titulo, 'atribuida', 'atribuiu esta demanda a você');
  end if;
  if new.status is distinct from old.status then
    if new.status = 'Em revisão' and aprov <> '' then
      if aprov <> eu then
        insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
        values (aprov, eu, new.id, new.codigo, new.titulo, 'revisao', 'finalizou e enviou para sua aprovação');
      end if;
      if criador not in ('', eu, aprov, resp) then
        insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
        values (criador, eu, new.id, new.codigo, new.titulo, 'status', 'enviou para aprovação de ' ||
          coalesce((select coalesce(nullif(a.nome,''), a.email) from public.acesso_permitido a where lower(a.email) = aprov), aprov));
      end if;
    elsif new.status = 'Em revisão' then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      select distinct x, eu, new.id, new.codigo, new.titulo, 'revisao', 'finalizou e enviou para sua aprovação'
      from (
        select criador as x
        union select solic
        union select lower(g.email) from public.acesso_permitido g
          join public.acesso_permitido m on lower(coalesce(m.equipe,'')) = lower(coalesce(g.equipe,''))
          where g.gestor and coalesce(g.equipe,'') <> '' and lower(m.email) = resp
      ) q where x <> '' and x <> eu and x <> resp;
    elsif old.status = 'Em revisão' and new.status = 'Concluída' then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      select distinct x, eu, new.id, new.codigo, new.titulo, 'aprovada', 'aprovou a entrega e concluiu a demanda'
      from unnest(array[resp, criador]) x where x <> '' and x <> eu;
    elsif old.status = 'Em revisão' then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      select distinct x, eu, new.id, new.codigo, new.titulo, 'devolvida',
        'devolveu a demanda para ajustes (novo prazo ' || to_char(new.prazo,'DD/MM') || ')'
      from unnest(array[resp, criador]) x where x <> '' and x <> eu;
    elsif new.status = 'Concluída' and criador <> eu then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (criador, eu, new.id, new.codigo, new.titulo, 'concluida', 'concluiu a demanda');
    elsif criador <> eu and resp = eu then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (criador, eu, new.id, new.codigo, new.titulo, 'status', 'mudou o status para ' || new.status);
    elsif resp <> eu and resp <> criador and resp <> '' then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (resp, eu, new.id, new.codigo, new.titulo, 'status', 'mudou o status para ' || new.status);
    end if;
    if new.status = 'Concluída' and solic <> '' and solic not in (eu, resp, criador) then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (solic, eu, new.id, new.codigo, new.titulo, 'entregue', 'concluiu a sua demanda');
    end if;
  end if;
  if jsonb_array_length(coalesce(new.comentarios,'[]'::jsonb)) > jsonb_array_length(coalesce(old.comentarios,'[]'::jsonb)) then
    c := new.comentarios -> (jsonb_array_length(new.comentarios) - 1);
    insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
    select distinct x, eu, new.id, new.codigo, new.titulo, 'comentario', left(coalesce(c->>'texto',''), 280)
    from unnest(array[criador, resp, aprov]) x where x <> '' and x <> eu
      and (x in (criador, resp) or new.status = 'Em revisão');
  end if;
  return new;
end $$;

-- equipe com a marcação de aprovador
create or replace function public.equipe3() returns table(email text, nome text, nome_real text, admin boolean, gestor boolean, equipe text, aprovador boolean)
language sql stable security definer set search_path = public as $$
  select lower(a.email), coalesce(nullif(a.nome,''), split_part(a.email,'@',1)), a.nome, a.admin, a.gestor, a.equipe, (a.aprovador or a.admin)
  from public.acesso_permitido a where privado.tem_acesso(false) order by 2
$$;
create or replace function public.definir_aprovador(p_email text, p_aprovador boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not privado.sou_admin() then raise exception 'Apenas administradores.'; end if;
  update public.acesso_permitido set aprovador = coalesce(p_aprovador, false) where lower(email) = lower(p_email);
end $$;
revoke execute on function public.equipe3(), public.definir_aprovador(text,boolean) from public, anon;
grant execute on function public.equipe3(), public.definir_aprovador(text,boolean) to authenticated;
