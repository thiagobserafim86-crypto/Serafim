(() => {
"use strict";
(()=>{const st=document.createElement("style")
st.textContent='\n.av{--h:200;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;font-size:10px;font-weight:700;letter-spacing:.02em;flex:none;\n  background:hsl(var(--h) 55% 88%);color:hsl(var(--h) 60% 26%);font-family:var(--f-body)}\n@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .av{background:hsl(var(--h) 40% 26%);color:hsl(var(--h) 70% 86%)}}\n.av-g{width:30px;height:30px;font-size:12px}\n.resp-chip{display:inline-flex;align-items:center;gap:6px}\n.resp-chip .av{width:18px;height:18px;font-size:9px}\n.st-Em-revisão{border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}\n.sino{padding:8px 10px}\n.sino .count{position:absolute;top:-6px;right:-6px}\n\n.quadro{display:grid;grid-template-columns:repeat(6,minmax(200px,1fr));gap:12px;overflow-x:auto;padding-bottom:6px;align-items:start}\n.col{background:var(--surface-2);border:1px solid var(--line);border-radius:12px;display:flex;flex-direction:column;min-height:240px;transition:border-color .15s,background .15s}\n.col.alvo{border-color:var(--accent);background:var(--accent-soft)}\n.col>header{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;font-weight:600;font-size:13px;border-bottom:1px solid var(--line)}\n.col>header .num{font-family:var(--f-mono);font-size:12px;color:var(--muted);background:var(--surface);border:1px solid var(--line);border-radius:99px;padding:0 8px}\n.col[data-st="Em revisão"]>header{color:var(--accent)}\n.col-b{display:flex;flex-direction:column;gap:8px;padding:10px;max-height:68vh;overflow-y:auto}\n.col-vazia{font-size:12px;color:var(--muted);text-align:center;padding:18px 6px;border:1px dashed var(--line);border-radius:8px}\n.card{background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--line);border-radius:9px;padding:10px 11px;display:flex;flex-direction:column;gap:6px;cursor:pointer;box-shadow:0 1px 2px rgba(11,51,79,.06)}\n.card:hover,.card:focus-visible{border-color:var(--navy);outline:none}\n.card.is-late{border-left-color:var(--late)}.card.is-warn{border-left-color:var(--warn)}.card.is-ok{border-left-color:var(--ok)}.card.is-done{border-left-color:var(--accent);opacity:.85}\n.card.arrastando{opacity:.45}\n.card-top{display:flex;align-items:center;justify-content:space-between;gap:6px}\n.card-top .prio-tag{margin:0}\n.card-t{font-weight:600;font-size:14px;line-height:1.3;overflow-wrap:anywhere}\n.card-m{font-size:12px;color:var(--muted);overflow-wrap:anywhere}\n.card-f{display:flex;align-items:center;justify-content:space-between;gap:6px}\n.card-ic{display:inline-flex;align-items:center;gap:8px;font-size:11px;color:var(--muted)}\n.card-ic>span{display:inline-flex;align-items:center;gap:3px}\n\n.det{display:grid!important;grid-template-columns:minmax(0,1fr) 230px;gap:20px!important}\n.det h4{margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted)}\n.det-main{display:flex;flex-direction:column;gap:18px;min-width:0}\n.det-desc{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}\n.det-side{display:flex;flex-direction:column;gap:12px;border-left:1px solid var(--line);padding-left:16px}\n.det-side dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 10px;font-size:13px}\n.det-side dt{color:var(--muted)}\n.det-side dd{margin:0;overflow-wrap:anywhere}\n.det-side .pessoa{display:flex;align-items:center;gap:6px}\n.det-btns{display:flex;flex-wrap:wrap;gap:6px}\n.ck{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}\n.ck li{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.ck .feito{text-decoration:line-through;color:var(--muted)}\n.ck .x{font-size:16px;padding:0 6px}\n.ck-bar{height:5px;background:var(--surface-2);border-radius:99px;overflow:hidden;margin-bottom:8px;border:1px solid var(--line)}\n.ck-bar i{display:block;height:100%;background:var(--ok)}\n.inline-add{display:flex;gap:8px;margin-top:8px}\n.inline-add.vert{flex-direction:column}\n.inline-add input,.inline-add textarea{flex:1;border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:7px 10px;font:inherit;color:var(--ink)}\n.inline-add textarea{min-height:64px;resize:vertical}\n.coment{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}\n.coment li{display:flex;gap:8px;align-items:flex-start}\n.coment .c-h{font-size:12px}\n.coment .c-t{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;background:var(--surface-2);border:1px solid var(--line);border-radius:0 10px 10px 10px;padding:7px 10px;margin-top:3px}\n@media (max-width:720px){.det{grid-template-columns:1fr}.det-side{border-left:0;padding-left:0;border-top:1px solid var(--line);padding-top:12px;order:-1}}\n\n.notif-l{gap:6px!important;max-height:65vh;overflow-y:auto}\n.notif{display:flex;gap:10px;align-items:flex-start;text-align:left;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px;color:var(--ink);font:inherit;cursor:pointer}\n.notif:hover{border-color:var(--navy)}\n.notif.nova{background:var(--accent-soft);border-color:transparent}\n.notif .nt{display:flex;flex-direction:column;gap:2px;min-width:0;font-size:13px}\n.notif .nt-d{overflow-wrap:anywhere}\n.notif .nt-c{color:var(--muted);font-style:italic;overflow-wrap:anywhere}\n.notif .nt-q{font-size:11px;color:var(--muted);display:flex;gap:6px;align-items:center}\n.tag-atribuida{background:var(--accent-soft);color:var(--accent)}\n.tag-revisao{background:var(--warn-soft);color:var(--warn)}\n.tag-aprovada{background:var(--ok-soft);color:var(--ok)}\n.tag-devolvida{background:var(--late-soft);color:var(--late)}\n.tag-comentario,.tag-status{background:var(--surface-2);color:var(--muted);border:1px solid var(--line)}\n.adm-nome{border:1px solid var(--line);background:var(--surface-2);border-radius:6px;padding:4px 6px;font-size:13px;width:160px;color:var(--ink)}\n\nbody.leitura [data-act=upd],body.leitura [data-act=done],body.leitura [data-act=reopen]{display:inline-flex}\n'
document.head.appendChild(st)
const al=document.getElementById("btn-alertas")
al.insertAdjacentHTML("beforebegin",'<button class="btn bell sino" id="btn-notif" type="button" aria-label="Notificações"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg><span class="count" id="notif-count" hidden>0</span></button>')
const td=document.getElementById("tab-demandas")
td.textContent="Lista"
td.insertAdjacentHTML("beforebegin",'<button class="tab" role="tab" data-tab="quadro" aria-selected="false" id="tab-quadro">Quadro</button>')
document.getElementById("view-demandas").insertAdjacentHTML("beforebegin",'<section id="view-quadro" hidden style="display:flex;flex-direction:column;gap:12px">\n    <div class="filters">\n      <input type="search" id="q-busca" placeholder="Buscar no quadro" aria-label="Buscar no quadro">\n      <select class="f-resp" id="q-resp" aria-label="Responsável"></select>\n      <span class="muted" style="font-size:12px">Arraste os cartões entre as colunas. Clique para abrir.</span>\n    </div>\n    <div class="quadro" id="quadro"></div>\n  </section>')
const ag=document.querySelector('#f-status option[value="Aguardando"]')
ag.insertAdjacentHTML("afterend",'<option value="Em revisão">Em revisão</option>')
document.getElementById("f-solic").insertAdjacentHTML("afterend",'<select class="f-resp" id="f-resp" aria-label="Responsável"></select>')})()


let eu = {email:"", nome:"Thiago Serafim"};
let equipe = [];
const STATUS = ["Aguardando validação","A fazer","Em andamento","Aguardando","Em revisão","Concluída"];
const PRIOS = ["Alta","Média","Baixa"];
const PRIO_ORD = {"Alta":0,"Média":1,"Baixa":2};
const prioN = d => PRIO_ORD[d.prioridade] ?? 1;
let demandas = [];
let visao = "todas";
let ordem = "prioridade";
let destaqueId = null, destaqueT = null;
const tipoDe = d => d.tipo === "Diária" ? "Diária" : "Solicitada";
const futura = d => d.status !== "Concluída" && !!d.dataEntrada && d.dataEntrada > iso(new Date());
const visTipo = () => visao === "todas" ? demandas : demandas.filter(d => tipoDe(d) === visao);
const vis = () => visTipo().filter(d => !futura(d));
let mode = "loading";
let downloads = null;
let periodo = "30";
let tab = "painel";

const pad = n => String(n).padStart(2,"0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const hoje = () => iso(new Date());
const parse = s => { const [y,m,d] = s.split("-").map(Number); return Date.UTC(y,m-1,d); };
const diff = (a,b) => Math.round((parse(b)-parse(a))/86400000);
const addDays = (s,n) => { const t = new Date(parse(s)+n*86400000); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth()+1)}-${pad(t.getUTCDate())}`; };
const br = s => s ? `${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(2,4)}` : "—";
const brLong = s => s ? `${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)}` : "—";
const addBusiness = (s,n) => { let d=s, c=0; while(c<n){ d=addDays(d,1); const wd=new Date(parse(d)).getUTCDay(); if(wd!==0&&wd!==6) c++; } return d; };
/* ---------- recorrência (diária em dias úteis ou semanal em dias escolhidos) ---------- */
const pascoaDe = y => { const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mes=Math.floor((h+l-7*m+114)/31),dia=((h+l-7*m+114)%31)+1; return `${y}-${pad(mes)}-${pad(dia)}`; };
const ehFeriado = s => { if (["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"].includes(s.slice(5))) return true; const p = pascoaDe(+s.slice(0,4)); return [-48,-47,-2,60].some(n => addDays(p,n) === s); };
const DIAS_SEM = [[1,"Seg"],[2,"Ter"],[3,"Qua"],[4,"Qui"],[5,"Sex"],[6,"Sáb"],[7,"Dom"]];
const diaIso = s => { const w = new Date(parse(s)).getUTCDay(); return w === 0 ? 7 : w; };
const recDe = d => { if (!d || !d.recorrente) return null; const r = d.recorrencia || {}; return r.tipo === "semanal" && Array.isArray(r.dias) && r.dias.length ? {tipo:"semanal", dias:[...new Set(r.dias.map(Number))].filter(x=>x>=1&&x<=7).sort()} : {tipo:"diaria"}; };
const ocorreEm = (rec, s) => rec.tipo === "semanal" ? rec.dias.includes(diaIso(s)) : (diaIso(s) <= 5 && !ehFeriado(s));
const proximaOcorrencia = (rec, aPartir, incluir) => { let d = incluir ? aPartir : addDays(aPartir,1); for (let i=0;i<400;i++){ if (ocorreEm(rec,d) && !(rec.tipo==="semanal" && ehFeriado(d) && rec.dias.length<7)) return d; d = addDays(d,1); } return addDays(aPartir,1); };
const rotuloRec = d => { const r = recDe(d); if (!r) return "Recorrente"; return r.tipo === "semanal" ? "Semanal: " + DIAS_SEM.filter(([n]) => r.dias.includes(n)).map(x=>x[1]).join(", ") : "Diária (dias úteis)"; };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const code = d => "DEM-" + String(d.codigo||0).padStart(4,"0");
const pct = (a,b) => b ? Math.round(a*100/b) : null;

/* estilos e controles da classificação por prioridade */
(() => {
  const st = document.createElement("style");
  st.textContent = `.prio-tag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:700;border-radius:4px;padding:1px 7px;margin-right:6px;vertical-align:1px;white-space:nowrap;letter-spacing:.02em}
