---
articleId: art-67c55e30982c4c0a
articleAliases: ["3 - Materias/Administracao Geral/03 - gestao de processos.md"]
title: "Gestão de processos"
type: "conceito"
status: "ativo"
created: 2026-09-10
updated: 2026-12-24
---

# Gestão de processos

Gestão de processos organiza e melhora conjuntos de atividades encadeadas que transformam entradas em entregas para clientes ou usuários. Para prova, é essencial separar **processo × projeto × função**, visão funcional × visão por processos, mapeamento × modelagem, situação atual × situação futura e indicador de processo × resultado final.

## Núcleo do conceito

Um **processo** é um conjunto de atividades relacionadas que transforma entradas em saídas e produz valor para um destinatário. Pode atravessar várias unidades organizacionais.

A gestão por processos procura observar o fluxo ponta a ponta, e não apenas o desempenho isolado de cada departamento.

> [!WARNING]
> **Processo ≠ departamento.** Um processo pode começar em uma área, atravessar outras e terminar em unidade diferente.

## Processo × projeto × operação

- **Processo**: sequência recorrente de atividades orientada a uma entrega.
- **Projeto**: esforço temporário para criar resultado único.
- **Operação**: funcionamento contínuo da organização, frequentemente composto por processos recorrentes.

Um projeto pode redesenhar um processo; depois da implantação, o novo fluxo passa a integrar a operação.

Ver [[3 - Materias/Administracao Geral/01 - gestao de projetos|Gestão de projetos]].

## Visão funcional × visão por processos

### Visão funcional

Organiza o trabalho prioritariamente por especialidades e unidades: financeiro, RH, compras, atendimento etc. Favorece especialização, mas pode criar silos e transferências de responsabilidade entre áreas.

### Visão por processos

Observa a cadeia de atividades do início ao fim, acompanhando a geração de valor independentemente das fronteiras departamentais.

> [!TIP]
> A gestão por processos não exige abolir departamentos. Ela muda o **objeto de gestão**, acompanhando o fluxo transversal além das estruturas funcionais.

## Tipos de processo

Uma classificação gerencial comum distingue:

- **finalísticos/primários**: entregam diretamente valor associado à missão da organização;
- **apoio/suporte**: sustentam os processos finalísticos, como infraestrutura, compras ou apoio administrativo;
- **gerenciais**: direcionam, monitoram e controlam a organização e seus processos.

As denominações podem variar entre autores e referenciais. Em questão com fonte explicitada, deve-se seguir a taxonomia indicada pelo enunciado.

## Mapeamento × modelagem

**Mapeamento** identifica e documenta como o processo funciona: atores, atividades, entradas, saídas, regras, gargalos e interfaces.

**Modelagem** representa o processo por meio de uma linguagem ou notação estruturada, permitindo análise e comunicação do fluxo. BPMN é uma notação amplamente utilizada, mas gestão de processos não é sinônimo de BPMN.

> [!WARNING]
> **BPM = disciplina de gestão; BPMN = notação de modelagem.** Trocar uma pela outra é um distrator clássico.

<!-- concurso:anpd-2026 -->
### BPMN: os elementos que a banca cobra

O edital da Agência Nacional de Proteção de Dados (ANPD) cobra, em Gestão pública, o subitem 3.2 (gestão por processos, BPMN, Lean, mineração de processos e automação). A notação **BPMN** (do inglês *Business Process Model and Notation*, hoje na versão 2.0) padroniza a modelagem, facilita a comunicação entre áreas e faz a **ponte entre o desenho do processo e sua implementação em sistemas**. Ela não tem um tipo único de diagrama nem apenas quatro elementos.

