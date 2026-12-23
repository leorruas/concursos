---
articleId: art-14663d1819f8a9c4
articleAliases: ["3 - Materias/Metodologia de Pesquisa/05 - regressao linear interpretacao e limites.md"]
title: "Correlação e regressão: coeficientes, ajuste, controle de variáveis e limites causais"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
aliases:
  - "Regressão linear"
  - "Correlação de Pearson"
  - "Coeficiente de determinação R²"
  - "Correlação e causalidade"
---

# Correlação e regressão: coeficientes, ajuste, controle de variáveis e limites causais

## Problema de partida

Uma área técnica da Agência Nacional de Proteção de Dados (ANPD) reúne dados de 20 setores econômicos: o número de ações orientativas realizadas pela agência em cada setor (X) e a taxa de conformidade medida em fiscalizações por amostra (Y, em %). Um gráfico de dispersão mostra pontos subindo da esquerda para a direita. A pergunta do diretor é: **"cada ação orientativa aumenta a conformidade em quantos pontos?"**. A regressão dá um número. Saber **o que esse número significa e o que ele não significa** é o objeto deste artigo.

**O que o edital da ANPD cobra:** em Metodologia de pesquisa, os subitens 4.1 (correlação e causalidade) e 4.2 (regressão e inferência), na parte de regressão, além de 4.4 (limitações metodológicas e validade). Os fundamentos de inferência (erro-padrão, intervalo de confiança, valor-p) estão em [[3 - Materias/Metodologia de Pesquisa/04 - estatistica descritiva e inferencia|Estatística descritiva e inferência]]; os desenhos que permitem afirmar causalidade, em [[3 - Materias/Avaliacao de Politicas Publicas/05 - identificacao causal e avaliacao economica|Identificação causal e avaliação econômica]].

## 1. Correlação

O **coeficiente de correlação de Pearson (r)** mede a **intensidade e o sentido da associação linear** entre duas variáveis quantitativas.

- Varia de **−1 a +1**. Sinal positivo: as variáveis tendem a crescer juntas; negativo: uma cresce enquanto a outra cai.
- |r| próximo de 1: pontos próximos de uma reta; próximo de 0: **ausência de associação linear**.
- Não tem unidade e não muda se as variáveis forem trocadas de lugar.

**Quatro limites cobrados:**

1. **Correlação não é causalidade.** r = 0,85 entre ações orientativas e conformidade não prova que as ações causaram a conformidade.
2. **r = 0 não significa ausência de relação.** A relação pode ser **não linear** (por exemplo, em forma de U).
3. **r ≠ 0 numa amostra não garante relação na população**: pode ser flutuação amostral, efeito de valores atípicos ou **correlação espúria** (duas variáveis movidas por uma terceira).
4. **Correlação não é inclinação.** O coeficiente angular da regressão depende das unidades; r não. Eles se relacionam por **r = b × (sₓ / s_y)**, em que *b* é a inclinação e *s* os desvios-padrão.

**Três explicações alternativas para uma correlação** (sempre testar antes de afirmar causa):

| Explicação | No caso |
| --- | --- |
| **Confundimento** (terceira variável) | Setores mais regulados (financeiro, saúde) recebem mais ações **e** já têm mais estrutura de conformidade |
| **Causalidade reversa** | A agência faz mais ações onde a conformidade já é alta (porque há interlocutores organizados) |
| **Seleção** | Só se fiscalizou por amostra nos setores mais cooperativos |

## 2. Regressão linear simples

A **regressão linear simples** modela a variável **dependente** (Y, resposta) como função linear de uma variável **independente** (X, explicativa):

**Y = β₀ + β₁X + ε**

- **β₀ (intercepto):** valor esperado de Y quando X = 0.
- **β₁ (coeficiente angular, inclinação):** variação média esperada em Y para cada unidade a mais de X.
- **ε (erro):** tudo o que afeta Y e não está em X.

**Mínimos quadrados ordinários (MQO).** Os coeficientes são estimados escolhendo a reta que **minimiza a soma dos quadrados dos resíduos** (resíduo = valor observado − valor ajustado). Propriedades:

- A reta **passa pelo ponto das médias** (X̄, Ȳ). Se a reta é Ŷ = 5 − 0,1X e X̄ = 6,5, então Ȳ = 5 − 0,65 = 4,35.
- Com intercepto, os **resíduos somam zero**.
- Os valores ajustados são função linear de X, por isso têm correlação perfeita com X (|r| = 1, com o sinal da inclinação), desde que a inclinação não seja zero.

### Leitura de uma saída de regressão (caso de partida)

Suponha a estimativa: **Ŷ = 40 + 2,5X**, com *n* = 20 setores, **R² = 0,64** e valor-p da inclinação = 0,001.

| Elemento | Leitura correta | Leitura errada comum |
| --- | --- | --- |
| Inclinação 2,5 | Setores com uma ação a mais **estão associados**, em média, a 2,5 pontos percentuais a mais de conformidade | "Cada ação **causa** 2,5 pontos" |
| Intercepto 40 | Conformidade esperada com zero ações (útil só se X = 0 estiver no alcance dos dados) | Interpretar fora do alcance observado |
| **R² = 0,64** | **64% da variabilidade** da conformidade entre setores é explicada linearmente pelo número de ações | "O modelo acerta 64% das previsões"; "há causalidade" |
| R² e sinal | Na regressão simples, R² = r², logo |r| = 0,8; o **sinal vem da inclinação** (positiva) → r = +0,8 | Deduzir o sinal pelo R² |
| Valor-p 0,001 | Forte evidência contra H0: β₁ = 0, ou seja, de **relação linear significativa** | "p-valor pequeno indica ausência de relação" |
| Graus de liberdade do teste t | *n* − 2 = **18** na regressão simples (dois parâmetros estimados) | 19 |
| Coerência entre inclinação e r | Com desvios-padrão sₓ = 4 ações e s_y = 12,5 pontos, r = 2,5 × 4 / 12,5 = **0,8**, o mesmo valor obtido de √0,64 | Tratar a inclinação 2,5 como se fosse a correlação |

**R² alto não indica sentido da reta** (crescente ou decrescente) **nem causalidade**, e R² baixo não torna o coeficiente necessariamente irrelevante: pode haver efeito real em meio a muita variabilidade não explicada.

### Testes na regressão

- **Teste t de cada coeficiente:** H0: o coeficiente é zero.
- **Teste F de significância conjunta:** H0: **todos** os coeficientes de inclinação são zero. Usa as somas de quadrados (total, da regressão e dos resíduos) e *n*.
- **Variância do erro** é estimada pelos **resíduos** (quadrado médio dos resíduos), não pela variância amostral de Y.

## 3. Regressão múltipla e controle de variáveis

**Regressão múltipla:** Y = β₀ + β₁X₁ + β₂X₂ + … + ε. Cada coeficiente é a associação de X com Y **mantidas constantes as demais variáveis incluídas**. É a forma de **controlar** confundidores observáveis. O R² **nunca diminui** quando se acrescenta uma variável, mesmo inútil; por isso, para comparar modelos com números diferentes de variáveis, usa-se o **R² ajustado**, que penaliza variáveis adicionais.

Caso: acrescentando "setor regulado por outra agência (sim/não)" ao modelo, a inclinação das ações orientativas cai de 2,5 para 1,0. Leitura: parte da associação inicial era explicada pelo fato de setores regulados receberem mais ações **e** terem mais conformidade.

**Variáveis qualitativas** entram como **variáveis indicadoras (dummies)**, valendo 0 ou 1. Um modelo com uma dummy e uma variável quantitativa combina comparação de grupos (como na análise de variância) e regressão: é a **análise de covariância (ANCOVA)**.

**Limite do controle:** a regressão controla apenas o que foi **medido e incluído**. Confundidores não observados (cultura de conformidade da empresa, por exemplo) continuam enviesando o coeficiente. É o **viés de variável omitida**.

## 4. Pressupostos e problemas

