# Controle de Veículos — Conecta Cargo

Painel de lançamento e acompanhamento de rotas (Controle, Calendário, Pendências, Dashboard de prazos, Nova rota e Usuários).
Versão **independente do Lovable**: mesma estrutura (TanStack Start + React + Tailwind + Supabase), pronta para hospedar na Vercel, Netlify ou em qualquer servidor Node 20+.

## Rodar no computador

```bash
npm install
cp .env.example .env    # preencha as chaves (o .env atual já tem URL e chave pública)
npm run dev             # http://localhost:3000
```

Build de produção: `npm run build` e `npm start` (servidor Node em `.output/`).

## Publicar na Vercel (recomendado)

1. Suba esta pasta para um repositório no GitHub (sem o arquivo `.env`).
2. Na Vercel: **Add New → Project →** importe o repositório. Framework: *Other* (o build detecta sozinho).
   - Build command: `npm run build` · Output: deixe padrão.
3. Em **Settings → Environment Variables**, cadastre as variáveis do `.env.example`:
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` e `SUPABASE_SERVICE_ROLE_KEY`.
4. Deploy. No Supabase → **Authentication → URL Configuration**, adicione o endereço da Vercel em *Site URL* / *Redirect URLs*.

Netlify funciona igual (mesmo build command; variáveis em *Site configuration → Environment variables*).

## Banco de dados (Supabase)

- **Continuar no banco atual:** nada a migrar. Rode apenas o arquivo novo
  `supabase/migrations/20261021120000_ajustes_independencia_lovable.sql` no SQL Editor.
- **Projeto Supabase próprio (novo):** rode `supabase/schema-completo.sql` no SQL Editor, depois exporte/importe os dados
  das tabelas `rotas`, `profiles` e `user_roles` e recrie os usuários (aba Usuários).

> A chave `SUPABASE_SERVICE_ROLE_KEY` é secreta e só é usada no servidor (gestão de usuários e "Criar cadastro").
> Sem ela o painel funciona normalmente, mas essas duas funções ficam indisponíveis.

## Estrutura

```
src/routes/        auth.tsx (login/cadastro), painel.tsx (abas), index.tsx (redireciona)
src/components/    CalendarioBases, DashboardPrazos, StatusEtapas, NovaRotaForm, RotaEditor, UsuariosAdmin...
src/lib/           rotas.ts (tipos, prazos, fuso SP), feriados.ts, permissoes.ts, responsaveis.ts,
                   usuarios.functions.ts / usuarios.server.ts (funções de servidor com service role)
supabase/          migrações SQL e schema-completo.sql
```

Logo: `src/assets/conecta-cargo.png` (hoje é a versão do ícone; substitua por uma imagem maior com o mesmo nome para mais nitidez).