| Elemento | Forma | Função | Exemplo no processo de petição de titular |
| --- | --- | --- | --- |
| **Evento** | **Círculo** (borda fina = início; dupla = intermediário; grossa = fim) | Algo que **acontece** e inicia, interrompe ou encerra o fluxo | "Petição recebida"; "prazo de 15 dias vencido"; "resposta enviada" |
| **Atividade** | **Retângulo de cantos arredondados** | Trabalho realizado: **tarefa** (não se decompõe) ou **subprocesso** (pode ser detalhado em outro diagrama) | "Analisar admissibilidade"; subprocesso "aprovar exceção" |
| **Gateway** | **Losango** | Ponto de **divisão ou junção** do fluxo | Ver tipos abaixo |
| **Fluxo de sequência** | Seta contínua | Ordem das atividades dentro de um mesmo participante | |
| **Fluxo de mensagem** | Seta tracejada | Comunicação **entre participantes** diferentes | Ofício da agência à empresa |
| **Piscina e raias** (*pool* e *lanes*) | Faixas | Participante (piscina) e papéis ou áreas dentro dele (raias) | Piscina "Agência", raias "Protocolo", "Fiscalização" |
| **Objeto de dados** e **armazenamento de dados** | Folha com canto dobrado; **cilindro** | Informação usada ou produzida; base onde os dados persistem | Formulário de petição; base de petições |

**Gateways:**

- **Exclusivo** (XOR): na divisão, segue **um único** caminho, conforme a condição ("admissível?" → sim ou não).
- **Paralelo** (AND): na divisão, dispara **todos** os caminhos ao mesmo tempo; na **convergência**, **sincroniza**: espera **todos** os fluxos chegarem antes de seguir (por exemplo, todas as anexações concluídas antes da análise).
- **Inclusivo** (OR): segue um ou mais caminhos, conforme as condições verdadeiras.
- **Baseado em eventos:** o caminho depende do **evento** que ocorrer primeiro (resposta da empresa ou fim do prazo); na variante paralela, inicia fluxos que dependem de eventos.

**Tipos de diagrama:** **processo** (orquestração de um participante), **colaboração** (dois ou mais participantes trocando mensagens), **coreografia** (formaliza **como os participantes coordenam suas interações**, sem detalhar o trabalho interno de cada um) e **conversação**.

<!-- /concurso -->

## AS-IS × TO-BE

- **AS-IS**: representação da situação atual do processo.
- **TO-BE**: desenho da situação futura desejada após análise e melhoria.

O erro comum é desenhar diretamente o TO-BE sem compreender restrições, causas e funcionamento atual. Entretanto, mapear o AS-IS não é finalidade em si: ele deve subsidiar análise e decisão.

## Ciclo de melhoria de processos

Uma sequência didática útil é:

```text
identificar/priorizar processo
→ compreender e mapear AS-IS
→ medir desempenho
→ analisar causas e gargalos
→ desenhar TO-BE
→ implementar
→ monitorar e melhorar continuamente
```

Essa é uma heurística de gestão, não um rito legal universal.

## Gargalo e capacidade

**Gargalo** é etapa cuja capacidade ou desempenho limita o fluxo global do processo. Melhorar uma atividade que não é restritiva pode gerar pouco efeito no desempenho ponta a ponta.

Por isso, eficiência local não garante eficiência sistêmica.

## Indicadores de processo

Indicadores podem acompanhar diferentes dimensões, como:

- tempo de ciclo;
- fila/espera;
- custo;
- produtividade;
- taxa de erro/retrabalho;
- qualidade;
- nível de serviço;
- satisfação do usuário.

> [!WARNING]
> Reduzir tempo ou custo não significa automaticamente aumentar efetividade. Uma melhoria precisa ser avaliada também quanto à entrega e ao resultado esperado.

## BPM e melhoria contínua

**BPM — Business Process Management** é uma abordagem disciplinada para identificar, desenhar, executar, documentar, medir, monitorar e melhorar processos.

Ela pode utilizar diferentes técnicas e ferramentas. Automação é uma possibilidade, não a definição de BPM.

**Automatizar processo ruim pode apenas tornar o erro mais rápido.** Antes de automatizar, é preciso avaliar necessidade, regras, desperdícios e desenho do fluxo.

<!-- concurso:anpd-2026 -->
## Mineração de processos, automação e redesenho digital

