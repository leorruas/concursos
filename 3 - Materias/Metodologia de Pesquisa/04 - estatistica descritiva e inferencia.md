---
articleId: art-97cbfed01f98ae22
articleAliases: ["3 - Materias/Metodologia de Pesquisa/04 - estatistica descritiva e inferencia.md"]
title: "Estatística descritiva e inferência: amostra, estimativa, intervalo de confiança e testes"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-24
aliases:
  - "Estatística descritiva"
  - "Inferência estatística"
  - "Intervalo de confiança e teste de hipóteses"
  - "Planos amostrais"
---

# Estatística descritiva e inferência: amostra, estimativa, intervalo de confiança e testes

## Problema de partida

A Agência Nacional de Proteção de Dados (ANPD) recebeu 8.000 comunicações de incidente de segurança em um ano. Não há equipe para revisar todas. A coordenação sorteia **400**, verifica que **300** trazem todas as informações exigidas e quer saber: **"podemos dizer que mais de 70% das comunicações do ano estão completas?"**. Responder exige três operações diferentes:

1. **Descrever** o que se observou na amostra (estatística descritiva).
2. **Garantir** que a amostra permite falar da população (amostragem).
3. **Generalizar** com margem de erro conhecida (inferência: estimação e teste).

**O que o edital da ANPD cobra:** em Metodologia de pesquisa, o subitem 4.2 (regressão e inferência), na parte de inferência, e partes de 3.1 (métodos quantitativos), 3.4 (técnicas de coleta, tratamento e análise de dados) e 4.4 (limitações e validade). É o subitem com mais itens reais no corpus da preparação: a Cebraspe cobra conceitos de inferência com frequência em cargos de especialista em regulação. A regressão está em [[3 - Materias/Metodologia de Pesquisa/05 - regressao linear interpretacao e limites|Regressão linear: interpretação e limites]]; a amostragem em auditoria, com riscos de conclusão indevida, em [[3 - Materias/Auditoria Governamental/amostragem-e-generalizacao|Amostragem de auditoria e limites da generalização]].

## 1. Vocabulário que decide os itens

| Termo | Significado | No caso |
| --- | --- | --- |
| **População** | Conjunto de todas as unidades de interesse | As 8.000 comunicações |
| **Amostra** | Parte da população efetivamente observada | As 400 sorteadas |
| **Unidade amostral** | O que se sorteia | Cada comunicação |
| **Parâmetro** | Valor (geralmente desconhecido) que descreve a população | Proporção real de comunicações completas, *p* |
| **Estatística (estimador)** | Função dos dados da amostra usada para estimar o parâmetro | Proporção amostral, *p̂* = 300/400 = 0,75 |
| **Estimativa** | Valor numérico que o estimador assume numa amostra concreta | 0,75 |

**Tipos de variável.** **Qualitativas (categóricas):** **nominais** (setor do controlador) ou **ordinais** (gravidade baixa, média, alta). **Quantitativas:** **discretas** (número de titulares afetados) ou **contínuas** (horas até a comunicação). A banca troca as subdivisões: qualitativas não se dividem em "discretas e contínuas".

## 2. Estatística descritiva

### Medidas de tendência central

- **Média:** soma dividida pelo número de observações. Sensível a valores extremos.
- **Mediana:** valor do meio, com os dados ordenados. Resistente a extremos.
- **Moda:** valor mais frequente.

**Assimetria.** Numa distribuição **assimétrica à direita** (cauda longa à direita), a maioria dos valores se concentra à esquerda e alguns valores raros e altos puxam a média para cima: em regra, média > mediana. É o padrão típico de "número de titulares afetados por incidente": muitos incidentes pequenos, poucos enormes.

**Cuidados cobrados:**

- Mesma média e mesma mediana **não** garantem distribuições idênticas (a dispersão e a forma podem diferir).
- Em distribuição unimodal, média igual à mediana não obriga a moda a ser igual à média.

### Medidas de dispersão

- **Amplitude:** máximo menos mínimo.
- **Variância e desvio-padrão:** quanto os dados se afastam da média; o desvio-padrão está na mesma unidade dos dados.
- **Coeficiente de variação (CV):** desvio-padrão dividido pela média. Mede dispersão relativa, útil para comparar variáveis em escalas diferentes. Como a média pode ser negativa (por exemplo, variação de saldo), o CV **pode** ser negativo.
- **Intervalo interquartil (IQR):** Q3 − Q1, a amplitude dos 50% centrais.

