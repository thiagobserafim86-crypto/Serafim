/* Foco do dia · meu desenvolvimento
   Bloco independente do app: cria o próprio cliente Supabase e usa a sessão que o app já guarda no localStorage. */
(() => {
  if (window.__focoDia) return;
  window.__focoDia = true;

  const SB_URL = "https://aegtoypnmttzxofvlrno.supabase.co";
  const SB_KEY = "sb_publishable_vx6vnvaRCTDOmjzD9U-7Mw__nZAj2X3";
  const LS_SESSAO = "sb-aegtoypnmttzxofvlrno-auth-token";
  const LS_ABERTO = "foco-dia-aberto";
  const TABELA = "foco_diario";

  /* ---------- conteúdo ---------- */
  const TRILHAS = [
    "SQL avançado: janelas, CTEs e otimização de consultas",
    "Python/pandas para ETL: limpar, juntar e validar bases",
    "Estatística aplicada: distribuições, quartis, intervalo de confiança",
    "Forecast: sazonalidade, média móvel, Holt-Winters e WMAPE",
    "Pesquisa operacional: programação linear e roteirização",
    "Modelagem de dados: modelo dimensional (fato/dimensão) e qualidade",
    "Storytelling com dados: pirâmide, um recado por slide, gráfico certo",
    "Negócio e influência: custo de servir, P&L e negociação com dados"
  ];
  const HABITOS = [
    ["h1", "Dados", "Antes do e-mail: validar as cargas dos painéis e anotar 1 número que mudou desde ontem e o porquê"],
    ["h2", "Comunicação", "Escrever o recado do dia em 3 linhas para o gestor: número → causa → ação"],
    ["h3", "Gestão", "Fechar o dia: registrar no Painel o que entreguei, o que travou e o próximo passo"]
  ];
  // índice = getUTCDay() (1 = segunda … 5 = sexta)
  const FOCO_SEMANA = {
    1: [["Planejamento", "Black: comparar previsto x realizado por hub e explicar o maior desvio"],
        ["Planejamento", "Revisar 1 premissa de estudo (KG/Hh, aumento, capacidade) e anotar se ainda vale"]],
    2: [["SQL", "Escrever 1 consulta nova (CTE ou window function) que responda uma pergunta real da operação"],
        ["Modelagem", "Documentar 1 tabela/visão: origem, granularidade, chave e regras de negócio"]],
    3: [["Estatística", "Medir o erro da previsão da semana (WMAPE) e anotar o que explica o desvio"],
        ["Estatística", "Checar outliers de 1 indicador (Q3 + 1,5 × IQR) antes de usá-lo numa conta"]],
    4: [["Custos", "Escolher 1 rota acima do P25 ou abaixo de 60% de ocupação e propor ação com valor em R$"],
        ["OKR", "Atualizar 1 KR do OKR 2027: onde está, quanto falta e o que muda a curva"]],
    5: [["Automação", "Automatizar 1 tarefa repetida (script Python, consulta salva ou carga)"],
        ["Qualidade", "Conferir 1 número de painel na fonte, linha a linha, e registrar a regra"]]
  };

  /* ---------- datas (fuso de São Paulo) ---------- */
  const hojeSP = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const diaSemana = iso => new Date(iso + "T12:00:00Z").getUTCDay();
  const semanaISO = iso => {
    const d = new Date(iso + "T12:00:00Z");
    const wd = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - wd);
    const inicio = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil(((d - inicio) / 864e5 + 1) / 7);
  };
  const trilhaDe = iso => TRILHAS[(semanaISO(iso) - 1) % TRILHAS.length];
  const temaCurto = t => t.split(":")[0];
  const dataLonga = iso => new Date(iso + "T12:00:00Z").toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long", timeZone: "UTC" });

  function itensPadrao(iso) {
    const wd = diaSemana(iso), tr = trilhaDe(iso);
    if (wd === 0 || wd === 6) return [
      { chave: "s1", tag: "Estudo", texto: `Trilha da semana – ${tr}: 30 min de leitura ou curso` },
      { chave: "s2", tag: "Reflexão", texto: "Anotar 1 aprendizado da semana e 1 coisa que faria diferente" }
    ];
    return [
      ...HABITOS.map(([chave, tag, texto]) => ({ chave, tag, texto })),
      ...FOCO_SEMANA[wd].map(([tag, texto], i) => ({ chave: "f" + (i + 1), tag, texto })),
      { chave: "t1", tag: "Estudo", texto: `Trilha da semana – ${tr}: 30 min de estudo + aplicar em 1 caso da Conecta` }
    ];
  }

  /* ---------- sessão do app ---------- */
  function sessao() {
    try {
      const s = JSON.parse(localStorage.getItem(LS_SESSAO) || "null");
      const ses = s && (s.access_token ? s : s.currentSession);
      if (!ses || !ses.access_token) return null;
      if (ses.expires_at && ses.expires_at * 1000 < Date.now() - 5000) return null;
      const email = ((ses.user && ses.user.email) || "").toLowerCase();
      return { token: ses.access_token, email };
    } catch { return null; }
  }
  if (!window.supabase || !window.supabase.createClient) return;
  const sb = window.supabase.createClient(SB_URL, SB_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "foco-dia-sem-sessao-propria" },
    global: {
      fetch: (url, opts = {}) => {
        const h = new Headers(opts.headers || {});
        const s = sessao();
        if (s) h.set("Authorization", "Bearer " + s.token);
        return fetch(url, { ...opts, headers: h });
      }
    }
  });

  /* ---------- estado ---------- */
  let dia = null, emailAtual = "", itens = [], carregando = false, erro = "";
  let aberto = true;
  try { aberto = localStorage.getItem(LS_ABERTO) !== "0"; } catch {}

  /* ---------- visual ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const corTag = t => { let h = 0; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const st = document.createElement("style");
  st.textContent = `
#foco-dia{margin:0 0 16px}
#foco-dia[hidden]{display:none!important}
#foco-dia .fd-tit{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;min-width:0}
#foco-dia .fd-tit h3{margin:0}
#foco-dia .fd-acoes{display:flex;gap:6px;align-items:center}
#foco-dia .fd-bar{height:6px;background:var(--surface-2,#eef2f6);border:1px solid var(--line);border-radius:99px;overflow:hidden}
#foco-dia .fd-bar i{display:block;height:100%;width:0;background:var(--ok);transition:width .25s}
#foco-dia .fd-resumo{font-size:13px}
#foco-dia ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
#foco-dia li{display:flex;align-items:flex-start;gap:10px;padding:6px 4px;border-radius:8px}
#foco-dia li:hover{background:var(--surface-2,rgba(0,0,0,.03))}
#foco-dia li input[type=checkbox]{margin-top:3px;flex:none;width:16px;height:16px;accent-color:var(--ok);cursor:pointer}
#foco-dia .fd-tag{--h:200;flex:none;font-size:11px;font-weight:600;border-radius:6px;padding:1px 7px;margin-top:1px;white-space:nowrap;background:hsl(var(--h) 60% 92%);color:hsl(var(--h) 55% 28%)}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) #foco-dia .fd-tag{background:hsl(var(--h) 35% 24%);color:hsl(var(--h) 70% 85%)}}
:root[data-theme="dark"] #foco-dia .fd-tag{background:hsl(var(--h) 35% 24%);color:hsl(var(--h) 70% 85%)}
#foco-dia .fd-tag.meu{background:var(--accent-soft);color:var(--accent)}
#foco-dia .fd-txt{flex:1;min-width:0;overflow-wrap:anywhere;font-size:14px;line-height:1.4;cursor:pointer}
#foco-dia li.feito .fd-txt{text-decoration:line-through;color:var(--muted)}
#foco-dia .fd-x{flex:none;background:none;border:0;color:var(--muted);font-size:18px;line-height:1;padding:0 6px;cursor:pointer;border-radius:6px}
#foco-dia .fd-x:hover{color:var(--late);background:var(--late-soft)}
#foco-dia form{display:flex;gap:8px}
#foco-dia form input{flex:1;min-width:0;border:1px solid var(--line);background:var(--surface-2,#fff);border-radius:8px;padding:7px 10px;font:inherit;color:var(--ink)}
#foco-dia .fd-err{color:var(--late);font-size:13px;margin:0}
#foco-dia.fechado .fd-corpo{display:none}
`;
  document.head.appendChild(st);

  const painel = document.createElement("section");
  painel.className = "panel";
  painel.id = "foco-dia";
  painel.hidden = true;
  painel.setAttribute("aria-label", "Foco do dia · meu desenvolvimento");

  function inserir() {
    if (painel.isConnected) return true;
    const ref = document.getElementById("status-banner");
    if (!ref) return false;
    ref.insertAdjacentElement("afterend", painel);
    return true;
  }

  function render() {
    const tot = itens.length, feitos = itens.filter(i => i.feito).length;
    const pct = tot ? Math.round(feitos * 100 / tot) : 0;
    const padrao = Object.fromEntries(itensPadrao(dia || hojeSP()).map(i => [i.chave, i.tag]));
    painel.classList.toggle("fechado", !aberto);
    painel.innerHTML = `
      <div class="panel-head">
        <div class="fd-tit"><h3>Foco do dia · meu desenvolvimento</h3><span class="muted" style="font-size:12px">${esc(dia ? dataLonga(dia) : "")}</span></div>
        <div class="fd-acoes">${!aberto && tot ? `<span class="muted" style="font-size:12px">${feitos}/${tot}</span>` : ""}<button class="btn small" type="button" data-fd="toggle" aria-expanded="${aberto}">${aberto ? "Recolher" : "Abrir"}</button></div>
      </div>
      <div class="fd-corpo" style="display:${aberto ? "flex" : "none"};flex-direction:column;gap:10px">
        <div class="fd-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
        <p class="muted fd-resumo" style="margin:0">${feitos} de ${tot} feitos (${pct}%) · trilha da semana: ${esc(temaCurto(trilhaDe(dia || hojeSP())))}</p>
        ${carregando && !tot ? `<p class="muted" style="margin:0;font-size:13px">Carregando…</p>` : ""}
        <ul>${itens.map(i => {
          const meu = i.personalizado, tag = meu ? "Meu" : (padrao[i.chave] || "Foco");
          return `<li class="${i.feito ? "feito" : ""}" data-id="${i.id}">
            <input type="checkbox" id="fd-${i.id}" ${i.feito ? "checked" : ""} aria-label="Marcar como feito: ${esc(i.texto)}">
            <span class="fd-tag${meu ? " meu" : ""}" style="--h:${corTag(tag)}">${esc(tag)}</span>
            <label class="fd-txt" for="fd-${i.id}">${esc(i.texto)}</label>
            ${meu ? `<button class="fd-x" type="button" data-fd="del" aria-label="Excluir item">×</button>` : ""}
          </li>`;
        }).join("")}</ul>
        <form data-fd="add"><input id="fd-novo" maxlength="300" placeholder="Adicionar um item meu para hoje" aria-label="Novo item"><button class="btn small" type="submit">Adicionar</button></form>
        ${erro ? `<p class="fd-err">${esc(erro)}</p>` : ""}
      </div>`;
  }

  /* ---------- dados ---------- */
  async function carregar() {
    const s = sessao();
    if (!s || carregando) return;
    carregando = true; erro = "";
    const d = hojeSP();
    if (d !== dia || s.email !== emailAtual) { itens = []; }
    dia = d; emailAtual = s.email;
    render();
    try {
      const tr = trilhaDe(d);
      const linhas = itensPadrao(d).map(i => ({ dia: d, chave: i.chave, texto: i.texto, trilha: tr, personalizado: false }));
      const up = await sb.from(TABELA).upsert(linhas, { onConflict: "email,dia,chave", ignoreDuplicates: true });
      if (up.error) throw up.error;
      const { data, error } = await sb.from(TABELA).select("id,dia,chave,texto,trilha,feito,feito_em,personalizado,criado_em").eq("dia", d);
      if (error) throw error;
      const ordem = itensPadrao(d).map(i => i.chave);
      itens = (data || []).sort((a, b) => {
        const ia = a.personalizado ? 1e9 : ordem.indexOf(a.chave), ib = b.personalizado ? 1e9 : ordem.indexOf(b.chave);
        return ia - ib || String(a.criado_em).localeCompare(String(b.criado_em));
      });
    } catch (e) {
      erro = "Não foi possível carregar o foco do dia. " + (e && e.message ? e.message : "");
    } finally {
      carregando = false;
      render();
    }
  }

  async function marcar(id, feito) {
    const it = itens.find(i => String(i.id) === String(id)); if (!it) return;
    const antes = { feito: it.feito, feito_em: it.feito_em };
    it.feito = feito; it.feito_em = feito ? new Date().toISOString() : null; erro = "";
    render();
    const { error } = await sb.from(TABELA).update({ feito: it.feito, feito_em: it.feito_em }).eq("id", it.id);
    if (error) { Object.assign(it, antes); erro = "Não foi possível salvar: " + error.message; render(); }
  }

  async function adicionar(texto) {
    texto = texto.trim(); if (!texto || !dia) return;
    erro = "";
    const { data, error } = await sb.from(TABELA)
      .insert({ dia, chave: "u" + Date.now(), texto, trilha: trilhaDe(dia), personalizado: true })
      .select("id,dia,chave,texto,trilha,feito,feito_em,personalizado,criado_em").single();
    if (error) { erro = "Não foi possível adicionar: " + error.message; render(); return; }
    itens.push(data); render();
    const n = document.getElementById("fd-novo"); if (n) n.focus();
  }

  async function excluir(id) {
    const it = itens.find(i => String(i.id) === String(id)); if (!it || !it.personalizado) return;
    const { error } = await sb.from(TABELA).delete().eq("id", it.id).eq("personalizado", true);
    if (error) { erro = "Não foi possível excluir: " + error.message; render(); return; }
    itens = itens.filter(i => i !== it); render();
  }

  /* ---------- eventos ---------- */
  painel.addEventListener("change", e => {
    if (e.target.matches('input[type=checkbox]')) marcar(e.target.closest("li").dataset.id, e.target.checked);
  });
  painel.addEventListener("click", e => {
    const b = e.target.closest("[data-fd]"); if (!b) return;
    if (b.dataset.fd === "toggle") {
      aberto = !aberto;
      try { localStorage.setItem(LS_ABERTO, aberto ? "1" : "0"); } catch {}
      render();
    } else if (b.dataset.fd === "del") excluir(b.closest("li").dataset.id);
  });
  painel.addEventListener("submit", e => {
    if (!e.target.matches('[data-fd="add"]')) return;
    e.preventDefault();
    const i = document.getElementById("fd-novo");
    const v = i.value; i.value = "";
    adicionar(v);
  });

  /* ---------- só depois do login ---------- */
  let tentativas = 0;
  function sincronizar() {
    if (!inserir()) return;
    const semClasse = !document.body.classList.contains("sem-sessao");
    const logado = semClasse && !!sessao();
    painel.hidden = !logado;
    if (!logado) {
      itens = []; dia = null; emailAtual = "";
      if (semClasse && tentativas++ < 10) setTimeout(sincronizar, 1000); // sessão ainda sendo gravada
      return;
    }
    tentativas = 0;
    const s = sessao();
    if (dia !== hojeSP() || s.email !== emailAtual) carregar();
  }
  new MutationObserver(sincronizar).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  setInterval(sincronizar, 60000); // virada do dia
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sincronizar(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sincronizar); else sincronizar();
  setTimeout(sincronizar, 1500);
})();
