# Painel de Demandas · Conecta Cargo

Site estático publicado pelo Netlify a partir deste repositório (cada push na branch principal publica).

- `index.html`, `app.css`, `app.js` — o painel (sem etapa de build).
- `foco.js` — bloco "Foco do dia · meu desenvolvimento" (independente do app; o `app.js` só o carrega no final). Dados na tabela `foco_diario` do Supabase.
- `netlify.toml` — configuração do Netlify (pasta publicada e cabeçalhos).
- `supabase/` — cópia de referência da função `acesso` e das primeiras alterações de banco (as mais recentes — visibilidade, gestor, aprovação, anexos, prazos automáticos e validação — foram aplicadas direto no Supabase). O banco roda no Supabase, não no Netlify.

Banco, login, anexos e avisos: Supabase (projeto aegtoypnmttzxofvlrno). Avisos por e-mail/Teams: Power Automate. Excel do Power BI: tarefa agendada do Claude.
