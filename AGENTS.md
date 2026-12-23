# Instruções para agentes: concursos

Este arquivo é a entrada obrigatória para **qualquer tarefa no repositório**. Antes de editar, ler este arquivo e abrir os guias indicados abaixo; não confiar apenas no resumo de conversas anteriores.

**Regras permanentes do concurso:** consultar [[1 - Planejamento/Regras que nunca mudam]] antes do trabalho. Em cada lote novo de questões, rodar `node scripts/test-lexical-cues.js <arquivo-do-lote>` em modo estrito e `node scripts/test-lexical-cues.js --grupos <arquivo-do-lote>` para conferir as classes de absolutas e de negação (alvos no guia “Como a Cebraspe monta os itens”); a varredura do banco histórico fica em aviso (`--warn`) enquanto os itens legados são revisados.

## Dificuldade assistida no estudo

Ofereça a menor ajuda necessária para avançar. Se o conteúdo for novo, ensine diretamente. Se já foi estudado, peça uma tentativa com as próprias palavras antes de mostrar a resposta. Valide o que está correto, aponte onde falta uma ligação e dê uma pista por vez. Para uma relação equivocada, ofereça um contraexemplo; se a pista não bastar, divida o problema em partes. Se faltar conhecimento ou houver pedido de explicação direta, explique e peça uma reconstrução sem copiar a solução. Respeite “me dá uma pista” e “me explica diretamente”, sem transformar dúvidas rápidas em interrogatório.

Reserve exercícios independentes e só comente depois da entrega. Distinga reconstrução assistida de recuperação sem ajuda em um problema novo. Avalie se a pessoa consegue recordar, explicar, relacionar, aplicar e escrever, sem usar a nota objetiva como único critério.

Em discursivas, entregue o enunciado completo e reserve 20 minutos sem consulta, pistas ou espelho; dê devolutiva depois da entrega. O fluxo vale também para revisões no chat e não requer mudanças no site.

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

### Como o Worker recebe o catálogo publicado (desde 16/12/2026)

O Worker do cofre privado (`concurso-estudo`, código em `leorruas/concurso-dados`) não lê mais o catálogo direto do Pages. A cada minuto ele lê o commit atual da branch `gh-pages` e copia, para o banco D1 dele, o índice de análise, o índice compacto e os fragmentos daquele commit (pelo endereço `raw.githubusercontent.com/leorruas/concursos/<commit>/...`, que não tem cache velho). Uma versão nova só passa a valer quando a cópia termina, em cerca de 10 minutos; até lá o Worker usa a anterior, inteira. As versões antigas ficam guardadas por 24 horas. Por isso:

- Publicar com `scripts/publicar.sh` como sempre; não há passo extra no Worker. Uma diferença de versão entre o Pages e o Worker nos primeiros ~10 minutos é esperada, não é erro.
- Resposta a uma questão recém-publicada que o Worker ainda não copiou é salva como pendente e classificada quando a cópia chega; não é perdida.
- Meus Resultados lê um resultado já calculado (o Worker recalcula a cada resposta salva).
- Para conferir: `https://concurso-estudo.leoruas.workers.dev/v1/public/quiz/batch?concurso=camara-2026&count=1` traz o cabeçalho `X-Catalog-Source: d1` e o `sourceVersion` igual ao `catalogVersion` de `data/questoes-publicas-index.json` no Pages.
- Mudança que depende do Worker (por exemplo, o teto do índice em `scripts/test-public-question-shards.mjs`): implantar o Worker antes de publicar o site.
- Mudança no formato do índice ou dos fragmentos em `scripts/public-question-shards.js` exige mudança no Worker na mesma rodada; a ordem das chaves do fragmento (`version`, `catalogVersion`, `shardId`, `questions`) é conferida na cópia. Detalhes e diagnóstico no `AGENTS.md` do `concurso-dados`, seção **Catálogo com versões fixas e resultados prontos**.

## Qual guia abrir

| Tarefa | Guia obrigatório |
| --- | --- |
| Blueprints legislativos, service blueprints, SVG e Mermaid | [01: Blueprints e diagramas](1%20-%20Planejamento/Guias%20de%20agentes/01-blueprints-e-diagramas.md) |
| Artigos, didática, siglas, EPUB, glossário, flashcards, revisões e estudo pelo chat | [02: Estudo e editorial](1%20-%20Planejamento/Guias%20de%20agentes/02-estudo-e-editorial.md) |
| Questões, simulados, resultados, editais, provas-espelho, dados privados e separação CGU/Câmara | [03: Dados, editais e questões](1%20-%20Planejamento/Guias%20de%20agentes/03-dados-editais-e-questoes.md) |
| Commit, CI, Pages, busca, scripts, mudanças multi-arquivo e publicação | [04: Publicação e validação](1%20-%20Planejamento/Guias%20de%20agentes/04-publicacao-e-validacao.md) |
| Arquitetura de questões e Meus Resultados, shards, casos compartilhados, definições, flashcards, simulação e pedido de lotes | [05: Arquitetura de questões e regras de lote](1%20-%20Planejamento/Guias%20de%20agentes/05-arquitetura-questoes-e-resultados.md) |
| Criar ou revisar questões C/E no estilo da banca (estrutura, tamanho, mecanismos de erro, matriz de dificuldade em nove eixos, comparação com os lotes e procedimento, a partir de cadernos reais lidos em 02/12/2026) | [Como a Cebraspe monta os itens: análise de provas reais](1%20-%20Planejamento/Como%20a%20Cebraspe%20monta%20os%20itens%20-%20analise%20de%20provas%20reais.md) |

