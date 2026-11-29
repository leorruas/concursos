# Instrução para o Codex: integrar sorteio com variedade de conceitos

Data: 29/11/2026. Autor: Claude, a pedido do Léo.

## Estado do repositório

- Commit local `557a30b3` no branch `codex/preflight/results-login-nav-2026-11-29`: lote de 18 questões difíceis de Orçamento (nov29-19 a nov29-37), com duas correções:
  - `nov29-26`: gabarito C → E. O art. 9º, § 3º, da LRF foi declarado inconstitucional na ADI 2.238 (coerente com o item `nov29-34`).
  - `nov29-24`: a explicação dizia "o erro do item" num item de gabarito C; foi reescrita.
- **O push não foi feito** porque o ambiente do Claude não alcança o GitHub. Fazer `git push`.
- As demais alterações não commitadas deste branch são suas e não foram tocadas.

## Arquivos novos (sem conflito com o seu trabalho)

- `web/15a-question-variety.js`: `QuestionVariety.pickVaried(pool, n, {seenIds, catalog, lastSeenAt})`. Faz rodízio por matéria, depois por seção da teoria (`section` → `theoryRefs[0]` → `articleId`) e depois por conceito; não repete conceito na bateria enquanto houver conceito novo; dá prioridade a conceitos nunca vistos e, depois, aos vistos há mais tempo.
- `scripts/test-question-variety.js`: testes sintéticos e medição no banco real. Resultado: em baterias de 20 questões de Constitucional, as repetições de seção caem de 2,6 para 0, e as de conceito, de 0,64 para 0.

## O que integrar

1. Em `questoes.html`, carregar `web/15a-question-variety.js` antes de `web/15-questoes-ui.js`.
2. Em `web/15-questoes-ui.js`, fazer `choose(n, pool)` delegar para:
   ```js
   const examId = contest().id;
   const seenIds = new Set([...answeredQuestionIds(examId), ...(seenByContest.get(examId) || [])]);
   return QuestionVariety.pickVaried(pool, n, { seenIds, catalog: available() });
   ```
   Isso também passa a considerar o histórico do servidor (`seenByContest`), e não só o `localStorage`.
3. Aplicar a mesma lógica ao sorteio do simulado semanal (bloco com `groups` por `subjectId::unitId`).
4. Opcional: montar `lastSeenAt` (conceito → último `answeredAt`) a partir das respostas sincronizadas.
5. Incluir `scripts/test-question-variety.js` no preflight e rodar o `test-quiz-browser.cjs`.
