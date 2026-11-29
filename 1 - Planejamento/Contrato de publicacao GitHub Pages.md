---
title: "Contrato de publicação — GitHub Pages"
type: "governanca-operacional"
status: "ativo"
created: 2026-09-14
updated: 2026-10-09
---

# Contrato de publicação — GitHub Pages

> **Desde 29/11/2026 não há GitHub Actions neste repositório.** Testes, preflight e deploy rodam localmente por `scripts/publicar.sh` (modos `testar`, `site` e o padrão, que envia a `main` por fast-forward e publica o `_site` na branch gerada `gh-pages`). O Pages serve a branch `gh-pages`. Onde este texto fala em workflow, check "Preflight público", `pages.yml` ou `codex/preflight/<nome>`, vale o `publicar.sh`: o portão é o script local e o "main vermelho" é uma falha dele ou de `scripts/verify-live-pages.js`. Um hook de pre-push (`.githooks`, ativado por `scripts/publicar.sh --instalar-hooks`) bloqueia push direto na `main`.

Este documento define quando uma criação ou alteração de conteúdo público pode ser considerada concluída. O repositório GitHub é a fonte de conteúdo; o GitHub Pages é a superfície pública de estudo. **Commit realizado não é sinônimo de publicação concluída.**

## Escopo público

Todo Markdown aceito pelas regras de visibilidade de `scripts/build-site.js` deve ser representado no `manifest.json`, no `search-index.json` e no artefato `_site/`. Em especial, notas sob `3 - Materias/` e materiais públicos sob `00 - Desempenho/` devem ser publicados automaticamente, salvo exclusão explícita e documentada na regra canônica de visibilidade.

**Exceção operacional para simulados em andamento:** arquivos em `00 - Desempenho/Simulados/` com `status: rascunho` e `parcial: true` ficam deliberadamente fora do `manifest.json`, do `search-index.json` e do `_site/` até a conclusão. A exceção existe para preservar respostas e correções parciais sem transformar um caderno incompleto em conteúdo público ou desempenho consolidado. Ao finalizar o simulado, retirar essas marcas e publicar pela regra normal.

Não criar listas paralelas manuais para decidir quais artigos de matéria aparecem no site. A fonte da verdade deve continuar sendo a árvore pública do vault + a função canônica de visibilidade do build.

## Definição de pronto para artigo público

Uma criação ou alteração em `3 - Materias/` só pode ser considerada concluída quando as etapas aplicáveis abaixo estiverem satisfeitas:

1. o arquivo existe no branch principal com caminho e frontmatter válidos;
2. quando for página nova, `index.md` foi atualizado se a governança exigir indexação;
3. o build encontrou o arquivo e o incluiu no `manifest.json`;
4. o `search-index.json` contém o mesmo `sourcePath`;
5. a auditoria de privacidade do `_site/` passou;
6. o workflow `Publicar no GitHub Pages` terminou com sucesso;
7. o `manifest.json` **do Pages ao vivo** contém exatamente o catálogo que acabou de ser construído.

O agente não deve afirmar “publicado”, “já aparece no site” ou equivalente antes da etapa 7. Se apenas o commit estiver concluído, dizer explicitamente que o conteúdo está no repositório e que a publicação ainda não foi confirmada.

## Projetos de concursos com publicação seletiva

`4 - Projetos/` continua privado por padrão. Cada nota que deve aparecer no Pages declara `public: true` e `publicCategoria: "14. Nome do concurso"` no frontmatter. O catálogo e o índice de busca incluem somente esses arquivos autorizados, após revisão de dados pessoais.

O seletor da home lê `data/concursos.json` e **não exige `dashboardPath`**. Se um painel opcional for declarado, o build ainda deve encontrá-lo. Para a CGU, não há painel próprio: a navegação ocorre pelo hub Estratégia de Prova e pelos hubs de desempenho, sem link “abrir preparação” na home.

Ver [[1 - Planejamento/Registro de entrada de editais|Registro de entrada de editais]] para o procedimento e as pendências por concurso.

## Verificação automática

O workflow de Pages deve executar, depois de `actions/deploy-pages`, uma verificação do catálogo ao vivo. `scripts/verify-live-pages.js` compara `_site/manifest.json` com o `manifest.json` servido pelo Pages e falha se houver artigo faltando ou catálogo divergente.

Essa verificação é complementar às validações anteriores do build. O objetivo é detectar o caso em que o artefato está correto, mas a superfície ao vivo ainda não corresponde ao commit esperado.