O edital da ANPD cobra também a mineração de processos e a automação (subitem 3.2), as **ferramentas modernas de gerenciamento de processos no governo digital** (3.3) e a **digitalização, redesenho e automação de processos de trabalho** (6.4). A pergunta que organiza o tema: **o que muda no processo, e com que ferramenta?**

### Três graus de mudança

| Grau | O que é | Exemplo |
| --- | --- | --- |
| **Digitalizar** | Fazer o mesmo processo em meio eletrônico | Petição em papel passa a ser recebida por formulário eletrônico |
| **Automatizar** | Fazer o sistema executar etapas antes feitas por pessoas | Admissibilidade formal (prazos, campos obrigatórios) verificada automaticamente |
| **Redesenhar** | Mudar o próprio fluxo: eliminar etapas, reordenar, integrar | Petições agrupadas por empresa, com um único contato por empresa |

O redesenho pode ser **incremental** (melhoria contínua, *kaizen*: simplificar, automatizar e reorganizar aos poucos, aplicável inclusive em contextos de baixa padronização) ou **radical** (**reengenharia**: repensar o processo desde a base em busca de melhoria drástica). Automatizar sem redesenhar preserva os defeitos do processo (ver "Automatizar processo ruim", acima).

### Mineração de processos

**Mineração de processos** (em inglês, *process mining*) é a técnica que **reconstrói o processo real** a partir dos **registros de eventos** (*logs*) dos sistemas. Cada registro precisa de, no mínimo, um **identificador do caso** (o número da petição), a **atividade** executada e o **momento** em que ocorreu. Com isso, faz-se:

- **descoberta:** desenhar automaticamente o fluxo como ele de fato acontece, com variações e retrabalhos;
- **verificação de conformidade:** comparar o fluxo real com o modelo previsto (o TO-BE ou a norma) e achar desvios;
- **aprimoramento:** medir tempos, filas e gargalos sobre o fluxo real.

A vantagem sobre o mapeamento por entrevistas é mostrar o processo **real**, e não o **presumido**. O limite: só enxerga o que deixa rastro nos sistemas, e a qualidade do resultado depende da qualidade dos dados.

### Automação robótica de processos e outras ferramentas

**Automação robótica de processos** (em inglês, *robotic process automation*, RPA) usa **robôs de software** que **imitam ações humanas** na interface dos sistemas (clicar, copiar, colar, preencher) para executar tarefas **repetitivas, baseadas em regras e com dados estruturados**. É rápida de implantar e não exige mudar os sistemas, mas é **frágil** (quebra quando a tela muda) e **não decide** casos que exigem julgamento. Exemplo: robô que coleta diariamente dados de vários sistemas e monta a planilha de acompanhamento, com ganho de eficiência e precisão.

| Ferramenta | Para quê | Atenção |
| --- | --- | --- |
| **Sistema de gestão de processos e de fluxo de trabalho** (*workflow*; em inglês, *business process management system*, BPMS) | Executar o processo modelado, distribuindo tarefas e controlando prazos | O modelo em BPMN pode ser executado diretamente |
| **Integração por interfaces de programação** | Sistemas trocam dados diretamente | Mais robusta que o RPA quando possível |
| **Plataformas de baixo código** (*low-code*) e de automação de fluxos | Usuários de negócio criam automações simples | Fluxos podem ser disparados por **evento** (automatizado), executados em **horário programado** para tarefas recorrentes (agendado) ou acionados pelo usuário (instantâneo); exigem governança para não virar "automação paralela" |
| **Assistentes virtuais** (*chatbots*) | Responder perguntas frequentes | Respostas validadas e caminho para atendimento humano |
| **Painéis e inteligência de negócios** | Monitorar indicadores de processo | Ver [[3 - Materias/Administracao Geral/02 - planejamento estrategico|Planejamento estratégico]] |
| **Inteligência artificial** | Classificar, extrair informação de textos, sugerir respostas | Supervisão humana e proteção de dados; ver [[3 - Materias/Administracao Geral/10 - ia generativa no trabalho publico e protecao de dados|IA generativa no trabalho do setor público]] |

### O que a lei do governo digital exige