.prio-tag.p-Alta{background:var(--late-soft);color:var(--late)}
.prio-tag.p-Média{background:var(--warn-soft);color:var(--warn)}
.prio-tag.p-Baixa{background:var(--surface-2);color:var(--muted);border:1px solid var(--line)}
.row.novo{outline:2px solid var(--accent);outline-offset:2px;transition:outline-color .6s}
.grupo-prio{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:600;margin:6px 2px 0}`;
  document.head.appendChild(st);
  const sel = document.createElement("select");
  sel.id = "f-ordem"; sel.setAttribute("aria-label", "Ordenar");
  sel.innerHTML = `<option value="prioridade">Ordenar: prioridade</option><option value="prazo">Ordenar: prazo</option>`;
  try { const o = localStorage.getItem("pd-ordem"); if (o === "prazo" || o === "prioridade") ordem = o; } catch {}
  sel.value = ordem;
  const fs = document.querySelector("#view-demandas .filters");
  fs.insertBefore(sel, document.getElementById("f-solic"));
  sel.addEventListener("change", () => { ordem = sel.value; try { localStorage.setItem("pd-ordem", ordem); } catch {} renderLista(); });
})();
const prioTag = d => `<span class="prio-tag p-${esc(d.prioridade||"Média")}" title="Prioridade ${esc(d.prioridade||"Média")}">${d.prioridade==="Alta"?"▲ ":d.prioridade==="Baixa"?"▼ ":""}${esc(d.prioridade||"Média")}</span>`;
const ordenar = (a,b) => {
  const ab = aberta(b) - aberta(a); if (ab) return ab;
  if (!aberta(a)) return (b.dataConclusao||"").localeCompare(a.dataConclusao||"");
  if (ordem === "prioridade") return (prioN(a)-prioN(b)) || a.prazo.localeCompare(b.prazo) || ((b.codigo||0)-(a.codigo||0));
  return a.prazo.localeCompare(b.prazo) || (prioN(a)-prioN(b));
};

function prazoInfo(d){
  if (futura(d)) return {cls:"neutral", pill:"p-neutral", label:`Aparece em ${br(d.dataEntrada)}`, atraso:0, row:""};
  const t = hoje();
  if (d.status === "Concluída"){
    const c = d.dataConclusao || t;
    const atraso = diff(d.prazo, c);
    return atraso > 0 ? {cls:"late", pill:"p-late", label:`Entregue +${atraso}d`, atraso, row:"is-done"}
                      : {cls:"ok", pill:"p-ok", label:"Entregue no prazo", atraso:0, row:"is-done"};
  }
  const dd = diff(t, d.prazo);
  if (dd < 0) return {cls:"late", pill:"p-late", label:`Atrasada ${-dd}d`, atraso:-dd, row:"is-late"};
  if (dd === 0) return {cls:"warn", pill:"p-warn", label:"Vence hoje", atraso:0, row:"is-warn"};
  if (dd <= 2) return {cls:"warn", pill:"p-warn", label:`Vence em ${dd}d`, atraso:0, row:"is-warn"};
  return {cls:"ok", pill:"p-ok", label:`D-${dd}`, atraso:0, row:"is-ok"};
}
const aberta = d => d.status !== "Concluída";
const atrasada = d => aberta(d) && diff(hoje(), d.prazo) < 0;

function periodoRange(){
  const t = hoje();
  if (periodo === "7") return [addDays(t,-6), t, "últimos 7 dias"];
  if (periodo === "30") return [addDays(t,-29), t, "últimos 30 dias"];
  if (periodo === "mes") return [t.slice(0,8)+"01", t, "mês atual"];
  return ["0000-01-01", "9999-12-31", "todo o histórico"];
}
const inRange = (s,[a,b]) => !!s && s >= a && s <= b;

const SB_URL = "https://aegtoypnmttzxofvlrno.supabase.co", SB_KEY = "sb_publishable_vx6vnvaRCTDOmjzD9U-7Mw__nZAj2X3";
const sb = window.supabase.createClient(SB_URL, SB_KEY);
const toRow = d => ({codigo:d.codigo||undefined, tipo:d.tipo==="Diária"?"Diária":"Solicitada", recorrente:!!d.recorrente, recorrencia:d.recorrente?(d.recorrencia||{tipo:"diaria"}):null, titulo:d.titulo, solicitante:d.solicitante,
  solicitante_email:d.solicitanteEmail||null, setor:d.setor||null, prioridade:d.prioridade||"Média", status:d.status, data_entrada:d.dataEntrada, prazo:d.prazo,
  data_conclusao:d.dataConclusao||null, descricao:d.descricao||null, w5:d.w5||{}, historico:d.historico||[], origem:d.origem||null, exemplo:!!d.exemplo,
  responsavel_email:(d.responsavelEmail||"").toLowerCase()||null, comentarios:d.comentarios||[], checklist:d.checklist||[], solicitacao:!!d.solicitacao, anexos:d.anexos||[], aprovador_email:(d.aprovadorEmail||"").toLowerCase()||null});
const fromRow = r => ({id:r.id, codigo:r.codigo, tipo:r.tipo, recorrente:r.recorrente, recorrencia:r.recorrencia||(r.recorrente?{tipo:"diaria"}:null), titulo:r.titulo, solicitante:r.solicitante, solicitanteEmail:r.solicitante_email||"",
  setor:r.setor||"", prioridade:r.prioridade, status:r.status, dataEntrada:r.data_entrada, prazo:r.prazo, dataConclusao:r.data_conclusao||"", descricao:r.descricao||"",
  w5:r.w5||{}, historico:r.historico||[], origem:r.origem||null, exemplo:r.exemplo, criadoEm:r.criado_em, atualizadoEm:r.atualizado_em,
  criadoPor:(r.criado_por||"").toLowerCase(), responsavelEmail:(r.responsavel_email||r.criado_por||"").toLowerCase(), comentarios:r.comentarios||[], checklist:r.checklist||[], solicitacao:!!r.solicitacao, anexos:r.anexos||[], aprovadorEmail:(r.aprovador_email||"").toLowerCase()});
let verTodas = true, todasDemandas = [], souGestor = false, minhaEquipe = "";
const minhaOuEnvolvida = d => { const e = eu.email; return (d.criadoPor||"").toLowerCase() === e || (d.responsavelEmail||d.criadoPor||"").toLowerCase() === e || (d.solicitanteEmail||"").toLowerCase() === e || (d.aprovadorEmail||"") === e; };
function atualizarBotaoTodas(){
  let b = document.getElementById("btn-ver-todas");
  if (!b){
    const bar = document.getElementById("visao-bar");
    bar.insertAdjacentHTML("beforeend", '<button class="btn small" id="btn-ver-todas" type="button" hidden></button>');
    b = document.getElementById("btn-ver-todas");
    b.onclick = () => { verTodas = !verTodas; carregar().then(() => toast(verTodas ? (souAdmin ? `Mostrando todas as demandas (${todasDemandas.length})` : `Mostrando as demandas da equipe ${minhaEquipe} (${todasDemandas.length})`) : "Mostrando só as suas demandas")).catch(()=>{}); };
  }
  b.hidden = !(souAdmin || souGestor);
  b.textContent = verTodas ? "Ver só as minhas" : (souAdmin ? "Visualizar todas" : "Ver minha equipe");
  b.classList.toggle("primary", !verTodas);
  b.title = souAdmin ? "Administrador: alterna entre todas as demandas e só as suas" : `Gestor da equipe ${minhaEquipe}: alterna entre as demandas da equipe e só as suas`;
}
async function carregar(){
  const {data, error} = await sb.from("demandas").select("*").order("codigo");
  if (error) throw error;
  todasDemandas = data.map(fromRow);
  demandas = ((souAdmin || souGestor) && !verTodas) ? todasDemandas.filter(minhaOuEnvolvida) : todasDemandas;
  mode = "db"; atualizarBotaoTodas(); renderAll();
}
async function salvar(d){
  const row = toRow(d);
  const q = d.id ? sb.from("demandas").update(row).eq("id", d.id) : sb.from("demandas").insert(row);
  const {data, error} = await q.select().single();
  if (error) throw new Error(/permiss|policy|row-level/i.test(error.message) ? "Você não tem permissão para esta alteração." : error.message);
  const nd = fromRow(data);
  const i = demandas.findIndex(x => x.id === nd.id);
  if (i >= 0) demandas[i] = nd; else demandas.push(nd);
  renderAll();
  return nd.id;
}
async function remover(id){
  const {error} = await sb.from("demandas").delete().eq("id", id);
  if (error) throw error;
  demandas = demandas.filter(x => x.id !== id); renderAll();
}
function destacar(id){
  destaqueId = id; clearTimeout(destaqueT);
  destaqueT = setTimeout(() => { destaqueId = null; if (tab === "demandas") renderLista(); }, 4000);
}

let toastT;
function toast(msg){
  document.querySelectorAll(".toast").forEach(e=>e.remove());
  const el = document.createElement("div"); el.className="toast"; el.textContent=msg; document.body.appendChild(el);
  clearTimeout(toastT); toastT = setTimeout(()=>el.remove(), 2600);
}

function outlookUrl(d, tipo){
  const dia = tipo === "d1" ? addDays(d.prazo, -1) : d.prazo;
  const subj = (tipo === "d1" ? "[Lembrete D-1] " : "[Prazo] ") + `${code(d)} · ${d.titulo} (${d.solicitante})`;
  const body = `Demanda: ${d.titulo}\nSolicitante: ${d.solicitante}${d.setor?" / "+d.setor:""}\nEntrada: ${brLong(d.dataEntrada)}\nPrazo: ${brLong(d.prazo)}\nPrioridade: ${d.prioridade||"—"}\n\n${d.descricao||""}`;
  const p = new URLSearchParams({path:"/calendar/action/compose", rru:"addevent", subject:subj,
    startdt:`${dia}T09:00:00`, enddt:`${dia}T09:30:00`, body});
  return "https://outlook.office.com/calendar/0/deeplink/compose?" + p.toString();
}

function alertasLista(){
  const ab = demandas.filter(d => aberta(d) && !futura(d));
  const t = hoje();
  const porPrio = (a,b) => (prioN(a)-prioN(b)) || a.prazo.localeCompare(b.prazo);
  return {
    atrasadas: ab.filter(d => diff(t,d.prazo) < 0).sort(porPrio),
    hojeL: ab.filter(d => diff(t,d.prazo) === 0).sort(porPrio),
    proximas: ab.filter(d => { const x = diff(t,d.prazo); return x>0 && x<=2; }).sort(porPrio),
  };
}
function renderHeader(){
  const t = hoje();
  const dt = new Date(parse(t));
  document.getElementById("hoje-label").textContent =
    new Intl.DateTimeFormat("pt-BR",{weekday:"long",day:"2-digit",month:"long",year:"numeric",timeZone:"UTC"}).format(dt);
  const a = alertasLista();
  const n = a.atrasadas.length + a.hojeL.length + a.proximas.length;
  const c = document.getElementById("alert-count");
  c.textContent = n; c.classList.toggle("zero", n===0);
  const ban = document.getElementById("status-banner");
  const exemplos = demandas.filter(d=>d.exemplo).length;
  let html = "";
  if (exemplos) html += `<div class="banner"><span>${exemplos} demandas de exemplo estão carregadas para você ver a ferramenta funcionando.</span><button class="btn small" id="btn-limpar-ex" type="button">Remover exemplos</button></div>`;
  if (!podeEditar) html += `<div class="banner warn"><span>Você entrou como solicitante: use <b>Solicitar demanda</b> para pedir algo à equipe e acompanhe aqui o andamento. As demandas atribuídas a você também aparecem no Quadro.</span></div>`;
  ban.innerHTML = html; ban.hidden = !html;
  ban.style.display = html ? "flex" : ""; ban.style.flexDirection="column"; ban.style.gap="8px";
  const bl = document.getElementById("btn-limpar-ex");
  if (bl) bl.onclick = () => confirmModal("Remover demandas de exemplo?", `As ${exemplos} demandas marcadas como exemplo serão apagadas. As suas não são afetadas.`, "Remover", async () => {
    for (const d of demandas.filter(x=>x.exemplo)) await remover(d.id);
    toast("Exemplos removidos");
  });
}

function stats(range){
  const rec = vis().filter(d => inRange(d.dataEntrada, range));
  const ent = vis().filter(d => d.status==="Concluída" && inRange(d.dataConclusao, range));
  const noPrazo = ent.filter(d => diff(d.prazo, d.dataConclusao) <= 0);
  const lead = ent.length ? ent.reduce((s,d)=>s+Math.max(0,diff(d.dataEntrada,d.dataConclusao)),0)/ent.length : null;
  const abertas = vis().filter(aberta);
  const atr = abertas.filter(atrasada);
  const diasAtr = atr.reduce((s,d)=>s+diff(d.prazo,hoje()),0);
  const atrEnt = ent.filter(d => diff(d.prazo, d.dataConclusao) > 0);
  return {rec, ent, noPrazo, lead, abertas, atr, diasAtr, atrEnt, pctPrazo: pct(noPrazo.length, ent.length)};
}
function renderKpis(){
  const r = periodoRange(); const s = stats(r);
  const altas = s.abertas.filter(d=>d.prioridade==="Alta").length;
  const k = [
    {l:"Recebidas", v:s.rec.length, s:r[2]},
    {l:"Entregues", v:s.ent.length, s:r[2]},
    {l:"Entregas no prazo", v:s.pctPrazo===null?"—":s.pctPrazo+"%", s:`${s.noPrazo.length} de ${s.ent.length} · meta 90%`, c: s.pctPrazo===null?"":(s.pctPrazo>=90?"good":s.pctPrazo>=70?"warnk":"late")},
    {l:"Lead time médio", v:s.lead===null?"—":s.lead.toFixed(1).replace(".",",")+"d", s:"entrada → entrega"},
    {l:"Em aberto agora", c:"navyk", v:s.abertas.length, s:`${altas} de prioridade alta · ${s.abertas.filter(d=>d.status==="Aguardando").length} aguardando`},
    {l:"Atrasadas agora", v:s.atr.length, s:`${s.diasAtr} dias acumulados`, c: s.atr.length? "late":"good"},
  ];
  document.getElementById("kpis").innerHTML = k.map(x=>`<div class="kpi ${x.c||""}"><span class="label">${x.l}</span><span class="v">${x.v}</span><span class="s">${esc(x.s)}</span></div>`).join("");
}
function weekStart(s){ const wd = new Date(parse(s)).getUTCDay(); return addDays(s, -((wd+6)%7)); }
function renderChart(){
  const t = hoje(); const w0 = weekStart(t);
  const weeks = []; for (let i=7;i>=0;i--) weeks.push(addDays(w0,-7*i));
  const data = weeks.map(w => {
    const e = addDays(w,6);
    return {w, rin: vis().filter(d=>d.dataEntrada>=w && d.dataEntrada<=e).length,
               rout: vis().filter(d=>d.status==="Concluída" && d.dataConclusao>=w && d.dataConclusao<=e).length};
  });
  const max = Math.max(4, ...data.map(d=>Math.max(d.rin,d.rout)));
  const step = max <= 6 ? 1 : max <= 12 ? 2 : Math.ceil(max/5);
  const top = Math.ceil(max/step)*step;
  const W=640,H=230,L=34,R=8,T=12,B=30, cw=(W-L-R)/data.length, bw=Math.min(18,cw*0.32);
  const y = v => T + (H-T-B)*(1 - v/top);
  let g = "";
  for (let v=0; v<=top; v+=step){ g += `<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`; }
  data.forEach((d,i) => {
    const cx = L + cw*i + cw/2;
    const cur = i === data.length-1;
    g += `<rect x="${cx-bw-1}" y="${y(d.rin)}" width="${bw}" height="${y(0)-y(d.rin)}" rx="2" fill="var(--bar-in)"><title>Recebidas: ${d.rin}</title></rect>`;
    g += `<rect x="${cx+1}" y="${y(d.rout)}" width="${bw}" height="${y(0)-y(d.rout)}" rx="2" fill="var(--bar-out)"><title>Entregues: ${d.rout}</title></rect>`;
    g += `<text x="${cx}" y="${H-10}" text-anchor="middle" ${cur?'style="fill:var(--ink);font-weight:600"':""}>${cur?"esta sem.":br(d.w).slice(0,5)}</text>`;
  });
  document.getElementById("chart").innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Demandas recebidas e entregues nas últimas 8 semanas">${g}</svg>`;
}
function renderProximos(){
  const ab = vis().filter(aberta).sort((a,b)=>a.prazo.localeCompare(b.prazo) || (prioN(a)-prioN(b))).slice(0,7);
  document.getElementById("proximos").innerHTML = ab.length ? ab.map(d => {
    const p = prazoInfo(d);
    return `<li><span class="code">${code(d)}</span><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span style="min-width:0;overflow-wrap:anywhere">${prioTag(d)}${esc(d.titulo)} <span class="muted">· ${esc(d.solicitante)}</span></span><span class="pill ${p.pill}">${p.label}</span></div></li>`;
  }).join("") : `<li class="empty" style="display:block">Nenhuma demanda em aberto.</li>`;
}
function renderSolic(){
  const r = periodoRange();
  const map = new Map();
  for (const d of vis()){
    const k = d.solicitante || "—";
    if (!map.has(k)) map.set(k,{rec:0,ent:0,ab:0,atr:0,np:0});
    const m = map.get(k);
    if (inRange(d.dataEntrada,r)) m.rec++;
    if (d.status==="Concluída" && inRange(d.dataConclusao,r)){ m.ent++; if (diff(d.prazo,d.dataConclusao)<=0) m.np++; }
    if (aberta(d)) m.ab++;
    if (atrasada(d)) m.atr++;
  }
  const rows = [...map.entries()].filter(([,m])=>m.rec||m.ent||m.ab).sort((a,b)=>b[1].rec-a[1].rec || b[1].ab-a[1].ab);
  document.getElementById("tab-solic").innerHTML = rows.length ?
    `<thead><tr><th>Solicitante</th><th class="n">Receb.</th><th class="n">Entreg.</th><th class="n">Abertas</th><th class="n">Atras.</th><th class="n">No prazo</th></tr></thead><tbody>` +
    rows.map(([k,m])=>`<tr><td>${esc(k)}</td><td class="n">${m.rec}</td><td class="n">${m.ent}</td><td class="n">${m.ab}</td><td class="n" ${m.atr?'style="color:var(--late);font-weight:600"':""}>${m.atr}</td><td class="n">${m.ent?pct(m.np,m.ent)+"%":"—"}</td></tr>`).join("") + "</tbody>"
    : `<tbody><tr><td class="muted">Sem dados no período.</td></tr></tbody>`;
}
function renderHojeFeed(){
  const t = hoje(); const items = [];
  for (const d of vis()) for (const h of (d.historico||[])) if (h.data === t) items.push({d,h});
  document.getElementById("hoje-feed").innerHTML = items.length ? items.map(({d,h}) =>
    `<li><span class="code">${code(d)}</span><span>${esc(h.texto)} <span class="muted">· ${esc(d.titulo)} (${esc(d.solicitante)})</span></span></li>`).join("")
    : `<li class="empty" style="display:block">Nenhuma atualização registrada hoje. Use <b>Atualizar</b> em uma demanda para anotar o que você fez.</li>`;
}