## Muitos commits em sequência

O workflow usa concorrência com cancelamento do deploy anterior. Portanto, vários commits em sequência podem deixar temporariamente o Pages atrás do branch `main` enquanto o último deploy não termina.

Por isso:

- durante uma sequência longa de alterações, não verificar publicação a cada commit intermediário;
- ao encerrar um lote, verificar o **último** workflow de Pages correspondente ao estado final;
- não interpretar workflow cancelado por commit posterior como falha do conteúdo;
- não encerrar a tarefa afirmando que o site está sincronizado enquanto o último deploy estiver `queued`, `waiting` ou `in_progress`.

## Atualidades

As duas camadas públicas de Atualidades — fundamentos estáveis e snapshots conjunturais destinados a estudo — devem aparecer no Pages quando armazenadas sob `3 - Materias/Atualidades/`.

Um snapshot em `3 - Materias/Atualidades/Snapshots/` não é mero arquivo de bastidor: se foi criado como nota de estudo pública, deve integrar o manifesto, a busca e a navegação da disciplina. Se um snapshot for apenas fonte bruta ou material transitório, ele deve ser armazenado em camada não pública apropriada, e não em `3 - Materias/Atualidades/Snapshots/`.

Ao criar um fundamento ou snapshot público de Atualidades, o agente deve conferir no fechamento do lote se o arquivo está no catálogo ao vivo. A existência do arquivo no GitHub, isoladamente, não satisfaz esta regra.

## Diagnóstico quando um artigo não aparece

Seguir esta ordem, sem tentar corrigir conteúdo antes de localizar a camada da falha:

1. confirmar que o arquivo existe em `main`;
2. confirmar se o caminho é aceito por `isArquivoPublico()` em `scripts/build-site.js`;
3. confirmar presença no `_site/manifest.json` e `_site/search-index.json`;
4. verificar o resultado do workflow de Pages;
5. conferir o `manifest.json` servido pelo Pages ao vivo;
6. se o manifesto ao vivo contém o artigo mas a interface não o mostra, tratar como bug de categorização, navegação ou cliente — não como problema de publicação;
7. se o manifesto ao vivo não contém o artigo, tratar como problema de deploy/sincronização.

## Regra para agentes

Sempre que um agente criar ou mover uma página pública, deve considerar a publicação parte da mesma operação. Se perceber recorrência de arquivos presentes no repositório mas ausentes no Pages, não deve apenas republicar manualmente: deve fortalecer build, validação ou governança para impedir recorrência.


## Sessões do chat e projeção automática: 03/11/2026

O fluxo aprovado em `CHAT.md` e `data/sessoes/README.md` recebe microtreinos em arquivos individuais. `scripts/study-sessions.js` valida e projeta ledger, blocos marcados nos avanços locais existentes e globais, log diário, hub por edital e contexto compacto por concurso. `scripts/test-study-sessions.js` verifica correção sem duplicação, preservação histórica e entradas inválidas. O restante das notas e métricas históricas permanece preservado, identificado como histórico. O ledger legado não é reimportado. Simulados integrais e ingestão via `scripts/ingest-safe.js` mantêm seus contratos próprios.

No workflow, o contrato do commit de entrada é verificado antes da projeção. Depois, geração determinística, teste de consistência e validadores existentes verificam as saídas, que são persistidas juntas em um commit automático antes da publicação na mesma execução. Este commit derivado pode alterar apenas os destinos enumerados pelo gerador; dispensa incluir no diff arquivos cujo resultado não mudou. Sem force ou rebase em concorrência. Checkpoint salvo, consolidação validada e publicação confirmada são estados distintos. A aula pode continuar enquanto o workflow roda; uma falha deve ser reparada antes de outra gravação não relacionada.


## Continuidade por matéria: formato 2

O contrato vigente de continuidade está em [[1 - Planejamento/Continuidade de estudo por materia|Continuidade por matéria]]. `study-sessions.js` recebe um checkpoint único com respostas e estado pedagógico; `study-context.js` deriva o índice, os contextos por concurso/matéria e as filas paginadas. `test-study-context.js` cobre alternância, recuperação/retencão, correções, matérias sem Avancos e fontes normativas sem nota. O formato 1 e o histórico permanecem preservados. No formato 2, diagnósticos sem nota específica aceitam fonte catalogada com localizador; a lacuna teórica fica editorialmente pendente. As páginas de revisão excedentes são removidas na mesma transação e commit gerado. O workflow valida a origem e todos os derivados antes de persistir/publicar.
