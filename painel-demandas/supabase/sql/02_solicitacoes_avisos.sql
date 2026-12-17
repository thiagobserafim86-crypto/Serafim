create extension if not exists pg_net with schema extensions;

-- configuração (URL do fluxo do Power Automate)
create table if not exists privado.config (chave text primary key, valor text, atualizado_em timestamptz default now());
insert into privado.config(chave, valor) values ('site_url', 'https://painel-demandas-conecta.vercel.app') on conflict (chave) do nothing;

-- solicitações feitas por qualquer pessoa da empresa
alter table public.demandas add column if not exists solicitacao boolean not null default false;

-- códigos de acesso (primeiro acesso / esqueci a senha)
create table if not exists public.codigos_acesso (
  email text primary key,
  hash text not null,
  expira_em timestamptz not null,
  tentativas int not null default 0,
  enviados int not null default 1,
  janela_inicio timestamptz not null default now()
);
alter table public.codigos_acesso enable row level security;
revoke all on public.codigos_acesso from anon, authenticated;

-- qualquer usuário com acesso pode registrar (solicitante só registra solicitações)
alter policy "demandas: inserir" on public.demandas with check (privado.tem_acesso(false) and (privado.sou_admin() or lower(criado_por) = privado.meu_email()));

create or replace function privado.guarda_demanda() returns trigger language plpgsql security definer set search_path = public as $$
declare eu text := privado.meu_email();
begin
  if tg_op = 'INSERT' then
    if new.criado_por is null or new.criado_por = '' then new.criado_por := eu; end if;
    new.criado_por := lower(new.criado_por);
    new.responsavel_email := lower(coalesce(nullif(new.responsavel_email,''), new.criado_por));
    if eu <> '' and not privado.tem_acesso(true) then
      new.tipo := 'Solicitada'; new.solicitacao := true; new.recorrente := false;
      if new.responsavel_email = eu then raise exception 'Escolha para quem é a solicitação.'; end if;
    end if;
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

-- notificações internas (sino) + avisos por e-mail/Teams
create or replace function privado.notificar() returns trigger language plpgsql security definer set search_path = public as $$
declare
  eu text := privado.meu_email();
  criador text := lower(coalesce(new.criado_por,''));
  resp text := lower(coalesce(new.responsavel_email,''));
  solic text := lower(coalesce(new.solicitante_email,''));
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
    -- solicitante externo (não usa o painel) é avisado da entrega
    if new.status = 'Concluída' and solic <> '' and solic not in (eu, resp, criador) then
      insert into notificacoes(para_email,de_email,demanda_id,codigo,titulo,tipo,texto)
      values (solic, eu, new.id, new.codigo, new.titulo, 'entregue', 'concluiu a sua demanda');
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

create or replace function privado.nome_de(p_email text) returns text language sql stable security definer set search_path = public as $$
  select coalesce((select nullif(a.nome,'') from public.acesso_permitido a where lower(a.email) = lower(p_email)), split_part(coalesce(p_email,''),'@',1))
$$;

create or replace function privado.html_esc(t text) returns text language sql immutable as $$
  select replace(replace(replace(replace(coalesce(t,''),'&','&amp;'),'<','&lt;'),'>','&gt;'),'"','&quot;')
$$;

-- envia um payload ao fluxo do Power Automate (se configurado)
create or replace function privado.postar(p jsonb) returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare url text;
begin
  select valor into url from privado.config where chave = 'webhook_url';
  if url is null or url = '' then return false; end if;
  perform net.http_post(url := url, body := p, headers := '{"Content-Type":"application/json"}'::jsonb, timeout_milliseconds := 8000);
  return true;
end $$;

create or replace function privado.montar_aviso(n public.notificacoes) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  d public.demandas;
  site text := coalesce((select valor from privado.config where chave = 'site_url'), '');
  cod text := 'DEM-' || lpad(coalesce(n.codigo,0)::text, 4, '0');
  link text := site || '/#d=' || cod;
  de text := privado.nome_de(n.de_email);
  para text := privado.nome_de(n.para_email);
  titulo text; acao text; extra text := ''; ultimo jsonb; cor text := '#F26E30';
