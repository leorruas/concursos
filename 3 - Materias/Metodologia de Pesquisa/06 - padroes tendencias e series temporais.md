---
articleId: art-62ad8d9600937bac
articleAliases: ["3 - Materias/Metodologia de Pesquisa/06 - padroes tendencias e series temporais.md"]
title: "Identificação de padrões e tendências: séries temporais, mineração de dados e anomalias"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
aliases:
  - "Padrões e tendências"
  - "Séries temporais"
  - "Análise exploratória e mineração de dados"
---

# Identificação de padrões e tendências: séries temporais, mineração de dados e anomalias

## Problema de partida

O painel de reclamações de titulares da Agência Nacional de Proteção de Dados (ANPD) mostra que, em novembro, as reclamações contra varejo on-line saltaram 40% em relação a outubro. A imprensa pergunta se "as empresas pioraram". Antes de responder, a área de inteligência precisa separar quatro coisas: **é tendência (movimento de longo prazo), é sazonalidade (repete todo novembro), é um choque isolado (um incidente grande) ou é ruído?** Identificar padrões e tendências é exatamente essa separação, feita com método.

**O que o edital da ANPD cobra:** em Metodologia de pesquisa, o subitem 4.3 (identificação de padrões e tendências). A visualização desses padrões está em [[3 - Materias/Informatica/27 - histograma barras e linhas distincao dos eixos e aplicacoes|Histograma, barras e linhas]]; o aprendizado de máquina supervisionado e não supervisionado, em [[3 - Materias/Informatica/19 - aprendizagem supervisionada e nao supervisionada algoritmos e metricas|Aprendizagem supervisionada e não supervisionada]].

## 1. Quatro perguntas analíticas

A literatura de análise de dados organiza as perguntas em quatro níveis. A banca troca as definições:

| Tipo de análise | Pergunta | Exemplo na ANPD |
| --- | --- | --- |
| **Descritiva** | O que aconteceu? | Número de reclamações por mês e setor |
| **Diagnóstica** | Por que aconteceu? | O salto de novembro coincide com promoções sazonais e com um incidente em uma grande empresa |
| **Preditiva** | O que provavelmente vai acontecer? | Projeção de reclamações para o próximo trimestre |
| **Prescritiva** | O que devemos fazer? | Qual alocação de fiscais minimiza o dano esperado |

**Fronteira cobrada:** prever é **preditiva**; recomendar a ação é **prescritiva**. Ferramentas de inteligência de negócios (*business intelligence*, BI) concentram-se tradicionalmente no que **aconteceu** (descritiva); a análise de negócios (*business analytics*) avança para previsão e recomendação.

## 2. Análise exploratória de dados

**Análise exploratória de dados (AED)** é o primeiro contato sistemático com os dados: resumos, gráficos, verificação de qualidade. Serve para **identificar padrões, anomalias e problemas** nas fontes (campos vazios, códigos inconsistentes, duplicidades) e para **formular hipóteses**, antes de qualquer modelo. No processo padrão de mineração de dados entre setores (*Cross-Industry Standard Process for Data Mining*, CRISP-DM), ela pertence à fase de **entendimento dos dados**, não à preparação nem à modelagem.

Ferramentas úteis para padrões:

- **Distribuições e diagramas de caixa:** valores típicos e atípicos (ver [[3 - Materias/Metodologia de Pesquisa/04 - estatistica descritiva e inferencia|Estatística descritiva e inferência]]).
- **Gráfico de dispersão:** relação entre duas variáveis.
- **Diagrama de Pareto:** barras ordenadas da maior para a menor frequência com linha acumulada. Mostra que, em geral, **poucas causas ("vitais") respondem pela maior parte** dos problemas, e muitas causas ("triviais") pela menor parte. Uso: priorizar as categorias de reclamação que concentram a maior parte do volume.
- **Folha de verificação:** registro padronizado de ocorrências, que facilita detectar variações e anomalias no processo.

## 3. Séries temporais

**Série temporal** é uma sequência de observações da mesma variável ao longo do tempo, em intervalos regulares (reclamações mensais, incidentes semanais). Sua análise começa pela **decomposição** em componentes:

| Componente | O que é | Exemplo |
| --- | --- | --- |
| **Tendência** | Movimento de longo prazo (crescimento, queda) | Aumento contínuo de reclamações com a popularização do canal |
| **Sazonalidade** | Padrão que se repete em período fixo e conhecido (ano, semana) | Pico todo novembro, com promoções do varejo |
| **Ciclo** | Oscilações de duração irregular, mais longas que a sazonalidade | Fases da economia que afetam o comércio eletrônico |
| **Componente irregular (ruído)** | Variação aleatória restante | Flutuações sem causa identificável |