function renderFiltroSolic(){
  const sel = document.getElementById("f-solic"); const cur = sel.value;
  const nomes = [...new Set(vis().map(d=>d.solicitante).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  sel.innerHTML = `<option value="">Todos os solicitantes</option>` + nomes.map(n=>`<option ${n===cur?"selected":""}>${esc(n)}</option>`).join("");
}
function rowHtml(d){
  const p = prazoInfo(d);
  const last = (d.historico||[]).slice(-1)[0];
  return `<article class="row ${p.row}${d.id===destaqueId?" novo":""}${respDe(d)===eu.email?" minha":""}" data-id="${d.id}">
      <div class="main">
        <div class="title">${prioTag(d)}<span class="tipo tipo-${tipoDe(d)}">${tipoDe(d)==="Diária"?(d.recorrente?`Recorrente ↻ ${esc(rotuloRec(d).replace("Diária (dias úteis)","diária").replace("Semanal: ",""))}`:"Recorrente"):"Solicitada"}</span><span class="mono muted" style="font-size:12px;font-weight:500">${code(d)}</span> ${esc(d.titulo)}${d.exemplo?'<span class="tag-ex">exemplo</span>':""}</div>
        <div class="meta">
          <span class="resp-chip" title="Responsável">${avatar(respDe(d))}<b>${esc(respDe(d)===eu.email?"Você":nomeDe(respDe(d)))}</b></span>
          ${d.criadoPor && d.criadoPor!==respDe(d) ? `<span>${d.solicitacao?"Solicitada":"Atribuída"} por <b>${esc(d.criadoPor===eu.email?"você":nomeDe(d.criadoPor))}</b></span>` : ""}
          <span>Solicitante <b>${esc(d.solicitante)}</b>${d.setor?` · ${esc(d.setor)}`:""}</span>
          <span>Entrada <b>${br(d.dataEntrada)}</b></span>
          <span>Prazo <b>${br(d.prazo)}</b></span>
          <span>Conclusão <b>${br(d.dataConclusao)}</b></span>
          ${(() => { if (!d.recorrente || aberta(d)) return ""; const nx = demandas.find(x => x.origem === d.id && aberta(x)); return nx ? `<span>Próxima ocorrência <b>${br(nx.dataEntrada)}</b></span>` : ""; })()}
        </div>
      </div>
      <div class="side">
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><span class="st">${esc(d.status)}</span><span class="pill ${p.pill}">${p.label}</span></div>
        <div class="btns">
          ${botoesAcao(d)}
          <button class="btn small" data-act="ver" type="button">Abrir</button>
        </div>
      </div>
      ${last?`<div class="last"><span class="mono">${br(last.data)}</span> — ${esc(last.texto)}</div>`:""}
    </article>`;
}
function renderLista(){
  const q = document.getElementById("f-busca").value.trim().toLowerCase();
  const st = document.getElementById("f-status").value;
  const so = document.getElementById("f-solic").value;
  const so_atr = document.getElementById("f-atraso").checked;
  let arr = (st === "agendadas" ? visTipo().filter(futura) : vis()).filter(d => {
    if (st === "abertas" && !aberta(d)) return false;
    if (STATUS.includes(st) && d.status !== st) return false;
    if (so && d.solicitante !== so) return false;
    if (!passaResp(d)) return false;
    if (so_atr && !atrasada(d)) return false;
    if (q && !(`${code(d)} ${d.titulo} ${d.solicitante} ${d.setor||""} ${nomeDe(respDe(d))}`.toLowerCase().includes(q))) return false;
    return true;
  });
  arr.sort(ordenar);
  const el = document.getElementById("lista");
  if (!demandas.length && mode === "loading"){ el.innerHTML = `<div class="empty"><span class="spin"></span> Carregando demandas…</div>`; return; }
  if (!arr.length){ el.innerHTML = `<div class="empty">${demandas.length ? "Nenhuma demanda com esses filtros." : "Nenhuma demanda cadastrada ainda. Use <b>+ Demanda solicitada</b> ou <b>+ Demanda recorrente</b> para registrar a primeira."}</div>`; return; }
  let html = "", grupo = null;
  for (const d of arr){
    if (ordem === "prioridade" && aberta(d) && st !== "agendadas"){
      const g = d.prioridade || "Média";
      if (g !== grupo){ grupo = g; const n = arr.filter(x => aberta(x) && (x.prioridade||"Média") === g).length; html += `<div class="grupo-prio">Prioridade ${esc(g)} · ${n}</div>`; }
    } else if (ordem === "prioridade" && !aberta(d) && grupo !== "__fim"){ grupo = "__fim"; html += `<div class="grupo-prio">Concluídas</div>`; }
    html += rowHtml(d);
  }
  el.innerHTML = html;
  const nv = el.querySelector(".row.novo"); if (nv && nv.scrollIntoView) nv.scrollIntoView({block:"nearest", behavior:"smooth"});
}

function topCount(list, key, n=3){
  const m = new Map(); list.forEach(d => { const k = d[key]||"—"; m.set(k,(m.get(k)||0)+1); });
  return [...m.entries()].sort((a,b)=>b[1]-a[1]).slice(0,n);
}
function pontosAuto(){
  const r = periodoRange(); const s = stats(r); const t = hoje();
  const pts = [];
  {
    const worst = [...s.atr].sort((a,b)=>(prioN(a)-prioN(b)) || a.prazo.localeCompare(b.prazo))[0];
    const aguard = s.atr.filter(d=>d.status==="Aguardando").length;
    const altasAtr = s.atr.filter(d=>d.prioridade==="Alta").length;
    const onde = topCount(s.atr.concat(s.atrEnt),"solicitante").map(([k,v])=>`${k} (${v})`).join(", ");
    pts.push({titulo: s.atr.length||s.atrEnt.length ? "Prazos: demandas atrasadas" : "Prazos: entregas em dia",
      o_que: s.atr.length||s.atrEnt.length
        ? `${s.atr.length} demanda(s) em atraso agora${altasAtr?` (${altasAtr} de prioridade alta)`:""}, somando ${s.diasAtr} dia(s), e ${s.atrEnt.length} entrega(s) fora do prazo no período (${r[2]}).`
        : `Nenhuma demanda atrasada e todas as entregas do período (${r[2]}) dentro do prazo.`,
      por_que: s.atr.length||s.atrEnt.length
        ? `Atraso reduz a confiança dos solicitantes no planejamento e empurra outras entregas.${aguard?` ${aguard} das atrasadas estão aguardando terceiros, o que indica dependência externa.`:""}`
        : "Manter o índice de entrega no prazo sustenta a credibilidade da área.",
      onde: onde || "—",
      quando: worst ? `Regularizar até ${brLong(addBusiness(t,2))}. Primeira a atacar: ${code(worst)} (${worst.titulo}, prioridade ${worst.prioridade}), vencida em ${brLong(worst.prazo)}.` : "Acompanhamento contínuo, revisão semanal.",
      quem: `${eu.nome} (responsável)${onde?` com ${topCount(s.atr,"solicitante").map(([k])=>k).join(", ")||"os solicitantes"}`:""}.`,
      como: s.atr.length ? "Resolver primeiro as atrasadas de prioridade Alta, renegociar o prazo das demais com mais de 3 dias de atraso e registrar atualização diária em cada uma até a entrega." : "Manter o registro diário e revisar os vencimentos dos próximos 2 dias toda manhã.",
      quanto: `${s.diasAtr} dia(s) de atraso acumulado. Entregas no prazo: ${s.pctPrazo===null?"sem entregas no período":s.pctPrazo+"%"} (meta 90%).`});
  }
  {
    const recSol = s.rec.filter(d => tipoDe(d) === "Solicitada");
    const tc = topCount(recSol,"solicitante",3);
    const total = recSol.length;
    const [nome, qtd] = tc[0] || ["—",0];
    const share = pct(qtd,total);
    const abNome = vis().filter(d=>aberta(d)&&d.solicitante===nome).length;
    pts.push({titulo:"Carga: concentração por solicitante",
      o_que: total ? `${nome} originou ${qtd} de ${total} demandas solicitadas (${share}%) no período${s.rec.length>total?`; além disso, ${s.rec.length-total} demanda(s) recorrente(s) entraram na sua rotina`:""}.` : "Nenhuma demanda solicitada recebida no período.",
      por_que: share>=40 ? "Concentração alta em um único solicitante cria gargalo e risco de atrasar os demais." : "Distribuição equilibrada; vale monitorar se surgir um novo pico.",
      onde: tc.map(([k,v])=>`${k}: ${v}`).join(" · ") || "—",
      quando: `Revisar na próxima reunião semanal (até ${brLong(addBusiness(t,5))}).`,
      quem: `${eu.nome} com ${nome}${tc[1]?` e ${tc[1][0]}`:""}.`,
      como: share>=40 ? `Alinhar com ${nome} uma fila de prioridades e prazos padrão por tipo de demanda; agrupar pedidos semelhantes.` : "Manter a triagem por prioridade e prazo na entrada de cada demanda.",
      quanto: `${abNome} demanda(s) de ${nome} em aberto hoje.`});
  }
  {
    const saldo = s.rec.length - s.ent.length;
    const prox7 = vis().filter(d=>aberta(d) && diff(t,d.prazo)>=0 && diff(t,d.prazo)<=7);
    const semAtualizar = vis().filter(d=>aberta(d) && !(d.historico||[]).some(h=>diff(h.data,t)<=3));
    pts.push({titulo:"Fluxo: entrada × entrega",
      o_que: `${s.rec.length} recebidas e ${s.ent.length} entregues no período: backlog ${saldo>0?`cresceu ${saldo}`:saldo<0?`caiu ${-saldo}`:"estável"}. Lead time médio de ${s.lead===null?"—":s.lead.toFixed(1).replace(".",",")+" dia(s)"}.`,
      por_que: saldo>0 ? "Quando entra mais do que sai, a fila cresce e os próximos prazos ficam em risco." : "Capacidade de entrega acompanha a demanda; foco em manter o ritmo.",
      onde: `${s.abertas.length} em aberto: ${PRIOS.map(x=>`${x} ${s.abertas.filter(d=>(d.prioridade||"Média")===x).length}`).join(" · ")}.`,
      quando: `${prox7.length} demanda(s) vencem nos próximos 7 dias (até ${brLong(addDays(t,7))}).`,
      quem: `${eu.nome}.`,
      como: `${semAtualizar.length ? `Atualizar as ${semAtualizar.length} demanda(s) abertas sem registro há mais de 3 dias; ` : ""}reservar blocos na agenda (botão Outlook) para as que vencem na semana e recusar ou renegociar novas entradas sem prazo realista.`,
      quanto: `Saldo do período: ${saldo>0?"+":""}${saldo}. Meta: saldo ≤ 0 e lead time estável.`});
  }
  return pts;
}

const W5 = [["o_que","O quê","What"],["por_que","Por quê","Why"],["onde","Onde","Where"],["quando","Quando","When"],["quem","Quem","Who"],["como","Como","How"],["quanto","Quanto","How much"]];
function pointHtml(p,i){
  return `<article class="point"><header><span class="n">${i+1}</span><h3>${esc(p.titulo)}</h3></header><dl class="w5">${
    W5.map(([k,pt,en])=>`<dt>${pt}<small>${en}</small></dt><dd>${esc(p[k]||"—")}</dd>`).join("")}</dl></article>`;
}
function renderAnalise(){
  const r = periodoRange();
  document.getElementById("analise-sub").textContent = `Base: ${r[2]} (altere o período na aba Painel). Gerado automaticamente a partir das demandas.`;
  document.getElementById("points").innerHTML = pontosAuto().map(pointHtml).join("");
}
function resumoTexto(pts){
  const r = periodoRange();
  return `RESUMO DE DEMANDAS — ${eu.nome} — ${brLong(hoje())} (${r[2]})\n\n` + pts.map((p,i) =>
    `${i+1}. ${p.titulo}\n` + W5.map(([k,pt])=>`   ${pt}: ${p[k]||"—"}`).join("\n")).join("\n\n");
}

const root = document.getElementById("modal-root");
function closeModal(){ root.innerHTML = ""; document.removeEventListener("keydown", escClose); }
function escClose(e){ if (e.key === "Escape") closeModal(); }
function openModal(html, cls=""){
  root.innerHTML = `<div class="overlay" id="ov"><div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div></div>`;
  document.getElementById("ov").addEventListener("mousedown", e => { if (e.target.id === "ov") closeModal(); });
  root.querySelectorAll("[data-close]").forEach(b => b.onclick = closeModal);
  document.addEventListener("keydown", escClose);
  const f = root.querySelector("input,textarea,select"); if (f) setTimeout(()=>f.focus(), 30);
}
function confirmModal(titulo, texto, acao, fn){
  openModal(`<header><h2>${esc(titulo)}</h2><button class="x" data-close aria-label="Fechar">×</button></header>
    <div class="body"><p style="margin:0">${esc(texto)}</p></div>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn danger" id="cf-ok" type="button">${esc(acao)}</button></div></footer>`, "narrow");
  document.getElementById("cf-ok").onclick = async () => { try { await fn(); closeModal(); } catch(e){ toast(e && e.message ? e.message : "Não foi possível concluir. Tente de novo."); } };
}

function formModal(d, tipoNovo){
  const novo = !d;
  const t = hoje();
  const diaria0 = tipoNovo === "Diária";
  d = d ? structuredClone(d) : {tipo: diaria0?"Diária":"Solicitada", recorrente:diaria0, recorrencia:diaria0?{tipo:"diaria"}:null, titulo:"",solicitante: diaria0?"Demanda recorrente":"",setor:"",prioridade:"Média",dataEntrada:t,prazo: diaria0?t:addBusiness(t,3),status:"A fazer",dataConclusao:"",descricao:"",w5:{quem:eu.nome},historico:[]};
  d.tipo = tipoDe(d);
  d.w5 = d.w5 || {};
  const nomes = [...new Set(demandas.map(x=>x.solicitante).filter(Boolean))];
  const opt = (arr,v) => arr.map(a=>`<option ${a===v?"selected":""}>${a}</option>`).join("");
  const p = !novo ? prazoInfo(d) : null;
  openModal(`
    <header><div><span class="label">${novo?(d.tipo==="Diária"?"Nova demanda recorrente":"Nova demanda solicitada"):code(d)}</span><h2>${novo?(d.tipo==="Diária"?"Registrar demanda recorrente":"Registrar demanda"):esc(d.titulo)}</h2></div>
      <div style="display:flex;gap:8px;align-items:center">${p?`<span class="pill ${p.pill}">${p.label}</span>`:""}<button class="x" data-close aria-label="Fechar">×</button></div></header>
    <form class="body" id="fm" novalidate>
      <div class="form">
        <div class="field"><label for="m-tipo">Tipo</label><select id="m-tipo"><option value="Solicitada" ${d.tipo==="Solicitada"?"selected":""}>Demanda solicitada (alguém pediu)</option><option value="Diária" ${d.tipo==="Diária"?"selected":""}>Demanda recorrente (se repete)</option></select></div>
        <div class="field" id="m-rec-wrap"><label for="m-freq">Frequência</label><select id="m-freq">
          <option value="diaria" ${(recDe(d)||{}).tipo!=="semanal"&&(d.recorrente||novo)?"selected":""}>Diária (dias úteis)</option>
          <option value="semanal" ${(recDe(d)||{}).tipo==="semanal"?"selected":""}>Semanal (escolher os dias)</option>
          ${!novo&&!d.recorrente?`<option value="nao" selected>Não repete</option>`:""}</select><input type="checkbox" id="m-rec" hidden ${d.recorrente?"checked":""}></div>
        <div class="field full" id="m-dias-wrap"><label>Dias da semana</label><div class="dias-sem" role="group" aria-label="Dias em que a demanda ocorre">${DIAS_SEM.map(([n,t]) => `<label class="dia-sem"><input type="checkbox" value="${n}" ${((recDe(d)||{}).dias||[diaIso(d.dataEntrada||hoje())>5?1:diaIso(d.dataEntrada||hoje())]).includes(n)?"checked":""}><span>${t}</span></label>`).join("")}</div><span class="muted" style="font-size:12px" id="m-dias-nota"></span></div>
        <div class="field full"><label for="m-titulo">Demanda *</label><input id="m-titulo" required value="${esc(d.titulo)}" placeholder="Ex.: Plano de roteirização da operação Sul"></div>
        <div class="field"><label for="m-solic" id="m-solic-lbl">Quem pediu *</label><input id="m-solic" list="m-solic-list" required value="${esc(d.solicitante)}" placeholder="Nome do solicitante"><datalist id="m-solic-list">${nomes.map(n=>`<option value="${esc(n)}">`).join("")}</datalist></div>
        <div class="field"><label for="m-setor">Área / setor</label><input id="m-setor" value="${esc(d.setor||"")}" placeholder="Ex.: Operações, Comercial"></div>
        <div class="field full"><label for="m-email">E-mail do solicitante (para avisar no Teams)</label><input type="email" id="m-email" value="${esc(d.solicitanteEmail||"")}" placeholder="nome@conectacargo.com.br"></div>
        <div class="field"><label for="m-entrada">Data de entrada *</label><input type="date" id="m-entrada" required value="${d.dataEntrada}"></div>
        <div class="field"><label for="m-prazo">Prazo de entrega *</label><input type="date" id="m-prazo" required value="${d.prazo}" ${!novo&&prazoTravado(d)?"disabled":""}><span class="muted" id="m-prazo-nota" style="font-size:12px"></span></div>
        <div class="field"><label for="m-resp">Responsável (quem executa)</label><select id="m-resp">${opcoesEquipe(d.responsavelEmail||eu.email)}</select></div>
        <div class="field"><label for="m-prio">Prioridade</label><select id="m-prio">${opt(PRIOS,d.prioridade)}</select></div>
        <div class="field"><label for="m-status">Status</label><select id="m-status">${opt(STATUS.filter(x=>x===d.status||(x!=="Aguardando validação"&&x!=="Em revisão")),d.status)}</select></div>
        <div class="field"><label for="m-conc">Data de finalização</label><input type="date" id="m-conc" value="${d.dataConclusao||""}" ${d.status==="Concluída"?"":"disabled"}></div>
        <div class="field full"><label for="m-desc">Descrição</label><textarea id="m-desc" placeholder="Contexto, entregável esperado, links">${esc(d.descricao||"")}</textarea></div>
      </div>
      <fieldset><legend>5W2H da demanda</legend>
        <div class="form">
          <div class="field"><label for="w-oque">O quê (what)</label><input id="w-oque" value="${esc(d.w5.o_que||"")}" placeholder="Entregável"></div>
          <div class="field"><label for="w-porque">Por quê (why)</label><input id="w-porque" value="${esc(d.w5.por_que||"")}" placeholder="Objetivo / impacto"></div>
          <div class="field"><label for="w-onde">Onde (where)</label><input id="w-onde" value="${esc(d.w5.onde||"")}" placeholder="Unidade, rota, sistema"></div>
          <div class="field"><label>Quando (when)</label><input value="Prazo ${brLong(d.prazo)}" disabled></div>
          <div class="field"><label for="w-quem">Quem (who)</label><input id="w-quem" value="${esc(d.w5.quem||"")}" placeholder="Responsável e envolvidos"></div>
          <div class="field"><label for="w-quanto">Quanto (how much)</label><input id="w-quanto" value="${esc(d.w5.quanto||"")}" placeholder="Custo, horas ou volume"></div>
          <div class="field full"><label for="w-como">Como (how)</label><textarea id="w-como" placeholder="Etapas / método">${esc(d.w5.como||"")}</textarea></div>
        </div>
      </fieldset>
      ${novo?"":`<fieldset><legend>Atualizações diárias</legend>
        <ul class="hist">${(d.historico||[]).slice().reverse().map(h=>`<li><span class="d">${br(h.data)}</span><span>${esc(h.texto)}</span></li>`).join("") || `<li class="muted">Sem atualizações ainda.</li>`}</ul>
      </fieldset>`}
      <div class="err" id="m-err" hidden></div>
    </form>
    <footer>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${novo?"":`<button class="btn danger" id="m-del" type="button">Excluir</button>
        <button class="btn" id="m-teams" type="button">Avisar no Teams</button>
        <a class="btn" href="${esc(outlookUrl(d,"prazo"))}" target="_blank" rel="noopener">Outlook: prazo</a>
        <a class="btn" href="${esc(outlookUrl(d,"d1"))}" target="_blank" rel="noopener">Outlook: lembrete D-1</a>`}</div>
      <div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="m-save" type="button">${novo?"Registrar":"Salvar"}</button></div>
    </footer>`);
  if (!novo && !podeGerir(d)) root.querySelectorAll("#fm input, #fm select, #fm textarea").forEach(x => x.disabled = true);
  const si = document.getElementById("m-solic"), em = document.getElementById("m-email");
  const mtipo = document.getElementById("m-tipo");
  const mfreq = document.getElementById("m-freq"), mrec = document.getElementById("m-rec");
  const diasMarcados = () => [...document.querySelectorAll("#m-dias-wrap input:checked")].map(x => +x.value);
  const recForm = () => mtipo.value !== "Diária" || mfreq.value === "nao" ? null : mfreq.value === "semanal" ? {tipo:"semanal", dias:diasMarcados()} : {tipo:"diaria"};
  function syncFreq(){
    const r = recForm(); mrec.checked = !!r;
    document.getElementById("m-dias-wrap").hidden = !(r && r.tipo === "semanal");
    const nota = document.getElementById("m-dias-nota");
    if (novo && r && (r.tipo === "diaria" || r.dias.length)){
      const prim = proximaOcorrencia(r, hoje(), true);
      const me = document.getElementById("m-entrada"), mp = document.getElementById("m-prazo");
      if (me && mp && !mp.disabled){ me.value = prim; mp.value = prim; }
      if (nota) nota.textContent = r.tipo === "semanal" ? `Primeira ocorrência: ${brLong(prim)}. Ao concluir, a próxima é criada no próximo dia marcado.` : "";
    } else if (nota) nota.textContent = r && r.tipo === "semanal" && !r.dias.length ? "Marque pelo menos um dia." : "";
  }
  mfreq.addEventListener("change", syncFreq);
  document.querySelectorAll("#m-dias-wrap input").forEach(x => x.addEventListener("change", syncFreq));
  const syncTipo = () => {
    const di = mtipo.value === "Diária";
    document.getElementById("m-rec-wrap").style.visibility = di ? "visible" : "hidden";
    syncFreq();
    document.getElementById("m-solic-lbl").textContent = di ? "Quem pediu (opcional)" : "Quem pediu *";
    em.closest(".field").hidden = di;
    if (di && (!si.value || si.value === "Tarefa diária")) si.value = "Demanda recorrente";
    if (!di && (si.value === "Tarefa diária" || si.value === "Demanda recorrente")) si.value = "";
  };
  mtipo.addEventListener("change", syncTipo); syncTipo();
  let regraNova = null;
  if (novo){
    const mr = document.getElementById("m-resp"), mp = document.getElementById("m-prazo"), nota = document.getElementById("m-prazo-nota"), rec = document.getElementById("m-rec");
    const syncRegra = async () => {
      const r = (recForm()) ? {modo:"proprio"} : await regraPrazo(mr.value);
      regraNova = r; const auto = r.modo !== "proprio";
      mp.disabled = auto; if (auto && r.prazo) mp.value = r.prazo; if (auto) document.getElementById("m-entrada").value = hoje();
      nota.textContent = textoRegra(r);
    };
    mr.addEventListener("change", syncRegra); mfreq.addEventListener("change", syncRegra); mtipo.addEventListener("change", syncRegra); syncRegra();
  } else if (prazoTravado(d)) document.getElementById("m-prazo-nota").textContent = "Prazo automático: só o gestor da área muda.";
  si.addEventListener("change", () => { if (!em.value){ const e = emailDe(si.value.trim()); if (e) em.value = e; } });
  const st = document.getElementById("m-status"), cc = document.getElementById("m-conc");
  st.onchange = () => { const done = st.value === "Concluída"; cc.disabled = !done; if (done && !cc.value) cc.value = hoje(); if (!done) cc.value = ""; };
  const mt = document.getElementById("m-teams");
  if (mt) mt.onclick = () => teamsModal({...d, solicitanteEmail: em.value.trim() || d.solicitanteEmail}, d.status === "Concluída" ? "entrega" : "status");
  const del = document.getElementById("m-del");
  if (del) del.onclick = () => confirmModal("Excluir demanda?", `${code(d)} · ${d.titulo} será apagada com todo o histórico.`, "Excluir", async () => { await remover(d.id); toast("Demanda excluída"); });
  const save = async () => {
    const v = id => document.getElementById(id).value.trim();
    const err = document.getElementById("m-err");
    const tp = v("m-tipo");
    const recN = recForm();
    if (recN && recN.tipo === "semanal" && !recN.dias.length){ err.textContent = "Marque pelo menos um dia da semana."; err.hidden = false; return; }
    const nd = {...d, tipo:tp, recorrente: !!recN, recorrencia: recN, titulo:v("m-titulo"), solicitante: v("m-solic") || (tp==="Diária" ? "Demanda recorrente" : ""), setor:v("m-setor"), solicitanteEmail:v("m-email"), dataEntrada:v("m-entrada"), prazo:v("m-prazo"),
      responsavelEmail:v("m-resp")||eu.email, prioridade:v("m-prio"), status:v("m-status"), dataConclusao: v("m-status")==="Concluída" ? (v("m-conc")||hoje()) : "", descricao:v("m-desc"),
      w5:{o_que:v("w-oque"), por_que:v("w-porque"), onde:v("w-onde"), quem:v("w-quem"), quanto:v("w-quanto"), como:v("w-como")}};
    const faltam = [["Demanda",nd.titulo],["Quem pediu",nd.solicitante],["Data de entrada",nd.dataEntrada],["Prazo",nd.prazo]].filter(x=>!x[1]).map(x=>x[0]);
    if (faltam.length){ err.textContent = "Preencha: " + faltam.join(", ") + "."; err.hidden = false; return; }
    if (nd.prazo < nd.dataEntrada){ err.textContent = "O prazo não pode ser anterior à data de entrada."; err.hidden = false; return; }
    if (novo){ delete nd.codigo; nd.criadoEm = new Date().toISOString(); nd.historico = [{data:hoje(), texto:"Demanda registrada."}]; }
    if (!novo && d.status !== "Concluída" && nd.status === "Concluída") nd.historico = [...(nd.historico||[]), {data:hoje(), texto:"Concluída e entregue."}];
    if (!novo && (d.responsavelEmail||"") !== nd.responsavelEmail) nd.historico = [...(nd.historico||[]), {data:hoje(), texto:`Responsável: ${nomeDe(nd.responsavelEmail)} (atribuída por ${eu.nome}).`}];
    if (novo && nd.responsavelEmail !== eu.email) nd.historico = [...nd.historico, {data:hoje(), texto:`Atribuída a ${nomeDe(nd.responsavelEmail)} por ${eu.nome}.`}];
    if (!novo && d.prioridade !== nd.prioridade) nd.historico = [...(nd.historico||[]), {data:hoje(), texto:`Prioridade alterada de ${d.prioridade||"Média"} para ${nd.prioridade}.`}];
    const b = document.getElementById("m-save"); b.disabled = true;
    try {
      const id = await salvar(nd); destacar(id); renderAll(); closeModal();
      const sv = demandas.find(x => x.id === id) || nd;
      const pos = vis().filter(aberta).sort(ordenar).findIndex(x => x.id === id) + 1;
      toast(novo ? `${code(sv)} registrada${pos && aberta(sv) && !futura(sv) ? ` · posição ${pos} na fila (prioridade ${sv.prioridade})` : ""}` : "Alterações salvas");
      const atribuiu = sv.responsavelEmail && sv.responsavelEmail !== eu.email && (novo || (d.responsavelEmail||"") !== sv.responsavelEmail);
      if (sv.status === "Aguardando validação") toast(`${code(sv)} enviada para validação do gestor da área de ${nomeDe(sv.responsavelEmail)}`);
      else if (atribuiu) teamsModal(sv, "atribuida");
      else if (novo && tp === "Solicitada") teamsModal(sv, "nova");
    }
    catch(e){ err.textContent = "Não foi possível salvar. Verifique a conexão e tente de novo."; err.hidden = false; b.disabled = false; }
  };
  document.getElementById("m-save").onclick = save;
  document.getElementById("fm").onsubmit = e => { e.preventDefault(); save(); };
}

function updateModal(d){
  openModal(`<header><div><span class="label">${code(d)} · atualização de ${br(hoje())}</span><h2>${esc(d.titulo)}</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <form class="body" id="uf">
      <div class="field"><label for="u-txt">O que foi feito hoje?</label><textarea id="u-txt" placeholder="Ex.: Levantei os volumes da semana e enviei a prévia para validação"></textarea></div>
      <div class="form">
        <div class="field"><label for="u-st">Status</label><select id="u-st">${STATUS.filter(s=>s!=="Concluída"&&s!=="Em revisão"&&s!=="Aguardando validação").map(s=>`<option ${s===(d.status==="Em revisão"?"Em andamento":d.status)?"selected":""}>${s}</option>`).join("")}</select></div>
        <div class="field"><label for="u-prio">Prioridade</label><select id="u-prio" ${podeGerir(d)?"":"disabled"}>${PRIOS.map(s=>`<option ${s===(d.prioridade||"Média")?"selected":""}>${s}</option>`).join("")}</select></div>
      </div>
      <div class="field"><label for="u-prazo">Prazo (altere só se foi renegociado)</label><input type="date" id="u-prazo" value="${d.prazo}" ${podeGerir(d)&&!prazoTravado(d)?"":"disabled"}></div>
      <div class="err" id="u-err" hidden></div>
    </form>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="u-ok" type="button">Registrar</button></div></footer>`, "narrow");
  const go = async () => {
    const txt = document.getElementById("u-txt").value.trim();
    const st = document.getElementById("u-st").value; const pz = document.getElementById("u-prazo").value; const pr = document.getElementById("u-prio").value;
    const err = document.getElementById("u-err");
    if (!txt){ err.textContent = "Escreva o que foi feito hoje."; err.hidden = false; return; }
    const extras = [];
    if (pz && pz!==d.prazo) extras.push(`prazo renegociado de ${br(d.prazo)} para ${br(pz)}`);
    if (pr !== (d.prioridade||"Média")) extras.push(`prioridade de ${d.prioridade||"Média"} para ${pr}`);
    const h = [...(d.historico||[]), {data:hoje(), autor:eu.nome, texto: txt + (extras.length ? ` (${extras.join("; ")})` : "")}];
    try { await salvar({...d, status:st, prazo: pz||d.prazo, prioridade: pr, historico:h}); destacar(d.id); renderAll(); closeModal(); toast("Atualização registrada"); }
    catch { err.textContent = "Não foi possível salvar. Tente de novo."; err.hidden = false; }
  };
  document.getElementById("u-ok").onclick = go;
  document.getElementById("uf").onsubmit = e => { e.preventDefault(); go(); };
}

function concluirModal(d){
  openModal(`<header><div><span class="label">${code(d)}</span><h2>${d.status==="Em revisão"?"Aprovar e concluir":"Concluir demanda"}</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <form class="body" id="cf">
      <p style="margin:0">${esc(d.titulo)} · prazo ${brLong(d.prazo)}</p>
      <div class="field"><label for="c-data">Data de finalização</label><input type="date" id="c-data" value="${d.status==="Em revisão"&&d.dataConclusao?d.dataConclusao:hoje()}"></div>
      <div class="field"><label for="c-txt">Nota de entrega (opcional)</label><input id="c-txt" placeholder="Ex.: Enviado por e-mail ao solicitante"></div>
      ${campoAnexos("c-anx")}
    </form>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="c-ok" type="button">${d.status==="Em revisão"?"Aprovar":"Concluir"}</button></div></footer>`, "narrow");
  ligarCampoAnexos("c-anx");
  const go = async () => {
    const dt = document.getElementById("c-data").value || hoje(); const n = document.getElementById("c-txt").value.trim();
    const atraso = diff(d.prazo, dt);
    const aprov = d.status === "Em revisão";
    const h = [...(d.historico||[]), {data:dt, autor:eu.nome, texto:`${aprov?`Entrega aprovada por ${eu.nome}. `:""}Concluída${atraso>0?` com ${atraso} dia(s) de atraso`:" no prazo"}.${n?" "+n:""}`}];
    const nd = {...d, status:"Concluída", dataConclusao:dt, historico:h};
    const bOk = document.getElementById("c-ok");
    try {
      bOk.disabled = true;
      const novos = await enviarAnexos(d, "c-anx");
      if (novos.length){ nd.anexos = [...(d.anexos||[]), ...novos]; h[h.length-1] = {...h[h.length-1], texto: h[h.length-1].texto + textoAnexos(novos)}; }
      await salvar(nd); closeModal(); toast(atraso>0?`Entregue com ${atraso}d de atraso`:"Entregue no prazo");
      if (tipoDe(d) === "Diária" && d.recorrente){
        const prox = proximaOcorrencia(recDe(d), dt > hoje() ? dt : hoje(), false);
        const {id, dataConclusao, historico, criadoEm, atualizadoEm, ...resto} = d;
        const {codigo: _c, ...resto2} = resto;
        await salvar({...resto2, status:"A fazer", dataConclusao:"", dataEntrada:prox, prazo:prox, comentarios:[], anexos:[], checklist:(d.checklist||[]).map(c=>({...c, feito:false})),
          origem: d.id, historico:[{data:hoje(), texto:`Gerada automaticamente a partir de ${code(d)} (demanda recorrente · ${rotuloRec(d)}).`}]});
        toast(`Próxima ocorrência agendada: aparece em ${br(prox)}`);
      } else if (aprov && respDe(d) !== eu.email) teamsModal({...nd, notaEntrega:n}, "aprovada");
      else if (tipoDe(d) === "Solicitada") teamsModal({...nd, notaEntrega:n}, "entrega");
    }
    catch(e) { toast(e && e.message ? e.message : "Não foi possível salvar."); if (bOk) bOk.disabled = false; }
  };
  document.getElementById("c-ok").onclick = go;
  document.getElementById("cf").onsubmit = e => { e.preventDefault(); go(); };
}

function emailDe(nome){
  if (!nome) return "";
  const d = demandas.slice().reverse().find(x => x.solicitante === nome && x.solicitanteEmail);
  return d ? d.solicitanteEmail : "";
}
function teamsTexto(d, tipo){
  const base = `${code(d)} – ${d.titulo}`;
  const link = linkDe(d);
  if (tipo === "solicitada")
    return `Olá, ${primeiroNome(nomeDe(respDe(d)))}! Te enviei uma solicitação no Painel de Demandas: ${base}. Prazo desejado: ${brLong(d.prazo)} | Prioridade: ${d.prioridade}.${d.descricao?` ${d.descricao.slice(0,240)}`:""} Detalhes e andamento pelo link: ${link} ${assinatura()}`;
  if (tipo === "atribuida")
    return `Olá, ${primeiroNome(nomeDe(respDe(d)))}! Atribuí a você a demanda ${base}. Prazo: ${brLong(d.prazo)} | Prioridade: ${d.prioridade}.${d.descricao?` ${d.descricao.slice(0,240)}`:""} Abra pelo link, atualize o andamento e, quando terminar, use "Enviar para revisão": ${link} ${assinatura()}`;
  if (tipo === "revisao")
    return `Olá, ${primeiroNome(nomeDe(d.aprovadorEmail || d.criadoPor))}! Finalizei a demanda ${base} e enviei para sua aprovação.${d.notaEntrega?` ${d.notaEntrega}`:""} Aprove ou devolva pelo link: ${link} ${assinatura()}`;
  if (tipo === "aprovada")
    return `Olá, ${primeiroNome(nomeDe(respDe(d)))}! Aprovei a entrega da demanda ${base}. Obrigado!${d.notaEntrega?` ${d.notaEntrega}`:""} ${link} ${assinatura()}`;
  if (tipo === "devolvida")
    return `Olá, ${primeiroNome(nomeDe(respDe(d)))}! Devolvi a demanda ${base} para ajustes: ${d.motivo||"veja o comentário no painel"}. Prazo: ${brLong(d.prazo)}. ${link} ${assinatura()}`;
  if (tipo === "nova")
    return `Olá! Registrei sua demanda ${base}. Entrada: ${brLong(d.dataEntrada)} | Prazo de entrega: ${brLong(d.prazo)} | Prioridade: ${d.prioridade} | Status: ${d.status}. Se mudar escopo ou prazo, me avise por aqui. ${assinatura()}`;
  if (tipo === "entrega"){
    const atraso = diff(d.prazo, d.dataConclusao || hoje());
    return `Olá! A demanda ${base} foi concluída em ${brLong(d.dataConclusao || hoje())} (prazo ${brLong(d.prazo)}, ${atraso>0?`entregue com ${atraso} dia(s) de atraso`:"entregue no prazo"}).${d.notaEntrega?" "+d.notaEntrega:""} Qualquer ajuste, me avise. ${assinatura()}`;
  }
  const last = (d.historico||[]).slice(-1)[0];
  return `Olá! Atualização da demanda ${base}: status ${d.status}, prazo ${brLong(d.prazo)} (${prazoInfo(d).label}).${last?` Último andamento (${br(last.data)}): ${last.texto}`:""} ${assinatura()}`;
}
function teamsUrl(email, msg){
  const p = new URLSearchParams({users: email, message: msg});
  return "https://teams.microsoft.com/l/chat/0/0?" + p.toString();
}
function teamsModal(d, tipo){
  const interno = ["atribuida","aprovada","devolvida","revisao","solicitada"].includes(tipo);
  if (avisosOn && interno){ toast(`${nomeDe(tipo === "revisao" ? (d.aprovadorEmail || d.criadoPor) : respDe(d))} recebe o aviso por e-mail e Teams ${quandoAviso()}`); return; }
  const email = tipo === "revisao" ? (d.aprovadorEmail || d.criadoPor) : interno ? respDe(d) : (d.solicitanteEmail || emailDe(d.solicitante));
  const tit = {nova:"Avisar o solicitante no Teams", entrega:"Avisar a entrega no Teams", status:"Enviar atualização no Teams",
    atribuida:`Avisar ${nomeDe(respDe(d))} no Teams`, solicitada:`Avisar ${nomeDe(respDe(d))} no Teams`, revisao:`Avisar ${nomeDe(d.aprovadorEmail || d.criadoPor)} que está pronta`, aprovada:`Avisar ${nomeDe(respDe(d))} da aprovação`, devolvida:`Avisar ${nomeDe(respDe(d))} da devolução`}[tipo];
  openModal(`<header><div><span class="label">${code(d)} · ${esc(interno ? nomeDe(email) : d.solicitante)}</span><h2>${esc(tit)}</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <div class="body">
      <div class="field"><label for="t-email">E-mail do destinatário no Teams</label><input type="email" id="t-email" value="${esc(email)}" placeholder="nome@conectacargo.com.br"></div>
      <div class="field"><label for="t-msg">Mensagem (pode editar)</label><textarea id="t-msg" style="min-height:120px">${esc(teamsTexto(d, tipo))}</textarea></div>
      ${interno ? `<p class="muted" style="margin:0;font-size:12px">${esc(nomeDe(email))} também já recebeu o aviso no sino do painel. O Teams é para chamar a atenção na hora: "Abrir no Teams" abre o chat com a mensagem e o link prontos; confira e aperte Enter.</p>`
        : `<p class="muted" style="margin:0;font-size:12px">"Abrir no Teams" abre o chat com o solicitante já com a mensagem escrita; confira e aperte Enter para enviar. Para postar num canal, use "Copiar mensagem" e cole lá.</p>`}
      <div class="err" id="t-err" hidden></div>
    </div>
    <footer><button class="btn" data-close type="button">Agora não</button>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="t-copy" type="button">Copiar mensagem</button><a class="btn primary" id="t-open" href="#" target="_blank" rel="noopener">Abrir no Teams</a></div></footer>`, "narrow");
  const ie = document.getElementById("t-email"), im = document.getElementById("t-msg"), a = document.getElementById("t-open"), err = document.getElementById("t-err");
  const sync = () => { a.href = teamsUrl(ie.value.trim(), im.value.trim()); };
  ie.addEventListener("input", sync); im.addEventListener("input", sync); sync();
  a.addEventListener("click", e => {
    const em = ie.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ e.preventDefault(); err.textContent = "Informe o e-mail do solicitante para abrir o chat no Teams."; err.hidden = false; ie.focus(); return; }
    if (!interno && d.id && em !== d.solicitanteEmail){ const cur = demandas.find(x=>x.id===d.id); if (cur) salvar({...cur, solicitanteEmail: em}).catch(()=>{}); }
    setTimeout(closeModal, 300);
  });
  document.getElementById("t-copy").onclick = async () => {
    try { await navigator.clipboard.writeText(im.value); toast("Mensagem copiada"); }
    catch { im.focus(); im.select(); toast("Selecione e copie com Ctrl+C"); }
  };
}

function alertasModal(){
  const a = alertasLista();
  const grupo = (tit, arr) => arr.length ? `<div class="alert-group"><span class="label">${tit} (${arr.length})</span>${arr.map(d => {
    const p = prazoInfo(d);
    return `<div class="alert-item"><span class="t">${prioTag(d)}<span class="mono muted" style="font-size:12px">${code(d)}</span> ${esc(d.titulo)} <span class="muted">· ${esc(d.solicitante)} · prazo ${br(d.prazo)}</span></span>
      <span style="display:flex;gap:6px;align-items:center"><span class="pill ${p.pill}">${p.label}</span><a class="btn small" href="${esc(outlookUrl(d,"prazo"))}" target="_blank" rel="noopener">Outlook</a><button class="btn small" data-upd="${d.id}" type="button">Atualizar</button></span></div>`;
  }).join("")}</div>` : "";
  const n = a.atrasadas.length + a.hojeL.length + a.proximas.length;
  openModal(`<header><div><span class="label">Alertas de prazo · ${br(hoje())}</span><h2>${n ? `${n} demanda(s) pedem atenção` : "Tudo em dia"}</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <div class="body">${n ? grupo("Atrasadas",a.atrasadas) + grupo("Vencem hoje",a.hojeL) + grupo("Vencem nos próximos 2 dias",a.proximas)
      : `<p style="margin:0">Nenhuma demanda atrasada ou vencendo nos próximos 2 dias.</p>`}
      <p class="muted" style="margin:0;font-size:12px">Este aviso abre automaticamente uma vez por dia. Em cada grupo, as de prioridade mais alta aparecem primeiro. O botão Outlook cria o evento do prazo no seu calendário (Microsoft 365).</p></div>
    <footer><span></span><div style="display:flex;gap:8px">${n?`<button class="btn" id="al-ver" type="button">Ver atrasadas</button>`:""}<button class="btn primary" data-close type="button">Ok</button></div></footer>`);
  root.querySelectorAll("[data-upd]").forEach(b => b.onclick = () => { const d = demandas.find(x=>x.id===b.dataset.upd); if (d) updateModal(d); });
  const v = document.getElementById("al-ver");
  if (v) v.onclick = () => { closeModal(); setTab("demandas"); document.getElementById("f-status").value="abertas"; document.getElementById("f-atraso").checked = a.atrasadas.length>0; renderLista(); };
}
function autoAlertas(){
  const a = alertasLista();
  if (!(a.atrasadas.length + a.hojeL.length + a.proximas.length)) return;
  const key = "pd-alerta-visto"; let visto = null;
  try { visto = localStorage.getItem(key); } catch {}
  if (visto === hoje()) return;
  try { localStorage.setItem(key, hoje()); } catch {}
  if (!root.innerHTML) alertasModal();
}

let souAdmin = false, podeEditar = true, admDados = null;
function setTab(t){
  if (t === "admin" && !souAdmin) t = "painel";
  tab = t;
  document.querySelectorAll(".tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab===t)));
  ["painel","quadro","demandas","analise","admin"].forEach(v => document.getElementById("view-"+v).hidden = v!==t);
  document.getElementById("visao-bar").hidden = t === "admin";
  try { localStorage.setItem("pd-tab", t); } catch {}
  if (t === "admin") carregarAdmin(); else renderAll();
}
document.querySelectorAll(".tab").forEach(b => b.onclick = () => setTab(b.dataset.tab));
document.querySelectorAll("#periodo-seg button").forEach(b => b.onclick = () => {
  periodo = b.dataset.p;
  document.querySelectorAll("#periodo-seg button").forEach(x => x.setAttribute("aria-pressed", String(x===b)));
  renderAll();
});
document.getElementById("btn-nova").onclick = () => formModal(null, "Solicitada");
document.getElementById("btn-diaria").onclick = () => formModal(null, "Diária");
document.querySelectorAll("#visao-seg button").forEach(b => b.onclick = () => {
  visao = b.dataset.v;
  document.querySelectorAll("#visao-seg button").forEach(x => x.setAttribute("aria-pressed", String(x===b)));
  try { localStorage.setItem("pd-visao", visao); } catch {}
  renderAll();
});
document.getElementById("btn-alertas").onclick = alertasModal;
["f-busca","f-status","f-solic","f-atraso"].forEach(id => document.getElementById(id).addEventListener("input", renderLista));
document.getElementById("lista").addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const d = demandas.find(x => x.id === b.closest("[data-id]").dataset.id); if (!d) return;
  const act = b.dataset.act;
  if (futura(d) && (act === "upd" || act === "done")) { toast(`Esta ocorrência só começa em ${br(d.dataEntrada)}.`); return; }
  if (soAcompanha(d) && act !== "ver" && !((act === "aprovar" || act === "devolver") && podeAprovar(d))){ toast("Você só acompanha esta demanda: quem altera é o responsável ou quem a criou."); return; }
  acao(act, d);
});
document.getElementById("btn-copiar").onclick = async () => {
  const txt = resumoTexto(pontosAuto());
  try { await navigator.clipboard.writeText(txt); toast("Resumo copiado. Cole no e-mail ou Teams."); }
  catch {
    openModal(`<header><h2>Copie o resumo</h2><button class="x" data-close aria-label="Fechar">×</button></header><div class="body"><div class="field"><label for="cp-txt">Selecione e copie (Ctrl+C)</label><textarea id="cp-txt" style="min-height:300px">${esc(txt)}</textarea></div></div>`);
    const ta = document.getElementById("cp-txt"); ta.focus(); ta.select();
  }
};