begin
  select * into d from public.demandas where id = n.demanda_id;
  titulo := case n.tipo
    when 'solicitada' then 'Nova solicitação para você'
    when 'atribuida' then 'Demanda atribuída a você'
    when 'revisao' then 'Demanda finalizada: aguardando sua revisão'
    when 'aprovada' then 'Entrega aprovada'
    when 'devolvida' then 'Demanda devolvida para ajustes'
    when 'concluida' then 'Demanda concluída'
    when 'entregue' then 'Sua demanda foi concluída'
    when 'registrada' then 'Sua demanda foi registrada'
    else 'Atualização de demanda' end;
  acao := case n.tipo
    when 'solicitada' then 'Abra a demanda, atualize o andamento e, ao terminar, use "Enviar para revisão".'
    when 'atribuida' then 'Abra a demanda, atualize o andamento e, ao terminar, use "Enviar para revisão".'
    when 'revisao' then 'Abra a demanda para aprovar a entrega ou devolver com um comentário.'
    when 'devolvida' then 'Veja o comentário com o que precisa ser ajustado.'
    else 'Acompanhe pelo painel.' end;
  if n.tipo in ('revisao','devolvida','entregue','concluida','aprovada') and d.id is not null then
    ultimo := d.historico -> (jsonb_array_length(coalesce(d.historico,'[]'::jsonb)) - 1);
    if ultimo is not null then extra := coalesce(ultimo->>'texto',''); end if;
  end if;
  if n.tipo = 'devolvida' then cor := '#C0392B'; elsif n.tipo in ('aprovada','entregue','concluida') then cor := '#23845A'; end if;
  return jsonb_build_object(
    'origem', 'painel-demandas',
    'tipo', n.tipo,
    'para', lower(n.para_email),
    'para_nome', para,
    'de_nome', de,
    'demanda', cod,
    'titulo_demanda', coalesce(d.titulo, n.titulo),
    'prazo', to_char(d.prazo, 'DD/MM/YYYY'),
    'prioridade', d.prioridade,
    'link', link,
    'assunto', '[' || cod || '] ' || titulo || ' – ' || coalesce(d.titulo, n.titulo),
    'mensagem', de || ' ' || coalesce(n.texto,'') || ': ' || cod || ' – ' || coalesce(d.titulo, n.titulo) || '. Prazo ' || coalesce(to_char(d.prazo,'DD/MM/YYYY'),'—') || '. ' || acao || ' ' || link,
    'teams', '<b>' || privado.html_esc(cod || ' · ' || coalesce(d.titulo, n.titulo)) || '</b><br>' || privado.html_esc(de || ' ' || coalesce(n.texto,'')) || '.'
       || case when extra <> '' then '<br><i>' || privado.html_esc(extra) || '</i>' else '' end
       || '<br>Prazo: ' || coalesce(to_char(d.prazo,'DD/MM/YYYY'),'—') || ' · Prioridade: ' || coalesce(d.prioridade,'—')
       || '<br><a href="' || link || '">Abrir no Painel de Demandas</a>',
    'html',
      '<div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #DCE3EA;border-radius:10px;overflow:hidden">'
      || '<div style="background:#0B334F;color:#fff;padding:14px 20px;font-size:13px;letter-spacing:.06em">CONECTA CARGO · PAINEL DE DEMANDAS</div>'
      || '<div style="border-top:4px solid ' || cor || ';padding:20px">'
      || '<p style="margin:0 0 4px;color:#5A6B7A;font-size:12px">' || cod || '</p>'
      || '<h2 style="margin:0 0 12px;font-size:19px;color:#0B2233">' || privado.html_esc(titulo) || '</h2>'
      || '<p style="margin:0 0 12px;color:#0B2233;font-size:15px">Olá, ' || privado.html_esc(split_part(para,' ',1)) || '! <b>' || privado.html_esc(de) || '</b> ' || privado.html_esc(coalesce(n.texto,'')) || '.</p>'
      || '<table style="width:100%;border-collapse:collapse;font-size:14px;margin:0 0 14px">'
      || '<tr><td style="padding:6px 0;color:#5A6B7A;width:110px">Demanda</td><td style="padding:6px 0;color:#0B2233"><b>' || privado.html_esc(coalesce(d.titulo, n.titulo)) || '</b></td></tr>'
      || '<tr><td style="padding:6px 0;color:#5A6B7A">Prazo</td><td style="padding:6px 0;color:#0B2233">' || coalesce(to_char(d.prazo,'DD/MM/YYYY'),'—') || '</td></tr>'
      || '<tr><td style="padding:6px 0;color:#5A6B7A">Prioridade</td><td style="padding:6px 0;color:#0B2233">' || coalesce(d.prioridade,'—') || '</td></tr>'
      || '<tr><td style="padding:6px 0;color:#5A6B7A">Status</td><td style="padding:6px 0;color:#0B2233">' || coalesce(d.status,'—') || '</td></tr>'
      || case when coalesce(d.descricao,'') <> '' and n.tipo in ('solicitada','atribuida') then '<tr><td style="padding:6px 0;color:#5A6B7A;vertical-align:top">Descrição</td><td style="padding:6px 0;color:#0B2233">' || privado.html_esc(left(d.descricao, 600)) || '</td></tr>' else '' end
      || case when n.tipo = 'comentario' or extra <> '' then '<tr><td style="padding:6px 0;color:#5A6B7A;vertical-align:top">Nota</td><td style="padding:6px 0;color:#0B2233;font-style:italic">' || privado.html_esc(case when n.tipo = 'comentario' then n.texto else extra end) || '</td></tr>' else '' end
      || '</table>'
      || '<p style="margin:0 0 16px;color:#5A6B7A;font-size:13px">' || privado.html_esc(acao) || '</p>'
      || '<a href="' || link || '" style="display:inline-block;background:#F26E30;color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600">Abrir no painel</a>'
      || '</div><div style="background:#F6F8FB;color:#5A6B7A;font-size:11px;padding:10px 20px">Aviso automático do Painel de Demandas · Planejamento</div></div>'
  );