**Ferramentas básicas:**

- **Média móvel:** média de uma janela que "desliza" no tempo (por exemplo, 12 meses). Suaviza ruído e, com janela igual ao período sazonal, atenua fortemente a sazonalidade (picos e vales se compensam dentro da janela), revelando a tendência.
- **Comparação com o mesmo período do ano anterior:** compara novembro com novembro, neutralizando a sazonalidade anual.
- **Dessazonalização:** retirar o componente sazonal estimado para comparar meses consecutivos.
- **Quebra estrutural (ponto de mudança):** mudança abrupta e persistente no nível ou na tendência (por exemplo, após a entrada em vigor de uma norma ou a mudança de um formulário).

**Caso de partida resolvido em etapas:**

1. Novembro de 2026 teve 40% a mais que outubro de 2026. Leitura ingênua: piora.
2. Comparado com novembro de 2025, o aumento é de 8%. Grande parte do salto mês a mês era **sazonal**.
3. A média móvel de 12 meses vem crescendo cerca de 6% ao ano: há **tendência** de alta, compatível com o aumento de uso do canal.
4. Retirando as reclamações ligadas a um único incidente de grande porte em novembro, o crescimento anual cai para 5%: o resto do salto era **choque isolado**.
5. Conclusão defensável: não há evidência de piora generalizada das práticas; há tendência de alta de reclamações e um evento pontual a investigar.

**Cuidado com regressão entre séries com tendência.** Duas séries que crescem no tempo (reclamações e vendas on-line, por exemplo) tendem a apresentar correlação alta mesmo sem relação causal: é a **regressão espúria**. Séries com tendência estocástica precisam de tratamento específico (diferenciação, por exemplo). Quando uma **combinação linear** de duas séries não estacionárias é **estacionária**, diz-se que elas são **cointegradas**: guardam relação de equilíbrio de longo prazo. **Estacionária** é a série cujas propriedades estatísticas (média, variância e a covariância entre observações separadas por um mesmo intervalo) não mudam com o tempo; uma série com tendência não é estacionária.

**Previsão (projeção).** Modelos de séries temporais projetam valores futuros a partir do padrão passado. Toda projeção supõe que **o padrão continuará**; mudanças de regra, de tecnologia ou de comportamento quebram essa suposição. Por isso projeção não é prospecção de futuros alternativos (ver [[3 - Materias/Metodologia de Pesquisa/07 - cenarios prospeccao e estudos de futuro|Cenários, prospecção e estudos de futuro]]).

## 4. Mineração de dados: padrões em grandes bases

**Mineração de dados** (parte do processo de descoberta de conhecimento em bases de dados, em inglês *knowledge discovery in databases*, KDD) é a aplicação de algoritmos para **descobrir padrões e informação útil** em grandes volumes de dados. Tarefas principais:

| Tarefa | O que faz | Tipo de aprendizado | Exemplo |
| --- | --- | --- | --- |
| **Classificação** | Prever uma **categoria** | Supervisionado (há rótulos conhecidos) | Prever se uma comunicação de incidente é de alto risco |
| **Estimação (regressão)** | Prever um **valor numérico**; análoga à classificação, mas com alvo numérico | Supervisionado | Prever o número de titulares afetados |
| **Agrupamento (clusterização)** | Formar grupos de modo que os objetos de um mesmo grupo sejam **mais semelhantes entre si** do que aos de outros grupos | Não supervisionado (sem rótulos) | Agrupar reclamações por padrões de texto para descobrir temas emergentes |
| **Associação** | Encontrar itens que ocorrem juntos | Não supervisionado | Tipos de dado que costumam vazar juntos |
| **Detecção de anomalias** | Identificar casos que destoam do padrão | Ambos | Empresa com volume de incidentes muito acima do esperado para seu porte |

**Padrão encontrado não é explicação.** O algoritmo encontra regularidades; dizer por que elas existem é trabalho diagnóstico, com as cautelas de [[3 - Materias/Metodologia de Pesquisa/05 - regressao linear interpretacao e limites|correlação e causalidade]].

## 5. Limitações

