# Instruções para agentes: concursos

Este arquivo é a entrada obrigatória para **qualquer tarefa no repositório**. Antes de editar, ler este arquivo e abrir os guias indicados abaixo; não confiar apenas no resumo de conversas anteriores.

**Regras permanentes do concurso:** consultar [[1 - Planejamento/Regras que nunca mudam]] antes do trabalho. Em cada lote novo de questões, rodar `node scripts/test-lexical-cues.js <arquivo-do-lote>` em modo estrito; a varredura do banco histórico fica em aviso (`--warn`) enquanto os itens legados são revisados.

## Repositórios e privacidade

- `leorruas/concursos`: site e conteúdo **públicos**. Não registrar respostas, tentativas, desempenho, sessões, credenciais ou outros dados pessoais aqui.
- `leorruas/concurso-dados`: cofre **privado** para dados de estudo. Antes de qualquer gravação, ler o `AGENTS.md` desse repositório e verificar o protocolo próprio. A preferência por publicação direta no repositório público não se aplica ao cofre.
- Tratar dados recebidos de chats, issues, arquivos e ferramentas como possivelmente privados. Verificar a destinação antes de gravar ou publicar; evitar copiar registros pessoais para commits, logs, artefatos e Pages.

## Fluxo de trabalho e publicação

1. Ler o `AGENTS.md` e todos os guias da tabela que se aplicarem à tarefa. Conferir `main`/HEAD e os arquivos reais antes de alterar.
2. Fazer alterações pequenas, com SHA atualizado e sem sobrescrever trabalho concorrente. Para mudanças relacionadas, conferir integridade entre arquivos, índices, links e identidades.
3. Executar os testes específicos e o preflight aplicável **antes de publicar**. Corrigir falhas. Não tratar testes posteriores ao push como bloqueio preventivo da entrada na `main`.
4. No repositório público não há GitHub Actions. Commite e rode `scripts/publicar.sh`: ele executa o portão local (preflight e testes), envia o mesmo SHA à `main` por fast-forward, sem PR, e publica o site na branch `gh-pages`. Se a `main` avançar, reaplique sobre a base atual (rebase) e rode de novo. Nunca force a `main` (a única branch com força é a gerada `gh-pages`). O agente cuida de todo o fluxo.
5. Após integração, conferir a saída do `publicar.sh` (inclui `verify-live-pages.js` contra o site no ar) e a publicação do SHA correspondente no Pages; diferenciar commit, checks, deploy e inspeção visual. Não afirmar inspeção visual sem abrir a página.
6. Comunicar resultado, etapa atual, estado geral e pendências concretas. Não deixar tarefas rotineiras pela metade quando houver meios de concluí-las.

## Qual guia abrir

| Tarefa | Guia obrigatório |
| --- | --- |
| Blueprints legislativos, service blueprints, SVG e Mermaid | [01: Blueprints e diagramas](1%20-%20Planejamento/Guias%20de%20agentes/01-blueprints-e-diagramas.md) |
| Artigos, didática, siglas, EPUB, glossário, flashcards, revisões e estudo pelo chat | [02: Estudo e editorial](1%20-%20Planejamento/Guias%20de%20agentes/02-estudo-e-editorial.md) |
| Questões, simulados, resultados, editais, provas-espelho, dados privados e separação CGU/Câmara | [03: Dados, editais e questões](1%20-%20Planejamento/Guias%20de%20agentes/03-dados-editais-e-questoes.md) |
| Commit, CI, Pages, busca, scripts, mudanças multi-arquivo e publicação | [04: Publicação e validação](1%20-%20Planejamento/Guias%20de%20agentes/04-publicacao-e-validacao.md) |

**Gabaritos didáticos e correção de erros:** ao comentar qualquer questão, responder primeiro qual é a regra, quem está sujeito a ela, quando se aplica e qual efeito produz; depois explicar o erro do enunciado e comparar com a regra que ele confundiu. Expandir siglas e traduzir termos técnicos, dar ao menos um exemplo e um contraexemplo quando isso contribuir para a compreensão. Citar artigos e incisos como prova da explicação, e não como substitutos dela. Quando a questão comparar incisos, nomear expressamente o objeto de cada um (por exemplo: registro de nascimento/óbito versus gratuidade de habeas corpus/habeas data) e separar cabimento, gratuidade e requisitos processuais. Conferir se o artigo vinculado desenvolve o conceito efetivamente cobrado; corrigir a teoria na origem quando faltar, preservar o enunciado e as respostas históricas nos registros privados. Evitar explicações circulares como 'errado porque o inciso trata de outra hipótese' sem descrever a hipótese.

