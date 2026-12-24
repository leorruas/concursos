---
articleId: art-5cb51089c289b098
articleAliases: ["3 - Materias/Informatica/19 - aprendizagem supervisionada e nao supervisionada algoritmos e metricas.md"]
title: "Aprendizagem supervisionada e não supervisionada: algoritmos, tarefas, dados rotulados e métricas"
type: "conceito"
status: "ativo"
created: 2026-11-09
updated: 2026-11-11
---

# Aprendizagem supervisionada e não supervisionada: algoritmos, tarefas, dados rotulados e métricas

**Concurso Câmara dos Deputados 2026, cargo 1, Divulgação Institucional, Cebraspe. Unidade CAM-TI-017 conforme arquitetura e inventário editorial.**

## Núcleo do conceito: os dois pilares clássicos do Machine Learning

No campo do **Aprendizado de Máquina (*Machine Learning*)**, a diferenciação primária entre as abordagens de treinamento baseia-se na **presença ou ausência de supervisão externa**, isto é, se o conjunto de dados fornecido ao algoritmo contém ou não as respostas corretas predeterminadas (denominadas **rótulos**, *labels* ou variáveis-alvo $y$).

Essa distinção é um dos temas mais recorrentes em provas de informática e tecnologia do **Cebraspe**, que exige do candidato precisão sobre:
1. A natureza dos dados de entrada (rotulados $\times$ não rotulados);
2. As tarefas típicas de cada modalidade (classificação/regressão $\times$ agrupamento/redução de dimensionalidade);
3. O catálogo canônico de algoritmos associados a cada paradigma;
4. As métricas matemáticas utilizadas para avaliar o desempenho do modelo preditivo.

```mermaid
flowchart TD
    classDef raiz fill:#fffbe6,stroke:#b45309,stroke-width:2px,color:#78350f;
    classDef sup fill:#ecfdf5,stroke:#047857,stroke-width:2px,color:#065f46;
    classDef nsup fill:#f1f5f9,stroke:#475569,stroke-width:2px,color:#0f172a;
    classDef tarefa fill:#fef2f2,stroke:#b91c1c,stroke-width:2px,color:#991b1b;

    ML["Paradigmas de Machine Learning"]:::raiz

    ML --> S["Aprendizagem Supervisionada<br>(Dados ROTULADOS / Pares Entrada-Saída)"]:::sup
    ML --> NS["Aprendizagem Não Supervisionada<br>(Dados NÃO ROTULADOS / Sem Resposta Prévia)"]:::nsup

    S --> Cla["Classificação<br>Alvo categórico/discreto<br>(Ex.: Spam / Não Spam; Aprovado / Reprovado)"]:::tarefa
    S --> Reg["Regressão<br>Alvo quantitativo<br>(Ex.: Orçamento, receita, tempo de tramitação)"]:::tarefa

    NS --> Clu["Agrupamento (Clustering)<br>Descobrir clusters naturais por similaridade<br>(Ex.: Perfis de eleitores, grupos de proposições)"]:::tarefa
    NS --> Dim["Redução de Dimensionalidade / Associação<br>Simplificar variáveis e regras de mercado<br>(Ex.: PCA, Apriori)"]:::tarefa
```

---

## 1. Aprendizagem Supervisionada (*Supervised Learning*)

### 1.1 Definição e Mecânica Operacional
Na aprendizagem supervisionada, o algoritmo recebe um conjunto de dados de treino composto por **pares ordenados de entrada e saída**:
$$\mathcal{D}_{\text{treino}} = \{(x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)\}$$
Onde $x_i$ representa o vetor de características (*features*, atributos preditores) e $y_i$ é o rótulo verdadeiro (*ground truth* ou variável dependente). O objetivo do modelo é induzir uma função matemática de mapeamento $f(x) \approx y$ capaz de **generalizar** com exatidão previsões para novos dados não vistos no treinamento.

### 1.2 As Duas Grandes Tarefas Supervisionadas
1. **Classificação**:
   - A variável-alvo $y$ é **discreta, qualitativa ou categórica**;
   - *Binária*: duas classes possíveis (ex.: email é spam ou não spam; emenda parlamentar é constitucional ou inconstitucional);
   - *Multiclasse*: três ou mais categorias mutuamente exclusivas (ex.: proposição legislativa classificada em Saúde, Educação, Tributário ou Meio Ambiente);
   - *Algoritmos clássicos*: Regressão Logística, Árvores de Decisão (*Decision Trees*), Florestas Aleatórias (*Random Forests*), Máquinas de Vetores de Suporte (*Support Vector Machines* - SVM), Naive Bayes e K-Vizinhos Mais Próximos ($k$-NN supervisionado).
