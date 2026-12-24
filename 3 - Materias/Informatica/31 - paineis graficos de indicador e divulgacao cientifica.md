---
articleId: art-433f3bd275dc8c38
articleAliases: ["3 - Materias/Informatica/31 - paineis graficos de indicador e divulgacao cientifica.md"]
title: "Painéis, gráficos de indicador e divulgação científica"
type: "conceito"
status: "ativo"
created: 2026-12-24
updated: 2026-12-24
---

# Painéis, gráficos de indicador e divulgação científica

## Situação de partida

A coordenação de estudos da Agência Nacional de Proteção de Dados (ANPD) terminou uma pesquisa sobre comunicações de incidentes de segurança. O Conselho Diretor pede **uma tela** para acompanhar, toda semana, se a análise das comunicações está dentro da meta de prazo. A assessoria de comunicação pede **um texto** para explicar o resultado da pesquisa à sociedade. São dois produtos diferentes, com públicos e regras diferentes: o primeiro é um **painel com indicadores**; o segundo é **divulgação científica**.

O edital da ANPD cobra, em Metodologia de pesquisa e produção de conhecimento, os subitens 7.2 (gráficos, painéis e indicadores) e 7.3 (comunicação de resultados de pesquisa). A escolha do gráfico pela pergunta, as ferramentas de inteligência de negócios e a narrativa com dados estão em [[3 - Materias/Informatica/26 - visualizacao de dados selecao de grafico pela pergunta analitica|Visualização de dados: seleção de gráficos pela pergunta analítica, variáveis e carga cognitiva]], [[3 - Materias/Informatica/29 - power bi tableau e data studio comparativo e funcoes|Power BI, Tableau e Looker Studio: arquitetura, modelagem, funções DAX e casos de uso no setor público]] e [[3 - Materias/Informatica/30 - storytelling com dados estrutura narrativa contexto e persuasao|Storytelling com dados: estrutura narrativa, contexto, decluttering e eficácia comunicativa]]. Este artigo cobre três pontos que esses textos não definem: o que é um painel, para que serve um gráfico de indicador e o que é divulgação científica.

## 1. Painel (dashboard): visão consolidada para decidir

**Painel** (em inglês, *dashboard*) é a apresentação visual, em **uma única tela**, das informações mais importantes para acompanhar uma situação e **apoiar decisões**, reunindo indicadores-chave e gráficos de leitura rápida, em geral atualizados periodicamente. O critério que decide se algo é painel tem três partes:

1. **Consolidação:** junta, num só lugar, medidas que estariam espalhadas em várias fontes ou relatórios.
2. **Leitura de relance:** o usuário entende a situação geral em segundos, sem rolar páginas nem ler parágrafos.
3. **Finalidade de monitorar e decidir:** mostra o que precisa de atenção (o que está fora da meta, o que piorou), e não tudo o que se sabe.

**Contraexemplo:** um relatório de cinquenta páginas com tabelas detalhadas de cada comunicação de incidente é útil para auditoria, mas não é painel: não é consolidado em uma tela nem feito para leitura rápida.

### Painel × relatório × gráfico isolado

| Produto | Pergunta que responde | Quando usar |
|---|---|---|
| **Painel** | "Como estamos agora, e onde agir?" | acompanhamento contínuo por gestores; poucas medidas-chave |
| **Relatório analítico** | "O que aconteceu, por quê e com que detalhe?" | explicação, registro, prestação de contas |
| **Gráfico isolado** | "Qual é a resposta a esta pergunta específica?" | apresentação de um achado, num texto ou numa fala |

### Tipos de painel: estratégico, tático e operacional

Uma classificação muito usada separa os painéis pelo **nível de decisão** que apoiam:

| Tipo | Usuário típico | Horizonte | Exemplo aplicado à ANPD |
|---|---|---|---|
| **Estratégico** | alta direção | metas de longo prazo, poucos indicadores agregados | percentual de metas do plano estratégico atingidas no ano |
| **Tático** (ou analítico) | gerências | tendências, comparações, filtros para investigar causas | tempo médio de análise por tipo de incidente, por trimestre |
| **Operacional** | equipes | acompanhamento do dia a dia, atualização frequente | fila de comunicações aguardando triagem hoje |

<!-- fonte-doutrinaria: Stephen Few, Information Dashboard Design, O'Reilly, 2006, cap. 2 (painéis por papel: estratégico, analítico e operacional); Wayne W. Eckerson, Performance Dashboards, 2ª ed., Wiley, 2010 (operacional, tático e estratégico). Sem citação literal. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Limites que a banca pode explorar:**

- Painel **não substitui** a análise: mostra o sintoma (o prazo médio subiu), não a causa.
- Mais gráficos não tornam o painel melhor; excesso de elementos aumenta a carga cognitiva (ver [[3 - Materias/Informatica/30 - storytelling com dados estrutura narrativa contexto e persuasao|Storytelling com dados]]).
- Interatividade (filtros, detalhamento) é comum, mas não é o que define o painel; um painel impresso, de uma página, continua sendo painel se consolidar os indicadores-chave para decisão.