A Lei do Governo Digital (Lei nº 14.129/2021) põe entre seus princípios "o uso da tecnologia para otimizar processos de trabalho da administração pública" (art. 3º, VIII) e determina:

- uso de **soluções digitais** para a gestão das políticas finalísticas e administrativas e para o trâmite de **processos administrativos eletrônicos** (art. 5º);
- nos processos eletrônicos, atos processuais **em meio eletrônico**, salvo pedido do usuário, inviabilidade, indisponibilidade ou risco de dano relevante à celeridade (art. 6º);
- validade de documentos e atos digitais com **assinatura eletrônica**, com níveis de segurança adequados ao risco (art. 7º); documentos **nato-digitais** assinados eletronicamente são **originais** (art. 11);
- eliminação de exigências desnecessárias e da replicação de registros, inclusive por **interoperabilidade** (art. 24, IV e V).

A governança pública federal tem entre suas diretrizes "promover a simplificação administrativa, a modernização da gestão pública e a integração dos serviços públicos, especialmente aqueles prestados por meio eletrônico" (Decreto nº 9.203/2017, art. 4º, II).

**Limite de proteção de dados.** Se a automação **decide** sobre pessoas (deferir ou indeferir um pedido, classificar risco de um cidadão) unicamente por tratamento automatizado de dados pessoais, e a decisão afeta os interesses do titular, ele pode pedir **revisão**, e o controlador deve informar, quando solicitado, os **critérios e procedimentos** da decisão, observados os segredos comercial e industrial (Lei Geral de Proteção de Dados Pessoais, LGPD, Lei nº 13.709/2018, art. 20, caput e § 1º).

<!-- fonte-doutrinaria: Object Management Group, Business Process Model and Notation (BPMN) 2.0, jan. 2011; Wil van der Aalst, Process Mining: Data Science in Action, 2ª ed., Springer, 2016; automação robótica de processos: IEEE 2755-2017 (guia de termos de automação inteligente de processos). Os tipos de fluxo das plataformas seguem a documentação técnica corrente, sem citação literal. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

<!-- /concurso -->

## Lean, Kanban e ferramentas de melhoria

Ferramentas como Lean, Kanban, PDCA, análise de causa e outras podem apoiar gestão de processos, mas não devem ser tratadas como sinônimos de BPM.

- **Lean** enfatiza geração de valor e eliminação de desperdícios;
- **Kanban** pode tornar fluxo e trabalho em andamento visíveis e apoiar gestão do fluxo;
- **PDCA** estrutura melhoria contínua em planejar, executar, verificar e agir corretivamente.

Ver [[3 - Materias/Administracao Geral/05 - gestao da qualidade|Gestão da qualidade]].

<!-- concurso:anpd-2026 -->
## Cadeia de valor: de Porter ao setor público

**Cadeia de valor** é a representação das atividades de uma organização decompostas para mostrar **onde se gera custo e onde se gera valor**. Na formulação de Michael Porter, ela serve à estratégia competitiva: entender os custos de cada atividade e as fontes de **diferenciação**.

| Atividades **primárias** (criam e entregam o produto ao cliente) | Atividades **de apoio** (sustentam as primárias e umas às outras) |
| --- | --- |
| Logística de entrada | Infraestrutura da empresa (direção, planejamento, finanças, jurídico) |
| Operações | Gestão de recursos humanos |
| Logística de saída | Desenvolvimento de tecnologia |
| **Marketing e vendas** | Aquisição (compras) |
| Serviço (pós-venda) | |

**Armadilha:** marketing e vendas são atividades **primárias**, não de apoio. O critério não é "o que não é fábrica é apoio", e sim "a atividade participa diretamente de levar o produto ao cliente?".

**No setor público**, a cadeia de valor representa, em visão estratégica e integrada, os **macroprocessos finalísticos** (que entregam os resultados da missão à sociedade), **de gestão** e **de suporte**, ligados aos produtos e resultados que geram. Ela evidencia o **valor público entregue** e o **modelo de atuação organizado por processos**, e é a ponte entre a estratégia e a gestão por processos: de cada macroprocesso se desdobram processos, subprocessos e atividades. Cadeia de valor **não é organograma**: o organograma mostra quem manda em quem; a cadeia mostra como o valor é produzido, atravessando as unidades. Exemplo na agência: fiscalizar e sancionar, regulamentar e orientar são macroprocessos finalísticos; gestão estratégica é de gestão; contratações e tecnologia são de suporte.