2. **Regressão**:
   - A variável-alvo $y$ é **quantitativa**, contínua ou discreta (valores em reais, dias, contagens);
   - Prediz valores escalares (ex.: previsão do valor monetário arrecadado por uma taxa pública; estimativa do número de dias até a votação de um projeto de lei);
   - *Algoritmos clássicos*: Regressão Linear Simples e Múltipla, Ridge e Lasso Regression, Árvores de Regressão e Redes Neurais para regressão.

### 1.3 Avaliação de Modelos Supervisionados e Métricas
Para problemas de classificação, o Cebraspe explora intensamente a **Matriz de Confusão** e suas derivadas:

| Real \ Predito | Predito Positivo | Predito Negativo |
| :--- | :--- | :--- |
| **Real Positivo** | **Verdadeiro Positivo (VP)** | **Falso Negativo (FN)** *(Erro Tipo II)* |
| **Real Negativo** | **Falso Positivo (FP)** *(Erro Tipo I)* | **Verdadeiro Negativo (VN)** |

- **Acurácia (*Accuracy*)**: Proporção total de acertos sobre o total de amostras:
  $$\text{Acurácia} = \frac{VP + VN}{VP + VN + FP + FN}$$
  *Alerta Cebraspe*: A acurácia é uma métrica enganosa em conjuntos de dados desbalanceados (ex.: se 99% das transações são legítimas e 1% é fraude, um modelo ingênuo que sempre diz "legítimo" terá 99% de acurácia, mas é 100% inútil para pegar fraudes).
- **Precisão (*Precision*)**: Dos que o modelo previu como positivo, quantos eram de fato positivos?
  $$\text{Precisão} = \frac{VP}{VP + FP}$$
- **Revocação / Sensibilidade (*Recall / Sensitivity*)**: De todos os positivos reais existentes, quantos o modelo conseguiu capturar?
  $$\text{Revocação} = \frac{VP}{VP + FN}$$
- **F1-Score**: Média harmônica entre Precisão e Revocação, equilibrando os dois objetivos:
  $$\text{F1} = 2 \times \frac{\text{Precisão} \times \text{Revocação}}{\text{Precisão} + \text{Revocação}}$$

Para problemas de **Regressão**, avalia-se o resíduo (diferença entre o valor previsto $\hat{y}$ e o real $y$):
- **MAE (*Mean Absolute Error*)**: Média das diferenças absolutas;
- **MSE (*Mean Squared Error*)**: Média dos erros ao quadrado (penaliza severamente grandes erros);
- **RMSE (*Root Mean Squared Error*)**: Raiz do MSE (mantém a mesma unidade de medida da variável dependente);
- **$R^2$ (Coeficiente de Determinação)**: Compara o erro quadrático do modelo com o de uma referência que prevê a média observada. Seu valor pode ser **negativo**, especialmente na avaliação fora da amostra; não está universalmente restrito ao intervalo de 0 a 1.

#### Critério de julgamento 1: qual é o denominador?

Precisão, revocação e especificidade usam **os mesmos acertos** com **denominadores diferentes**. Antes de calcular, diga em palavras sobre qual grupo se pergunta:

| Métrica | Pergunta | Denominador | Na matriz acima |
| :--- | :--- | :--- | :--- |
| **Precisão** | Dos casos que o modelo **apontou** como positivos, quantos eram positivos? | Positivos **previstos**: VP + FP | Coluna “Predito Positivo” |
| **Revocação (sensibilidade)** | Dos casos **realmente** positivos, quantos o modelo encontrou? | Positivos **reais**: VP + FN | Linha “Real Positivo” |
| **Especificidade** | Dos casos **realmente** negativos, quantos o modelo descartou corretamente? | Negativos **reais**: VN + FP | Linha “Real Negativo” |