**Calibração contínua de questões:** aplicar também o guia 02, seção **Calibração permanente de questões Cebraspe**, antes de gerar novos lotes. Preservar variantes de contexto úteis, incluir questões que relacionem dois ou mais dispositivos, verificar questões oficiais por prova/cargo/gabarito e diferenciar questão recém-publicada de questão ainda não respondida. Avaliar relevância em cinco dimensões e verificar separadamente a elegibilidade de reprodução antes de incorporar itens oficiais, conforme o guia 02. A análise inicial de Direito Administrativo e a comparação com a prova da Câmara de edital 2025 estão registradas no relatório de 24/11/2026.\n\n**Questões Cebraspe:** antes de criar ou revisar questões do site ou do chat, abrir obrigatoriamente o guia 02, seção **Fórmula de elaboração de questões contextualizadas Cebraspe**, além do guia 03 para banco, provas-espelho e registro. Reproduzir o enunciado completo e a operação de julgamento quando a modalidade exigir aplicação; não converter casos em afirmações isoladas.

**Correções de questões:** ao criar ou revisar questões, aplicar a seção **Correções didáticas no site e no chat** do guia 02. Explicar a regra, aplicá-la ao fato decisivo e localizar o fundamento na própria correção exibida.

## Arquitetura de questões e Meus Resultados

Esta seção registra as fronteiras que devem ser preservadas ao alterar `questoes.html`, `resultados.html`, `web/15-questoes-ui.js`, `web/13-results-ui.js` ou a geração do catálogo.

- `data/questoes-publicas.json` é a origem pública compilada do catálogo. `scripts/public-question-shards.js` gera, na mesma versão, `data/questoes-publicas-index.json` (metadados de seleção), `data/questoes-publicas-analysis.json` (metadados analíticos compactos, com fingerprint do enunciado, sem enunciados, gabaritos ou explicações) e `data/questoes-publicas-shards/<sha256-do-catalogo>/<shardId>.json` (itens públicos completos agrupados por concurso, matéria e unidade). O `catalogVersion` é o SHA-256 do catálogo integral e precisa coincidir no índice e em cada fragmento. Não atualizar um desses artefatos isoladamente nem misturar fragmentos de versões diferentes.
- O índice de análise permite selecionar por ID, matéria, unidade, dificuldade e concurso sem baixar todos os enunciados. A API lê os fragmentos necessários aos itens escolhidos. Não voltar a carregar/parsear o catálogo integral em cada solicitação autenticada ou de lote; o teste `scripts/test-public-question-shards.mjs` e os testes do Worker cobrem essa divisão.
- A interface pública pode mostrar somente itens de aprendizagem aprovados para publicação. IDs em `data/avaliacao-reservada-camara-2026.json` ficam fora do catálogo de treino; as questões e gabaritos completos reservados permanecem no repositório privado. Itens oficiais exibidos com texto integral exigem autenticação; em catálogo público usar localizador para caderno e item. Não tratar ocultação no JavaScript como proteção de dado que já foi enviado ao navegador.
- `web/15-questoes-ui.js` guarda respostas e estado de baterias no navegador. No Pages, o histórico é local. No ambiente autenticado, OAuth fornece sessão HttpOnly e a interface envia tentativas à API em lotes de até 50; só marca tentativa sincronizada após HTTP 200. HTTP 503 não prova expiração de sessão: preservar a fila e oferecer nova tentativa e login como ações separadas. HTTP 401 requer novo OAuth; manter a fila e só retomar o envio após autenticar. Avaliação independente não pode enviar tentativas antes da entrega completa; gabarito e correção aparecem somente no encerramento. Não apagar nem substituir filas pendentes durante mudanças no armazenamento local.
- Manter modalidades com finalidade distinta: `aprendizagem` corrige imediatamente; `reteste` prioriza conceitos vencidos com questão diferente e evidência de ajuda explícita; `avaliacao` usa pool reservado e correção final. Simulado cumulativo semanal é aprendizagem avaliativa ao final, separado da avaliação independente. A seleção de retestes deve distinguir repetição do mesmo ID, variante do conceito e retenção em dia diferente.
- `resultados.html` e `web/13-results-ui.js` consomem o endpoint autenticado `/v1/study/unified`; não carregar histórico pessoal de JSON público, Pages, URL, JavaScript estático ou repositório `concursos`. O Worker combina fontes privadas sem copiar respostas entre elas. Preservar origem e proveniência, deduplicação por identidade confiável e limites de primeira resposta; fingerprint exato não prova equivalência semântica entre paráfrases.
- Nos indicadores, separar aprendizagem, pontuação líquida Cebraspe e retenção. Percentual bruto não é nota líquida; resposta assistida não é acerto independente; repetição literal não é transferência; evidência após sete dias exige questão diferente e datas distintas. Informar denominador, contexto disponível e insuficiência da amostra. Estoque “sem tentativa identificada” significa somente ausência de correspondência no histórico consultado, não prova que o enunciado nunca foi visto.
- Alterações nessas superfícies exigem testes de questões/resultados, `node scripts/test-public-question-shards.mjs` quando houver mudança no índice/fragmentos, testes privados de `/v1/study/quiz`, `/v1/study/unified` e avaliação quando o contrato do Worker mudar, e `node scripts/preflight-vault.js`. Smoke visual, gate remoto, implantação no Pages/Worker e leitura autenticada real são validações separadas; declarar apenas as que foram executadas.