end $$;

create or replace function privado.avisar_externo() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.tipo in ('solicitada','atribuida','revisao','aprovada','devolvida','concluida','entregue','registrada') then
    perform privado.postar(privado.montar_aviso(new));
  end if;
  return new;
end $$;
create trigger notificacoes_avisar after insert on public.notificacoes for each row execute function privado.avisar_externo();

-- RPCs para a tela de administração
create or replace function public.config_avisos() returns jsonb language plpgsql stable security definer set search_path = public as $$
declare u text;
begin
  if not privado.sou_admin() then raise exception 'Apenas administradores.'; end if;
  select valor into u from privado.config where chave = 'webhook_url';
  return jsonb_build_object('ativo', coalesce(u,'') <> '', 'url_inicio', case when coalesce(u,'') <> '' then left(u, 48) || '…' else null end);
end $$;
create or replace function public.salvar_webhook(p_url text) returns void language plpgsql security definer set search_path = public as $$
begin
  if not privado.sou_admin() then raise exception 'Apenas administradores.'; end if;
  if coalesce(p_url,'') <> '' and p_url !~ '^https://' then raise exception 'Cole o endereço completo do fluxo (começa com https://).'; end if;
  insert into privado.config(chave, valor, atualizado_em) values ('webhook_url', nullif(trim(p_url),''), now())
  on conflict (chave) do update set valor = excluded.valor, atualizado_em = now();