**Mesmos números, três respostas.** Um filtro analisa 1.000 manifestações enviadas a uma ouvidoria; 50 são denúncias graves. O filtro marca 80 como graves, das quais 40 realmente são (VP = 40, FP = 40, FN = 10, VN = 910). Precisão = 40/80 = **50%**; revocação = 40/50 = **80%**; especificidade = 910/950 ≈ **95,8%**; acurácia = 950/1.000 = **95%**. A acurácia alta convive com metade dos alertas errados.

**Qual métrica priorizar depende do custo do erro, não do nome do modelo.** Se deixar passar um positivo é grave (denúncia de risco à vida, fraude de alto valor), prioriza-se **revocação**, aceitando mais falsos positivos. Se cada alerta aciona um procedimento caro ou constrangedor para a pessoa apontada, prioriza-se **precisão**. Baixar o limiar de decisão tende a aumentar a revocação e reduzir a precisão; subir o limiar tende a fazer o contrário. Um item que afirma que uma alteração do limiar melhora **ao mesmo tempo e sempre** as duas métricas descreve um efeito que não se pode garantir.

#### Critério de julgamento 2: classificação ou regressão?

O que decide é o **tipo da variável-alvo**, e não o nome do algoritmo. Alvo categórico → classificação; alvo **quantitativo** → regressão (em mineração de dados, também chamada **estimação**). O alvo quantitativo **não precisa ser contínuo**: contagens, como o número de pedidos recebidos por dia, também são previstas por regressão.

- A **regressão logística** é um método de **classificação**: estima a probabilidade de uma classe e prevê desfecho categórico (aprovado/rejeitado, fraude/não fraude). O nome “regressão” vem da forma matemática do modelo, não da tarefa.
- Prever o **valor** de uma despesa é regressão. Prever se a despesa ficará na faixa “baixa”, “média” ou “alta” é classificação, embora as faixas tenham sido criadas a partir de números. A transformação do alvo muda a tarefa.
- Árvores de decisão servem às duas tarefas (árvore de classificação ou de regressão). Saber que o modelo é uma árvore não decide o item; saber o que ela prevê, sim.

#### Critério de julgamento 3: o que cada métrica de regressão informa

Com os erros de previsão $e_i = y_i - \hat{y}_i$:

$$\text{MAE} = \frac{1}{n}\sum |e_i| \qquad \text{RMSE} = \sqrt{\frac{1}{n}\sum e_i^2} \qquad R^2 = 1 - \frac{\sum e_i^2}{\sum (y_i - \bar{y})^2}$$

- **Unidade.** MAE e RMSE ficam na **unidade da variável-alvo** (reais, dias); o MSE fica na unidade ao quadrado; o $R^2$ não tem unidade.
- **Sensibilidade a erros grandes.** Para os mesmos erros, o **RMSE é sempre maior ou igual ao MAE**; os dois só coincidem quando todos os erros têm o mesmo tamanho absoluto. Exemplo: erros de 1, −1, 2 e −6 dias geram MAE = 10/4 = **2,5 dias** e RMSE = √(42/4) ≈ **3,24 dias**. O erro de 6 dias pesa muito mais no RMSE. Por isso, quando grandes erros são especialmente indesejáveis, o RMSE os destaca; quando se quer o erro típico menos influenciado por valores extremos, o MAE é mais robusto.
- **O que o $R^2$ é.** É a **redução relativa do erro quadrático** do modelo em comparação com uma referência que prevê sempre a média $\bar{y}$. $R^2 = 1$ indica previsões perfeitas; $R^2 = 0$ indica desempenho igual ao da média; $R^2$ **negativo** indica modelo pior que a média, o que pode ocorrer, por exemplo, em dados não usados no ajuste. Se $y$ é **constante**, o denominador $\sum (y_i - \bar{y})^2$ é **zero** e o $R^2$ não é definido; bibliotecas como o scikit-learn, por padrão, substituem esse caso por 1 (previsão perfeita) ou 0 (previsão imperfeita).
- **Regressão linear simples.** Os valores ajustados $\hat{y} = a + bx$ são função linear de $x$; por isso, se a inclinação $b$ **não é nula** e $x$ **varia**, a correlação entre $\hat{y}$ e $x$ tem **módulo 1** (sinal igual ao de $b$). Com $b = 0$, os ajustados são constantes e essa correlação não é definida.
- **O que o $R^2$ não diz.** Ele **não prova causalidade**, **não informa o sinal** da relação (reta crescente e reta decrescente podem ter o mesmo $R^2$) e, na regressão por mínimos quadrados avaliada nos próprios dados de ajuste, **não diminui** quando se acrescenta uma variável explicativa, mesmo inútil. Por isso um $R^2$ maior, obtido apenas com mais variáveis, não demonstra modelo melhor.

