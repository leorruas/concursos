# Regras permanentes do concurso

1. **Foco de prova.** Faltando menos de 8 semanas para o exame (17/01/2027), toda tarefa que não aumente a quantidade ou a qualidade das questões feitas precisa de justificativa explícita no commit.
2. **Meta medida.** Até 06/12/2026: um simulado de 180 itens (90 P1 + 90 P2), cronometrado, com nota líquida registrada (C=+1, E=−1, branco=0). Sem isso, a meta de 95% não tem linha de base.
3. **Privacidade.** Dados privados ficam no `concurso-dados`; nada de respostas ou ledger no repositório público.
4. **Publicação.** Sem GitHub Actions. Nunca forçar a `main`: ela só avança por fast-forward via `scripts/publicar.sh`, que roda o portão local antes. Quem publica é quem rodar o script (Claude, Codex ou Léo).
5. **Ingestão.** Questões novas entram só por `scripts/ingest-safe.js` (dry-run primeiro).
6. **Divisão de trabalho.** Qualquer agente produz conteúdo e código; quem terminou a tarefa publica com `scripts/publicar.sh` (regras 4, 9 e 10). Nenhum agente edita arquivo que outro está alterando sem avisar e, se a `main` avançar, reaplica sobre ela (rebase), nunca força.
7. **Pista lexical.** Cada lote novo deve passar em `node scripts/test-lexical-cues.js <arquivo-do-lote>` sem `--warn` (palavra-gatilho com <30% ou >70% de Certo, amostra ≥15). A varredura do banco histórico roda com `--warn` até os itens antigos serem revisados; não bloquear lotes novos por causa desse legado. Depois da revisão, tornar a varredura global estrita.
8. **Distribuição por peso.** Antes de montar um lote, rodar `node scripts/report-bank-status.js` e priorizar a matéria mais distante da meta (Comunicação Social: 8 de 795 itens respondidos).
9. **Questões pedidas entram no site.** Quando o Léo pedir questões, criar o lote em `data/lotes-questoes/*.json` (carregado e validado por `scripts/build-site.js`; `editalRef` e `section` precisam existir nos vínculos e na teoria) e integrá-lo ao banco de treino na mesma tarefa, sem esperar nova ordem. Não deixar lote só em rascunho nem só no chat. Continuar produzindo mais lotes dos temas que ele está estudando.
10. **Publicar e deixar disponível.** Depois de gerar o lote, rodar `scripts/publicar.sh` (portão local, `main` por fast-forward, site em `gh-pages`) e confirmar a verificação do Pages que o script faz. Itens ainda `revisada-ia` entram identificados como tal.
11. **Similaridade sempre.** Todo lote novo passa por `node scripts/check-lote-similarity.js <lote.json>` (após `build-site.js`) antes de publicar. Par com Jaccard ≥ 0,5 só fica se for variante útil (caso, sujeito, exceção ou consequência diferentes) com o mesmo gabarito; clone de superfície ou gabarito divergente é reescrito ou descartado. Nada de revisão humana: a IA faz e relata o resultado.
12. **Revisar só o que não foi respondido.** Reescrever questão existente (por exemplo, curta demais para parecer Cebraspe) só se o ID não constar em `quiz_attempts` (D1 `concurso-flashcards`, consulta com `npx wrangler d1 execute concurso-flashcards --remote`, só IDs distintos) nem nas sessões privadas. Mantém ID e gabarito, guarda `enunciadoAnterior` e registra em `data/revisoes-questoes/` (aplicar com `scripts/revisar-itens.py`). Itens já respondidos não mudam.
13. **Estilo da banca.** Antes de escrever um lote de questões C/E, ler `1 - Planejamento/Como a Cebraspe monta os itens - analise de provas reais.md`. Afirmação com cerca de 20 a 45 palavras, contexto sem a regra que decide e erro plausível; pontuar a dificuldade na matriz de nove eixos do documento e medir o lote contra as metas da seção 7 (dados numéricos raros, negação até 25%, %E entre 40% e 60% nos itens com absoluta e nos com negação) antes de publicar. Rodar também `node scripts/test-lexical-cues.js --grupos <lote>`.

## Modelo de questão (a adotar em itens novos)
`topicId` (seção da teoria) → `conceptId` (regra/instituto) → `mechanism` (exceção, prazo, quórum, competência de outro ator).

## Estado único do item
rascunho → revisada → calibrada → reservada. Hoje o repo usa `reviewStatus` com valores livres (`validada`, `revisada-ia-aguarda-conferencia-humana`, ausente); migrar com o Codex.
