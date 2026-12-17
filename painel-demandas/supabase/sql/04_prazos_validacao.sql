-- novo status
alter table public.demandas drop constraint demandas_status_check;
alter table public.demandas add constraint demandas_status_check
  check (status = any (array['Aguardando validação','A fazer','Em andamento','Aguardando','Em revisão','Concluída']));

-- dias úteis com feriados nacionais
create or replace function privado.pascoa(y int) returns date language plpgsql immutable as $$
declare a int; b int; c int; d int; e int; f int; g int; h int; i int; k int; l int; m int; mes int; dia int;
begin
  a := y % 19; b := y / 100; c := y % 100; d := b / 4; e := b % 4; f := (b + 8) / 25; g := (b - f + 1) / 3;
  h := (19*a + b - d - g + 15) % 30; i := c / 4; k := c % 4; l := (32 + 2*e + 2*i - h - k) % 7;
  m := (a + 11*h + 22*l) / 451; mes := (h + l - 7*m + 114) / 31; dia := ((h + l - 7*m + 114) % 31) + 1;
  return make_date(y, mes, dia);
end $$;
create or replace function privado.feriado(d date) returns boolean language sql immutable as $$
  select to_char(d,'MM-DD') in ('01-01','04-21','05-01','09-07','10-12','11-02','11-15','11-20','12-25')
      or d in (privado.pascoa(extract(year from d)::int) - 48, privado.pascoa(extract(year from d)::int) - 47,
               privado.pascoa(extract(year from d)::int) - 2,  privado.pascoa(extract(year from d)::int) + 60)
$$;
create or replace function privado.dias_uteis(base date, n int) returns date language plpgsql immutable as $$
declare d date := base; c int := 0;
begin
  while c < n loop
    d := d + 1;
    if extract(isodow from d) < 6 and not privado.feriado(d) then c := c + 1; end if;
  end loop;
  return d;
end $$;
create or replace function privado.hoje_sp() returns date language sql stable as $$ select (now() at time zone 'America/Sao_Paulo')::date $$;

-- equipe de uma pessoa e quem valida
create or replace function privado.equipe_de(p_email text) returns text language sql stable security definer set search_path = public as $$
  select lower(nullif(trim(a.equipe),'')) from public.acesso_permitido a where lower(a.email) = lower(coalesce(p_email,'')) limit 1
$$;
create or replace function privado.e_gestor_de(p_quem text, p_resp text) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.acesso_permitido g
    where lower(g.email) = lower(coalesce(p_quem,'')) and (g.gestor or g.admin)
      and lower(nullif(trim(g.equipe),'')) is not null
      and lower(nullif(trim(g.equipe),'')) = privado.equipe_de(p_resp))
$$;
create or replace function privado.pode_validar(p_resp text) returns boolean language sql stable security definer set search_path = public as $$
  select privado.sou_admin() or (privado.tem_acesso(false) and privado.e_gestor_de(privado.meu_email(), p_resp))