**Contraexemplo.** “Um modelo com $R^2$ = 0,90 mostra que a variável explicativa causa 90% da variação da variável dependente” está errado duas vezes: o $R^2$ não prova causa e não atribui a cada variável uma parcela causal.

---

## 2. Aprendizagem Não Supervisionada (*Unsupervised Learning*)

### 2.1 Definição e Mecânica Operacional
Na aprendizagem não supervisionada, o treinamento é conduzido **sem usar rótulos-alvo como sinais de supervisão**. Rótulos de referência podem existir para avaliação externa, mas não são usados pelo algoritmo para ensinar a tarefa:
$$\mathcal{D} = \{x_1, x_2, \dots, x_n\}$$
O algoritmo não recebe respostas prévias e não sabe *"o que procurar"*. Sua tarefa é **explorar a estrutura intrínseca, densidade e correlações dos dados** para descobrir padrões ocultos, agrupamentos naturais ou sintetizar representações simplificadas.

### 2.2 Principais Tarefas e Algoritmos Não Supervisionados
1. **Agrupamento (*Clustering*)**:
   - Divide os dados em grupos (*clusters*) com base na proximidade ou similaridade matemática (alta coesão interna e alta separação externa);
   - **K-Means**: Algoritmo particional baseado em centróides. Exige que o usuário defina previamente o número $k$ de clusters; calcula iterativamente a distância euclidiana das amostras até os centróides e recalcula o centro geométrico;
   - **DBSCAN (*Density-Based Spatial Clustering of Applications with Noise*)**: Agrupa pontos com base na densidade espacial. Vantagens vitais para prova: não exige a definição prévia de $k$ e é capaz de identificar *outliers* (ruídos) e clusters de formatos arbitrários não esféricos;
   - **Clustering Hierárquico (*Dendrogramas*)**: Aglomera amostras sucessivamente de baixo para cima (*bottom-up*) ou divide de cima para baixo (*top-down*).
2. **Redução de Dimensionalidade**:
   - Transforma um espaço com centenas de variáveis em um espaço com poucas variáveis preservando o máximo possível da variância original;
   - **PCA (*Principal Component Analysis* - Análise de Componentes Principais)**: Técnica linear que projeta os dados em eixos ortogonais não correlacionados (componentes principais);
   - *Finalidade prática*: Eliminar multicolinearidade, acelerar o treinamento de modelos e viabilizar a visualização gráfica em 2D ou 3D.
3. **Regras de Associação**:
   - Identifica relações de dependência frequente entre itens (análise de cesta de compras);
   - Algoritmo **Apriori**: mede suporte, confiança e *lift* entre itens associados.

### 2.3 Fronteira: discretização × agrupamento × classificação

As três operações produzem “grupos”, e a banca troca uma pela outra. O critério é perguntar **o que está sendo dividido** e **com base em quê**.

| Operação | O que divide | Com base em quê | Exemplo |
| :--- | :--- | :--- | :--- |
| **Discretização** | Os valores de **uma variável** numérica, em intervalos | Regra de corte escolhida pelo analista (larguras iguais, frequências iguais ou limites definidos) | Idade em faixas de 18–29, 30–44, 45–59 e 60 ou mais |
| **Agrupamento (*clustering*)** | Os **registros**, em grupos | Semelhança entre os registros em vários atributos, **sem rótulo prévio** | Cidadãos reunidos por padrão de uso do portal, sem categorias definidas antes |
| **Classificação** | Os **registros**, em classes **já definidas** | Modelo treinado com exemplos **rotulados** | Manifestações enquadradas em “reclamação”, “elogio” ou “denúncia” |

**Discretização é pré-processamento.** Ela prepara uma variável para análise ou para algoritmos que trabalham com categorias. Há duas formas clássicas de corte não supervisionado: **larguras iguais** (cada faixa cobre a mesma amplitude de valores, e algumas faixas podem ficar quase vazias) e **frequências iguais** (cada faixa recebe número semelhante de registros, e as amplitudes variam). Exemplo: rendas de 0 a 10.000 divididas em quatro faixas de **larguras iguais** dão intervalos de 2.500; se 80% das pessoas ganham menos de 2.500, a primeira faixa concentra quase todos. Com **frequências iguais**, cada faixa teria cerca de 25% das pessoas, e a primeira faixa seria bem mais estreita.