document.getElementById("btn-csv").onclick = async () => {
  const head = ["Código","Tipo","Demanda","Solicitante","Setor","Prioridade","Status","Data entrada","Prazo","Data finalização","Situação do prazo","Dias de atraso","Lead time (dias)","Última atualização"];
  const q = v => `"${String(v??"").replace(/"/g,'""')}"`;
  const rows = demandas.slice().sort(ordenar).map(d => {
    const p = prazoInfo(d);
    return [code(d),tipoDe(d)==="Diária"?(d.recorrente?`Demanda recorrente (${rotuloRec(d)})`:"Demanda recorrente"):"Demanda solicitada",d.titulo,d.solicitante,d.setor,d.prioridade,d.status,brLong(d.dataEntrada),brLong(d.prazo),d.dataConclusao?brLong(d.dataConclusao):"",p.label,p.atraso,
      d.dataConclusao?diff(d.dataEntrada,d.dataConclusao):"",(d.historico||[]).slice(-1)[0]?.texto||""].map(q).join(";");
  });
  try { await downloads.save({filename:`demandas_${hoje()}.csv`, data:"﻿"+[head.map(q).join(";"),...rows].join("\r\n")}); }
  catch(e){ toast("Não foi possível exportar agora."); }
};

function renderAll(){
  renderHeader();
  document.querySelectorAll("#visao-seg [data-c]").forEach(el => {
    const k = el.dataset.c;
    el.textContent = demandas.filter(d => aberta(d) && !futura(d) && (k==="todas" || tipoDe(d)===k)).length;
  });
  if (tab === "painel"){ renderKpis(); renderChart(); renderProximos(); renderSolic(); renderHojeFeed(); }
  if (tab === "demandas"){ renderFiltroSolic(); syncFiltroResp(); renderLista(); }
  if (tab === "quadro") renderQuadro();
  if (tab === "analise") renderAnalise();
}

