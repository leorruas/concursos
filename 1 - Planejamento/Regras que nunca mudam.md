# Regras permanentes do concurso

1. **Foco de prova.** Faltando menos de 8 semanas para o exame (17/01/2027), toda tarefa que não aumente a quantidade ou a qualidade das questões feitas precisa de justificativa explícita no commit.
2. **Meta medida.** Até 06/12/2026: um simulado de 180 itens (90 P1 + 90 P2), cronometrado, com nota líquida registrada (C=+1, E=−1, branco=0). Sem isso, a meta de 95% não tem linha de base.
3. **Privacidade.** Dados privados ficam no `concurso-dados`; nada de respostas ou ledger no repositório público.
4. **Publicação.** Nunca forçar push. A `main` só avança por fast-forward depois de preflight verde. Quem publica é o Codex/Léo.
5. **Questões e ingestão.** Questões autorais públicas entram em `data/questoes-camara.json > expansao`, por change set transacional, após revisão com evidência e testes. `scripts/ingest-safe.js` (dry-run primeiro) registra exercícios já resolvidos e seu desempenho no destino privado; não é importador de itens inéditos para o site.
6. **Divisão de trabalho.** Claude: questões, correções e código local. Codex: publicação e deploy. Nenhum edita arquivo que o outro está alterando sem avisar.
7. **Pista lexical.** Cada lote novo deve passar em `node scripts/test-lexical-cues.js <arquivo-do-lote>` sem `--warn` (palavra-gatilho com <30% ou >70% de Certo, amostra ≥15). A varredura do banco histórico roda com `--warn` até os itens antigos serem revisados; não bloquear lotes novos por causa desse legado. Depois da revisão, tornar a varredura global estrita.
8. **Distribuição por peso.** Antes de montar um lote, rodar `node scripts/report-bank-status.js` e priorizar a matéria mais distante da meta (Comunicação Social: 8 de 795 itens respondidos).

## Modelo de questão (a adotar em itens novos)
`topicId` (seção da teoria) → `conceptId` (regra/instituto) → `mechanism` (exceção, prazo, quórum, competência de outro ator).

## Estado único do item
rascunho → revisada → calibrada → reservada. Hoje o repo usa `reviewStatus` com valores livres (`validada`, `revisada-ia-aguarda-conferencia-humana`, ausente); migrar com o Codex.