**Contraexemplos.**
- Dividir os registros em grupos pelo k-means, com base em várias variáveis, **não** é discretização: é agrupamento, porque o que se divide são registros, e não os valores de uma variável.
- Atribuir a cada registro uma categoria **conhecida de antemão** não é agrupamento: é classificação, que é supervisionada. O agrupamento descobre os grupos; não os recebe prontos.
- No k-means, o número de grupos *k* é definido **antes** do ajuste; no agrupamento hierárquico, constrói-se a hierarquia e escolhe-se depois o nível de corte.

---

## 3. Matriz comparativa sistemática entre os dois paradigmas

| Critério de Comparação | Aprendizagem Supervisionada | Aprendizagem Não Supervisionada |
| :--- | :--- | :--- |
| **Insumo de Dados** | Conjunto de dados **rotulado** ($x$ com rótulo $y$) | Conjunto de dados **não rotulado** (apenas $x$) |
| **Objetivo Primordial** | Prever um valor futuro ou classificar novas amostras em rótulos pré-existentes | Descobrir padrões intrínsecos, agrupamentos naturais ou reduzir dimensionalidade |
| **Feedback / Correção** | O modelo compara a sua previsão com o gabarito real e calcula o erro | Não há gabarito prévio nem feedback explícito de acerto/erro |
| **Principais Tarefas** | **Classificação** e **Regressão** | **Agrupamento (*Clustering*)**, **Redução de Dimensionalidade** e **Associação** |
| **Algoritmos Canônicos** | Regressão Linear/Logística, Árvores de Decisão, Random Forest, SVM, Naive Bayes, $k$-NN | K-Means, DBSCAN, Clustering Hierárquico, PCA, Apriori |
| **Custo de Obtenção de Dados** | **Muito alto**: rotular dados exige esforço humano e curadoria especializada | **Mais baixo**: dados brutos abundantes podem ser consumidos diretamente |
| **Métricas de Avaliação** | Acurácia, Precisão, Revocação, F1-Score, ROC-AUC, MSE, RMSE, $R^2$ | Coeficiente Silhouette, Índice Davies-Bouldin, Inércia (Elbow Method) |

---

## 4. O limiar intermediário: Aprendizagem Semissupervisionada e Auto supervisionada

Para evitar simplificações exageradas em prova, cabe destacar duas abordagens complementares:
1. **Aprendizagem Semissupervisionada (*Semi-Supervised*)**:
   - Utiliza uma **pequena quantidade de dados rotulados** combinada a um **grande volume de dados não rotulados**;
   - O algoritmo usa a porção rotulada para criar um classificador inicial preliminar e aplica esse modelo aos dados não rotulados para atribuir "pseudo-rótulos", refinando o aprendizado com custo financeiro e humano reduzido.
2. **Aprendizagem Autossupervisionada (*Self-Supervised*)**:
   - Técnica dominante no treinamento dos modelos de fundação e LLMs (como GPT e BERT);
   - Os alvos de treinamento são derivados dos próprios dados, como prever o **próximo token** a partir dos anteriores (modelos autorregressivos) ou prever **tokens mascarados** a partir do contexto (modelos do tipo BERT). São tarefas distintas e não devem ser misturadas num mesmo exemplo.

---

## 5. Casos progressivos de aplicação

### Caso 1: Detecção de notícias fraudulentas sobre votações legislativas
- **Cenário**: A equipe de Divulgação Institucional da Câmara constrói uma base de dados histórica contendo 10.000 publicações de redes sociais sobre projetos de lei, cada uma auditada manualmente e rotulada com as classes `"Fidedigna"` ou `"Desinformativa"`. Um algoritmo é treinado com essa base para analisar novas publicações em tempo real.
- **Análise**: Este é um caso puro de **Aprendizagem Supervisionada** na modalidade de **Classificação Binária**. O modelo opera sobre dados previamente rotulados por analistas humanos e tem por objetivo atribuir uma das duas categorias a novos textos recebidos.