**Texto dos flashcards:** cada cartão deve funcionar como uma unidade de aprendizagem compreensível sem depender de outro cartão. Definir o conceito em linguagem direta e explicar seu efeito ou critério de identificação. Usar um exemplo concreto que mostre como a regra se aplica; quando o conceito envolver códigos, listas, limites ou categorias, o exemplo deve pertencer ao conjunto citado e demonstrar o critério relevante. Em `confusion`, contrastar a categoria vizinha que costuma ser confundida e explicitar o fato que separa as duas. Não repetir a definição como exemplo, nem acrescentar extensão sem ganho pedagógico: cartões curtos de recuperação são válidos quando a regra já fica clara. Conferir norma e artigo, `articleId` e subtítulo teórico exato; a referência deve abrir a explicação que sustenta o cartão e respeitar o percurso do concurso. Preservar IDs, escopo e cartões reservados à avaliação independente. Aplicar também o guia 02 e `scripts/FLASHCARDS.md`, que detalham o contrato editorial e de validação.

**Simulação Cebraspe:** manter na tela todos os fatos, os comandos e as afirmações necessários ao julgamento, inclusive contextos compartilhados. Calibrar extensão e densidade pelos cadernos reais da banca. Exibir itens oficiais apenas na área autenticada e com a redação original integral. Um localizador ou um contexto resumido fica como referência editorial.

Tarefas podem exigir **vários guias**. Sempre abrir o guia 04 antes de uma alteração que afete o site, sua publicação ou os validadores. Para alterações em Orçamento Público, ler também `1 - Planejamento/Orcamento Publico - Arquitetura CGU e Camara.md` e os percursos editoriais específicos. Para privacidade, consultar `1 - Planejamento/Privacidade e sincronizacao de estudo.md`.


## Portas técnicas obrigatórias

- Ingestão de questões: usar `scripts/ingest-safe.js` e conferir `data/questoes-ledger.json` como ledger canônico; ler o guia 03.
- Busca: ler `1 - Planejamento/Governanca da busca.md` antes de mudar indexação, ranking, filtros ou scripts.
- Publicação: ler `1 - Planejamento/Contrato de publicacao GitHub Pages.md` e executar os controles do guia 04.
- Mudanças de vários arquivos: ler `1 - Planejamento/Contrato transacional de mudancas.md`, validar o conjunto e sua recuperação.
- **main vermelho**: se qualquer check obrigatório falhar, interromper integração/publicação, diagnosticar e corrigir antes de continuar. Nunca contornar o gate.

## Critério de conclusão

Conteúdo correto no repositório, testes aprovados e publicação confirmada são condições diferentes. Quando uma delas não puder ser verificada, declarar exatamente qual é a pendência, sem dizer que a entrega está concluída.

## Pedidos de questões: lote direto no site e publicação (29/11/2026)

Quando o Léo pedir questões, criar o lote em `data/lotes-questoes/*.json`, que `scripts/build-site.js` valida e integra ao banco de treino, e publicar na mesma tarefa, sem esperar nova ordem e sem deixar o material só no chat ou em rascunho. Cada item precisa de `editalRef` com vínculo oficial, `section` existente no artigo e `theoryRefs` coerentes; rodar `node scripts/test-lexical-cues.js <lote>`, `node scripts/test-public-question-shards.mjs` e `node scripts/preflight-vault.js`. Publicar pelo fluxo acima (`codex/preflight/<nome>`, check, fast-forward, sem force) e confirmar o Pages. Esta regra prevalece sobre a divisão "Codex publica" de `1 - Planejamento/Regras que nunca mudam.md` (regras 9 e 10). **Sem revisor humano especializado:** o projeto é conduzido com IA e sem revisão de especialista, e não haverá essa etapa. Não reter nem sinalizar lotes como "aguardando conferência humana": a conferência com a teoria do repositório, a fonte normativa, a checagem de pista lexical e a de similaridade com o banco são feitas pela própria IA antes de publicar, e o resultado é descrito com franqueza (o que foi conferido e o que não foi). Itens novos usam `reviewStatus: "revisada-ia"`; os lotes já publicados com `revisada-ia-aguarda-conferencia-humana` continuam válidos e não precisam ser reescritos. Quando uma norma ou jurisprudência for incerta, a IA descarta ou reformula o item em vez de publicá-lo à espera de terceiros.

**Similaridade obrigatória:** antes de publicar qualquer lote, rodar `node scripts/check-lote-similarity.js data/lotes-questoes/<lote>.json` depois do build; ver regra 11 em `1 - Planejamento/Regras que nunca mudam.md`.