## Processos de suporte: a quem apoiam

A definição usual ("processos de suporte sustentam os finalísticos") é correta como regra geral, mas **não é exclusiva**. Processos de suporte apoiam também os **processos gerenciais** e **outros processos de suporte**: a área de tecnologia mantém o sistema da fiscalização (finalístico), o painel de indicadores da diretoria (gerencial) e o sistema de folha de pagamento (suporte). Item que diz que eles existem **estritamente** ou **apenas** para apoiar os primários erra pelo advérbio.

## Papéis na gestão por processos: dono do processo, analista e escritório

| Papel | Responde por | Limite |
| --- | --- | --- |
| **Dono do processo** | Desempenho e melhoria do **próprio processo**, de ponta a ponta, articulando as áreas por onde ele passa, mesmo as que não chefia | Não lidera a melhoria de processos de **outros donos**; a coordenação entre processos é da governança de processos |
| **Analista de processos** | Levantar, modelar, analisar e propor melhorias com **visão transversal** do fluxo e da geração de valor | Não decide sozinho o redesenho |
| **Escritório de processos** | Metodologia, padrões de modelagem, apoio aos donos, portfólio de melhorias e coordenação entre processos | Não substitui os donos |

**Analista de processos × organização e métodos (O&M).** A organização e métodos clássica volta-se à **estrutura**: organogramas, rotinas, formulários e manuais de cada unidade, numa visão **funcional**. O analista de processos olha o **fluxo de ponta a ponta** que atravessa as unidades e o valor entregue ao destinatário. Os papéis são vizinhos, mas não iguais: item que os iguala troca o objeto de análise.

## Padronização: na coleta e no processo

**Padronizar a coleta de informações** no levantamento de processos (mesmos nomes para atividades, mesmas unidades de medida, mesmo formato de registro e de notação) evita informações **divergentes** e **convenções diferentes** entre quem levanta dados, e permite comparar e consolidar o que várias pessoas coletaram. É a mesma lógica da qualidade de dados: sem padrão, dois levantamentos do mesmo processo não se somam.

**Padronizar o processo** reduz a variação, o retrabalho e as dúvidas sobre como fazer; por isso **reduz custos**, **aumenta a produtividade** e torna os desvios mais fáceis de **identificar e corrigir**. Padronizar não congela o processo: o padrão é a base do próximo ciclo de melhoria (no PDCA, a melhoria bem-sucedida é padronizada na etapa agir, e o padrão vigente é o ponto de partida do ciclo seguinte).

## Kanban: o limite de trabalho em andamento

O **Kanban** torna o fluxo visível em um quadro com colunas (por exemplo, a fazer, em análise, em revisão, concluído) e **limita o trabalho em andamento** (em inglês, *work in progress*, WIP) **em cada etapa**. O limite fixa **quantos itens podem estar ao mesmo tempo numa coluna**: quando a coluna "em análise" tem limite 3 e já tem 3 processos, ninguém puxa um quarto até que um saia. Uma nova tarefa entra **quando há vaga na etapa**, e não quando tudo terminou. O objetivo é reduzir filas, multitarefa e tempo de atravessamento, e expor gargalos. O Kanban busca **mudança evolutiva e incremental** a partir do processo atual, sem grandes rupturas.

**Contraexemplo:** "com limite de WIP, é preciso concluir todas as tarefas em andamento antes de iniciar qualquer nova" transforma um limite de quantidade por etapa numa proibição geral de começar trabalho.

