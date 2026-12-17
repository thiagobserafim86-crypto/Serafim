import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

// Primeiro acesso / esqueci a senha com código enviado por e-mail e Teams.
const DOMINIO = "@conectacargo.com.br";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

async function hash(t: string) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ erro: "Método inválido." }, 405);
  try {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const body = await req.json().catch(() => ({}));
    const acao = String(body.acao || "");
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !email.endsWith(DOMINIO))
      return json({ erro: `Use o seu e-mail da empresa (${DOMINIO}).` }, 400);
    const segredo = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!.slice(-24);
    const agora = Date.now();

    if (acao === "codigo") {
      const { data: atual } = await admin.from("codigos_acesso").select("*").eq("email", email).maybeSingle();
      let enviados = 1, janela = new Date(agora).toISOString();
      if (atual) {
        const ini = new Date(atual.janela_inicio).getTime();
        if (agora - ini < 60 * 60 * 1000) {
          if (atual.enviados >= 3) return json({ erro: "Você já pediu 3 códigos nesta hora. Aguarde o código chegar ou tente mais tarde." }, 429);
          enviados = atual.enviados + 1; janela = atual.janela_inicio;
        }
      }
      const n = crypto.getRandomValues(new Uint32Array(1))[0] % 1000000;
      const codigo = String(n).padStart(6, "0");
      const { data: modo, error: e2 } = await admin.rpc("enviar_codigo_acesso2", { p_email: email, p_codigo: codigo });
      if (e2) throw e2;
      const validade = modo === "webhook" ? 15 * 60 * 1000 : 24 * 60 * 60 * 1000;
      const { error: e1 } = await admin.from("codigos_acesso").upsert({
        email, hash: await hash(`${email}:${codigo}:${segredo}`), expira_em: new Date(agora + validade).toISOString(),
        tentativas: 0, enviados, janela_inicio: janela,
      });
      if (e1) throw e1;
      return json({ ok: true, modo });
    }

    if (acao === "definir") {
      const codigo = String(body.codigo || "").replace(/\D/g, "");
      const senha = String(body.senha || "");
      if (senha.length < 8) return json({ erro: "Use uma senha com pelo menos 8 caracteres." }, 400);
      const { data: c } = await admin.from("codigos_acesso").select("*").eq("email", email).maybeSingle();
      if (!c || new Date(c.expira_em).getTime() < agora) return json({ erro: "Código expirado. Peça um novo código." }, 400);
      if (c.tentativas >= 5) return json({ erro: "Muitas tentativas. Peça um novo código." }, 429);
      if (c.hash !== (await hash(`${email}:${codigo}:${segredo}`))) {
        await admin.from("codigos_acesso").update({ tentativas: c.tentativas + 1 }).eq("email", email);
        return json({ erro: "Código incorreto. Use o código do aviso mais recente." }, 400);
      }
      let conta: any = null;
      for (let page = 1; page < 50 && !conta; page++) {
        const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
        if (error) throw error;
        conta = data.users.find((u: any) => (u.email || "").toLowerCase() === email) || null;
        if (data.users.length < 200) break;
      }
      if (conta) {
        const { error } = await admin.auth.admin.updateUserById(conta.id, { password: senha, email_confirm: true });
        if (error) throw error;
      } else {
        const { error } = await admin.auth.admin.createUser({ email, password: senha, email_confirm: true });
        if (error) throw error;
      }
      const { data: ac } = await admin.from("acesso_permitido").select("email").ilike("email", email).maybeSingle();
      if (!ac) {
        const { error } = await admin.from("acesso_permitido").insert({ email, pode_editar: false, admin: false });
        if (error) throw error;
      }
      await admin.from("codigos_acesso").delete().eq("email", email);
      return json({ ok: true });
    }

    return json({ erro: "Ação desconhecida." }, 400);
  } catch (e) {
    return json({ erro: String((e as any)?.message || e) }, 500);
  }
});