### Caso 2: Identificação de perfis de engajamento de cidadãos no portal
- **Cenário**: O departamento de TI deseja entender como os milhões de usuários navegam pelo Portal da Câmara. A base possui dados de tempo de tela, páginas visitadas e termos pesquisados, mas ninguém sabe de antemão quais são os perfis de cidadãos existentes. O sistema roda um algoritmo K-Means e descobre a existência de três grupos distintos: pesquisadores acadêmicos, jornalistas políticos e cidadãos em busca de serviços do plenário.
- **Análise**: Exemplo clássico de **Aprendizagem Não Supervisionada** na modalidade de **Agrupamento (*Clustering*)**. Não havia rótulos preexistentes no banco de dados; o algoritmo encontrou sozinho a similaridade comportamental entre os perfis de navegação.

### Caso 3: Estimativa de custos orçamentários de novas proposições
- **Cenário**: Um órgão técnico da Câmara alimenta um modelo computacional com o texto de projetos de lei, número de beneficiários, índice de inflação e o impacto orçamentário real (em milhões de reais) apurado nos últimos 10 anos. O sistema agora recebe uma nova proposta legislativa e calcula uma estimativa de R$ 14,5 milhões de impacto anual.
- **Análise**: Trata-se de **Aprendizagem Supervisionada** na modalidade de **Regressão**, pois a variável-alvo prevista é um valor numérico contínuo (recursos orçamentários em reais).

### Caso 4: Compressão de variáveis de votação para visualização em mapa
- **Cenário**: Um analista possui uma tabela com os votos de 513 deputados em 2.000 matérias distintas ao longo da legislatura (uma matriz de 513 linhas por 2.000 colunas). Para plotar os parlamentares em um gráfico bidimensional (eixo X e eixo Y) e visualizar o alinhamento ideológico e proximidade partidária, ele aplica o algoritmo PCA.
- **Análise**: Aplicação de **Aprendizagem Não Supervisionada** na modalidade de **Redução de Dimensionalidade**. O PCA condensou 2.000 variáveis em 2 componentes principais sem necessitar de nenhum rótulo ideológico prévio fornecido aos dados.

---

## 6. Questões inéditas comentadas (Padrão Cebraspe)

### Questão 1 (Cebraspe / Inédita)
> A aprendizagem supervisionada difere da não supervisionada essencialmente pela presença de dados de treino rotulados, sendo a classificação e a regressão exemplos típicos de tarefas supervisionadas, ao passo que o agrupamento (*clustering*) constitui tarefa característica da aprendizagem não supervisionada.

- **Gabarito**: **CERTO**
- **Fundamentação**: O item sintetiza perfeitamente a divisão fundamental do Machine Learning. Havendo variável-alvo rotulada, a tarefa é supervisionada (classificação para alvos categóricos e regressão para alvos quantitativos). Não havendo rótulo, a tarefa é não supervisionada, sendo o agrupamento a sua manifestação mais célebre.

---

### Questão 2 (Cebraspe / Inédita)
> Em problemas de classificação supervisionada, a acurácia é sempre a métrica mais confiável e recomendada para avaliar a eficácia de um modelo preditivo, independentemente do nível de desbalanceamento existente entre as classes do conjunto de dados.

- **Gabarito**: **ERRADO**
- **Fundamentação**: A palavra *"sempre"* denuncia a clássica pegadinha do Cebraspe. Em bases de dados desbalanceadas (como detecção de fraudes ou ataques cibernéticos raros), a acurácia mascara completamente o fracasso do modelo. Nessas situações, **precisão, revocação, F1 e outras métricas adequadas ao custo de cada erro** podem revelar falhas ocultas pela acurácia. A escolha depende do objetivo e da prevalência da classe positiva.

---

### Questão 3 (Cebraspe / Inédita)
> O algoritmo K-Means é uma técnica de aprendizagem supervisionada voltada para problemas de regressão linear que ajusta automaticamente uma reta de projeção aos dados para minimizar a soma dos resíduos quadráticos.

- **Gabarito**: **ERRADO**
- **Fundamentação**: Erro duplo de taxonomia. O **K-Means** é um algoritmo clássico de **aprendizagem NÃO supervisionada** voltado para tarefas de **agrupamento (*clustering*)**, e não de regressão. Quem ajusta retas com base na minimização de resíduos quadráticos (MQO) é a Regressão Linear.

---