<!-- fonte-doutrinaria: cadeia de valor: Michael E. Porter, Competitive Advantage, Free Press, 1985, cap. 2; papéis da gestão por processos: ABPMP, BPM CBOK, versão 3.0, 2013; Kanban e limite de trabalho em andamento por etapa: David J. Anderson, Kanban: Successful Evolutionary Change for Your Technology Business, Blue Hole Press, 2010; organização e métodos conforme a doutrina brasileira de administração. Sem citação literal. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Como a Cebraspe pode cobrar.** Superior Tribunal Militar (STM) 2025, caderno 072_STM_002_01, itens 71 (marketing e vendas classificados como apoio) e 72 (a cadeia de valor decompõe atividades para entender custos e diferenciação), e 072_STM_001_01, item 67 (padrões de coleta); Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, 040_FUNPRESPEXE_009_01, itens 103 (dono do processo liderando melhorias em processos alheios) e 104 (cadeia de valor no setor público); Agência Nacional de Mineração (ANM) 2024, 038_ANM_001_01, item 105 (processos de suporte "estritamente" voltados aos primários); Conselho Nacional do Ministério Público (CNMP) 2023, 814_CNMP_007_01, item 61 (efeitos da padronização); Justiça Eleitoral (concurso unificado) 2024, 988_CPNUJE_019_01, item 57 (analista de processos igualado ao de O&M); Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_009_01, item 55 (limite de WIP).

<!-- /concurso -->

## Como a banca cobra

FGV e Cebraspe costumam explorar:

- processo × projeto;
- processo × estrutura funcional;
- BPM × BPMN;
- AS-IS × TO-BE;
- processo finalístico × apoio;
- visão departamental × fluxo ponta a ponta;
- automação tratada como sinônimo de melhoria;
- eficiência de uma etapa confundida com desempenho global;
- indicador de atividade confundido com resultado para usuário.

<!-- concurso:anpd-2026 -->
### Como a Cebraspe pode cobrar (recorte ANPD)

Questões reais com gabarito definitivo (status conferido ou validado), do corpus de referência da preparação ANPD; enunciados não reproduzidos.