## 2. Gráficos de indicador (KPI): status frente à meta

**Indicador-chave de desempenho** (em inglês, *key performance indicator*, KPI) é o indicador escolhido para acompanhar uma prioridade. A distinção entre métrica, indicador e KPI está em [[3 - Materias/Informatica/24 - dado informacao variavel atributo indicador e metrica|Dado, informação, variável, atributo, indicador e métrica: hierarquia e distinções operacionais]].

**Gráfico de indicador** é o elemento visual que mostra **um único indicador** e sua **situação em relação a uma meta** ou faixa de referência. Responde à pergunta "estamos dentro ou fora do esperado?". Formas comuns:

| Forma | Como mostra o status | Cuidado |
|---|---|---|
| **Cartão** (*card*) com número | valor atual em destaque, muitas vezes com seta ou cor (verde, amarelo, vermelho) e variação em relação ao período anterior | sem a meta ou o período de comparação, o número sozinho não diz se é bom ou ruim |
| **Medidor** (*gauge*, "velocímetro") | ponteiro sobre uma escala com faixas, com a meta marcada | ocupa muito espaço para um único número |
| **Gráfico de bala** (*bullet chart*) | barra do valor atual sobre faixas qualitativas, com um traço na meta | mais compacto que o medidor; permite empilhar vários indicadores |
| **Barra de progresso** | percentual atingido de uma meta acumulada | só faz sentido se houver meta total definida |

**Gráfico de indicador × gráfico de barras ou colunas.** O gráfico de indicador mostra o **status de uma medida frente à meta**; barras e colunas **comparam valores entre categorias** (por exemplo, número de comunicações por setor econômico). Usar medidores para comparar quinze setores obrigaria o leitor a olhar quinze ponteiros: a pergunta de comparação pede barras ordenadas.

**Exemplo aplicado:** meta de analisar 80% das comunicações de incidente em até 30 dias. O cartão mostra "72% (meta 80%)" em amarelo, com seta para cima em relação ao mês anterior. Ao lado, um gráfico de barras compara o percentual por tipo de incidente. São duas perguntas, dois gráficos.

## 3. Divulgação científica: reformular o discurso da ciência para outro público

**Divulgação científica** é a comunicação de conhecimento científico para o **público não especializado**. Uma descrição clássica, da linguista Jacqueline Authier-Revuz, trata a divulgação como **atividade de reformulação**: um **discurso-fonte** (o da ciência, escrito por especialistas para especialistas) é transformado em um **discurso segundo**, dirigido a outro público. A reformulação muda vocabulário, estrutura, exemplos e suporte, mas deve **preservar o conteúdo essencial**, incluindo os **limites e incertezas** do resultado.

**O que muda e o que não pode mudar:**

| Na reformulação | Pode mudar | Não pode mudar |
|---|---|---|
| Vocabulário | termos técnicos explicados ou substituídos ("confundidor" → "outro fator que influencia os dois") | o sentido do resultado |
| Estrutura | começar pela conclusão e pelo impacto, não pelo método | a relação entre evidência e conclusão |
| Exemplos e imagens | casos do cotidiano, analogias, infográficos | a magnitude dos números |
| Incerteza | linguagem mais simples ("os dados sugerem") | a existência da incerteza (transformar associação em causa, hipótese em certeza) |

**Divulgar não é só resumir.** Resumir encurta um texto para o **mesmo** público; divulgar reescreve para **outro** público, com outro repertório. Um resumo técnico do artigo científico, com os mesmos termos, não é divulgação.

**Uma visão concorrente:** parte da literatura brasileira critica a ideia de que o texto de divulgação seja apenas um "segundo discurso" dependente do original e o trata como **gênero discursivo próprio**, com finalidade e condições de produção específicas. Para prova, a formulação da reformulação do discurso-fonte é a que já apareceu em item real.

### Difusão, disseminação e divulgação

Uma taxonomia muito usada no Brasil separa os termos pelo **público**:

| Termo | Público | Exemplo aplicado à ANPD |
|---|---|---|
| **Difusão científica** | termo amplo: todo processo de circulação de informação científica | engloba os dois abaixo |
| **Disseminação** (comunicação científica) | **especialistas**, entre pares, com linguagem técnica | artigo em periódico sobre eficácia de sanções de proteção de dados |
| **Divulgação** | **público leigo** | guia em linguagem simples, nota à imprensa, vídeo explicativo sobre os resultados |

<!-- fonte-doutrinaria: Jacqueline Authier-Revuz, "La mise en scène de la communication dans des discours de vulgarisation scientifique", Langue française, n. 53, 1982 (divulgação como reformulação de um discurso-fonte em discurso segundo); Lilian Márcia Simões Zamboni, Cientistas, jornalistas e a divulgação científica, Autores Associados, 2001 (divulgação como gênero discursivo próprio); Wilson da Costa Bueno, "Comunicação científica e divulgação científica: aproximações e rupturas", Informação & Informação, v. 15, n. esp., 2010 (difusão, disseminação e divulgação). Sem citação literal. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Situação aplicada:** a pesquisa da ANPD concluiu que comunicações de incidente feitas por empresas com encarregado nomeado são, **em média**, mais completas, num estudo observacional. A nota de divulgação pode dizer "empresas com encarregado tendem a comunicar incidentes de forma mais completa". Não pode dizer "nomear encarregado faz as comunicações ficarem completas": isso transforma associação em causa, alterando o conteúdo do discurso-fonte.

