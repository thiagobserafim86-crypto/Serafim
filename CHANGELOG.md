# Alterações — saída do Lovable (21/10/2026)

## Infraestrutura
- Removidas dependências e arquivos do Lovable (`@lovable.dev/*`, MCP `/mcp`, OAuth `/.lovable`, armazenamento de sessão de preview, relatório de erros do editor, `bun.lock`, drizzle).
- `vite.config.ts` padrão (TanStack Start + Nitro): build gera servidor Node e é detectado automaticamente por Vercel/Netlify.
- Logo agora é arquivo local (`src/assets/conecta-cargo.png`) — antes vinha do CDN do Lovable e quebraria fora dele.
- Migrações SQL do drizzle movidas para `supabase/migrations`, mais `schema-completo.sql` (validado em PostgreSQL 16).
- Páginas de erro/404 e `<html lang>` em português.

## Correções
- **Fuso horário:** novas rotas eram gravadas 3h adiantadas (horário sem fuso interpretado como UTC). Datas agora são sempre tratadas como horário de São Paulo, em qualquer navegador.
- **Calendário:** chegadas após 21h apareciam no dia seguinte; "hoje" usa o dia de São Paulo.
- **Salvar sem efeito:** edições bloqueadas por permissão ou em rota já excluída mostravam "salvo" — agora avisam.
- **Edição simultânea:** o editor completo envia só os campos alterados e não apaga mais a finalização lançada pela base enquanto estava aberto.
- **Finalização pela base:** o campo "Fim realizado" não vem mais vazio quando só a base final estava preenchida (salvar apagava o dado).
- **Banco:** equipes de base não conseguem mais alterar o *fim previsto* via API (trigger novo); bucket de comprovantes criado na migração.
- **Painel:** mais de 1.000 rotas agora carregam (antes o Supabase cortava em 1.000); mostra erro com "Tentar novamente" em vez de "nenhum lançamento"; sem sessão redireciona para o login.
- **Nova rota:** semana recalcula ao trocar a data (se não foi digitada à mão); confirmação de feriado não duplica o lançamento.
- **Feriados:** sem base mapeada mostrava feriados de todos os estados; municipais filtrados pela cidade; Carnaval/Corpus Christi como ponto facultativo; removido 29/03 Curitiba; adicionados GYN (24/10), Recife (24/06, 16/07), Salvador (24/06), Campinas (08/12); CNF = Confins.
- **Excel:** datas exportadas como datas reais (com ano, ordenáveis/filtráveis), valor em R$ numérico, autofiltro e nome do arquivo com a data de São Paulo.
- **Valor (R$):** "1.500" agora é mil e quinhentos.
- **Login:** bloqueado redirecionamento para site externo (`?next=//...`); cadastro não pode ser clicado duas vezes; senha mínima de 8 caracteres também na troca obrigatória.
- Acessibilidade: rótulos ligados aos campos, mensagens anunciadas a leitores de tela, pop-ups com papel de diálogo; "Seja bem-vindo(a)".