- **BPMN.** Tribunal de Contas da União (TCU) 2025, caderno 108_TCUTEFC_001_01, itens 57 (não há tipo único de diagrama nem só quatro elementos) e 58 (círculo é evento, retângulo arredondado é atividade, losango é gateway); TCU 2026, 142_TCUAUFC_CB1_01, item 58 (ponte entre desenho e implementação em sistemas); Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_009_01, item 65 (padroniza e facilita a comunicação); Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, 040_FUNPRESPEXE_009_01, item 105 (coreografia); Coordenação de Aperfeiçoamento de Pessoal de Nível Superior (CAPES) 2024, 947_CAPES_005_01, itens 68 (gateway paralelo na convergência sincroniza) e 69 (gateway baseado em eventos paralelo); Ministério do Planejamento e Orçamento (MPO) 2024, 958_MPO_ANALISTA_003_01, item 77 (cilindro é armazenamento de dados); TCE-AC 2024, 993_TCE_AC_008_01, itens 75 a 78 (leitura de um diagrama: o gateway paralelo de convergência só deixa seguir quando todos os fluxos chegam, de modo que as anexações terminam antes da análise; nem toda divisão do diagrama implica execução paralela; e a aprovação de exceções, por ser subprocesso, pode ser detalhada em outro diagrama).
- **Ciclo BPM, AS-IS e TO-BE.** Agência Nacional de Mineração (ANM) 2024, 038_ANM_025_01, item 113 (BPM exige avaliação e melhoria contínuas); FUNPRESP-EXE 2025, 040_FUNPRESPEXE_009_01, itens 103 (dono do processo responde pelo próprio processo) e 106 (definições de AS-IS e TO-BE invertidas no item); Instituto Nacional da Propriedade Industrial (INPI) 2024, 930_INPI_001_01, itens 67 (análise de disfunções segue a modelagem do atual) e 68 (cadeia de valor e modelagem do atual); Superior Tribunal Militar (STM) 2025, 072_STM_001_01, itens 65 (análise reflete o processo real, não o presumido) e 67 (padrões de coleta).
- **Tipos de processo e cadeia de valor.** ANM 2024, 038_ANM_001_01, itens 104 (processo transversal, de ponta a ponta, que agrega valor ao cliente é primário) e 105 (processos de suporte não existem só para apoiar os primários; apoiam também os gerenciais e outros); STM 2025, 072_STM_001_01, item 64 (processos gerenciais não agregam valor direto ao cliente, mas são essenciais à eficiência e à eficácia); STM 2025, 072_STM_002_01, itens 71 (na cadeia de valor de Porter, marketing e vendas são atividades primárias, não de apoio) e 72 (a cadeia decompõe as atividades para entender custos e diferenciação); MPO 2024, 958_MPO_ANALISTA_003_01, itens 79 (visão corporativa que permeia a organização caracteriza processos gerenciais, não finalísticos) e 80 (cadeia de valor integrada representa macroprocessos e processos sob visão estratégica); Justiça Eleitoral (concurso unificado) 2024, 988_CPNUJE_019_01, itens 57 (o analista de processos tem visão transversal, diferente do analista de organização e métodos, voltado à estrutura), 58 (medir, monitorar e controlar o negócio é próprio de processos gerenciais, não de suporte), 59 (processo de negócio transforma entradas em produtos ou serviços com valor para o cliente) e 60 (processo primário é finalístico e forma a percepção de valor do cliente).
- **Mapeamento e indicadores.** Tribunal Regional do Trabalho da 10ª Região (TRT-10) 2024, 050_TRT10_014_01, item 59 (mapear exige descrições precisas para entender e otimizar o fluxo); STM 2025, 072_STM_002_01, item 73 (o mapeamento evidencia gargalos e oportunidades de melhoria); STM 2025, 072_STM_001_01, item 63 (indicadores de processo preestabelecidos mostram a situação atual do fluxo); MPO 2024, 958_MPO_ANALISTA_003_01, item 78 (indicadores de processo alinhados à cadeia de valor e às necessidades dos clientes); INPI 2024, 930_INPI_001_01, item 60 (o fluxograma documenta o processo e apoia propostas de melhoria); Conselho Nacional do Ministério Público (CNMP) 2023, 814_CNMP_007_01, item 61 (padronizar reduz custos, aumenta a produtividade e agiliza a solução de problemas).
- **Melhoria, reengenharia e Kanban.** TRT-10 2024, 050_TRT10_014_01, item 65 (reengenharia busca melhoria radical); STM 2025, 072_STM_002_01, item 74 (melhoria contínua simplifica, automatiza e reorganiza); MPO 2024, 958_MPO_ANALISTA_002_01, item 89 (*kaizen* em contextos de baixa padronização); TCE-AC 2024, 993_TCE_AC_009_01, itens 54 (Kanban busca mudanças evolutivas e incrementais, não grandes rupturas) e 55 (limitar o trabalho em andamento não obriga concluir todas as tarefas antes de iniciar qualquer nova).
- **PDCA (planejar, executar, verificar e agir).** ANM 2024, 038_ANM_023_01, itens 68 (falha na execução não obriga reiniciar o ciclo; cabem ações corretivas) e 69 (o PDCA é ferramenta de melhoria contínua); TCU 2025, 108_TCUTEFC_001_01, item 55, e Tribunal de Contas do Estado do Rio Grande do Norte (TCE-RN) 2026, 165_TCERN_006_01, item 76 (as etapas são planejar, executar, verificar e agir; sequências com outros nomes, como projetar, dirigir, controlar e avaliar, estão erradas); CNMP 2023, 814_CNMP_007_01, item 62 (a verificação compara o resultado com o planejado e avalia o método); Tribunal de Contas do Distrito Federal (TCDF) 2023, 896_TCDF_CE1_01, item 42 (definir os procedimentos técnicos para atingir as metas é planejamento, não execução); MPO 2024, 958_MPO_ANALISTA_002_01, item 86 (Pareto, histograma e gráfico de controle servem à análise e à verificação, não à fase de execução), e 958_MPO_ANALISTA_003_01, item 63 (ajustes finais e monitoramento contínuo não são exemplos da execução); TCE-AC 2024, 993_TCE_AC_014_01, item 69 (o PDCA é de melhoria contínua, não de ideação de novos serviços).
- **Automação e transformação digital.** TCE-AC 2024, 993_TCE_AC_009_01, itens 119 (assistentes virtuais) e 120 (automação da coleta de dados melhora eficiência e precisão); Secretaria de Estado do Planejamento, Gestão e Patrimônio de Alagoas (SEPLAG-AL) 2026, 188_SEPLAGAL_002_01, item 61 (fluxo agendado × fluxo disparado por evento); TRT-10 2024, 050_TRT10_014_01, item 60 (fomentar inovação e tecnologia nos processos); ANM 2024, 038_ANM_001_01, item 114 (sistemas integrados de gestão não reduziram a eficiência); Fundação de Amparo à Pesquisa do Estado de Alagoas (FAPEAL) 2026, 219_FAPEAL_001_01, item 110 (substituição de procedimentos em papel por plataformas digitais como destruição criativa).
- **Múltipla escolha (alternativas A a E, separada do Certo/Errado):** Companhia de Água e Esgotos da Paraíba (CAGEPA) 2024, 992_CAGEPA_001_01, item 37 (etapa de planejamento no ciclo de gerenciamento de processos).