/* ---------- administração ---------- */
async function adminApi(body){
  const {data, error} = await sb.functions.invoke("admin-usuarios", {body});
  if (error){ let msg = error.message; try { const j = await error.context.json(); msg = j.erro || msg; } catch {} throw new Error(msg); }
  return data;
}
const perfilDe = u => u.admin ? "admin" : u.gestor ? "gestor" : u.pode_editar ? "edita" : "leitura";
const dataHora = s => s ? new Date(s).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"}) : "nunca";
async function carregarAdmin(){
  renderHeader(); await carregarEquipe().catch(()=>{}); carregarPA();
  const t = document.getElementById("adm-tabela");
  t.innerHTML = `<tbody><tr><td class="muted"><span class="spin"></span> Carregando usuários…</td></tr></tbody>`;
  try { admDados = await adminApi({acao:"listar"}); renderAdmin(); }
  catch(e){ t.innerHTML = `<tbody><tr><td class="err">${esc(e.message)}</td></tr></tbody>`; }
}
function renderAdmin(){
  if (!admDados) return;
  const eu = admDados.eu;
  document.getElementById("adm-tabela").innerHTML = `<thead><tr><th>Nome</th><th>E-mail</th><th>Equipe</th><th>Perfil</th><th title="Aparece na lista de quem aprova as entregas">Aprova entregas</th><th>Conta</th><th>Último acesso</th><th class="n">Ações</th></tr></thead><tbody>` +
    admDados.usuarios.map(u => `<tr data-email="${esc(u.email)}">
      <td><input class="adm-nome" data-adm="nome" value="${esc((equipe.find(m=>m.email===u.email.toLowerCase())||{}).nomeReal||"")}" placeholder="Nome" aria-label="Nome de ${esc(u.email)}"></td>
      <td>${esc(u.email)}${u.email===eu?' <span class="tag tag-admin">você</span>':""}</td>
      <td><input class="adm-nome" data-adm="equipe" list="adm-equipes" value="${esc(u.equipe||"")}" placeholder="Equipe" aria-label="Equipe de ${esc(u.email)}" style="width:130px"></td>
      <td><select data-adm="perfil" ${u.email===eu?"disabled":""} aria-label="Perfil de ${esc(u.email)}">
        <option value="admin" ${perfilDe(u)==="admin"?"selected":""}>Administrador</option>
        <option value="gestor" ${perfilDe(u)==="gestor"?"selected":""}>Gestor (vê a equipe)</option>
        <option value="edita" ${perfilDe(u)==="edita"?"selected":""}>Edita demandas</option>
        <option value="leitura" ${perfilDe(u)==="leitura"?"selected":""}>Solicitante</option></select></td>
      <td style="text-align:center"><input type="checkbox" data-adm="aprovador" ${u.admin||(equipe.find(m=>m.email===u.email.toLowerCase())||{}).aprovador?"checked":""} ${u.admin?'disabled title="Administradores sempre podem aprovar"':""} aria-label="${esc(u.email)} aprova entregas"></td>
      <td>${u.conta ? '<span class="tag tag-ok">Ativa</span>' : '<span class="tag tag-off">Sem senha ainda</span>'}</td>
      <td class="mono" style="font-size:12px">${dataHora(u.ultimo_acesso)}</td>
      <td class="acoes"><button class="btn small" data-adm="senha" type="button">${u.conta?"Redefinir senha":"Criar senha"}</button>
        ${u.email===eu?"":'<button class="btn small danger" data-adm="excluir" type="button">Excluir</button>'}</td></tr>`).join("") + "</tbody>";
  const eqs = [...new Set(admDados.usuarios.map(u => u.equipe).filter(Boolean))].sort();
  let dl = document.getElementById("adm-equipes"); if (!dl){ dl = document.createElement("datalist"); dl.id = "adm-equipes"; document.body.appendChild(dl); }
  dl.innerHTML = eqs.map(x => `<option value="${esc(x)}">`).join("");
  const sem = admDados.sem_acesso || [];
  document.getElementById("adm-sem-acesso").hidden = !sem.length;
  document.getElementById("adm-sem-tabela").innerHTML = sem.length ? `<thead><tr><th>E-mail</th><th>Último acesso</th><th class="n">Ações</th></tr></thead><tbody>` +
    sem.map(u => `<tr data-email="${esc(u.email)}"><td>${esc(u.email)}</td><td class="mono" style="font-size:12px">${dataHora(u.ultimo_acesso)}</td>
      <td class="acoes"><button class="btn small" data-adm="liberar" type="button">Liberar acesso</button><button class="btn small danger" data-adm="excluir" type="button">Excluir</button></td></tr>`).join("") + "</tbody>" : "";
}
function senhaModal(email, senha, titulo){
  openModal(`<header><div><span class="label">${esc(email)}</span><h2>${esc(titulo)}</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <div class="body">
      <p style="margin:0">Senha temporária (aparece só agora):</p>
      <div class="senha-box" id="sx">${esc(senha)}</div>
      <p class="muted" style="margin:0;font-size:13px">Passe esta senha para a pessoa por um canal seguro. Ao entrar, ela deve trocar a senha no botão <b>Senha</b>, no topo da página.</p>
    </div>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" id="sx-copy" type="button">Copiar senha</button><button class="btn primary" data-close type="button">Ok</button></div></footer>`, "narrow");
  document.getElementById("sx-copy").onclick = async () => { try { await navigator.clipboard.writeText(senha); toast("Senha copiada"); } catch { toast("Selecione a senha e copie com Ctrl+C"); } };
}
document.getElementById("view-admin").addEventListener("change", async e => {
  const nm = e.target.closest('[data-adm="nome"]');
  if (nm){ const email = nm.closest("tr").dataset.email; const {error} = await sb.rpc("salvar_nome", {p_nome: nm.value.trim(), p_email: email});
    if (error) toast(error.message); else { toast("Nome salvo"); await carregarEquipe(); if (email === eu.email && nm.value.trim()){ eu.nome = nm.value.trim(); document.getElementById("usuario").textContent = eu.nome; } } return; }
  const eq = e.target.closest('[data-adm="equipe"]');
  if (eq){ const email = eq.closest("tr").dataset.email; const {error} = await sb.rpc("definir_equipe", {p_email: email, p_equipe: eq.value.trim()});
    if (error) toast(error.message); else { toast("Equipe salva"); await carregarAdmin(); } return; }
  const ap = e.target.closest('[data-adm="aprovador"]');
  if (ap){ const email = ap.closest("tr").dataset.email; const {error} = await sb.rpc("definir_aprovador", {p_email: email, p_aprovador: ap.checked});
    if (error){ toast(error.message); ap.checked = !ap.checked; } else { toast(ap.checked ? "Pode aprovar entregas" : "Não aprova mais entregas"); await carregarEquipe(); } return; }
  const sel = e.target.closest('[data-adm="perfil"]'); if (!sel) return;
  const email = sel.closest("tr").dataset.email, v = sel.value;
  const eqAtual = (admDados.usuarios.find(u => u.email === email) || {}).equipe;
  sel.disabled = true;
  try { await adminApi({acao:"permissoes", email, admin: v==="admin", pode_editar: v!=="leitura"});
    const {error} = await sb.rpc("definir_equipe", {p_email: email, p_gestor: v === "gestor"}); if (error) throw error;
    if (v === "gestor") await sb.rpc("definir_aprovador", {p_email: email, p_aprovador: true});
    toast(v === "gestor" && !eqAtual ? "Perfil atualizado. Informe a equipe para o gestor ver as demandas dela." : "Perfil atualizado"); await carregarAdmin(); }
  catch(err){ toast(err.message); await carregarAdmin(); }
});
document.getElementById("view-admin").addEventListener("click", e => {
  const b = e.target.closest("[data-adm]"); if (!b || b.tagName === "SELECT") return;
  const email = b.closest("tr").dataset.email, a = b.dataset.adm;
  if (a === "senha") confirmModal("Redefinir senha?", `Uma nova senha temporária será gerada para ${email}. A senha atual deixa de funcionar na hora.`, "Gerar nova senha", async () => {
    const r = await adminApi({acao:"resetar_senha", email}); await carregarAdmin(); setTimeout(() => senhaModal(email, r.senha_temporaria, "Nova senha gerada"), 50);
  });
  if (a === "excluir") confirmModal("Excluir usuário?", `${email} perde o acesso e a conta de login é apagada. As demandas registradas não são afetadas.`, "Excluir", async () => {
    await adminApi({acao:"excluir", email}); toast("Usuário excluído"); await carregarAdmin();
  });
  if (a === "liberar") adicionarUsuarioModal(email);
});
function adicionarUsuarioModal(emailIni){
  openModal(`<header><h2>Adicionar usuário</h2><button class="x" data-close aria-label="Fechar">×</button></header>
    <form class="body" id="au-f" novalidate>
      <div class="field"><label for="au-nome">Nome</label><input id="au-nome" placeholder="Nome e sobrenome"></div>
      <div class="field"><label for="au-email">E-mail</label><input id="au-email" type="email" value="${esc(emailIni||"")}" placeholder="nome@conectacargo.com.br"></div>
      <div class="field"><label for="au-perfil">Perfil</label><select id="au-perfil"><option value="leitura">Solicitante</option><option value="edita" selected>Edita demandas</option><option value="gestor">Gestor (vê a equipe)</option><option value="admin">Administrador</option></select></div>
      <div class="field"><label for="au-equipe">Equipe</label><input id="au-equipe" list="adm-equipes" placeholder="Ex.: Planejamento, Operações"></div>
      <p class="muted" style="margin:0;font-size:13px">Se a pessoa ainda não tiver conta, uma senha temporária é criada e mostrada em seguida.</p>
      <div class="err" id="au-err" hidden></div>
    </form>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="au-ok" type="button">Adicionar</button></div></footer>`, "narrow");
  const go = async () => {
    const email = document.getElementById("au-email").value.trim().toLowerCase(), v = document.getElementById("au-perfil").value;
    const err = document.getElementById("au-err"), b = document.getElementById("au-ok");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ err.textContent = "Informe um e-mail válido."; err.hidden = false; return; }
    b.disabled = true;
    try {
      const r = await adminApi({acao:"adicionar", email, admin: v==="admin", pode_editar: v!=="leitura"});
      const nomeNovo = document.getElementById("au-nome").value.trim();
      if (nomeNovo) await sb.rpc("salvar_nome", {p_nome: nomeNovo, p_email: email});
      await sb.rpc("definir_equipe", {p_email: email, p_equipe: document.getElementById("au-equipe").value.trim(), p_gestor: v === "gestor"});
      await carregarEquipe();
      closeModal(); await carregarAdmin();
      if (r.senha_temporaria) senhaModal(email, r.senha_temporaria, "Usuário criado"); else toast("Acesso liberado. A pessoa entra com a senha que já tem.");
    } catch(e){ err.textContent = e.message; err.hidden = false; b.disabled = false; }
  };
  document.getElementById("au-ok").onclick = go;
  document.getElementById("au-f").onsubmit = e => { e.preventDefault(); go(); };
}
document.getElementById("btn-add-user").onclick = () => adicionarUsuarioModal("");
document.getElementById("btn-senha").onclick = () => {
  openModal(`<header><h2>Trocar minha senha</h2><button class="x" data-close aria-label="Fechar">×</button></header>
    <form class="body" id="ts-f" novalidate>
      <div class="field"><label for="ts-1">Nova senha</label><input id="ts-1" type="password" autocomplete="new-password" minlength="8"></div>
      <div class="field"><label for="ts-2">Repita a nova senha</label><input id="ts-2" type="password" autocomplete="new-password" minlength="8"></div>
      <div class="err" id="ts-err" hidden></div>
    </form>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="ts-ok" type="button">Salvar senha</button></div></footer>`, "narrow");
  const go = async () => {
    const a = document.getElementById("ts-1").value, c = document.getElementById("ts-2").value, err = document.getElementById("ts-err");
    if (a.length < 8){ err.textContent = "Use pelo menos 8 caracteres."; err.hidden = false; return; }
    if (a !== c){ err.textContent = "As duas senhas não são iguais."; err.hidden = false; return; }
    const {error} = await sb.auth.updateUser({password: a});
    if (error){ err.textContent = /different from the old/i.test(error.message) ? "A nova senha precisa ser diferente da atual." : "Não foi possível trocar a senha: " + error.message; err.hidden = false; return; }
    closeModal(); toast("Senha alterada");
  };
  document.getElementById("ts-ok").onclick = go;
  document.getElementById("ts-f").onsubmit = e => { e.preventDefault(); go(); };
};