### Questão 4 (Cebraspe / Inédita)
> A Análise de Componentes Principais (PCA) é uma técnica de aprendizagem não supervisionada empregada na redução de dimensionalidade de conjuntos de dados multivariados, preservando a maior quantidade possível de variância original das variáveis preditoras em novas dimensões ortogonais e não correlacionadas.

- **Gabarito**: **CERTO**
- **Fundamentação**: O PCA constrói componentes ortogonais que, sob a covariância usual dos dados, são não correlacionados, ordenando-os por variância explicada. A redução da dimensionalidade conserva **o máximo possível de variância para o número de componentes escolhido**, sem garantir preservação integral da informação original. O núcleo do item está correto.

---

### Questão 5 (Cebraspe / Inédita)
> A revocação (*recall*) afere a proporção de previsões positivas que estavam efetivamente corretas, enquanto a precisão (*precision*) quantifica a habilidade do modelo preditivo em identificar e recuperar todas as instâncias positivas reais existentes na base de dados.

- **Gabarito**: **ERRADO**
- **Fundamentação**: O enunciado promoveu uma **inversão de conceitos**:
  - A habilidade do modelo em acertar entre as amostras que ele classificou como positivas é a **Precisão** ($VP / (VP + FP)$);
  - A habilidade do modelo em localizar e capturar todas as amostras positivas reais existentes é a **Revocação / Sensibilidade** ($VP / (VP + FN)$).

---

### Questão 6 (Cebraspe / Inédita)
> Na aprendizagem semissupervisionada, combina-se uma quantidade relativamente modesta de dados previamente rotulados a um volume expressivo de dados não rotulados durante a fase de treinamento, visando a aprimorar a capacidade preditiva do sistema a um custo operacional inferior ao exigido pela rotulagem manual integral.

- **Gabarito**: **CERTO**
- **Fundamentação**: A aprendizagem semissupervisionada combina dados rotulados e não rotulados para aproveitar informação adicional no treinamento. Pode reduzir a necessidade de anotação, mas **ganho preditivo e redução de custos dependem da qualidade e distribuição dos dados**. O item descreve uma finalidade típica, não uma garantia de resultado.

---

## Itens reais que exigem os critérios deste artigo

Cebraspe, gabarito definitivo conferido na grade oficial; enunciados não reproduzidos.

- **Regressão logística como classificação e regressão linear como método preditivo.** Agência Nacional de Transportes Terrestres (ANTT) 2023, Especialista em Regulação, caderno 951_ANTT_001_01, itens 2 e 15.
- **Discretização por frequências iguais.** Ministério do Planejamento e Orçamento (MPO) 2024, Analista de Planejamento e Orçamento, Gestão de Dados Orçamentários, caderno 958_MPO_ANALISTA_006_01, item 85 (seção 2.3).
- **Quando priorizar a revocação.** Agência Nacional de Telecomunicações (ANATEL) 2024, Especialista em Regulação, Ciências de Dados, caderno 961_ANATEL_002_01, item 98 (critério 1: prioridade da revocação diante do custo dos falsos positivos; não envolve cálculo).
- **Agrupamento × classificação.** Polícia Federal 2025, Perito Criminal, caderno 106_PF_CB1_01, item 15 (seção 2.3).
- **Treino rotulado, k-means com *k* prévio e PCA sem rótulo.** Superintendência de Seguros Privados (SUSEP) 2025, Analista Técnico de Tecnologia da Informação e Ciência de Dados, caderno 065_SUSEP_004_01, itens 52, 53 e 55.

**Pendência de fonte.** Não há, entre os itens reais verificados e não reservados do banco, item sobre o **cálculo** de MAE ou RMSE, sobre os **limites do $R^2$** ou sobre os **denominadores** de precisão e revocação. O critério 3 e a parte de denominadores do critério 1 se apoiam nas definições técnicas citadas em “Fontes consultadas e vigência” (documentação do scikit-learn e manuais de aprendizagem estatística), e não em item de prova.

## 7. Heurísticas para a prova da Câmara dos Deputados

1. **Rótulo $\rightarrow$ O grande divisor de águas**:
   - Tem rótulo / resposta certa / gabarito $\rightarrow$ **Supervisionada**.
   - Não tem rótulo / busca padrões ocultos / grupos naturais $\rightarrow$ **Não Supervisionada**.