<!-- /concurso -->

## Relações com outros temas

- [[3 - Materias/Administracao Geral/01 - gestao de projetos|Gestão de projetos]]: projetos podem implantar mudanças em processos.
- [[3 - Materias/Administracao Geral/02 - planejamento estrategico|Planejamento estratégico]]: processos devem sustentar objetivos organizacionais.
- [[3 - Materias/Administracao Geral/05 - gestao da qualidade|Gestão da qualidade]]: PDCA e ferramentas de melhoria.
- [[3 - Materias/Administracao Publica/02 - governanca publica|Governança pública]]: governança direciona e monitora; gestão executa e melhora processos.

## Tensões e pegadinhas

**Mapear ≠ melhorar.** O mapa é instrumento para análise.

**Automatizar ≠ transformar.** Tecnologia não elimina etapa desnecessária por si só.

**Processo transversal ≠ ausência de responsabilidade.** Deve haver responsáveis e mecanismos de governança, mesmo quando várias áreas participam.

**Padronização ≠ rigidez absoluta.** Processos podem prever exceções e adaptação controlada.

## Exemplos comentados

**“Conceder aposentadoria ao servidor”** pode ser tratado como processo recorrente; **“implantar um novo sistema de aposentadorias”** é projeto temporário.

**“BPMN é uma metodologia completa de gestão de processos.”** Errado. É uma notação de modelagem.

**“O setor de protocolo reduziu seu tempo em 50%, mas o tempo total do serviço não mudou.”** Isso ilustra melhoria local sem melhoria sistêmica; o gargalo provavelmente está em outra etapa.

## Heurísticas

- **Processo = fluxo recorrente; projeto = mudança temporária.**
- **BPM gerencia; BPMN desenha.**
- **AS-IS = hoje; TO-BE = futuro.**
- **Finalístico entrega missão; apoio sustenta; gerencial direciona/controla.**
- Procure o **gargalo do fluxo**, não apenas a etapa mais visível.

## Fontes

- Literatura consolidada de Business Process Management e Administração Geral.
- O conteúdo foi calibrado para as fronteiras conceituais recorrentes em provas de FGV e Cebraspe, sem vincular a nota a uma notação ou metodologia única.

<!-- concurso:anpd-2026 -->
- [Lei nº 14.129/2021](https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14129.htm): arts. 3º, VIII; 5º; 6º; 7º; 11; 24, IV e V.
- [Decreto nº 9.203/2017](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2017/Decreto/D9203.htm): art. 4º, II.
- [Lei nº 13.709/2018 (LGPD)](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): art. 20, caput e § 1º.
- BPMN 2.0, mineração de processos e RPA: doutrina e documentação técnica, sem citação literal.
- Cadeia de valor (Porter e setor público), papéis da gestão por processos, organização e métodos e Kanban: doutrina, sem citação literal.

- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo (status conferido ou validado).
<!-- /concurso -->