| Pressuposto | Se falhar | Efeito |
| --- | --- | --- |
| **Linearidade** | Relação curva | Coeficiente resume mal a relação |
| **Exogeneidade** (erro não correlacionado com X) | Variável omitida, causalidade reversa | **Coeficiente viesado** |
| **Homocedasticidade** (variância do erro constante) | **Heterocedasticidade** | MQO continua **não viesado**, mas deixa de ser eficiente, e os **erros-padrão usuais ficam viesados** (testes e intervalos não confiáveis) |
| **Independência dos erros** | Autocorrelação (comum em séries temporais) | Erros-padrão incorretos |
| **Normalidade dos erros** | Caudas pesadas | Afeta inferência em amostras pequenas |
| Ausência de **multicolinearidade** perfeita | Uma variável explicativa é combinação linear exata das outras (perfeita) ou muito correlacionada com elas (alta) | Perfeita: os coeficientes não podem ser estimados separadamente. Alta: coeficientes instáveis, erros-padrão grandes |

**Fronteira cobrada:** homocedasticidade **não** é condição para o estimador de MQO ser não viesado; é condição para sua **eficiência** e para os erros-padrão usuais.

## 5. Outras regressões e uso preditivo

- **Regressão logística:** para variável dependente **categórica** (por exemplo, a empresa comunicou ou não o incidente no prazo). Como a linear, estima relações entre variáveis, mas modela uma probabilidade.
- **Regressão como método preditivo:** em ciência de dados, prever um valor numérico é chamado **estimação** (ou regressão); prever uma categoria é **classificação**.
- **Sobreajuste (*overfitting*) × subajuste (*underfitting*):** sobreajuste é erro baixo nos dados de treino e alto em dados novos (o modelo "decorou"); subajuste é erro alto nos dois (modelo simples demais, alto viés).

## 6. Da associação à causalidade

Regressão em dados observacionais mede **associação condicional**. Para falar em efeito causal, é preciso um desenho que construa um **contrafactual** crível: o que teria acontecido com as mesmas unidades sem a intervenção. O **impacto** é a diferença entre o resultado **com** o programa e o resultado **sem** ele, e o resultado sem o programa **não é observável** diretamente para quem foi tratado.

| Estratégia | Ideia | Limite |
| --- | --- | --- |
| **Experimento aleatorizado** | Sorteio equilibra observáveis e não observáveis | Viabilidade e validade externa |
| **Diferenças em diferenças** | Compara a **variação** no grupo tratado com a **variação** no grupo de controle | Exige tendências paralelas na ausência do tratamento |
| **Pareamento por escore de propensão** | Pareia tratados e não tratados com características **observáveis** semelhantes | Não resolve diferenças **não observadas** |
| **Regressão descontínua** | Compara unidades logo acima e logo abaixo de um corte | Efeito local, perto do corte |

**Comparação ingênua:** comparar inscritos em um programa com elegíveis não inscritos sofre **viés de seleção**, porque quem se inscreve difere de quem não se inscreve. **Quase-experimentos** com dados observacionais permitem inferência causal quando não há experimento, desde que suas hipóteses se sustentem.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo conferido, do corpus de referência da preparação; enunciados não reproduzidos.