const nomeDe=email=>{const e=(email||"").toLowerCase()
if(!e)return"—"
if(e===eu.email)return eu.nome
const m=equipe.find((x=>x.email===e))
return m?m.nome:e.split("@")[0]}
const primeiroNome=n=>String(n||"").split(" ")[0]
const respDe=d=>(d.responsavelEmail||d.criadoPor||eu.email||"").toLowerCase()
const podeGerir=d=>souAdmin||!d.criadoPor||d.criadoPor===eu.email
const soAcompanha=d=>!podeGerir(d)&&respDe(d)!==eu.email
const gestorDa=d=>souGestor&&[d.criadoPor,respDe(d),d.solicitanteEmail].some((x=>{const m=equipe.find((y=>y.email===(x||"").toLowerCase()));return m&&(m.equipe||"").toLowerCase()===minhaEquipe.toLowerCase()}))
const podeAprovar=d=>respDe(d)!==eu.email&&(d.aprovadorEmail?(souAdmin||d.aprovadorEmail===eu.email):(podeGerir(d)||(d.solicitanteEmail||"").toLowerCase()===eu.email||gestorDa(d)))
const podeValidar=d=>souAdmin||(souGestor&&!!minhaEquipe&&((equipe.find(m=>m.email===respDe(d))||{}).equipe||"").toLowerCase()===minhaEquipe.toLowerCase())
const prazoTravado=d=>!!d&&!d.recorrente&&!!d.criadoPor&&respDe(d)!==d.criadoPor&&!podeValidar(d)
async function regraPrazo(resp){try{const{data,error}=await sb.rpc("prazo_regra",{p_resp:resp});if(error)throw error;return data||{modo:"proprio"}}catch{return resp&&resp!==eu.email?{modo:"equipe",dias:7,prazo:addBusiness(hoje(),7)}:{modo:"proprio"}}}
const textoRegra=r=>r.modo==="gestor"?"Prazo automático: 2 dias úteis (demanda do gestor).":r.modo==="equipe"?"Prazo automático: 7 dias úteis.":r.modo==="outro_setor"?`Outro setor: vai para validação ${(r.validadores||[]).length?"de "+r.validadores.join(", "):"do gestor da área"}, que confirma ou muda o prazo (provisório: 7 dias úteis).`:""
const quemAprova=d=>d.aprovadorEmail?nomeDe(d.aprovadorEmail):"o solicitante ou o gestor"
const precisaRevisao=d=>!podeGerir(d)||(!!d.solicitacao&&!!d.criadoPor&&d.criadoPor!==eu.email)
const assinatura=()=>`${eu.nome} – Planejamento`
const linkDe=d=>`${location.origin}/#d=${code(d)}`
const iniciais=n=>String(n||"?").split(/[\s.]+/).filter(Boolean).slice(0,2).map((x=>x[0].toUpperCase())).join("")||"?"
const corDe=e=>{let h=0
for(const c of String(e))h=(h*31+c.charCodeAt(0))%360
return h}
const avatar=(email,grande)=>`<span class="av${grande?" av-g":""}" style="--h:${corDe(email)}" title="${esc(nomeDe(email))}">${esc(iniciais(nomeDe(email)))}</span>`
function opcoesEquipe(sel){const s=(sel||"").toLowerCase()
const lista=equipe.length?equipe:[{email:eu.email,nome:eu.nome}]
const tem=lista.some((m=>m.email===s))
return(tem||!s?"":`<option value="${esc(s)}" selected>${esc(nomeDe(s))}</option>`)+lista.map((m=>`<option value="${esc(m.email)}" ${m.email===s?"selected":""}>${esc(m.email===eu.email?`${m.nome} (eu)`:m.nome)}</option>`)).join("")}function botoesAcao(d){if(futura(d))return""
if(d.status==="Aguardando validação")return podeValidar(d)?`<button class="btn small primary" data-act="validar" type="button">Validar e definir prazo</button>`:`<span class="muted" style="font-size:12px;align-self:center">Aguardando validação do gestor da área</span>`
if(d.status==="Em revisão"&&podeAprovar(d))return`<button class="btn small primary" data-act="aprovar" type="button">Aprovar</button><button class="btn small" data-act="devolver" type="button">Devolver</button>`
if(soAcompanha(d))return`<span class="muted" style="font-size:12px;align-self:center">Você acompanha como ${d.aprovadorEmail===eu.email?"aprovador":(d.solicitanteEmail||"").toLowerCase()===eu.email?"solicitante":"gestor da equipe"}</span>`
if(!aberta(d))return podeGerir(d)?`<button class="btn small" data-act="reopen" type="button">Reabrir</button>`:""
if(d.status==="Em revisão"){return podeAprovar(d)?`<button class="btn small primary" data-act="aprovar" type="button">Aprovar</button><button class="btn small" data-act="devolver" type="button">Devolver</button>`:`<span class="muted" style="font-size:12px;align-self:center">Aguardando aprovação de ${esc(quemAprova(d))}</span>`}const revisa=precisaRevisao(d)
return`<button class="btn small" data-act="upd" type="button">Atualizar</button><button class="btn small${revisa?" primary":""}" data-act="done" type="button">${revisa?"Enviar para aprovação":"Concluir"}</button>`+(revisa?"":`<button class="btn small" data-act="aprov" type="button">Enviar para aprovação</button>`)+(respDe(d)===eu.email?`<a class="btn small" href="${esc(outlookUrl(d,"prazo"))}" target="_blank" rel="noopener">Outlook</a>`:"")}function acao(act,d){if(futura(d)&&["upd","done","mover"].includes(act)){toast(`Esta ocorrência só começa em ${br(d.dataEntrada)}.`)
return}if(act==="ver")detalheModal(d)
else if(act==="edit")formModal(d)
else if(act==="upd")updateModal(d)
else if(act==="done")precisaRevisao(d)?revisaoModal(d):concluirModal(d)
else if(act==="aprovar")concluirModal(d)
else if(act==="aprov")revisaoModal(d)
else if(act==="validar")validarModal(d)
else if(act==="devolver")devolverModal(d)
else if(act==="reopen")salvar({...d,status:"Em andamento",dataConclusao:"",historico:[...d.historico||[],{data:hoje(),autor:eu.nome,texto:`Demanda reaberta por ${eu.nome}.`}]}).then((()=>toast("Demanda reaberta"))).catch((e=>toast(e.message)))}function revisaoModal(d){
  const lista = aprovadores(d);
  const minhaEq = (equipe.find(m => m.email === respDe(d)) || {}).equipe || "";
  const padrao = (lista.find(m => m.email === d.aprovadorEmail) || lista.find(m => m.gestor && minhaEq && m.equipe === minhaEq) || (lista.length === 1 ? lista[0] : null) || {}).email || "";
  openModal(`<header><div><span class="label">${code(d)} · ${esc(d.titulo)}</span><h2>Enviar para aprovação</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <form class="body" id="rv-f">
      <div class="field"><label for="rv-aprov">Quem aprova</label>
        ${lista.length ? `<select id="rv-aprov"><option value="">Escolha o gestor…</option>${lista.map(m => `<option value="${esc(m.email)}" ${m.email === padrao ? "selected" : ""}>${esc(m.nome)}${m.equipe ? ` · ${esc(m.equipe)}` : ""}</option>`).join("")}</select>`
          : `<select id="rv-aprov" disabled><option value="">Nenhum aprovador cadastrado</option></select><span class="muted" style="font-size:12px">Peça ao administrador para marcar os aprovadores na aba Administração.</span>`}
      </div>
      <div class="field anx-campo"><label for="rv-anx">Arquivo da entrega</label><input type="file" id="rv-anx" multiple accept="${ANEXO_ACEITA}">
        <span class="muted" style="font-size:12px">Excel, Word, PowerPoint, PDF, PNG ou JPEG · até 25 MB cada</span><ul class="anx-sel" id="rv-anx-lista"></ul></div>
      <div class="field"><label for="rv-link">ou link da entrega</label><input type="url" id="rv-link" placeholder="https://… (SharePoint, OneDrive, site)"></div>
      <div class="field"><label for="rv-txt">Observação (opcional)</label><textarea id="rv-txt" placeholder="Ex.: Validei os volumes com a operação"></textarea></div>
      <p class="muted" style="margin:0;font-size:12px">É obrigatório anexar o arquivo ou informar o link. Quem aprova recebe o aviso e pode aprovar a conclusão ou devolver com um comentário. Se voltar para ajustes, o prazo passa a ser de 48 horas.</p>
      <div class="err" id="rv-err" hidden></div>
    </form>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="rv-ok" type="button" ${lista.length ? "" : "disabled"}>Enviar para aprovação</button></div></footer>`, "narrow");
  ligarCampoAnexos("rv-anx");
  const err = document.getElementById("rv-err");
  const falha = m => { err.textContent = m; err.hidden = false; };
  const go = async () => {
    err.hidden = true;
    const aprov = document.getElementById("rv-aprov").value;
    const n = document.getElementById("rv-txt").value.trim();
    const url = document.getElementById("rv-link").value.trim();
    const temArq = document.getElementById("rv-anx").files.length > 0;
    if (!aprov) return falha("Escolha o gestor que vai aprovar a entrega.");
    if (!temArq && !url) return falha("Anexe o arquivo da entrega ou informe o link.");
    if (url && !/^https?:\/\/[^\s]+\.[^\s]+/i.test(url)) return falha("Informe um link completo, começando com https://");
    const b = document.getElementById("rv-ok"); b.disabled = true;
    try {
      const novos = await enviarAnexos(d, "rv-anx");
      if (url) novos.push({tipo: "link", url, nome: url.replace(/^https?:\/\//i, "").slice(0, 90), por: eu.nome, email: eu.email, em: new Date().toISOString()});
      const quem = nomeDe(aprov);
      const t = `Enviada para aprovação de ${quem} por ${eu.nome}${n ? `: ${n}` : "."}${textoAnexos(novos)}`;
      const h = [...d.historico||[], {data: hoje(), autor: eu.nome, texto: t}];
      const c = [...d.comentarios||[], {em: new Date().toISOString(), email: eu.email, nome: eu.nome, texto: `Entrega para aprovação de ${quem}${n ? `: ${n}` : "."}${textoAnexos(novos)}`}];
      await salvar({...d, status: "Em revisão", aprovadorEmail: aprov, dataConclusao: hoje(), historico: h, comentarios: c, anexos: [...d.anexos||[], ...novos]});
      closeModal();
      toast(`Enviada para aprovação de ${quem}`);
      teamsModal({...d, aprovadorEmail: aprov, notaEntrega: n}, "revisao");
    } catch(e){ falha(e.message); b.disabled = false; }
  };
  document.getElementById("rv-ok").onclick = go;
  document.getElementById("rv-f").onsubmit = e => { e.preventDefault(); go(); };
}
function validarModal(d){
  const r0 = d.prazo && d.prazo >= hoje() ? d.prazo : addBusiness(hoje(), 7);
  openModal(`<header><div><span class="label">${code(d)} · de ${esc(nomeDe(d.criadoPor))} para ${esc(nomeDe(respDe(d)))}</span><h2>Validar demanda</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <form class="body" id="vl-f">
      <p style="margin:0"><b>${esc(d.titulo)}</b>${d.setor ? ` · ${esc(d.setor)}` : ""}</p>
      ${d.descricao ? `<p class="muted" style="margin:0;white-space:pre-wrap">${esc(d.descricao.slice(0,600))}</p>` : ""}
      <div class="form">
        <div class="field"><label for="vl-prazo">Prazo</label><input type="date" id="vl-prazo" min="${hoje()}" value="${r0}"><span class="muted" style="font-size:12px">Prazo provisório: 7 dias úteis. Confirme ou coloque outro.</span></div>
        <div class="field"><label for="vl-prio">Prioridade</label><select id="vl-prio">${PRIOS.map(p => `<option ${p===(d.prioridade||"Média")?"selected":""}>${p}</option>`).join("")}</select></div>
      </div>
      <div class="field"><label for="vl-txt">Observação (opcional)</label><textarea id="vl-txt" placeholder="Ex.: Prazo ajustado por causa do fechamento do mês"></textarea></div>
      <div class="err" id="vl-err" hidden></div>
    </form>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="vl-ok" type="button">Validar e liberar</button></div></footer>`, "narrow");
  const go = async () => {
    const pz = document.getElementById("vl-prazo").value, pr = document.getElementById("vl-prio").value, n = document.getElementById("vl-txt").value.trim(), err = document.getElementById("vl-err");
    if (!pz || pz < hoje()){ err.textContent = "Escolha um prazo de hoje em diante."; err.hidden = false; return; }
    const t = `Validada por ${eu.nome}: prazo ${br(pz)}${pz !== d.prazo ? ` (provisório era ${br(d.prazo)})` : ""}${pr !== d.prioridade ? `, prioridade ${pr}` : ""}${n ? `. ${n}` : "."}`;
    const nd = {...d, status: "A fazer", prazo: pz, prioridade: pr, historico: [...d.historico||[], {data: hoje(), autor: eu.nome, texto: t}]};
    if (n) nd.comentarios = [...d.comentarios||[], {em: new Date().toISOString(), email: eu.email, nome: eu.nome, texto: `Validação: ${n}`}];
    const b = document.getElementById("vl-ok"); b.disabled = true;
    try { await salvar(nd); closeModal(); toast(`Validada · ${nomeDe(respDe(d))} já pode começar`); }
    catch(e){ err.textContent = e.message || "Não foi possível salvar."; err.hidden = false; b.disabled = false; }
  };
  document.getElementById("vl-ok").onclick = go;
  document.getElementById("vl-f").onsubmit = e => { e.preventDefault(); go(); };
}
function devolverModal(d){openModal(`<header><div><span class="label">${code(d)} · para ${esc(nomeDe(respDe(d)))}</span><h2>Devolver para ajustes</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>\n    <form class="body" id="dv-f">\n      <div class="field"><label for="dv-txt">O que precisa ser ajustado?</label><textarea id="dv-txt" placeholder="Ex.: Faltou incluir a filial de Curitiba"></textarea></div>\n      <div class="field"><label>Novo prazo</label><input value="${brLong(addDays(hoje(),2))} (48 horas a partir de agora)" disabled></div>\n      <div class="err" id="dv-err" hidden></div>\n    </form>\n    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="dv-ok" type="button">Devolver</button></div></footer>`,"narrow")
const go=async()=>{const n=document.getElementById("dv-txt").value.trim(),pz=addDays(hoje(),2),err=document.getElementById("dv-err")
if(!n){err.textContent="Explique o que precisa ser ajustado."
err.hidden=false
return}const h=[...d.historico||[],{data:hoje(),autor:eu.nome,texto:`Devolvida por ${eu.nome} para ajustes: ${n}${pz!==d.prazo?` (novo prazo ${br(pz)})`:""}`}]
const c=[...d.comentarios||[],{em:(new Date).toISOString(),email:eu.email,nome:eu.nome,texto:`Devolvida para ajustes: ${n}`}]
try{await salvar({...d,status:"Em andamento",dataConclusao:"",prazo:pz,historico:h,comentarios:c})
closeModal()
toast("Demanda devolvida")
if(respDe(d)!==eu.email)teamsModal({...d,prazo:pz,motivo:n},"devolvida")}catch(e){err.textContent=e.message
err.hidden=false}}
document.getElementById("dv-ok").onclick=go
document.getElementById("dv-f").onsubmit=e=>{e.preventDefault()
go()}}function detalheModal(d0){const d=demandas.find((x=>x.id===d0.id))||d0
const p=prazoInfo(d)
const ck=d.checklist||[]
const feitos=ck.filter((c=>c.feito)).length
const posso=podeGerir(d)||respDe(d)===eu.email
const dataHoraC=s=>s?new Date(s).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""
openModal(`<header><div style="min-width:0"><span class="label">${code(d)} · ${tipoDe(d)==="Diária"?(d.recorrente?`Demanda recorrente · ${esc(rotuloRec(d))}`:"Demanda recorrente"):"Demanda solicitada"}</span><h2 style="overflow-wrap:anywhere">${prioTag(d)}${esc(d.titulo)}</h2></div>\n      <div style="display:flex;gap:8px;align-items:center"><span class="st st-${esc(d.status.replace(/\s/g,"-"))}">${esc(d.status)}</span><span class="pill ${p.pill}">${p.label}</span><button class="x" data-close aria-label="Fechar">×</button></div></header>\n    <div class="body det">\n      <div class="det-main">\n        <section><h4>Descrição</h4><p class="det-desc">${d.descricao?esc(d.descricao):'<span class="muted">Sem descrição.</span>'}</p></section>\n        <section><h4>Checklist ${ck.length?`<span class="muted">${feitos}/${ck.length}</span>`:""}</h4>\n          ${ck.length?`<div class="ck-bar"><i style="width:${Math.round(feitos*100/ck.length)}%"></i></div>`:""}\n          <ul class="ck">${ck.map(((c,i)=>`<li><label class="chk"><input type="checkbox" data-ck="${i}" ${c.feito?"checked":""} ${posso&&aberta(d)?"":"disabled"}> <span class="${c.feito?"feito":""}">${esc(c.texto)}</span></label>${podeGerir(d)&&aberta(d)?`<button class="x" data-ckdel="${i}" aria-label="Remover item" type="button">×</button>`:""}</li>`)).join("")}</ul>\n          ${posso&&aberta(d)?`<form id="ck-f" class="inline-add"><input id="ck-txt" placeholder="Adicionar item (ex.: validar com a operação)"><button class="btn small" type="submit">Adicionar</button></form>`:""}\n        </section>\n        <section><h4>Comentários</h4>\n          <ul class="coment">${(d.comentarios||[]).map((c=>`<li>${avatar(c.email)}<div><div class="c-h"><b>${esc(c.nome||nomeDe(c.email))}</b> <span class="muted">${dataHoraC(c.em)}</span></div><div class="c-t">${esc(c.texto)}</div></div></li>`)).join("")||'<li class="muted">Nenhum comentário ainda.</li>'}</ul>\n          ${posso?`<form id="cm-f" class="inline-add vert"><textarea id="cm-txt" placeholder="Escreva um comentário para ${esc(respDe(d)===eu.email?nomeDe(d.criadoPor):nomeDe(respDe(d)))}"></textarea><div><button class="btn small primary" type="submit">Comentar</button></div></form>`:""}\n        </section>\n        <section><h4>Anexos ${(d.anexos||[]).length?`<span class="muted">${d.anexos.length}</span>`:""}</h4>${listaAnexosHtml(d)}${posso?`<form id="ax-f" class="inline-add anx-campo"><input type="file" id="ax-in" multiple accept="${ANEXO_ACEITA}" aria-label="Escolher arquivos para anexar"><button class="btn small" type="submit">Anexar</button></form><span class="muted" style="font-size:12px">Excel, Word, PowerPoint, PDF, PNG ou JPEG · até 25 MB cada</span>`:""}</section>\n        <section><h4>Histórico</h4><ul class="hist">${(d.historico||[]).slice().reverse().map((h=>`<li><span class="d">${br(h.data)}</span><span>${esc(h.texto)}</span></li>`)).join("")||'<li class="muted">Sem registros.</li>'}</ul></section>\n      </div>\n      <aside class="det-side">\n        <dl>\n          <dt>Responsável</dt><dd class="pessoa">${avatar(respDe(d))}${esc(nomeDe(respDe(d)))}</dd>\n          <dt>${d.solicitacao?"Solicitada por":"Criada por"}</dt><dd class="pessoa">${avatar(d.criadoPor||eu.email)}${esc(nomeDe(d.criadoPor||eu.email))}</dd>\n          ${d.aprovadorEmail?`<dt>Aprovador</dt><dd class="pessoa">${avatar(d.aprovadorEmail)}${esc(nomeDe(d.aprovadorEmail))}</dd>`:""}\n          <dt>Solicitante</dt><dd>${esc(d.solicitante)}${d.setor?` · ${esc(d.setor)}`:""}</dd>\n          <dt>Entrada</dt><dd>${brLong(d.dataEntrada)}</dd>\n          <dt>Prazo</dt><dd>${brLong(d.prazo)}</dd>\n          <dt>Conclusão</dt><dd>${brLong(d.dataConclusao)}</dd>\n        </dl>\n        <div class="det-btns">${botoesAcao(d)}</div>\n        <div class="det-btns">\n          <button class="btn small" id="dt-link" type="button">Copiar link</button>\n          ${respDe(d)!==eu.email?`<button class="btn small" id="dt-teams" type="button">Chamar no Teams</button>`:d.criadoPor&&d.criadoPor!==eu.email?`<button class="btn small" id="dt-teams" type="button">Chamar no Teams</button>`:""}\n          ${podeGerir(d)?`<button class="btn small" id="dt-edit" type="button">Editar</button>`:""}\n        </div>\n      </aside>\n    </div>`)
const re=()=>{const nd=demandas.find((x=>x.id===d.id))
if(nd)detalheModal(nd)
else closeModal()}
root.querySelectorAll(".det-btns [data-act]").forEach((b=>b.onclick=()=>{const act=b.dataset.act
closeModal()
acao(act,d)}))
const ed=document.getElementById("dt-edit")
if(ed)ed.onclick=()=>{closeModal()
formModal(d)}
document.getElementById("dt-link").onclick=async()=>{try{await navigator.clipboard.writeText(linkDe(d))
toast("Link copiado")}catch{toast(linkDe(d))}}
const tm=document.getElementById("dt-teams")
if(tm)tm.onclick=()=>{const para=respDe(d)!==eu.email?respDe(d):d.criadoPor
const msg=`Olá, ${primeiroNome(nomeDe(para))}! Sobre a demanda ${code(d)} – ${d.titulo}: ${linkDe(d)} ${assinatura()}`
window.open(teamsUrl(para,msg),"_blank","noopener")}
root.querySelectorAll("[data-ck]").forEach((cb=>cb.onchange=async()=>{const i=+cb.dataset.ck
const lista=(d.checklist||[]).map(((c,j)=>j===i?{...c,feito:cb.checked,por:eu.nome}:c))
try{await salvar({...d,checklist:lista})
re()}catch(e){toast(e.message)
cb.checked=!cb.checked}}))
root.querySelectorAll("[data-ckdel]").forEach((b=>b.onclick=async()=>{const i=+b.dataset.ckdel
try{await salvar({...d,checklist:(d.checklist||[]).filter(((_,j)=>j!==i))})
re()}catch(e){toast(e.message)}}))
root.querySelectorAll("[data-anx]").forEach((b=>b.onclick=()=>abrirAnexo((d.anexos||[])[+b.dataset.anx])))
const axf=document.getElementById("ax-f")
if(axf)axf.onsubmit=async e=>{e.preventDefault();const b=axf.querySelector("button");b.disabled=true;b.textContent="Enviando…"
try{const novos=await enviarAnexos(d,"ax-in");if(!novos.length){toast("Escolha um ou mais arquivos.");b.disabled=false;b.textContent="Anexar";return}
await salvar({...d,anexos:[...d.anexos||[],...novos],historico:[...d.historico||[],{data:hoje(),autor:eu.nome,texto:`${eu.nome} anexou ${novos.map((a=>a.nome)).join(", ")}.`}]});re();toast(novos.length>1?`${novos.length} arquivos anexados`:"Arquivo anexado")}catch(er){toast(er.message);b.disabled=false;b.textContent="Anexar"}}
const ckf=document.getElementById("ck-f")
if(ckf)ckf.onsubmit=async e=>{e.preventDefault()
const t=document.getElementById("ck-txt").value.trim()
if(!t)return
try{await salvar({...d,checklist:[...d.checklist||[],{texto:t,feito:false}]})
re()
setTimeout((()=>{const x=document.getElementById("ck-txt")
if(x)x.focus()}),40)}catch(er){toast(er.message)}}
const cmf=document.getElementById("cm-f")
if(cmf)cmf.onsubmit=async e=>{e.preventDefault()
const t=document.getElementById("cm-txt").value.trim()
if(!t)return
const b=cmf.querySelector("button")
b.disabled=true
try{await salvar({...d,comentarios:[...d.comentarios||[],{em:(new Date).toISOString(),email:eu.email,nome:eu.nome,texto:t}]})
re()
toast("Comentário enviado")}catch(er){toast(er.message)
b.disabled=false}}}let filtroResp=""
try{filtroResp=localStorage.getItem("pd-resp")||""}catch{}const passaResp=d=>!filtroResp?true:filtroResp==="__eu"?respDe(d)===eu.email:filtroResp==="__deleguei"?d.criadoPor===eu.email&&respDe(d)!==eu.email:filtroResp==="__solicitei"?(d.solicitanteEmail||"").toLowerCase()===eu.email:respDe(d)===filtroResp
function opcoesResp(){const pessoas=[...new Set(demandas.map(respDe).filter(Boolean))].sort(((a,b)=>nomeDe(a).localeCompare(nomeDe(b),"pt-BR")))
return`<option value="">Todos os responsáveis</option><option value="__eu" ${filtroResp==="__eu"?"selected":""}>Atribuídas a mim</option><option value="__deleguei" ${filtroResp==="__deleguei"?"selected":""}>Que eu deleguei</option><option value="__solicitei" ${filtroResp==="__solicitei"?"selected":""}>Que eu solicitei</option>`+pessoas.filter((e=>e!==eu.email)).map((e=>`<option value="${esc(e)}" ${filtroResp===e?"selected":""}>${esc(nomeDe(e))}</option>`)).join("")}function syncFiltroResp(){document.querySelectorAll(".f-resp").forEach((sel=>{sel.innerHTML=opcoesResp()
sel.value=filtroResp
if(sel.value!==filtroResp){filtroResp=""
sel.value=""}}))}document.addEventListener("change",(e=>{if(!e.target.classList||!e.target.classList.contains("f-resp"))return
filtroResp=e.target.value
try{localStorage.setItem("pd-resp",filtroResp)}catch{}syncFiltroResp()
if(tab==="demandas")renderLista()
if(tab==="quadro")renderQuadro()}))
const COLS=[["Aguardando validação","Aguardando validação"],["A fazer","A fazer"],["Em andamento","Em andamento"],["Aguardando","Aguardando terceiros"],["Em revisão","Aguardando aprovação"],["Concluída","Concluídas (14 dias)"]]
function cardHtml(d){const p=prazoInfo(d)
const ck=d.checklist||[]
const nc=(d.comentarios||[]).length
return`<article class="card ${p.row}" draggable="${soAcompanha(d)&&!(d.status==="Em revisão"&&podeAprovar(d))&&!(d.status==="Aguardando validação"&&podeValidar(d))?"false":"true"}" data-id="${d.id}" tabindex="0">\n    <div class="card-top">${prioTag(d)}<span class="mono muted" style="font-size:11px">${code(d)}</span></div>\n    <div class="card-t">${esc(d.titulo)}</div>\n    <div class="card-m">${esc(d.solicitante)}${d.status==="Em revisão"&&d.aprovadorEmail?` · aprova: ${esc(primeiroNome(nomeDe(d.aprovadorEmail)))}`:""}</div>\n    <div class="card-f">\n      <span class="pill ${p.pill}">${p.label}</span>\n      <span class="card-ic">${ck.length?`<span title="Checklist">✓ ${ck.filter((c=>c.feito)).length}/${ck.length}</span>`:""}${nc?`<span title="Comentários"><svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M2 3h12v8H6l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg> ${nc}</span>`:""}${(d.anexos||[]).length?`<span title="Anexos"><svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M10.5 4.5 5.8 9.2a1.4 1.4 0 0 0 2 2l5-5a2.8 2.8 0 0 0-4-4l-5.2 5.2a4.2 4.2 0 0 0 6 6L14 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg> ${d.anexos.length}</span>`:""}${avatar(respDe(d))}</span>\n    </div></article>`}function renderQuadro(){syncFiltroResp()
const q=(document.getElementById("q-busca").value||"").trim().toLowerCase()
const lim=addDays(hoje(),-14)
const base=vis().filter((d=>passaResp(d)&&(!q||`${code(d)} ${d.titulo} ${d.solicitante} ${nomeDe(respDe(d))}`.toLowerCase().includes(q))))
const prev=ordem
ordem="prioridade"
document.getElementById("quadro").innerHTML=COLS.map((([st,tit])=>{let arr=base.filter((d=>d.status===st&&(st!=="Concluída"||(d.dataConclusao||"")>=lim))).sort(ordenar)
if(st==="Concluída")arr=arr.slice(0,30)
return`<section class="col" data-st="${esc(st)}"><header><span>${esc(tit)}</span><span class="num">${arr.length}</span></header>\n      <div class="col-b">${arr.map(cardHtml).join("")||'<div class="col-vazia">Arraste um cartão para cá</div>'}</div></section>`})).join("")
ordem=prev}function moverPara(d,st){if(d.status===st)return
if(d.status==="Aguardando validação")return podeValidar(d)?validarModal(d):toast("Aguardando a validação do gestor da área.")
if(st==="Aguardando validação")return toast("Só demandas novas de outro setor ficam aguardando validação.")
if(d.status==="Em revisão"&&podeAprovar(d))return st==="Concluída"?concluirModal(d):devolverModal(d)
if(soAcompanha(d))return toast("Você só acompanha esta demanda: só o responsável e quem a criou podem movê-la.")
if(futura(d)){toast(`Esta ocorrência só começa em ${br(d.dataEntrada)}.`)
return}if(d.status==="Em revisão"&&!souAdmin)return toast(`Aguardando aprovação de ${quemAprova(d)}.`)
if(st==="Concluída")return precisaRevisao(d)?revisaoModal(d):concluirModal(d)
if(st==="Em revisão")return revisaoModal(d)
if(d.status==="Concluída"){if(!podeGerir(d))return toast("Só quem criou a demanda pode reabrir.")}const h=[...d.historico||[],{data:hoje(),autor:eu.nome,texto:`${eu.nome} moveu de ${d.status} para ${st}.`}]
salvar({...d,status:st,dataConclusao:st==="Concluída"?d.dataConclusao:"",historico:h}).then((()=>{toast(`${code(d)} → ${st}`)})).catch((e=>toast(e.message)))}(()=>{const qd=document.getElementById("quadro")
let arrastando=null
qd.addEventListener("dragstart",(e=>{const c=e.target.closest(".card")
if(!c)return
arrastando=c.dataset.id
c.classList.add("arrastando")
e.dataTransfer.effectAllowed="move"
try{e.dataTransfer.setData("text/plain",arrastando)}catch{}}))
qd.addEventListener("dragend",(e=>{const c=e.target.closest(".card")
if(c)c.classList.remove("arrastando")
qd.querySelectorAll(".col.alvo").forEach((x=>x.classList.remove("alvo")))}))
qd.addEventListener("dragover",(e=>{const col=e.target.closest(".col")
if(!col||!arrastando)return
e.preventDefault()
qd.querySelectorAll(".col.alvo").forEach((x=>x!==col&&x.classList.remove("alvo")))
col.classList.add("alvo")}))
qd.addEventListener("drop",(e=>{const col=e.target.closest(".col")
if(!col)return
e.preventDefault()
col.classList.remove("alvo")
const d=demandas.find((x=>x.id===arrastando))
arrastando=null
if(d)moverPara(d,col.dataset.st)}))
qd.addEventListener("click",(e=>{const c=e.target.closest(".card")
if(!c)return
const d=demandas.find((x=>x.id===c.dataset.id))
if(d)detalheModal(d)}))
qd.addEventListener("keydown",(e=>{if(e.key!=="Enter")return
const c=e.target.closest(".card")
if(!c)return
const d=demandas.find((x=>x.id===c.dataset.id))
if(d)detalheModal(d)}))
document.getElementById("q-busca").addEventListener("input",renderQuadro)})()
let notifs=[],canal=null
const ICONE={validacao:"Validar",atribuida:"Nova atribuição",revisao:"Para aprovar",aprovada:"Aprovada",devolvida:"Devolvida",comentario:"Comentário",status:"Status"}
async function carregarNotifs(){const{data:data,error:error}=await sb.from("notificacoes").select("*").order("criado_em",{ascending:false}).limit(60)
if(!error){notifs=data||[]
renderSino()}}function renderSino(){const n=notifs.filter((x=>!x.lida)).length
const c=document.getElementById("notif-count")
c.textContent=n
c.hidden=!n
document.getElementById("btn-notif").setAttribute("aria-label",n?`Notificações: ${n} não lidas`:"Notificações")
document.title=(n?`(${n}) `:"")+"Painel de Demandas"}function quando(s){const m=Math.round((Date.now()-new Date(s).getTime())/6e4)
if(m<1)return"agora"
if(m<60)return`há ${m} min`
const h=Math.round(m/60)
if(h<24)return`há ${h} h`
return new Date(s).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}function notifModal(){const html=notifs.length?notifs.map((x=>`<button class="notif ${x.lida?"":"nova"}" data-n="${x.id}" type="button">\n      ${avatar(x.de_email||"")}<span class="nt"><span class="nt-h"><b>${esc(nomeDe(x.de_email))}</b> ${esc(x.tipo==="comentario"?"comentou":x.texto||"")}</span>\n      <span class="nt-d"><span class="mono">DEM-${String(x.codigo||0).padStart(4,"0")}</span> ${esc(x.titulo||"")}</span>\n      ${x.tipo==="comentario"?`<span class="nt-c">“${esc(x.texto||"")}”</span>`:""}\n      <span class="nt-q"><span class="tag tag-${esc(x.tipo)}">${esc(ICONE[x.tipo]||x.tipo)}</span> ${quando(x.criado_em)}</span></span></button>`)).join(""):`<p class="muted" style="margin:0">Nenhuma notificação. Quando alguém atribuir uma demanda a você, comentar ou pedir revisão, aparece aqui.</p>`
openModal(`<header><div><span class="label">Notificações</span><h2>${notifs.filter((x=>!x.lida)).length} não lida(s)</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>\n    <div class="body notif-l">${html}</div>\n    <footer><span class="muted" style="font-size:12px">${"Notification"in window&&Notification.permission!=="granted"?'<button class="linklike" id="nt-perm" type="button">Ativar avisos na área de trabalho</button>':""}</span>\n      <div style="display:flex;gap:8px">${notifs.some((x=>!x.lida))?'<button class="btn" id="nt-todas" type="button">Marcar todas como lidas</button>':""}<button class="btn primary" data-close type="button">Fechar</button></div></footer>`,"narrow")
root.querySelectorAll("[data-n]").forEach((b=>b.onclick=async()=>{const x=notifs.find((n=>n.id===b.dataset.n))
if(!x)return
if(!x.lida){x.lida=true
renderSino()
sb.from("notificacoes").update({lida:true}).eq("id",x.id).then((()=>{}))}const d=demandas.find((dd=>dd.id===x.demanda_id))
if(d)detalheModal(d)
else{await carregar().catch((()=>{}))
const d2=demandas.find((dd=>dd.id===x.demanda_id))
d2?detalheModal(d2):toast("Esta demanda não está mais disponível.")}}))
const td=document.getElementById("nt-todas")
if(td)td.onclick=async()=>{const ids=notifs.filter((x=>!x.lida)).map((x=>x.id))
notifs.forEach((x=>x.lida=true))
renderSino()
notifModal()
if(ids.length)await sb.from("notificacoes").update({lida:true}).in("id",ids)}
const pm=document.getElementById("nt-perm")
if(pm)pm.onclick=async()=>{try{const r=await Notification.requestPermission()
toast(r==="granted"?"Avisos ativados":"Avisos não autorizados no navegador")
notifModal()}catch{}}}document.getElementById("btn-notif").onclick=notifModal
function assinarNotifs(){if(canal)sb.removeChannel(canal)
canal=sb.channel("notif-"+eu.email).on("postgres_changes",{event:"INSERT",schema:"public",table:"notificacoes",filter:`para_email=eq.${eu.email}`},(async({new:x})=>{notifs=[x,...notifs.filter((n=>n.id!==x.id))]
renderSino()
const msg=`${nomeDe(x.de_email)} ${x.tipo==="comentario"?"comentou em":x.texto+":"} DEM-${String(x.codigo||0).padStart(4,"0")} ${x.titulo||""}`
toast(msg)
try{if("Notification"in window&&Notification.permission==="granted"&&document.hidden){const nt=new Notification("Painel de Demandas",{body:msg,tag:x.id})
nt.onclick=()=>{window.focus()
abrirPorCodigo(x.codigo)}}}catch{}await carregar().catch((()=>{}))
if(root.querySelector(".det")&&x.demanda_id){const d=demandas.find((dd=>dd.id===x.demanda_id))
const aberto=root.querySelector(".det")&&root.querySelector(".label")?.textContent.startsWith(`DEM-${String(x.codigo||0).padStart(4,"0")}`)
if(d&&aberto)detalheModal(d)}})).subscribe()}function abrirPorCodigo(cod){const n=parseInt(String(cod).replace(/\D/g,""),10)
if(!n)return false
const d=demandas.find((x=>x.codigo===n))
if(!d&&souAdmin&&!verTodas&&todasDemandas.some((x=>x.codigo===n))){verTodas=true;demandas=todasDemandas;atualizarBotaoTodas();renderAll();return abrirPorCodigo(cod)}
if(!d){toast(`DEM-${String(n).padStart(4,"0")} não foi encontrada ou não está atribuída a você.`)
return false}if(tab==="admin")setTab("quadro")
detalheModal(d)
return true}function linkInicial(){const m=location.hash.match(/d=(DEM-?\d+|\d+)/i)
if(!m)return false
abrirPorCodigo(m[1])
history.replaceState(null,"",location.pathname+location.search)
return true}window.addEventListener("hashchange",(()=>{if(iniciado)linkInicial()}))
function nomeModal(obrigatorio){openModal(`<header><h2>Como você quer aparecer?</h2>${obrigatorio?"":'<button class="x" data-close aria-label="Fechar">×</button>'}</header>\n    <form class="body" id="nm-f"><div class="field"><label for="nm-txt">Seu nome</label><input id="nm-txt" value="${esc(eu.nomeSalvo||"")}" placeholder="Nome e sobrenome"></div>\n    <p class="muted" style="margin:0;font-size:13px">É o nome que a equipe vê nas demandas atribuídas, nos comentários e nas mensagens do Teams.</p><div class="err" id="nm-err" hidden></div></form>\n    <footer><span></span><button class="btn primary" id="nm-ok" type="button">Salvar</button></footer>`,"narrow")
const go=async()=>{const n=document.getElementById("nm-txt").value.trim(),err=document.getElementById("nm-err")
if(n.length<3){err.textContent="Informe seu nome."
err.hidden=false
return}const{error:error}=await sb.rpc("salvar_nome",{p_nome:n})
if(error){err.textContent=error.message
err.hidden=false
return}eu.nome=n
eu.nomeSalvo=n
document.getElementById("usuario").textContent=n
await carregarEquipe()
closeModal()
renderAll()
toast("Nome salvo")
if(obrigatorio)linkInicial()}
document.getElementById("nm-ok").onclick=go
document.getElementById("nm-f").onsubmit=e=>{e.preventDefault()
go()}}async function carregarEquipe(){let{data:data,error:error}=await sb.rpc("equipe3")
if(error)({data:data}=await sb.rpc("equipe2"))
equipe=(data||[]).map((x=>({email:(x.email||"").toLowerCase(),nome:x.nome,nomeReal:x.nome_real||"",admin:x.admin,gestor:x.gestor,equipe:x.equipe||"",aprovador:!!(x.aprovador||x.admin)})))}

/* ---------- anexos (Excel, Word, PowerPoint, PDF, PNG, JPEG) ---------- */
const ANEXO_MIME = {xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", xls:"application/vnd.ms-excel", xlsm:"application/vnd.ms-excel.sheet.macroEnabled.12",
  docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document", doc:"application/msword",
  pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation", ppt:"application/vnd.ms-powerpoint",
  pdf:"application/pdf", png:"image/png", jpg:"image/jpeg", jpeg:"image/jpeg"};
const ANEXO_ACEITA = Object.keys(ANEXO_MIME).map(x => "." + x).join(",");
const ANEXO_MAX = 25 * 1024 * 1024;
const extDe = n => (String(n||"").split(".").pop() || "").toLowerCase();
const tamanhoTxt = b => b >= 1048576 ? (b/1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round((b||0)/1024)) + " KB";
const siglaAnexo = n => ({xlsx:"XLS",xls:"XLS",xlsm:"XLS",docx:"DOC",doc:"DOC",pptx:"PPT",ppt:"PPT",pdf:"PDF",png:"IMG",jpg:"IMG",jpeg:"IMG"}[extDe(n)] || "ARQ");
const validarAnexo = f => !ANEXO_MIME[extDe(f.name)] ? "tipo não aceito" : f.size > ANEXO_MAX ? "maior que 25 MB" : "";
(() => {
  const st = document.createElement("style");
  st.textContent = `.anx{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.anx-item{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:var(--surface-2);border:1px solid var(--line);border-radius:8px;padding:7px 10px;color:var(--ink);font:inherit;cursor:pointer}
.anx-item:hover{border-color:var(--navy)}
.anx-ic{font-family:var(--f-mono);font-size:10px;font-weight:700;border-radius:4px;padding:3px 5px;background:var(--accent-soft);color:var(--accent);flex:none}
.anx-n{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:500}
.anx-item .muted{font-size:12px;white-space:nowrap}
.anx-sel{list-style:none;margin:4px 0 0;padding:0;font-size:13px;display:flex;flex-direction:column;gap:2px}
.anx-campo input[type=file]{font:inherit;font-size:13px;max-width:100%}
@media (max-width:640px){.anx-item .muted{display:none}}`;
  document.head.appendChild(st);
})();
function campoAnexos(id){
  return `<div class="field anx-campo"><label for="${id}">Anexar arquivos (opcional)</label><input type="file" id="${id}" multiple accept="${ANEXO_ACEITA}">
    <span class="muted" style="font-size:12px">Excel, Word, PowerPoint, PDF, PNG ou JPEG · até 25 MB cada</span><ul class="anx-sel" id="${id}-lista"></ul></div>`;
}
function ligarCampoAnexos(id){
  const i = document.getElementById(id), l = document.getElementById(id + "-lista"); if (!i) return;
  i.onchange = () => { l.innerHTML = [...i.files].map(f => { const e = validarAnexo(f); return `<li>${e ? "✕" : "✓"} ${esc(f.name)} <span class="muted">${tamanhoTxt(f.size)}</span>${e ? ` <b style="color:var(--late)">${esc(e)}</b>` : ""}</li>`; }).join(""); };
}
async function enviarAnexos(d, inputId){
  const i = document.getElementById(inputId); const fs = i ? [...i.files] : []; const out = [];
  for (const f of fs){ const e = validarAnexo(f); if (e) throw new Error(`${f.name}: ${e}.`); }
  for (const f of fs){
    const ext = extDe(f.name);
    const base = f.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w.\-]+/g, "_").slice(-80);
    const caminho = `${d.id}/${Date.now()}-${Math.random().toString(36).slice(2,7)}-${base}`;
    const {error} = await sb.storage.from("anexos").upload(caminho, f, {contentType: ANEXO_MIME[ext], upsert: false});
    if (error) throw new Error(`Não foi possível enviar ${f.name}: ${error.message}`);
    out.push({nome: f.name, caminho, tipo: ANEXO_MIME[ext], tamanho: f.size, por: eu.nome, email: eu.email, em: new Date().toISOString()});
  }
  return out;
}
async function abrirAnexo(a){
  if (!a) return;
  const {data, error} = await sb.storage.from("anexos").createSignedUrl(a.caminho, 600, {download: a.nome});
  if (error || !data) return toast("Não foi possível abrir o anexo.");
  window.open(data.signedUrl, "_blank", "noopener");
}
const textoAnexos = l => l.length ? ` (anexo${l.length > 1 ? "s" : ""}: ${l.map(a => a.tipo === "link" ? a.url : a.nome).join(", ")})` : "";
const linkSeguro = u => /^https?:\/\//i.test(String(u||"")) ? String(u) : "#";
const aprovadores = d => equipe.filter(m => m.aprovador && m.email !== respDe(d));
const listaAnexosHtml = d => (d.anexos||[]).length
  ? `<ul class="anx">${d.anexos.map((a,i) => a.tipo === "link" ? `<li><a class="anx-item" href="${esc(linkSeguro(a.url))}" target="_blank" rel="noopener noreferrer" title="Abrir ${esc(a.url)}"><span class="anx-ic">LINK</span><span class="anx-n">${esc(a.nome || a.url)}</span><span class="muted">${esc(primeiroNome(a.por||""))} · ${br((a.em||"").slice(0,10))}</span></a></li>` : `<li><button class="anx-item" data-anx="${i}" type="button" title="Baixar ${esc(a.nome)}"><span class="anx-ic">${siglaAnexo(a.nome)}</span><span class="anx-n">${esc(a.nome)}</span><span class="muted">${tamanhoTxt(a.tamanho)} · ${esc(primeiroNome(a.por||""))} · ${br((a.em||"").slice(0,10))}</span></button></li>`).join("")}</ul>`
  : '<p class="muted" style="margin:0">Nenhum anexo.</p>';

/* ---------- v2: solicitar demanda, acesso com e-mail da empresa, avisos por e-mail/Teams ---------- */
let avisosOn = false, avisosModo = "";
async function carregarAvisos(){ try { const {data} = await sb.rpc("modo_avisos"); avisosModo = data || ""; avisosOn = !!avisosModo; } catch { avisosOn = false; avisosModo = ""; } }
const quandoAviso = () => avisosModo === "fila" ? "em até 1 hora (dias úteis, 8h às 18h)" : "agora";
(() => {
  const st = document.createElement("style");
  st.textContent = `#btn-solicitar{font-weight:600}
body.leitura #btn-solicitar{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.login-card[hidden],.cd-passos[hidden]{display:none!important}
.cd-passos{display:flex;flex-direction:column;gap:14px}
.cd-dica{font-size:12px;color:var(--muted);margin:-8px 0 0}
.pa-box{display:flex;flex-direction:column;gap:12px;padding:16px}
.pa-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.pa-row input{flex:1;min-width:240px;border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:8px 10px;font:inherit;color:var(--ink)}
.pa-passos{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:13px}
.pa-passos code,.pa-exp code{font-family:var(--f-mono);font-size:12px;background:var(--surface-2);border:1px solid var(--line);border-radius:4px;padding:0 4px}
.pa-exp{margin:0;font-size:13px}`;
  document.head.appendChild(st);
  document.getElementById("btn-nova").insertAdjacentHTML("beforebegin", '<button class="btn" id="btn-solicitar" type="button">Solicitar demanda</button>');
  document.getElementById("view-admin").insertAdjacentHTML("beforeend", `<div class="panel" id="pa-panel"><div class="panel-head"><h3>Avisos por e-mail e Teams</h3><span class="muted" style="font-size:12px" id="pa-status">verificando…</span></div>
    <div class="pa-box">
      <p class="pa-exp">Os avisos (nova solicitação, atribuição, envio para revisão, aprovação, devolução e conclusão) e os códigos de primeiro acesso saem por e-mail e chat do Teams pela sua conta Microsoft 365, de hora em hora nos dias úteis (8h às 18h), junto com a atualização do Excel. No painel, o sino avisa na hora.</p>
      <div class="pa-row"><button class="btn" id="pa-testar" type="button">Enviar teste para mim</button></div>
      <details><summary style="cursor:pointer;font-weight:600;font-size:13px">Opcional: envio instantâneo com Power Automate</summary>
      <div class="pa-row" style="margin-top:10px"><input id="pa-url" type="url" placeholder="Cole aqui o endereço (URL) do gatilho do fluxo" aria-label="URL do fluxo"><button class="btn primary" id="pa-salvar" type="button">Salvar</button><button class="btn" id="pa-limpar" type="button">Remover fluxo</button></div>
        <ol class="pa-passos" style="margin-top:10px">
          <li>No Teams, abra o app <b>Workflows</b> (ou make.powerautomate.com) e crie um <b>fluxo de nuvem instantâneo</b> do zero.</li>
          <li>Gatilho: <b>"Quando uma solicitação de webhook do Teams for recebida"</b>, com "Quem pode disparar o fluxo" = <b>Qualquer pessoa</b>. Se sua licença tiver, também serve <b>"Quando uma solicitação HTTP é recebida"</b>.</li>
          <li>Ação <b>Office 365 Outlook → Enviar um email (V2)</b>: Para = <code>triggerBody()?['para']</code>, Assunto = <code>triggerBody()?['assunto']</code>, Corpo = <code>triggerBody()?['html']</code> (use o botão &lt;/&gt; do corpo para colar como HTML).</li>
          <li>Ação <b>Microsoft Teams → Publicar mensagem em um chat ou canal</b>: Postar como = <b>Bot de Fluxo</b>, Postar em = <b>Chat com bot de fluxo</b>, Destinatário = <code>triggerBody()?['para']</code>, Mensagem = <code>triggerBody()?['teams']</code>. Em "Configurações" desta ação, ative <b>"Executar após: falhou"</b> junto com "foi bem-sucedida" se quiser que o Teams saia mesmo quando o e-mail falhar.</li>
          <li>Salve, copie a URL que aparece no gatilho e cole acima. Clique em <b>Enviar teste para mim</b>.</li>
        </ol>
        <p class="pa-exp" style="margin-top:8px">Com o fluxo salvo, os avisos saem na hora pelo Power Automate em vez da rodada de hora em hora. Campos enviados: <code>para</code>, <code>para_nome</code>, <code>de_nome</code>, <code>tipo</code>, <code>demanda</code>, <code>titulo_demanda</code>, <code>prazo</code>, <code>prioridade</code>, <code>link</code>, <code>assunto</code>, <code>mensagem</code> (texto puro), <code>teams</code> e <code>html</code>.</p>
      </details>
      <div class="err" id="pa-err" hidden></div>
    </div></div>`);
})();
async function carregarPA(){
  const s = document.getElementById("pa-status");
  try { const {data, error} = await sb.rpc("config_avisos"); if (error) throw error;
    s.innerHTML = data.modo === "webhook" ? `<span class="tag tag-ok">Ligado</span> Power Automate (instantâneo)`
      : `<span class="tag tag-ok">Ligado</span> pelo seu Microsoft 365, de hora em hora · ${data.pendentes||0} na fila${data.ultimo_envio?` · último envio ${dataHora(data.ultimo_envio)}`:""}`;
    avisosOn = true; avisosModo = data.modo;
  } catch(e){ s.textContent = "não foi possível verificar"; }
}
document.getElementById("pa-salvar").onclick = async () => {
  const u = document.getElementById("pa-url").value.trim(), err = document.getElementById("pa-err");
  err.hidden = true; if (!u){ err.textContent = "Cole a URL do gatilho do fluxo."; err.hidden = false; return; }
  const {error} = await sb.rpc("salvar_webhook", {p_url: u});
  if (error){ err.textContent = error.message; err.hidden = false; return; }
  document.getElementById("pa-url").value = ""; toast("Fluxo salvo. Envie um teste."); carregarPA();
};
document.getElementById("pa-testar").onclick = async () => {
  const {data, error} = await sb.rpc("testar_aviso");
  if (error) return toast(error.message);
  toast(avisosModo === "webhook" ? `Teste enviado para ${eu.email}. Confira o Outlook e o Teams em alguns segundos.` : "Teste na fila: chega no seu e-mail e Teams na próxima rodada (até 1 hora, dias úteis 8h–18h).");
  carregarPA();
};
document.getElementById("pa-limpar").onclick = () => confirmModal("Remover o fluxo do Power Automate?", "Os avisos voltam a sair pelo seu Microsoft 365, de hora em hora.", "Remover", async () => {
  const {error} = await sb.rpc("salvar_webhook", {p_url: ""}); if (error) throw error; toast("Fluxo removido. Avisos pelo Microsoft 365."); carregarPA();
});

/* solicitar demanda a alguém da equipe */
function solicitarModal(){
  const t = hoje();
  const outros = equipe.filter(m => m.email !== eu.email);
  if (!outros.length){ toast("Ainda não há outras pessoas cadastradas para receber solicitações."); return; }
  const pad = (equipe.find(m => m.admin && m.email !== eu.email) || outros[0]).email;
  openModal(`<header><div><span class="label">Nova solicitação · de ${esc(eu.nome)}</span><h2>Solicitar demanda</h2></div><button class="x" data-close aria-label="Fechar">×</button></header>
    <form class="body" id="sl-f" novalidate>
      <div class="form">
        <div class="field full"><label for="sl-para">Para quem *</label><select id="sl-para">${outros.map(m => `<option value="${esc(m.email)}" ${m.email===pad?"selected":""}>${esc(m.nome)}</option>`).join("")}</select></div>
        <div class="field full"><label for="sl-tit">O que você precisa? *</label><input id="sl-tit" placeholder="Ex.: Relatório de ociosidade da frota da filial Sul"></div>
        <div class="field full"><label for="sl-desc">Detalhes</label><textarea id="sl-desc" placeholder="Contexto, formato esperado, links, para que vai ser usado"></textarea></div>
        <div class="field"><label for="sl-prazo">Prazo</label><input type="date" id="sl-prazo" value="${addBusiness(t,7)}" disabled><span class="muted" id="sl-nota" style="font-size:12px"></span></div>
        <div class="field"><label for="sl-prio">Prioridade</label><select id="sl-prio">${PRIOS.map(p => `<option ${p==="Média"?"selected":""}>${p}</option>`).join("")}</select></div>
        <div class="field full"><label for="sl-setor">Sua área / setor</label><input id="sl-setor" placeholder="Ex.: Operações, Comercial"></div>
      </div>
      <p class="muted" style="margin:0;font-size:12px">${avisosOn ? `A pessoa vê no painel na hora e recebe o aviso por e-mail e Teams ${quandoAviso()}. Quando ela finalizar, você é avisado para aprovar a entrega.` : "A pessoa recebe o aviso no painel. Quando ela finalizar, você recebe para aprovar a entrega."}</p>
      <div class="err" id="sl-err" hidden></div>
    </form>
    <footer><span></span><div style="display:flex;gap:8px"><button class="btn" data-close type="button">Cancelar</button><button class="btn primary" id="sl-ok" type="button">Enviar solicitação</button></div></footer>`, "narrow");
  try { const s = localStorage.getItem("pd-setor"); if (s) document.getElementById("sl-setor").value = s; } catch {}
  const slSync = async () => { const r = await regraPrazo(document.getElementById("sl-para").value); if (r.prazo) document.getElementById("sl-prazo").value = r.prazo; document.getElementById("sl-nota").textContent = textoRegra(r); };
  document.getElementById("sl-para").addEventListener("change", slSync); slSync();
  const go = async () => {
    const v = id => document.getElementById(id).value.trim(), err = document.getElementById("sl-err");
    const para = v("sl-para"), tit = v("sl-tit"), pz = v("sl-prazo");
    if (!tit){ err.textContent = "Preencha o que você precisa."; err.hidden = false; return; }
    const b = document.getElementById("sl-ok"); b.disabled = true;
    try { localStorage.setItem("pd-setor", v("sl-setor")); } catch {}
    const nd = {tipo:"Solicitada", solicitacao:true, recorrente:false, titulo:tit, solicitante:eu.nome, solicitanteEmail:eu.email, setor:v("sl-setor"),
      prioridade:v("sl-prio"), status:"A fazer", dataEntrada:t, prazo:pz, dataConclusao:"", descricao:v("sl-desc"), responsavelEmail:para,
      w5:{o_que:tit, quem:nomeDe(para)}, historico:[{data:t, autor:eu.nome, texto:`Solicitada por ${eu.nome} a ${nomeDe(para)}.`}], comentarios:[], checklist:[]};
    try {
      const id = await salvar(nd); destacar(id); closeModal();
      const sv = demandas.find(x => x.id === id) || nd;
      toast(sv.status === "Aguardando validação" ? `${code(sv)} enviada: aguarda a validação do gestor da área de ${nomeDe(para)}` : `${code(sv)} enviada para ${nomeDe(para)}`);
      if (!avisosOn) teamsModal(sv, "solicitada");
    } catch(e){ err.textContent = e.message; err.hidden = false; b.disabled = false; }
  };
  document.getElementById("sl-ok").onclick = go;
  document.getElementById("sl-f").onsubmit = e => { e.preventDefault(); go(); };
}
document.getElementById("btn-solicitar").onclick = solicitarModal;

/* primeiro acesso / esqueci a senha com código */
(() => {
  const card = document.getElementById("lg-form");
  card.insertAdjacentHTML("afterend", `<form class="login-card" id="cd-form" novalidate hidden>
    <div id="cd-logo"></div>
    <h2 id="cd-titulo" style="margin:0">Primeiro acesso ou nova senha</h2>
    <div class="cd-passos" id="cd-p1">
      <p class="muted" style="margin:0">Informe seu e-mail da Conecta Cargo. Enviamos um código por e-mail e Teams.</p>
      <div class="field"><label for="cd-email">E-mail da empresa</label><input id="cd-email" type="email" autocomplete="username" placeholder="nome@conectacargo.com.br"></div>
      <button class="btn primary" id="cd-enviar" type="button" style="justify-content:center">Enviar código</button>
      <button class="linklike" id="cd-tenho" type="button">Já tenho o código</button>
    </div>
    <div class="cd-passos" id="cd-p2" hidden>
      <p class="muted" style="margin:0" id="cd-msg2"></p>
      <div class="field"><label for="cd-cod">Código de 6 dígitos</label><input id="cd-cod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"></div>
      <div class="field"><label for="cd-s1">Crie sua senha</label><input id="cd-s1" type="password" autocomplete="new-password" minlength="8"></div>
      <div class="field"><label for="cd-s2">Repita a senha</label><input id="cd-s2" type="password" autocomplete="new-password" minlength="8"></div>
      <button class="btn primary" id="cd-definir" type="button" style="justify-content:center">Salvar senha e entrar</button>
      <button class="linklike" id="cd-reenviar" type="button">Não recebi: enviar outro código</button>
    </div>
    <p id="cd-err" class="err" hidden></p>
    <button class="linklike" id="cd-voltar" type="button">Já tenho senha: entrar</button>
  </form>`);
  setTimeout(() => { document.getElementById("cd-logo").innerHTML = document.getElementById("login-logo").innerHTML; }, 0);
  document.getElementById("cd-logo").style.cssText = "background:var(--header);border-radius:12px;padding:18px;display:flex;justify-content:center";
  const em = document.getElementById("lg-email");
  em.insertAdjacentHTML("afterend", '<p class="cd-dica">Use seu e-mail @conectacargo.com.br</p>');
  document.getElementById("lg-toggle").textContent = "Primeiro acesso ou esqueci a senha";
  const cf = document.getElementById("cd-form"), e1 = document.getElementById("cd-err");
  const erro = m => { e1.textContent = m; e1.hidden = !m; };
  const mostrar = codigo => { card.hidden = codigo; cf.hidden = !codigo; erro(""); if (codigo){ document.getElementById("cd-email").value = em.value.trim(); document.getElementById("cd-p1").hidden = false; document.getElementById("cd-p2").hidden = true; } };
  setTimeout(() => { document.getElementById("lg-toggle").onclick = e => { e.preventDefault(); mostrar(true); }; }, 0);
  document.getElementById("cd-voltar").onclick = () => mostrar(false);
  const chamar = async body => {
    const {data, error} = await sb.functions.invoke("acesso", {body});
    if (error){ let m = "Não foi possível agora. Tente de novo."; try { m = (await error.context.json()).erro || m; } catch {} throw new Error(m); }
    return data;
  };
  const enviar = async () => {
    const mail = document.getElementById("cd-email").value.trim().toLowerCase();
    if (!/@conectacargo\.com\.br$/.test(mail)){ erro("Use o seu e-mail @conectacargo.com.br."); return; }
    const b = document.getElementById("cd-enviar"); b.disabled = true; erro("");
    try { const r = await chamar({acao:"codigo", email:mail});
      document.getElementById("cd-p1").hidden = true; document.getElementById("cd-p2").hidden = false;
      document.getElementById("cd-msg2").textContent = r && r.modo === "fila"
        ? `Pedido registrado. O código chega em ${mail} e no seu chat do Teams em até 1 hora (dias úteis, das 8h às 18h) e vale por 24 horas. Pode fechar esta página e voltar quando ele chegar: use "Primeiro acesso ou esqueci a senha" de novo e clique em "Já tenho o código".`
        : `Enviamos um código para ${mail} (e-mail e chat do Teams). Ele vale por 15 minutos.`;
      setTimeout(() => document.getElementById("cd-cod").focus(), 30);
    } catch(x){ erro(x.message); } finally { b.disabled = false; }
  };
  document.getElementById("cd-enviar").onclick = enviar;
  document.getElementById("cd-tenho").onclick = () => { const mail = document.getElementById("cd-email").value.trim().toLowerCase();
    if (!/@conectacargo\.com\.br$/.test(mail)){ erro("Informe o seu e-mail @conectacargo.com.br."); return; }
    erro(""); document.getElementById("cd-p1").hidden = true; document.getElementById("cd-p2").hidden = false;
    document.getElementById("cd-msg2").textContent = `Digite o código mais recente que chegou para ${mail}.`; setTimeout(() => document.getElementById("cd-cod").focus(), 30); };
  document.getElementById("cd-reenviar").onclick = () => { document.getElementById("cd-p1").hidden = false; document.getElementById("cd-p2").hidden = true; enviar(); };
  document.getElementById("cd-definir").onclick = async () => {
    const mail = document.getElementById("cd-email").value.trim().toLowerCase(), cod = document.getElementById("cd-cod").value.trim();
    const s1 = document.getElementById("cd-s1").value, s2 = document.getElementById("cd-s2").value;
    if (!/^\d{6}$/.test(cod)) return erro("Digite o código de 6 dígitos.");
    if (s1.length < 8) return erro("A senha precisa ter pelo menos 8 caracteres.");
    if (s1 !== s2) return erro("As duas senhas não são iguais.");
    const b = document.getElementById("cd-definir"); b.disabled = true; erro("");
    try {
      await chamar({acao:"definir", email:mail, codigo:cod, senha:s1});
      const {error} = await sb.auth.signInWithPassword({email:mail, password:s1});
      if (error) throw new Error("Senha criada. Entre com ela na tela de login.");
      mostrar(false);
    } catch(x){ erro(x.message); } finally { b.disabled = false; }
  };
  cf.onsubmit = e => { e.preventDefault(); };
})();

try { const t = localStorage.getItem("pd-tab"); if (t && ["painel","quadro","demandas","analise"].includes(t)) tab = t; } catch {}
try { const v = localStorage.getItem("pd-visao"); if (v && ["todas","Solicitada","Diária"].includes(v)){ visao = v; document.querySelectorAll("#visao-seg button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.v===v))); } } catch {}
setTab(tab);

downloads = {save: async ({filename, data}) => {
  const url = URL.createObjectURL(new Blob([data], {type:"text/csv;charset=utf-8"}));
  const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000); return {status:"saved"};
}};

const lg = document.getElementById("login");
document.getElementById("login-logo").innerHTML = document.querySelector(".brand .logo").outerHTML;
let modoCriar = false, iniciado = false, msgPend = null;
function mostrarLogin(msg, erro){
  lg.hidden = false; document.body.classList.add("sem-sessao");
  const m = document.getElementById("lg-msg"); m.textContent = msg || ""; m.className = erro ? "err" : "muted"; m.hidden = !msg;
}
function setModo(criar){
  modoCriar = criar;
  document.getElementById("lg-titulo").textContent = criar ? "Criar acesso" : "Entrar";
  document.getElementById("lg-ok").textContent = criar ? "Criar senha" : "Entrar";
  document.getElementById("lg-toggle").textContent = criar ? "Já tenho senha: entrar" : "Primeiro acesso? Criar senha";
  document.getElementById("lg-senha").autocomplete = criar ? "new-password" : "current-password";
}
document.getElementById("lg-toggle").onclick = () => { setModo(!modoCriar); mostrarLogin(""); };
document.getElementById("lg-form").onsubmit = async e => {
  e.preventDefault();
  const email = document.getElementById("lg-email").value.trim(), senha = document.getElementById("lg-senha").value;
  if (!email || senha.length < 8){ mostrarLogin("Informe o e-mail e uma senha com pelo menos 8 caracteres.", true); return; }
  const b = document.getElementById("lg-ok"); b.disabled = true;
  try {
    if (modoCriar){
      const {data, error} = await sb.auth.signUp({email, password: senha, options:{emailRedirectTo: location.origin}});
      if (error) throw error;
      if (data.session) return;
      setModo(false);
      mostrarLogin("Acesso criado. Confirme pelo link enviado ao seu e-mail e depois entre com a senha.");
    } else {
      const {error} = await sb.auth.signInWithPassword({email, password: senha});
      if (error) throw error;
    }
  } catch(err){
    const t = String(err && err.message || "");
    mostrarLogin(/Invalid login/i.test(t) ? "E-mail ou senha incorretos." : /not confirmed/i.test(t) ? "E-mail ainda não confirmado. Use o link enviado para sua caixa de entrada." : /already registered/i.test(t) ? "Este e-mail já tem acesso. Entre com a senha." : "Não foi possível entrar: " + t, true);
  } finally { b.disabled = false; }
};
document.getElementById("btn-sair").onclick = async () => { await sb.auth.signOut(); };

async function iniciar(session){
  if (!session){
    iniciado = false; souAdmin = false; podeEditar = true; admDados = null; notifs = []; equipe = []; verTodas = true; todasDemandas = []; souGestor = false; minhaEquipe = "";
    if (canal){ sb.removeChannel(canal); canal = null; }
    document.getElementById("tab-admin").hidden = true; document.body.classList.remove("leitura");
    if (tab === "admin") setTab("painel");
    demandas = []; mode = "loading"; renderAll(); mostrarLogin(msgPend || "", !!msgPend); msgPend = null; return;
  }
  if (iniciado) return; iniciado = true;
  lg.hidden = true; document.body.classList.remove("sem-sessao");
  const {data: ok} = await sb.from("acesso_permitido").select("email, admin, pode_editar, nome, gestor, equipe").maybeSingle();
  if (!ok){ msgPend = `O e-mail ${session.user.email} não tem acesso a este painel.`; await sb.auth.signOut(); return; }
  souAdmin = !!ok.admin; podeEditar = ok.pode_editar !== false; souGestor = !!ok.gestor && !!ok.equipe; minhaEquipe = ok.equipe || "";
  eu = {email: session.user.email.toLowerCase(), nome: ok.nome || session.user.email.split("@")[0], nomeSalvo: ok.nome || ""};
  document.getElementById("usuario").textContent = eu.nome;
  document.getElementById("usuario").title = eu.email;
  document.getElementById("tab-admin").hidden = !souAdmin;
  document.body.classList.toggle("leitura", !podeEditar);
  try {
    await carregarEquipe().catch(()=>{});
    await carregarAvisos();
    await carregar();
    carregarNotifs(); assinarNotifs();
    if (!podeEditar && tab !== "quadro" && tab !== "demandas") setTab("quadro");
    if (!ok.nome) nomeModal(true);
    else if (!linkInicial()){
      const novas = demandas.filter(d => aberta(d) && respDe(d) === eu.email && d.criadoPor && d.criadoPor !== eu.email && d.status === "A fazer").length;
      autoAlertas();
    }
  }
  catch(e){ toast("Não foi possível carregar as demandas. Atualize a página."); }
}
sb.auth.onAuthStateChange((ev, session) => { setTimeout(() => iniciar(session), 0); });
window.addEventListener("focus", () => { if (iniciado && tab !== "admin" && !root.innerHTML) carregar().catch(()=>{}); if (iniciado) carregarNotifs(); });
})();

/* ---------- validação do gestor da área ---------- */
(() => {
  const st = document.createElement("style");
  st.textContent = `.st-Aguardando-validação{border-color:var(--warn);color:var(--warn);background:var(--warn-soft)}
.col[data-st="Aguardando validação"]>header{color:var(--warn)}
.tag-validacao{background:var(--warn-soft);color:var(--warn)}
.quadro{grid-template-columns:repeat(6,minmax(0,1fr));overflow:visible;gap:10px}
.quadro .col-b{max-height:none;overflow:visible;padding:8px}
.quadro .col>header{padding:9px 10px;font-size:12.5px;gap:6px}
.quadro .col>header>span:first-child{min-width:0;overflow-wrap:anywhere}
.quadro .card{padding:9px 10px}
.quadro .card-f{flex-wrap:wrap;row-gap:4px}
.quadro .card .pill{max-width:100%;overflow:hidden;text-overflow:ellipsis}
@media (max-width:1100px){.quadro{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:640px){.quadro{grid-template-columns:1fr}}`;
  document.head.appendChild(st);
})();

(() => {
  const st = document.createElement("style");
  st.textContent = `.dias-sem{display:flex;flex-wrap:wrap;gap:6px}
.dia-sem{position:relative;cursor:pointer}
.dia-sem input{position:absolute;opacity:0;pointer-events:none}
.dia-sem span{display:inline-block;min-width:44px;text-align:center;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);font-size:13px;font-weight:600;color:var(--muted)}
.dia-sem input:checked+span{background:var(--accent);border-color:var(--accent);color:var(--accent-ink,#fff)}
.dia-sem input:focus-visible+span{outline:2px solid var(--navy);outline-offset:2px}
#m-dias-wrap[hidden]{display:none!important}`;
  document.head.appendChild(st);
})();
;(()=>{const f=document.createElement("script");f.src="/foco.js?v=1";document.body.appendChild(f)})();