2. **Tarefa Supervisionada**:
   - O que o modelo prevê é categoria / classe / texto discreto (ex.: *"Aprovado"* ou *"Reprovado"*) $\rightarrow$ **Classificação**.
   - O que o modelo prevê é número / valor financeiro / tempo / contagem (ex.: R$ 54,20; 12,5 dias; 37 pedidos) $\rightarrow$ **Regressão**.
3. **Métricas de Classificação**:
   - Base desbalanceada $\rightarrow$ Fuja da *Acurácia*; use **Precisão, Revocação e F1-Score**.
   - Se falsos positivos têm custo elevado, considere priorizar **precisão**, sem ignorar revocação e taxa-base.
   - Se falsos negativos têm custo elevado, considere priorizar **revocação**, examinando também precisão e as consequências dos falsos positivos.

---

## Fontes consultadas e vigência

- **RUSSELL, Stuart; NORVIG, Peter**: *Inteligência Artificial: Uma Abordagem Moderna*. 4ª ed., Elsevier / GEN LTC.
- **BISHOP, Christopher M.**: *Pattern Recognition and Machine Learning*. Springer.
- **HASTIE, Trevor; TIBSHIRANI, Robert; FRIEDMAN, Jerome**: *The Elements of Statistical Learning*. 2ª ed., Springer.
- **Documentação Scikit-Learn**: *Supervised and Unsupervised Learning User Guide*; página da função `r2_score` (https://scikit-learn.org/stable/modules/generated/sklearn.metrics.r2_score.html), para o $R^2$ negativo e o caso de $y$ constante.

> **Revisão técnica (11/11/2026):** corrigidos limites do $R^2$, distinção entre objetivos autossupervisionados e linguagem absoluta sobre métricas. O exemplo de 99% de acurácia em dados desbalanceados continua ilustrativo. Questões inéditas não equivalem a itens oficiais da banca.

> **Auditoria de questões C/E, segunda passagem (11/11/2026):** Q1–Q6 cotejadas quanto à consistência interna com as definições do artigo. **Gabaritos preservados (C, E, E, C, E, C)**; comentários de PCA e aprendizagem semissupervisionada qualificados. Revisão conceitual dirigida, sem certificação por corpus de questões reais Cebraspe.

---

## Caso progressivo: sensibilidade, especificidade e taxa-base

Uma equipe usa um classificador para sinalizar documentos com possível problema em um acervo de **10.000 registros**. Este é um exemplo **hipotético de cálculo**, não um dado sobre a Câmara.

- Há **100 casos realmente positivos (1%)** e 9.900 negativos.
- O classificador tem **sensibilidade de 90%**: identifica corretamente 90 positivos (**VP**) e deixa passar 10 (**FN**).
- Tem **especificidade de 95%**: classifica corretamente 9.405 negativos (**VN**) e sinaliza incorretamente 495 (**FP**).
- A **precisão** dos alertas, ou valor preditivo positivo, é `VP/(VP+FP)=90/(90+495)=90/585≈15,38%`.

Uma sensibilidade de 90% e especificidade de 95% **não** significam que 90% ou 95% dos alertas sejam verdadeiros. Como casos positivos são raros, um número relativamente pequeno de erros entre os muitos negativos produz **mais falsos alertas do que acertos**. Para decidir se um órgão deve adotar o sistema, também é necessário examinar custos de falsos positivos, falsos negativos, impacto sobre pessoas e procedimento de revisão.

**Caso com única variável alterada:** mantendo os mesmos parâmetros do modelo, se a prevalência fosse maior, a precisão dos alertas também poderia aumentar. Portanto, desempenho de um classificador **depende da população em que é aplicado**, e métricas isoladas podem induzir a erro.

> **Questão inédita C/E:** Em uma população com apenas 1% de casos positivos, um classificador com 90% de sensibilidade e 95% de especificidade terá obrigatoriamente 95% dos alertas positivos corretos.

**Gabarito: ERRADO.** Neste exemplo, a precisão é aproximadamente **15,38%**. A confusão decisiva é entre **especificidade**, calculada entre negativos reais, e **precisão**, calculada entre alertas positivos.

**Relações:** [[3 - Materias/Informatica/23 - etica em ia vieses discriminacao transparencia e revisao humana|Vieses e supervisão humana]]; [[3 - Materias/Informatica/24 - dado informacao variavel atributo indicador e metrica|Denominador, população e indicador]].