- **Correlação não é causalidade (tema indicado pelo candidato).** Ministério do Planejamento e Orçamento (MPO) 2024, caderno 958_MPO_ANALISTA_001_01, item 54: a correlação de Pearson mede associação linear, não causalidade. Empresa Brasileira de Pesquisa Agropecuária (EMBRAPA) 2024, 042_EMBRAPA_ANALISTA_034_01, item 100: correlação alta não implica causa.
- **Contrafactual e desenhos causais (MPO).** Mesmo caderno do MPO, item 55 (quase-experimentos permitem inferência causal sem experimento), item 56 (pareamento por escore de propensão usa observáveis; não imputa variáveis não observadas), item 58 (diferenças em diferenças compara variações do tratado e do controle), item 59 (impacto = com programa − sem programa) e item 60 (contrafactual não observável; inscritos × elegíveis não inscritos sofre viés de seleção).
- **Correlação: valor e interpretação.** Fundação Universidade de Brasília (FUB) 2022, 678_FUB_007_01, itens 86 (correlação do exemplo não era espúria) e 95 (r ≠ 0 não garante relação); Ministério da Ciência, Tecnologia e Inovação e Instituto Nacional do Semiárido (MCTI/INSA) 2024, 036_MCTIINSA_CB1_01, item 49 (cálculo a partir de tabela); Polícia Federal 2021, 577_PF_002_00_(MATRIZ), item 46 (r obtido da inclinação e dos desvios-padrão).
- **Leitura de regressão.** Agência Nacional de Telecomunicações (ANATEL) 2014, 106ANATEL14_011_26, itens 103 e 105 a 107 (teste F; ANCOVA; variância do erro pelos resíduos; inclinação não é correlação); Tribunal de Contas do Estado do Pará (TCE-PA) 2016, 251TCEPA_012_01, itens 92 a 95 (graus de liberdade do teste t; p-valor pequeno indica relação; variável dependente e explicativa; teste F); Polícia Federal 2021, itens 47 e 48 (p-valor 0,15; reta pelas médias); FUB 2022, item 96 (R² não indica sinal); EMBRAPA 2024, item 97 (R² e causalidade); Companhia de Desenvolvimento dos Vales do São Francisco e do Parnaíba (CODEVASF) 2024, 989_CODEVASF_007_01, item 99 (valores ajustados e X); Agência Nacional de Transportes Terrestres (ANTT) 2023, 951_ANTT_003_01, itens 79 (homocedasticidade não é condição de não viés) e 82 (resíduos somam zero); Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2021, 648_FUNPRESP_EXE_007_01, item 69 (heterocedasticidade e erros-padrão).
- **Outras regressões e predição.** Petrobras 2022, 658_PETROBRAS_007_01, itens 51 (dummies) e 58 (logística é para dependente categórica); ANTT 2023, 951_ANTT_001_01, itens 2 e 15 (logística e linear como métodos preditivos), 4 (sobreajuste × subajuste); Petrobras 2022, item 57 (subajuste).

**Mecanismos de erro recorrentes:** ler associação como efeito causal; tirar o sinal de r do R²; confundir inclinação com correlação; inverter variável dependente e explicativa; tratar heterocedasticidade como viés do coeficiente; supor que o pareamento resolve não observáveis; comparar inscritos com não inscritos como se fosse contrafactual.

## Tensões e pegadinhas

- "R² = 0,9 prova que X causa Y": **errado**.
- "Correlação zero indica que não há relação entre as variáveis": **errado**; não há relação **linear**.
- "Controlar variáveis na regressão elimina todo confundimento": **errado**; só o observado e incluído.
- "Na regressão simples com 20 observações, o teste t tem 19 graus de liberdade": **errado**; 18.

## Relações com outros temas

- [[3 - Materias/Metodologia de Pesquisa/04 - estatistica descritiva e inferencia|Estatística descritiva e inferência]].
- [[3 - Materias/Avaliacao de Politicas Publicas/05 - identificacao causal e avaliacao economica|Identificação causal e avaliação econômica]].
- [[3 - Materias/Metodologia de Pesquisa/06 - padroes tendencias e series temporais|Padrões, tendências e séries temporais]]: regressão no tempo e correlação espúria entre tendências.
- [[3 - Materias/Informatica/28 - dispersao e box plot relacoes distribuicao e resumo estatistico|Dispersão e box plot]].

## Heurísticas

- Diante de qualquer coeficiente, pergunte: **associação condicional a quê? Qual o contrafactual?**
- R² responde "quanto explica"; inclinação responde "quanto varia"; valor-p responde "é distinguível de zero?". Nenhum responde "causa?".

## Fontes

- Conteúdo de correlação, regressão, MQO, pressupostos e desenhos causais: doutrina consolidada de estatística e econometria, apresentada sem citação literal; os números do caso são hipotéticos e foram calculados neste artigo.
- Itens reais: corpus de referência da preparação ANPD 2026/27, com cadernos e gabaritos definitivos oficiais da Cebraspe.
