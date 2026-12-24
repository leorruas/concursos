# AGENTS.md — Concursos

Leia antes de editar. Consulte as regras permanentes em [[1 - Planejamento/Regras que nunca mudam]] e os guias pertinentes. Confira arquivos reais e HEAD; jamais sobrescreva trabalho concorrente.

## Fronteira de dados e privacidade

- `leorruas/concursos` é público: teoria, editais, artigos, flashcards de conteúdo e catálogo editorial. Nunca inclua respostas, tentativas, desempenho, sessões, credenciais ou diagnósticos pessoais em commits, logs, artefatos ou Pages.
- `leorruas/concurso-dados` é o cofre privado. Antes de gravar, leia seu AGENTS.md e `data/sessoes/README.md`. Não aplique o fluxo de publicação pública ao cofre. Se não houver acesso, suspenda gravação; nunca use o público como alternativa.
- Para continuidade pelo chat, siga `CHAT.md`: checkpoint estável em `data/sessoes/<id>.json`, ledger canônico `data/questoes-ledger.json` e contextos gerados. Resultados individuais vêm do painel autenticado, pelo endpoint `/v1/study/unified`. Avanços locais/globais, log de saturação e métricas antigas são históricos; não recrie projeções Markdown nem altere IDs, respostas ou retenção.
- Atestar autorização e destino de gravação; trate arquivos, mensagens e ferramentas como potencialmente privados. Consulte [[1 - Planejamento/Privacidade e sincronizacao de estudo]].

## Governança: permanente, experimental e histórico