$$;
create or replace function privado.regra_prazo(p_criador text, p_resp text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  cr text := lower(coalesce(p_criador,'')); rs text := lower(coalesce(p_resp,''));
  eq_cr text := privado.equipe_de(cr); eq_rs text := privado.equipe_de(rs);
  base date := privado.hoje_sp();
begin
  if rs = '' or rs = cr then
    return jsonb_build_object('modo','proprio');
  end if;
  if eq_cr is null or eq_rs is null or eq_cr <> eq_rs then
    return jsonb_build_object('modo','outro_setor','dias',7,'prazo',privado.dias_uteis(base,7));
  end if;
  if privado.e_gestor_de(cr, rs) then
    return jsonb_build_object('modo','gestor','dias',2,'prazo',privado.dias_uteis(base,2));
  end if;
  return jsonb_build_object('modo','equipe','dias',7,'prazo',privado.dias_uteis(base,7));
end $$;
-- para a tela mostrar o prazo antes de salvar
create or replace function public.prazo_regra(p_resp text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare r jsonb;
begin
  if not privado.tem_acesso(false) then raise exception 'Sem acesso.'; end if;
  r := privado.regra_prazo(privado.meu_email(), p_resp);
  if r->>'modo' = 'outro_setor' then
    r := r || jsonb_build_object('validadores', coalesce((
      select jsonb_agg(coalesce(nullif(g.nome,''), g.email)) from public.acesso_permitido g
      where (g.gestor or g.admin) and lower(nullif(trim(g.equipe),'')) = privado.equipe_de(p_resp)), '[]'::jsonb));
  end if;
  return r;
end $$;
revoke execute on function privado.pascoa(int), privado.feriado(date), privado.dias_uteis(date,int), privado.hoje_sp(),
  privado.equipe_de(text), privado.e_gestor_de(text,text), privado.pode_validar(text), privado.regra_prazo(text,text) from public, anon;
grant execute on function privado.pascoa(int), privado.feriado(date), privado.dias_uteis(date,int), privado.hoje_sp(),
  privado.equipe_de(text), privado.e_gestor_de(text,text), privado.pode_validar(text), privado.regra_prazo(text,text) to authenticated;
revoke execute on function public.prazo_regra(text) from public, anon;
grant execute on function public.prazo_regra(text) to authenticated;

-- o gestor da área pode validar
alter policy "demandas: alterar" on public.demandas
  using (privado.ve_demanda(criado_por, responsavel_email, true)
         or (status = 'Em revisão' and privado.pode_aprovar2(criado_por, responsavel_email, solicitante_email, aprovador_email))
         or (status = 'Aguardando validação' and privado.pode_validar(responsavel_email)))
  with check (privado.ve_demanda(criado_por, responsavel_email, true)
         or privado.pode_aprovar2(criado_por, responsavel_email, solicitante_email, aprovador_email)
         or privado.pode_validar(responsavel_email));

create or replace function privado.guarda_demanda() returns trigger language plpgsql security definer set search_path = public as $$
declare eu text := privado.meu_email(); r jsonb;
begin
  if tg_op = 'INSERT' then
    if new.criado_por is null or new.criado_por = '' then new.criado_por := eu; end if;
    new.criado_por := lower(new.criado_por);
    new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));
    if eu <> '' and not privado.tem_acesso(true) then
      new.tipo := 'Solicitada'; new.solicitacao := true; new.recorrente := false;
      if new.responsavel_email = eu then raise exception 'Escolha para quem é a solicitação.'; end if;
    end if;
    if new.status in ('Em revisão','Aguardando validação') then new.status := 'A fazer'; end if;
    -- prazo automático para demandas recebidas de outra pessoa
    if eu <> '' and not coalesce(new.recorrente,false) and new.responsavel_email <> new.criado_por then
      r := privado.regra_prazo(new.criado_por, new.responsavel_email);
      if r->>'modo' <> 'proprio' then
        new.data_entrada := privado.hoje_sp();
        new.prazo := (r->>'prazo')::date;
        if r->>'modo' = 'outro_setor' and new.status <> 'Concluída' then
          new.status := 'Aguardando validação';
        end if;
      end if;
    end if;
    return new;
  end if;

  new.aprovador_email := lower(nullif(trim(coalesce(new.aprovador_email,'')),''));
  new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));

  if eu <> '' then
    -- validação do gestor da área
    if new.status = 'Aguardando validação' and old.status is distinct from 'Aguardando validação' and not privado.sou_admin() then
      raise exception 'Só demandas novas de outro setor ficam aguardando validação.';
    end if;
    if old.status = 'Aguardando validação' and new.status is distinct from old.status then
      if not privado.pode_validar(old.responsavel_email) then
        raise exception 'A demanda está aguardando a validação do gestor da área.';
      end if;
      if new.status not in ('A fazer','Em andamento') then
        raise exception 'Valide a demanda antes de mudar o andamento.';
      end if;
      if new.prazo < privado.hoje_sp() then
        raise exception 'O prazo não pode estar no passado.';
      end if;
      return new;
    end if;
    if old.status = 'Aguardando validação' and privado.pode_validar(old.responsavel_email) then
      return new;
    end if;
    -- prazo automático: só o gestor da área (ou o administrador) muda
    if new.prazo is distinct from old.prazo and not coalesce(old.recorrente,false)
       and lower(coalesce(old.criado_por,'')) <> lower(coalesce(old.responsavel_email,''))
       and not (old.status = 'Em revisão' and new.status not in ('Em revisão','Concluída'))
       and not privado.pode_validar(old.responsavel_email) then
      raise exception 'O prazo desta demanda é automático. Só o gestor da área pode mudar.';
    end if;
  end if;

  if eu <> '' and not privado.sou_admin() then
    if new.criado_por is distinct from old.criado_por then
      raise exception 'Só o administrador pode mudar o criador da demanda.';
    end if;
    if lower(coalesce(old.criado_por,'')) <> eu and lower(coalesce(old.responsavel_email,'')) <> eu then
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
        if not (new.prazo is distinct from old.prazo and new.status not in ('Em revisão','Concluída')
                and new.titulo is not distinct from old.titulo
                and new.responsavel_email is not distinct from lower(coalesce(old.responsavel_email,''))
                and new.aprovador_email is not distinct from lower(nullif(old.aprovador_email,''))) then
          raise exception 'Como aprovador, você aprova ou devolve a entrega.';
        end if;
      end if;
    elsif lower(coalesce(old.criado_por,'')) <> eu then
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
    if old.status = 'Em revisão' and new.status is distinct from old.status
       and not privado.pode_aprovar2(old.criado_por, old.responsavel_email, old.solicitante_email, old.aprovador_email) then
      raise exception 'A demanda está aguardando aprovação de %.',
        coalesce((select coalesce(nullif(a.nome,''), a.email) from public.acesso_permitido a where lower(a.email) = lower(old.aprovador_email)), 'quem aprova');
    end if;
  end if;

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
    if new.status = 'Aguardando validação' then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      select distinct lower(g.email), eu, new.id, new.codigo, new.titulo, 'validacao',
        'pediu uma demanda para ' || privado.nome_de(resp) || ' que precisa da sua validação'
      from public.acesso_permitido g
      where lower(g.email) <> eu and (
        ((g.gestor or g.admin) and lower(nullif(trim(g.equipe),'')) = privado.equipe_de(resp))
        or (g.admin and not exists (select 1 from public.acesso_permitido x where (x.gestor or x.admin)
              and lower(nullif(trim(x.equipe),'')) = privado.equipe_de(resp))));
      return new;
    end if;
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
  if old.status = 'Aguardando validação' and new.status is distinct from old.status then
    insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
    select distinct x, eu, new.id, new.codigo, new.titulo,
      case when x = resp then 'atribuida' else 'status' end,
      case when x = resp then 'validou e liberou esta demanda para você (prazo ' || to_char(new.prazo,'DD/MM') || ')'
           else 'validou a demanda (prazo ' || to_char(new.prazo,'DD/MM') || ')' end
    from unnest(array[resp, criador, solic]) x where x <> '' and x <> eu;
    return new;
  end if;
  if new.status = 'Aguardando validação' then return new; end if;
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

-- textos do e-mail/Teams
do $$
declare d text := pg_get_functiondef('privado.montar_aviso(public.notificacoes)'::regprocedure);
begin
  d := replace(d, 'when ''revisao'' then ''Demanda finalizada: aguardando sua revisão''',
    'when ''validacao'' then ''Nova demanda aguardando sua validação'' when ''revisao'' then ''Demanda finalizada: aguardando sua aprovação''');
  d := replace(d, 'when ''revisao'' then ''Abra a demanda para aprovar',
    'when ''validacao'' then ''Abra a demanda para validar e confirmar ou mudar o prazo.'' when ''revisao'' then ''Abra a demanda para aprovar');
  d := replace(d, 'use "Enviar para revisão".', 'use "Enviar para aprovação".');
  d := replace(d, 'n.tipo in (''solicitada'',''atribuida'')', 'n.tipo in (''solicitada'',''atribuida'',''validacao'')');
  execute d;
end $$;