- **Dados administrativos refletem o processo que os gera:** mais reclamações podem significar mais divulgação do canal, não mais violações (ver [[3 - Materias/Evidencias Dados e IA/02 - indicadores denominadores e subnotificacao|Indicadores, denominadores e subnotificação]]).
- **Mudanças de definição** (novo formulário, nova categoria) criam quebras artificiais na série.
- **Padrões em dados pessoais** exigem atenção à proteção de dados: mineração e perfilamento de titulares estão sujeitos aos princípios da Lei Geral de Proteção de Dados Pessoais (LGPD), como finalidade e necessidade.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo conferido, do corpus de referência da preparação; enunciados não reproduzidos.

- **Mineração e tipos de análise.** Tribunal de Contas do Distrito Federal (TCDF) 2024, caderno 012_TCDF_AUDITOR_CG1_01, item 82 (mineração/KDD descobre padrões em grandes bases), item 83 (o item trocava as definições de análise preditiva e prescritiva) e item 84 (análise exploratória ajuda a identificar padrões, anomalias e problemas das fontes).
- **Estimação × classificação.** Agência Nacional de Transportes Terrestres (ANTT) 2023, 951_ANTT_001_01, item 22: estimação é análoga à classificação, com alvo numérico.
- **Pareto.** Agência Nacional de Aviação Civil (ANAC) 2023, 945_ANAC_23_003_01, item 101: o item atribuía a maior parte das perdas aos problemas triviais; são os poucos vitais.
- **Cointegração.** ANTT 2023, 951_ANTT_003_01, item 78: combinação linear estacionária de séries integradas.

**Lacuna:** o corpus tem poucos itens reais sobre decomposição de séries temporais (tendência, sazonalidade, média móvel). Os itens abaixo são **autorais**, para treino de aprendizagem.

## Questões comentadas: inéditas C/E (autorais, treino)

**Item autoral 1.** Se o número de reclamações de titulares cresce todo mês de novembro e cai em janeiro, em todos os anos observados, esse comportamento caracteriza tendência de longo prazo da série.

**Gabarito: Errado.** Padrão que se repete em período fixo (anual) é **sazonalidade**. Tendência é o movimento de longo prazo, visível, por exemplo, na média móvel de 12 meses.

**Item autoral 2.** Uma média móvel de 12 meses aplicada a série mensal com sazonalidade anual tende a atenuar o componente sazonal e evidenciar a tendência.

**Gabarito: Certo.** A janela cobre um ciclo sazonal completo; os picos e vales se compensam dentro dela.

**Item autoral 3.** Em base de reclamações sem rótulos prévios, o uso de algoritmo de agrupamento para identificar temas recorrentes constitui tarefa de aprendizado supervisionado.

**Gabarito: Errado.** Agrupamento sem rótulos é **não supervisionado**.

**Item autoral 4.** Correlação elevada entre duas séries que crescem ao longo do tempo é, por si, evidência de relação causal entre elas.

**Gabarito: Errado.** Séries com tendência podem apresentar correlação espúria; é preciso tratar a tendência (e, se for o caso, verificar cointegração) e, para causalidade, um desenho adequado.

## Tensões e pegadinhas

- "BI prevê cenários futuros": tradicionalmente **descreve**; previsão é da análise preditiva.
- "Pareto: a maioria dos problemas vem das muitas causas pequenas": **errado**.
- "Projeção estatística dispensa cenários alternativos": **errado**; projeção supõe continuidade do padrão.

## Relações com outros temas

- [[3 - Materias/Metodologia de Pesquisa/05 - regressao linear interpretacao e limites|Correlação e regressão]].
- [[3 - Materias/Metodologia de Pesquisa/07 - cenarios prospeccao e estudos de futuro|Cenários e prospecção]].
- [[3 - Materias/Informatica/25 - transformacao de dados limpeza agregacao e qualidade|Transformação de dados, limpeza e qualidade]].
- [[3 - Materias/Regulacao/14 - dados e ia na atuacao regulatoria e fiscalizatoria|Dados e inteligência artificial na atuação regulatória]].

## Heurísticas

- Antes de dizer "aumentou", compare com o **mesmo período do ano anterior**.
- "Categoria" → classificação; "número" → estimação; "sem rótulo" → agrupamento.

## Fontes

- Conteúdo de séries temporais, análise exploratória, mineração de dados e tipos de análise: doutrina consolidada de estatística e ciência de dados, apresentada sem citação literal; os números do caso são hipotéticos.
- Itens reais: corpus de referência da preparação ANPD 2026/27, com cadernos e gabaritos definitivos oficiais da Cebraspe.