**Gabaritos didáticos e correção de erros:** ao comentar qualquer questão, responder primeiro qual é a regra, quem está sujeito a ela, quando se aplica e qual efeito produz; depois explicar o erro do enunciado e comparar com a regra que ele confundiu. Expandir siglas e traduzir termos técnicos, dar ao menos um exemplo e um contraexemplo quando isso contribuir para a compreensão. Citar artigos e incisos como prova da explicação, e não como substitutos dela. Quando a questão comparar incisos, nomear expressamente o objeto de cada um (por exemplo: registro de nascimento/óbito versus gratuidade de habeas corpus/habeas data) e separar cabimento, gratuidade e requisitos processuais. Conferir se o artigo vinculado desenvolve o conceito efetivamente cobrado; corrigir a teoria na origem quando faltar, preservar o enunciado e as respostas históricas nos registros privados. Evitar explicações circulares como 'errado porque o inciso trata de outra hipótese' sem descrever a hipótese.

**Calibração contínua de questões:** aplicar também o guia 02, seção **Calibração permanente de questões Cebraspe**, antes de gerar novos lotes. Preservar variantes de contexto úteis, incluir questões que relacionem dois ou mais dispositivos, verificar questões oficiais por prova/cargo/gabarito e diferenciar questão recém-publicada de questão ainda não respondida. Avaliar relevância em cinco dimensões e verificar separadamente a elegibilidade de reprodução antes de incorporar itens oficiais, conforme o guia 02. A análise inicial de Direito Administrativo e a comparação com a prova da Câmara de edital 2025 estão registradas no relatório de 24/11/2026.

**Questões Cebraspe:** antes de criar ou revisar questões do site ou do chat, abrir obrigatoriamente o guia 02, seção **Fórmula de elaboração de questões contextualizadas Cebraspe**, além do guia 03 para banco, provas-espelho e registro. Abrir também [Como a Cebraspe monta os itens: análise de provas reais](1%20-%20Planejamento/Como%20a%20Cebraspe%20monta%20os%20itens%20-%20analise%20de%20provas%20reais.md), que registra como a banca estrutura comandos, casos e itens em cadernos reais e traz o procedimento de redação a seguir. Reproduzir o enunciado completo e a operação de julgamento quando a modalidade exigir aplicação; não converter casos em afirmações isoladas.

**Portão de validade da questão:** antes de aprovar um item, confira se o candidato consegue julgar apenas com o que aparece na tela e com a matéria do edital. Caso ausente, dado decisivo omitido, duas leituras plausíveis com gabaritos diferentes ou requisito apresentado como suficiente sem sê-lo bloqueiam o uso em simulado. Para casos compartilhados, a revisão inclui a tela real antes e depois de pular/retomar. Veja o checklist e a política para itens já respondidos no [guia 05](1%20-%20Planejamento/Guias%20de%20agentes/05-arquitetura-questoes-e-resultados.md).

**Portão de independência da teoria:** em simulados, avaliações e retestes que medem aplicação, comparar cada questão autoral com os exemplos resolvidos das seções vinculadas. O caso deve exigir uma decisão nova; mudar só nomes, números ou redação não basta. Se for possível acertar reconhecendo o exemplo, reescrever ou usar apenas na aprendizagem guiada, sem contar como evidência independente. Aplicar o checklist do guia 05.

**Questões abertas (discursivas e peças) da Câmara 2026:** ficam em `data/propostas-discursivas-camara.json` (2 questões de 20 linhas/15 pontos e 1 peça técnica de 50 linhas/30 pontos no edital; hoje 14 propostas autorais: `cam-dis-q01` a `q10`, `cam-dis-pt01` a `pt04`). Formato: quesitos numerados (2.1, 2.2…) com aspectos enumerados, no padrão dos espelhos oficiais da Cebraspe lidos em `2 - Provas/Camara-Cebraspe/` (`camara-2026-processo-legislativo-discursiva-padrao.pdf`, `pf-2025-comunicacao-discursiva-padrao.pdf`, `tce-mg-2026-comunicador-discursiva-padrao.pdf`); cada questão junta vários institutos do edital no mesmo texto. Validar com `node scripts/test-camara-discursivas.js`. Respostas e notas do usuário nunca entram aqui (cofre privado). Para as discursivas de auditoria da CGU, ver `1 - Planejamento/Como a Cebraspe monta as discursivas de auditoria - analise e treinos.md`.