### Valores atípicos (outliers) e qualidade dos dados

- Regra usual: é atípico o valor abaixo de **Q1 − 1,5·IQR** ou acima de **Q3 + 1,5·IQR**. O **diagrama de caixa (box plot)** mostra esses pontos separadamente.
- **Causas possíveis:** erro de medição, de digitação ou de processamento; amostra não representativa; ou um caso real e importante. Por isso outlier não se apaga automaticamente: investiga-se.
- **Dados ausentes** exigem tratamento explícito (exclusão justificada, imputação, análise de sensibilidade); simplesmente descartá-los pode enviesar o resultado.
- **Discretização por frequência igual** cria faixas com número semelhante de observações (diferente de faixas de mesma largura).

A visualização desses resumos está em [[3 - Materias/Informatica/28 - dispersao e box plot relacoes distribuicao e resumo estatistico|Dispersão e box plot]].

## 3. Amostragem: quando a amostra permite falar da população

**Amostragem probabilística:** cada unidade tem probabilidade conhecida e não nula de ser selecionada. Só ela permite calcular margem de erro e generalizar com fundamento estatístico.

| Plano | Como funciona | Quando é útil | Ponto cobrado |
| --- | --- | --- | --- |
| **Aleatória simples (AAS)** | Sorteio direto entre todas as unidades | População homogênea, cadastro disponível | Ter cadastro **não** obriga a usar AAS. Sem reposição, a probabilidade condicional de cada unidade restante aumenta a cada sorteio (1/*N*, depois 1/(*N* − 1)...), e duas observações ficam levemente dependentes, com covariância **negativa** |
| **Sistemática** | **Início aleatório** e depois **intervalo fixo** (a cada *k* unidades) | Cadastro ordenado | É probabilística. Se a ordem do cadastro é aleatória, equivale à AAS; se a ordem é correlacionada com a variável, tende a ser **mais** eficiente |
| **Estratificada** | Divide a população em **estratos homogêneos internamente** (por porte, setor) e sorteia **dentro de cada um** | Grupos com comportamentos diferentes | Formar grupos homogêneos é estratificação, não sistemática; o estrato não é sorteado como unidade |
| **Por conglomerados** | Divide em grupos (conglomerados), sorteia **grupos inteiros** | Sem cadastro de unidades, mas com cadastro de grupos (domicílios, municípios) | Cada conglomerado deve **espelhar a heterogeneidade** da população: o oposto do estrato |
| **Em múltiplos estágios** | Sorteia conglomerados e depois unidades dentro deles | Grandes pesquisas domiciliares | Sortear domicílios e depois pessoas dentro deles = **dois** estágios |

**Amostragem não probabilística:** conveniência, julgamento, cotas, **voluntários (autosseleção)**. Útil em estudos exploratórios, mas **não garante representatividade** nem permite calcular margem de erro. Quem se voluntaria tende a ser diferente de quem não se voluntaria. Uma amostra escolhida **por risco** (as comunicações mais graves) serve para fiscalizar, mas não para concluir sobre todas as comunicações.

**Erro amostral × erro não amostral.** O **erro amostral** decorre de observar só parte da população e diminui com o tamanho da amostra. O **erro não amostral** vem de outras fontes (questionário mal formulado, não resposta, erro de registro, cadastro incompleto) e pode ser **sistemático** (viés): aumentar a amostra não o corrige.

**Tamanho da amostra.** Depende da margem de erro desejada, do nível de confiança e da variabilidade. Para proporções, a variância de uma observação é *p*(1 − *p*), **máxima em 0,25** quando *p* = 0,5; quando não se conhece *p*, usa-se esse pior caso ou uma estimativa prévia. Não é preciso conhecer a variância populacional exata.

## Probabilidade: condicional, independência e distribuições

A inferência usa a linguagem da probabilidade. Dois blocos decidem itens: a **probabilidade condicional** (com a ideia de independência) e a diferença entre **distribuições discretas e contínuas**.

### Probabilidade condicional e independência

**Probabilidade condicional** de A dado B é a probabilidade de A **sabendo que B ocorreu**: P(A|B) = P(A ∩ B) ÷ P(B), com P(B) > 0. Daí a **regra do produto**: P(A ∩ B) = P(A|B) · P(B) = P(B|A) · P(A).

**Independência.** A e B são **independentes** quando saber que um ocorreu não muda a probabilidade do outro: **P(A|B) = P(A)**, o que equivale a **P(A ∩ B) = P(A) · P(B)**.

Três armadilhas:

| Afirmação | Julgamento | Por quê |
| --- | --- | --- |
| "Se P(A\|B) = P(B\|A), então A e B são independentes" | **Não decorre** | Pela regra do produto, P(A\|B) · P(B) = P(B\|A) · P(A); se as condicionais são iguais (e positivas), conclui-se só que **P(A) = P(B)**. Contraexemplo: A = B, com P(A) = 0,5; P(A\|B) = P(B\|A) = 1, mas P(A ∩ B) = 0,5 ≠ 0,25 = P(A) · P(B) |
| "Eventos mutuamente exclusivos são independentes" | **Errado** (se ambos têm probabilidade positiva) | Se são disjuntos, P(A ∩ B) = 0 ≠ P(A) · P(B); saber que A ocorreu garante que B não ocorreu: é dependência máxima |
| "P(A\|B) = P(B\|A) sempre" | **Errado** | A probabilidade de um incidente ser grave dado que foi comunicado não é a de ser comunicado dado que é grave; a inversão exige o teorema de Bayes: P(A\|B) = P(B\|A) · P(A) ÷ P(B) |

**No caso das comunicações:** se 30% das comunicações vêm do setor financeiro e 40% são incompletas, os eventos "financeiro" e "incompleta" são independentes só se 12% (0,3 × 0,4) forem financeiras **e** incompletas. Se forem 20%, P(incompleta | financeiro) = 0,20 ÷ 0,30 ≈ 0,67, maior que 0,40: o setor financeiro tem mais comunicações incompletas.

### Distribuições discretas e contínuas

| | Variável **discreta** | Variável **contínua** |
| --- | --- | --- |
| **Valores** | Contáveis (0, 1, 2, …) | Qualquer valor num intervalo |
| **Descrita por** | **Função de probabilidade**: P(X = x) ≥ 0 e a soma de todas é 1 | **Função densidade** f(x) ≥ 0, com área total sob a curva igual a 1 |
| **Probabilidade de um valor exato** | Pode ser positiva: P(X = 2) | **Zero**: P(X = x) = 0 para qualquer x |
| **Probabilidade de um intervalo** | Soma das probabilidades dos valores | **Área** sob a densidade entre a e b |
| **Exemplos** | Binomial (número de sucessos em *n* tentativas), Poisson (número de eventos num período) | Normal, uniforme, exponencial |

**Consequências:** numa variável contínua, P(a ≤ X ≤ b) = P(a < X < b), porque os extremos têm probabilidade zero; e o **valor da densidade num ponto não é probabilidade** (pode até ser maior que 1, se o intervalo for curto). Exemplo: se o tempo até a comunicação de um incidente é uniforme entre 0 e 72 horas, P(X = 24) = 0, mas P(20 ≤ X ≤ 30) = 10/72 ≈ 0,14.

<!-- fonte-doutrinaria: Wilton de O. Bussab e Pedro A. Morettin, Estatística Básica, 9ª ed., Saraiva, 2017, caps. 5 (probabilidades), 6 (variáveis aleatórias discretas) e 7 (variáveis aleatórias contínuas); conteúdo pacífico; os números dos exemplos são autorais. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Como a Cebraspe pode cobrar.** Agência Nacional de Telecomunicações (ANATEL) 2014, caderno 106ANATEL14_011_26, item 77 (independência concluída a partir da igualdade entre as duas probabilidades condicionais); Fundação Universidade de Brasília (FUB) 2022, 678_FUB_007_01, item 59 (probabilidade positiva atribuída a um valor exato de variável contínua).

## 4. Inferência: da amostra para a população

### 4.1 Distribuição amostral e Teorema Central do Limite

Se repetíssemos o sorteio muitas vezes, cada amostra daria uma estimativa diferente. A distribuição dessas estimativas é a **distribuição amostral**. O **Teorema Central do Limite (TCL)** diz que, para amostras grandes, a média amostral tem distribuição aproximadamente **normal**, com média igual à média populacional **μ** e variância **σ²/n** (desvio-padrão σ/√n, chamado **erro-padrão**). Quanto maior *n*, menor o erro-padrão.

Lembretes: a normal é distribuição **contínua** (dados discretos podem ser aproximados por ela, mas ela não é discreta); em variável contínua, a probabilidade de um valor **exato** é zero.

### 4.2 Estimação

- **Estimativa pontual:** um número (p̂ = 0,75).
- **Estimativa intervalar:** um intervalo com nível de confiança (p̂ ± margem de erro). Estimativa "com margem de erro" é intervalar, não pontual.
- **Estimador não viesado:** acerta o parâmetro **em média**, ao longo de repetições. A média amostral é não viesada para a média populacional. O **desvio-padrão amostral** é estimador **viesado** do desvio-padrão populacional (a variância amostral com divisor *n* − 1 é que é não viesada). Somar um termo aleatório *U* a um estimador não viesado muda sua esperança para θ + E(*U*): ele só continua não viesado se E(*U*) = 0, e, sendo *U* independente, a variância aumenta.
- **Variável indicadora** (vale 1 se o evento ocorre e 0 se não ocorre): sua esperança é a própria probabilidade do evento, E(*X*) = 1·*p* + 0·(1 − *p*) = *p*. Por isso a proporção amostral é uma média de indicadoras e herda as propriedades da média.
- Se a população é **normal**, a média amostral e o desvio-padrão amostral são **independentes** entre si (propriedade da normal, que não vale para qualquer distribuição).

### 4.3 Intervalo de confiança (IC)

No caso de partida: p̂ = 0,75, *n* = 400.

- Erro-padrão = √(0,75 × 0,25 / 400) ≈ 0,0217.
- IC de 95% = 0,75 ± 1,96 × 0,0217 ≈ 0,75 ± 0,042 → **[0,708; 0,792]**.

**Interpretação correta (frequentista):** se o procedimento fosse repetido muitas vezes, cerca de **95% dos intervalos construídos** conteriam a proporção verdadeira. **Depois de calculado**, um intervalo específico contém ou não contém o parâmetro; não se diz que há "95% de probabilidade de o parâmetro estar neste intervalo". Essa leitura probabilística sobre o parâmetro é própria do **intervalo de credibilidade** da abordagem **bayesiana**.

**Outras regras:**

- O **nível de confiança é escolhido pelo pesquisador** (90%, 95%, 99%), não é fixo em 95%. Mais confiança → intervalo mais largo.
- Num IC simétrico, a estimativa pontual é o **centro** do intervalo.
- Mais observações → intervalo mais estreito.

### 4.4 Teste de hipóteses

**Pergunta do caso:** a proporção real supera 70%?

- **Hipótese nula (H0):** *p* = 0,70 (a afirmação que se tenta refutar; em geral contém a igualdade).
- **Hipótese alternativa (H1):** *p* > 0,70. A alternativa não se escreve com "≤" ou "=".
- **Estatística de teste:** z = (0,75 − 0,70) / √(0,70 × 0,30 / 400) ≈ 0,05 / 0,0229 ≈ **2,18**.
- **Valor-p (p-valor):** probabilidade, **supondo H0 verdadeira**, de obter resultado tão ou mais extremo que o observado. Aqui, ≈ 0,015 (teste unilateral).
- **Decisão:** com nível de significância α = 5%, rejeita-se H0 (0,015 < 0,05); com α = 1%, não se rejeita.

**Erros e poder:**

| | H0 verdadeira | H0 falsa |
| --- | --- | --- |
| Rejeitar H0 | **Erro tipo I** (probabilidade α) | Decisão correta (**poder** = 1 − β) |
| Não rejeitar H0 | Decisão correta | **Erro tipo II** (probabilidade β) |

- **Poder** é a probabilidade de rejeitar H0 **quando ela é falsa**. Cresce com o tamanho da amostra e quanto **mais distante** o valor verdadeiro estiver do valor hipotético.
- **p-valor pequeno** indica evidência **contra** H0. Se p-valor < 1%, rejeita-se também a 5%. p-valor de 0,15 não traz evidência para rejeitar H0 a 5%.
- **"Não rejeitar H0" não prova H0.** Significa que os dados não trouxeram evidência suficiente contra ela.
- **Significância estatística não é relevância prática.** Com amostras enormes, diferenças minúsculas ficam "significativas".

### 4.5 Testes mais cobrados

- **Qui-quadrado:** mede discrepância entre frequências **observadas e esperadas**. No teste de independência, **H0 é a independência** entre as variáveis.
- **Análise de variância (ANOVA):** compara médias de três ou mais grupos pela razão **F** (variação entre grupos ÷ variação dentro dos grupos). Pressupõe amostras aleatórias, normalidade nos grupos e **homogeneidade de variâncias**. F < 1 não traz evidência para rejeitar H0. Se F é significativo, **comparações múltiplas** (por exemplo, Tukey) indicam quais médias diferem.
- **Testes não paramétricos:** alternativas quando os pressupostos falham. O teste de Wilcoxon de postos sinalizados é para **amostras pareadas**; para vários grupos independentes, a alternativa à ANOVA é Kruskal-Wallis.

## 5. Caso progressivo

1. A amostra de 400 foi **sorteada**: o IC [0,708; 0,792] e o teste valem para as 8.000 comunicações.
2. Se a coordenação tivesse revisado as **400 primeiras do ano**, haveria risco de viés: no início do ano, o formulário pode ter sido diferente. O cálculo do IC seria o mesmo, mas **não teria fundamento** para generalizar.
3. Se a amostra fosse **estratificada por porte** (pequeno, médio, grande), a estimativa geral combinaria os estratos com seus pesos, e a agência saberia também a proporção em cada porte.
4. Se, das 400, **60 não puderam ser avaliadas** (arquivo corrompido), tratá-las como "completas" ou simplesmente descartá-las mudaria a conclusão: é erro não amostral, a ser tratado e relatado.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo conferido, do corpus de referência da preparação; enunciados não reproduzidos.

- **Planos amostrais (indicados pelo candidato: TRF6).** Tribunal Regional Federal da 6ª Região (TRF6) 2024, Analista Judiciário – Estatística, caderno 034_TRF6_012_01, item 105: o item atribuía à amostragem sistemática a formação de grupos homogêneos, que é estratificação; item 106: amostra de voluntários é autosseleção, não probabilística; item 107: no conglomerado, cada grupo deve espelhar a heterogeneidade da população.
- **Mais planos amostrais.** Agência Nacional de Telecomunicações (ANATEL) 2014, 106ANATEL14_011_26, itens 66 (sistemática com início aleatório é probabilística) e 67 (AAS sem reposição); Companhia de Desenvolvimento dos Vales do São Francisco e do Parnaíba (CODEVASF) 2024, 989_CODEVASF_007_01, itens 106 e 107 (cadastro não obriga AAS; com cadastro em ordem aleatória, AAS e sistemática equivalem), 112 (sistemática com ordenação correlacionada tende a ser mais eficiente), 113 e 115 (domicílios como conglomerados; dois estágios); Agência Nacional de Transportes Terrestres (ANTT) 2023, 951_ANTT_003_01, item 112 (estrato não é unidade amostral única); Fundação Universidade de Brasília (FUB) 2022, 678_FUB_007_01, itens 112 e 113 (com texto-base: identificar o plano e a unidade amostral) e 116 (covariância negativa na AAS sem reposição); Agência Nacional de Mineração (ANM) 2024, 038_ANM_012_01, item 106 (parte representativa da população).
- **Amostra por risco não generaliza.** Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_014_01, item 110.
- **Erros não amostrais e tamanho da amostra.** ANATEL 2014, 106ANATEL14_011_26, itens 51 (erros não amostrais podem ser sistemáticos) e 64 (não é preciso conhecer a variância populacional); CODEVASF 2024, 989_CODEVASF_007_01, item 108 (variância máxima de proporção é 0,25); Tribunal de Contas do Estado do Pará (TCE-PA) 2016, 251TCEPA_012_01, item 97 (o erro-padrão √(*p*(1 − *p*)/*n*) diminui quando *p* se afasta de 0,5 rumo a 0 ou a 1).
- **Descritiva e qualidade dos dados.** Ministério do Planejamento e Orçamento (MPO) 2024, Gestão de Dados, 958_MPO_ANALISTA_006_01, itens 74 (qualitativas: nominais e ordinais), 75 e 79 (outlier e regra do IQR), 80 (causas de outliers), 84 (dados ausentes exigem tratamento) e 85 (discretização por frequência igual); Empresa Brasileira de Pesquisa Agropecuária (EMBRAPA) 2024, 042_EMBRAPA_ANALISTA_034_01, itens 98 (mesma média e mediana) e 99 (assimetria à direita); ANATEL 2014, itens 71 (moda) e 73 (CV negativo).
- **Distribuições e TCL.** ANATEL 2014, item 80 (variância σ²/n); FUB 2022, itens 54 (normal é contínua) e 59 (probabilidade de valor exato em variável contínua); ANATEL 2014, item 74 (esperança de variável indicadora).
- **Estimadores.** FUB 2022, itens 74 e 117 (não viesado; média amostral), 75 (estimativa com margem de erro é intervalar); Agência Nacional de Aviação Civil (ANAC) 2023, 945_ANAC_23_003_01, itens 59 (desvio-padrão amostral é viesado) e 61 (independência de média e desvio sob normalidade); ANTT 2023, 951_ANTT_003_01, item 73 (afirmar que somar um termo aleatório preserva a não tendenciosidade foi julgado errado: depende de o termo ter esperança zero).
- **Intervalo de confiança (indicado pelo candidato: MPO).** MPO 2024, 958_MPO_ANALISTA_001_01, item 57: o nível de confiança é escolhido pelo pesquisador, não fixo em 95%. EMBRAPA 2024, item 96, e ANATEL 2014, item 68: interpretação frequentista; CODEVASF 2024, itens 91 (confiança × credibilidade), 93 (estimativa pontual no centro) e 95 (o intervalo calculado não tem "90% de probabilidade" de conter o parâmetro).
- **Testes.** FUB 2022, itens 79 (formulação de H0), 80 (definição de poder), 81 (erro tipo I no contexto); ANTT 2023, item 74 (rejeitar H0 verdadeira é erro tipo I); CODEVASF 2024, itens 83 (no qui-quadrado de independência, H0 é independência), 84 (p-valor < 1% implica rejeição a 5%), 87 (poder cresce com a distância) e 89 (formulação de H1); FUB 2022, item 88 (qui-quadrado).
- **ANOVA.** ANATEL 2014, item 93 (F < 1); FUB 2022, itens 91 (Tukey) e 93 (amostras aleatórias); Ministério da Ciência, Tecnologia e Inovação e Instituto Nacional do Semiárido (MCTI/INSA) 2024, 036_MCTIINSA_CB1_01, item 47 (pressupostos).

**Mecanismos de erro recorrentes:** trocar estratificação por conglomerado ou sistemática; tratar amostra voluntária como representativa; ler o IC calculado como probabilidade sobre o parâmetro; fixar o nível de confiança; confundir erro tipo I e II; tratar "não rejeitar H0" como prova de H0; inverter H0 e H1 no qui-quadrado.

## Tensões e pegadinhas

- "Aumentar a amostra elimina o viés": **errado**; reduz o erro amostral, não o sistemático.
- "Estrato deve ser heterogêneo internamente": **errado**; conglomerado é que deve ser.
- "Há 95% de probabilidade de o parâmetro estar no intervalo [0,708; 0,792]": **errado** na leitura frequentista.
- "p-valor é a probabilidade de H0 ser verdadeira": **errado**; é calculado supondo H0 verdadeira.

## Relações com outros temas

- [[3 - Materias/Auditoria Governamental/amostragem-e-generalizacao|Amostragem de auditoria e limites da generalização]].
- [[3 - Materias/Metodologia de Pesquisa/05 - regressao linear interpretacao e limites|Regressão linear]]: testes t e F de coeficientes.
- [[3 - Materias/Evidencias Dados e IA/03 - inferencias falacias e falsos positivos|Inferências, falácias e falsos positivos]].
- [[3 - Materias/Metodologia de Pesquisa/01 - problema de pesquisa hipoteses e validacao|Problema de pesquisa e validação]]: validade externa e representatividade.

## Heurísticas

- Estrato: **homogêneo dentro, diferente entre**. Conglomerado: **heterogêneo dentro, parecido entre**.
- IC: o "95%" é do **procedimento**, não do intervalo calculado.
- Rejeitar o que é verdadeiro = tipo **I**; aceitar o que é falso = tipo **II**.

## Fontes

- Conteúdo estatístico (descritiva, amostragem, TCL, estimação, IC, testes, ANOVA, qui-quadrado): doutrina consolidada de estatística, apresentada sem citação literal; os números do caso foram calculados neste artigo.
- Probabilidade condicional, independência e distribuições discretas e contínuas: doutrina consolidada de estatística, sem citação literal; exemplos autorais.
- Itens reais: corpus de referência da preparação ANPD 2026/27, com cadernos e gabaritos definitivos oficiais da Cebraspe.