end $$;
create or replace function public.testar_aviso() returns boolean language plpgsql security definer set search_path = public as $$
declare eu text := privado.meu_email(); site text := (select valor from privado.config where chave = 'site_url');
begin
  if not privado.sou_admin() then raise exception 'Apenas administradores.'; end if;
  return privado.postar(jsonb_build_object('origem','painel-demandas','tipo','teste','para',eu,'para_nome',privado.nome_de(eu),'de_nome','Painel de Demandas',
    'demanda','DEM-0000','titulo_demanda','Teste de aviso','prazo',to_char(current_date,'DD/MM/YYYY'),'prioridade','Média','link',site,
    'assunto','[Painel de Demandas] Teste de aviso por e-mail e Teams',
    'mensagem','Teste do Painel de Demandas: se você recebeu esta mensagem, os avisos automáticos estão funcionando. ' || site,
    'teams','<b>Teste do Painel de Demandas</b><br>Os avisos automáticos estão funcionando.<br><a href="' || site || '">Abrir o painel</a>',
    'html','<div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #DCE3EA;border-radius:10px;overflow:hidden"><div style="background:#0B334F;color:#fff;padding:14px 20px;font-size:13px;letter-spacing:.06em">CONECTA CARGO · PAINEL DE DEMANDAS</div><div style="border-top:4px solid #23845A;padding:20px"><h2 style="margin:0 0 12px;font-size:19px;color:#0B2233">Teste de aviso</h2><p style="margin:0 0 16px;color:#0B2233">Se você recebeu este e-mail, os avisos automáticos estão funcionando.</p><a href="' || site || '" style="display:inline-block;background:#F26E30;color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600">Abrir o painel</a></div></div>'));
end $$;
create or replace function public.avisos_ativos() returns boolean language sql stable security definer set search_path = public as $$
  select privado.tem_acesso(false) and coalesce((select valor from privado.config where chave = 'webhook_url'),'') <> ''
$$;
-- usado só pela função de acesso (service role) para mandar o código
create or replace function public.enviar_codigo_acesso(p_email text, p_codigo text) returns boolean language plpgsql security definer set search_path = public as $$
declare site text := (select valor from privado.config where chave = 'site_url');
begin
  return privado.postar(jsonb_build_object('origem','painel-demandas','tipo','codigo','para',lower(p_email),'para_nome',privado.nome_de(p_email),'de_nome','Painel de Demandas',
    'demanda','','titulo_demanda','Código de acesso','prazo','','prioridade','','link',site,
    'assunto','Seu código de acesso ao Painel de Demandas: ' || p_codigo,
    'mensagem','Seu código de acesso ao Painel de Demandas é ' || p_codigo || '. Ele vale por 15 minutos. Se não foi você, ignore.',
    'teams','Seu código de acesso ao <b>Painel de Demandas</b> é <b>' || p_codigo || '</b>. Vale por 15 minutos. Se não foi você, ignore.',
    'html','<div style="font-family:Segoe UI,Arial,sans-serif;max-width:480px;margin:0 auto;border:1px solid #DCE3EA;border-radius:10px;overflow:hidden"><div style="background:#0B334F;color:#fff;padding:14px 20px;font-size:13px;letter-spacing:.06em">CONECTA CARGO · PAINEL DE DEMANDAS</div><div style="padding:20px"><p style="margin:0 0 10px;color:#0B2233">Seu código de acesso:</p><p style="font-size:30px;letter-spacing:.3em;font-weight:700;color:#0B334F;margin:0 0 12px">' || p_codigo || '</p><p style="margin:0;color:#5A6B7A;font-size:13px">Vale por 15 minutos. Se você não pediu, ignore este e-mail.</p></div></div>'));
end $$;

revoke execute on function public.config_avisos(), public.salvar_webhook(text), public.testar_aviso(), public.avisos_ativos() from public, anon;
grant execute on function public.config_avisos(), public.salvar_webhook(text), public.testar_aviso(), public.avisos_ativos() to authenticated;
revoke execute on function public.enviar_codigo_acesso(text,text) from public, anon, authenticated;
grant execute on function public.enviar_codigo_acesso(text,text) to service_role;
revoke execute on function privado.postar(jsonb), privado.montar_aviso(public.notificacoes), privado.avisar_externo(), privado.nome_de(text) from public, anon, authenticated;