**Correções de questões:** ao criar ou revisar questões, aplicar a seção **Correções didáticas no site e no chat** do guia 02. Explicar a regra, aplicá-la ao fato decisivo e localizar o fundamento na própria correção exibida.

## Arquitetura de questões, Meus Resultados e regras de lote

Detalhes em [05: Arquitetura de questões e regras editoriais de lote](1%20-%20Planejamento/Guias%20de%20agentes/05-arquitetura-questoes-e-resultados.md), de leitura obrigatória ao tocar `questoes.html`, `resultados.html`, `web/15*.js`, `web/13*.js`, o catálogo/shards, flashcards, casos compartilhados, definições ou lotes de questões. Invariantes que valem sempre:

- Catálogo público em shards versionados: `catalogVersion` igual no índice e nos fragmentos; nunca atualizar um artefato isolado. Validar com `node scripts/test-public-question-shards.mjs`. Teto do índice de análise: 5.000.000 bytes e 20.000 questões (o Worker copia o catálogo para o D1; ver **Como o Worker recebe o catálogo publicado**).
- Avanços locais/globais e log de saturação: projeções descontinuadas. Preservar sessões, ledger, contextos e registros históricos no cofre; não recriar os Markdown obsoletos.
- Resultados pessoais vêm só do endpoint autenticado `/v1/study/unified`; nunca de JSON público, Pages ou deste repositório.
- Itens oficiais com texto integral só na área autenticada; reservados à avaliação ficam fora do treino público.
- Separar aprendizagem, nota líquida Cebraspe e retenção; resposta assistida não é acerto independente.
- **Flashcards e progresso salvo:** nunca invalidar uma sessão por realocação editorial de cartão. Preserve avaliações já feitas, reconcilie apenas os pendentes elegíveis no recorte original e não apague ou sobrescreva o estado ilegível. O teste público `node scripts/test-flashcards.js` é obrigatório via preflight; veja o contrato detalhado no guia 05.
- Pedido de questões: lote em `data/lotes-questoes/`, `reviewStatus: "revisada-ia"`, teste lexical (estrito e `--grupos`), `check-lote-similarity.js`, preflight e publicação na mesma tarefa.

Tarefas podem exigir **vários guias**. Sempre abrir o guia 04 antes de uma alteração que afete o site, sua publicação ou os validadores. Para alterações em Orçamento Público, ler também `1 - Planejamento/Orcamento Publico - Arquitetura CGU e Camara.md` e os percursos editoriais específicos. Para privacidade, consultar `1 - Planejamento/Privacidade e sincronizacao de estudo.md`.


## Portas técnicas obrigatórias

- Ingestão de questões: usar `scripts/ingest-safe.js` e conferir `data/questoes-ledger.json` como ledger canônico; ler o guia 03.
- Busca: ler `1 - Planejamento/Governanca da busca.md` antes de mudar indexação, ranking, filtros ou scripts.
- Publicação: ler `1 - Planejamento/Contrato de publicacao GitHub Pages.md` e executar os controles do guia 04.
- Mudanças de vários arquivos: ler `1 - Planejamento/Contrato transacional de mudancas.md`, validar o conjunto e sua recuperação.
- **main vermelho**: se qualquer check obrigatório falhar, interromper integração/publicação, diagnosticar e corrigir antes de continuar. Nunca contornar o gate.

## Critério de conclusão

Conteúdo correto no repositório, testes aprovados e publicação confirmada são condições diferentes. Quando uma delas não puder ser verificada, declarar exatamente qual é a pendência, sem dizer que a entrega está concluída.

## Bibliotecas candidatas

- [MarkItDown](https://github.com/microsoft/markitdown): triagem de provas, editais e gabaritos em PDF. Conferir tabelas, fórmulas e OCR no original.
- [Pandoc](https://github.com/jgm/pandoc): exportar revisões em formato de leitura, preservando o Markdown como fonte.
- [DuckDB](https://github.com/duckdb/duckdb): consultar exportações em SQL. Analisar resultados pessoais somente no ambiente autorizado, nunca no repositório público ou no Pages.
- [RapidFuzz](https://github.com/rapidfuzz/RapidFuzz): triagem auxiliar de questões semelhantes; o agente confere os pares sinalizados sem substituir os validadores do projeto.
- [Base dos Dados](https://github.com/basedosdados/sdk/tree/master/python-package): apoio a exemplos de orçamento com dados públicos. Conferir fonte primária, metodologia e período antes de citar.

São referências não testadas neste projeto, não dependências nem autorização para instalar, publicar dados ou contornar o fluxo de validação.