## Como a Cebraspe pode cobrar

Itens reais do Centro Brasileiro de Pesquisa em Avaliação e Seleção e de Promoção de Eventos (Cebraspe) com gabarito definitivo conferido; enunciados não reproduzidos.

- **Painel.** [Ministério do Planejamento e Orçamento (MPO) 2024, caderno 958_MPO_ANALISTA_006_01, item 88](https://cdn.cebraspe.org.br/concursos/mpo_24/arquivos/958_MPO_ANALISTA_006_01.PDF): o item descrevia painéis como visão ampla e consolidada, em uma tela, para apoiar decisões (seção 1). A armadilha possível é tratar painel como relatório extenso.
- **Gráfico de indicador × barras.** MPO 2024, mesmo caderno, item 90: gráficos de indicador mostram o status de uma medida frente à meta, e barras ou colunas comparam valores entre categorias (seção 2).
- **Divulgação científica como reformulação.** [Ministério da Ciência, Tecnologia e Inovação e Instituto Nacional do Semiárido (MCTI/INSA) 2025, caderno 036_MCTIINSA_014_01, item 109](https://cdn.cebraspe.org.br/concursos/MCTI_INSA_24/arquivos/036_MCTIINSA_014_01.PDF) (cargo de gestão da informação e popularização do conhecimento): o item descrevia a divulgação científica como reformulação do discurso-fonte da ciência em um segundo discurso adaptado à sociedade (seção 3).

## Itens autorais para treino (não oficiais)

Item autoral, não oficial.

**Item 1.** A coordenação de fiscalização montou uma tela com doze tabelas detalhadas, uma por setor econômico, com todas as colunas do processo de cada fiscalização. Para o gestor que precisa saber, em segundos, quais setores estão acima do prazo médio, essa tela cumpre a função de painel.

**Gabarito: Errado.** A tela reúne dados, mas não os consolida para leitura rápida nem destaca o que exige atenção. Um painel mostraria um indicador de prazo por setor, com os que estão fora da meta em evidência. **Variação:** se a mesma tela trouxesse, no topo, um cartão com o percentual de fiscalizações dentro do prazo e um gráfico de barras ordenado por setor, ela passaria a funcionar como painel, mesmo com as tabelas abaixo para detalhamento.

**Item 2.** Para mostrar se o percentual de processos concluídos no prazo está acima ou abaixo da meta anual, um gráfico de bala com a meta marcada é escolha adequada; para comparar esse percentual entre vinte unidades, um gráfico de barras ordenado é mais adequado do que vinte medidores.

**Gabarito: Certo.** Cada pergunta pede um gráfico: status frente à meta (gráfico de indicador) e comparação entre categorias (barras).

**Item 3.** Uma nota de divulgação científica que substitua os termos técnicos de um estudo por linguagem cotidiana e passe a apresentar como certa uma conclusão que o estudo trata como hipótese continua sendo reformulação adequada, porque o público leigo não precisa conhecer as incertezas da pesquisa.

**Gabarito: Errado.** A reformulação pode mudar o vocabulário, mas deve preservar o conteúdo essencial, inclusive os limites do resultado. Converter hipótese em certeza altera o discurso-fonte.

## Tensões e pegadinhas

- **Painel = muitos gráficos:** errado; painel é consolidação para decidir, com poucas medidas-chave.
- **Painel = relatório interativo:** errado; interatividade não define painel.
- **Medidor serve para comparar categorias:** errado; comparação pede barras ou colunas.
- **Número em destaque basta:** errado; sem meta ou referência, o cartão não mostra status.
- **Divulgar = resumir:** errado; divulgar é reformular para outro público.
- **Simplificar = eliminar incerteza:** errado; a incerteza é parte do conteúdo.

## Relações com outros temas

- [[3 - Materias/Informatica/27 - histograma barras e linhas distincao dos eixos e aplicacoes|Histograma, gráficos de barras e gráficos de linhas: distinção dos eixos, escalas e aplicações]]: gráficos de comparação e de tendência.
- [[3 - Materias/Metodologia de Pesquisa/08 - comunicacao de riscos|Comunicação de riscos: incerteza, percepção e públicos]]: comunicar incerteza a públicos não especializados.
- [[3 - Materias/Metodologia de Pesquisa/01 - problema de pesquisa hipoteses e validacao|Problema de pesquisa, hipóteses, variáveis e validação de resultados em regulação]]: associação × causa e limites do resultado.

## Fontes

- Conceitos de painel, gráfico de indicador e divulgação científica: literatura de visualização de dados, inteligência de negócios e comunicação científica, apresentada sem citação literal e sem numeração de edição.
- Itens reais: corpus de referência da preparação ANPD 2026/27, com cadernos e gabaritos definitivos oficiais da Cebraspe.