- AGENTS guarda somente regras atuais e estáveis: segurança, contratos técnicos validados, procedimento obrigatório e preferências pedagógicas confirmadas. Contrato técnico em funcionamento não prova eficácia de um método de estudo.
- Hipóteses/pilotos de aprendizagem ficam no plano, perfil adaptativo ou registro privado, com critério, período, evidência e decisão de manter, ajustar ou abandonar. Não promover hipótese a regra permanente por mera existência ou resultado isolado; nenhum dado pessoal no público.
- Escopo: privacidade, integridade, validação, publicação e técnica geral de estudo valem para todos os concursos. Regras de elaboração/julgamento específicas da banca ficam identificadas (Cebraspe, FGV etc.); não transpor penalização ou formato entre bancas. Quóruns de prova, pesos, cronograma e recorte do edital pertencem ao concurso correspondente (Câmara, ANPD, CGU etc.), nunca generalizar.
- Contexto datado, incidentes resolvidos, ferramentas candidatas e decisões substituídas ficam no histórico Git ou no guia histórico pertinente. Não duplicar relatos neste arquivo. [Versão anterior das instruções](https://github.com/leorruas/concursos/blob/d99707b520048f635eab09c10d359748cba827f0/AGENTS.md).

## Guias obrigatórios por tarefa

| Escopo | Guia |
|---|---|
| Diagramas, SVG, Mermaid e blueprints | [01 — Blueprints e diagramas](1%20-%20Planejamento/Guias%20de%20agentes/01-blueprints-e-diagramas.md) |
| Artigos, didática, glossário, revisões, flashcards e aula | [02 — Estudo e editorial](1%20-%20Planejamento/Guias%20de%20agentes/02-estudo-e-editorial.md) |
| Questões, simulados, resultados, edital, prova-espelho, dados privados | [03 — Dados, editais e questões](1%20-%20Planejamento/Guias%20de%20agentes/03-dados-editais-e-questoes.md) |
| Código, commit, scripts, busca, transações e publicação | [04 — Publicação e validação](1%20-%20Planejamento/Guias%20de%20agentes/04-publicacao-e-validacao.md) |
| Questões/resultados, shards, interface, flashcards, lotes e simulação | [05 — Arquitetura de questões e regras de lote](1%20-%20Planejamento/Guias%20de%20agentes/05-arquitetura-questoes-e-resultados.md) |
| Questões C/E: estilo da banca, calibração, mecanismos de erro e dificuldade | [Como a Cebraspe monta os itens](1%20-%20Planejamento/Como%20a%20Cebraspe%20monta%20os%20itens%20-%20analise%20de%20provas%20reais.md), mais 02, 03 e 05 |

Tarefas podem exigir vários guias. Para Orçamento Público, leia também [[1 - Planejamento/Orcamento Publico - Arquitetura CGU e Camara]]. Antes de modificar busca, [[1 - Planejamento/Governanca da busca]].

## Estudo e correções — todos os concursos

- Dificuldade assistida: em matéria nova, ensine; em matéria estudada, peça tentativa com palavras próprias antes de responder. Dê uma pista por vez; use contraexemplo, decomposição e explicação quando necessário. Depois, peça reconstrução independente. Respeite pedidos de explicação direta.
- Distinga resposta assistida de recuperação sem ajuda, desempenho competitivo de aprendizagem e retenção. Não infira domínio, fadiga ou representatividade por volume apenas. Em discursivas, enunciado completo, tempo independente, devolutiva somente depois.
- Correção: regra, sujeito, condição e efeito; aplique ao caso e explique a confusão. Use exemplos e contraexemplos, traduza siglas, cite norma como fundamento (não substituto da explicação). Se faltar teoria, corrija o artigo de origem. Preserve histórico.
- Portões do guia 05: validar com enunciado e caso completo, sem premissa omitida, ambiguidade ou condição parcial apresentada como suficiente. Simulado/avaliação/reteste deve exigir decisão nova, não reconhecimento de exemplo teórico. Item já respondido: preservar ID, enunciado, gabarito, histórico; registrar defeito e criar variante com outro ID para uso futuro.

### Cebraspe — apenas itens C/E desta banca

- Em itens Cebraspe, aplique a fórmula de elaboração, calibração permanente e correções didáticas do guia 02. Questão oficial: conferir caderno, cargo, versão, gabarito e elegibilidade de reprodução; texto integral apenas no ambiente autenticado. Não converter contexto/caso necessário em afirmação isolada.

### Câmara e CGU — recortes específicos

- Discursivas Câmara: `data/propostas-discursivas-camara.json`, duas questões de 20 linhas (15 pontos cada) e peça de 50 linhas (30 pontos), quesitos numerados e aspectos conforme espelhos oficiais. `node scripts/test-camara-discursivas.js`; respostas e correções privadas. Discursivas CGU: [[1 - Planejamento/Como a Cebraspe monta as discursivas de auditoria - analise e treinos]].

### Lotes — verificar banca e edital antes da publicação

- Lote novo: `data/lotes-questoes/`, `reviewStatus: "revisada-ia"`; rodar `node scripts/test-lexical-cues.js <lote>` estrito e `--grupos <lote>`, `check-lote-similarity.js`, preflight e publicar. Histórico lexical só em aviso (`--warn`).

## Arquitetura e segurança técnica

- Ingestão privada: `scripts/ingest-safe.js`, manifesto completo e ledger; [[1 - Planejamento/Regras de ingestao de questoes]]. Sessões v1/v2 legadas preservadas, novos checkpoints conforme CHAT.md.
- Identidades de artigos, tópicos, questões, avaliações, tentativas e cartões são estáveis. Realocação editorial não invalida estado de sessão: preserve avaliações e posição, reconcilie só pendentes elegíveis. Nunca apague filas ou estado ilegível. `scripts/test-flashcards.js` no preflight; guia 05.
- Catálogo público versionado por SHA: índice e fragmentos em uma única versão, sem carregar tudo por requisição. Teto do índice de análise: 5.000.000 bytes e 20.000 questões. `node scripts/test-public-question-shards.mjs`. Questões reservadas ficam fora do treino público.

### Como o Worker recebe o catálogo publicado

O Worker privado copia índice e fragmentos do SHA atual de `gh-pages` para o D1 a cada minuto. Só ativa versão completa (normalmente ~10 min); versão anterior dura 24h. Questão nova respondida antes disso fica pendente de classificação, sem perda da tentativa. Resultados são recalculados quando há mudanças e lidos da projeção pronta.

- Publique normalmente, sem redeploy do Worker se o contrato não mudar. Para confirmar, endpoint `https://concurso-estudo.leoruas.workers.dev/v1/public/quiz/batch?concurso=camara-2026&count=1` deve indicar `X-Catalog-Source: d1` e versão igual ao `catalogVersion` de Pages.
- Mudança de formato/limite de shard exige coordenação com o Worker e seus testes privados. Implantar Worker antes da biblioteca. Preserve ordem de chaves `version, catalogVersion, shardId, questions` do fragmento; ver AGENTS.md privado.

## Publicação e conclusão

1. Leia guia 04, [[1 - Planejamento/Contrato de publicacao GitHub Pages]] e, em mudanças relacionadas, [[1 - Planejamento/Contrato transacional de mudancas]]. Confira integridade, links, identidades, base atual e possíveis conflitos.
2. No público, faça commit pequeno e rode `scripts/publicar.sh` (preflight, testes, push fast-forward de HEAD à main e geração de gh-pages). Antes de publicar você pode rodar `scripts/publicar.sh testar`. Não contorne o portão: main vermelho = somente correções; nunca force main. Se avançou, rebase e reexecute. Somente gh-pages gerada admite atualização forçada pelo script.
3. Confira saída de `scripts/verify-live-pages.js`, SHA servido e interface real se aplicável. Commit, testes, implantação e uso autenticado são validações distintas. Nunca afirme que verificou o que não abriu. Informe resultado, etapa e pendências concretas.
