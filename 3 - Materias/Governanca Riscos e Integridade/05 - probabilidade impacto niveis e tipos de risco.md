---
articleId: art-ee15fb032e7b0355
articleAliases: ["3 - Materias/Governanca Riscos e Integridade/05 - probabilidade impacto niveis e tipos de risco.md"]
title: "Probabilidade, impacto e níveis de risco; riscos inerentes, residuais, individuais, coletivos e sistêmicos"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-24
aliases:
  - "Matriz de riscos: probabilidade e impacto"
  - "Risco inerente e risco residual"
  - "Riscos individuais, coletivos e sistêmicos"
---

# Probabilidade, impacto e níveis de risco; riscos inerentes, residuais, individuais, coletivos e sistêmicos

## Problema de partida

A agência reguladora do artigo anterior identificou dois riscos no seu processo de fiscalização. **Risco A:** um servidor erra o prazo de um ofício a uma empresa. Acontece várias vezes por ano, mas o efeito é pequeno: basta reenviar. **Risco B:** uma decisão sancionadora é anulada na Justiça por falha no processo, liberando um grande controlador de dados de uma multa relevante e abalando a credibilidade da agência. É raro, mas grave. **Qual dos dois é "maior"? E se a agência já tem controles para o Risco B, quanto risco ainda sobra?**

Este artigo dá as ferramentas para medir e classificar riscos, em quatro blocos:

1. **Probabilidade e impacto**: as duas dimensões de medida.
2. **Nível de risco**: como combiná-las (matriz, escalas, critérios).
3. **Risco inerente e residual**: o efeito dos controles.
4. **Tipos de risco**: individual, coletivo e sistêmico (quem sofre o efeito e como ele se propaga) e as classificações por natureza.

O processo em que essas medidas são usadas (contexto, identificação, análise, avaliação, tratamento, monitoramento) está em [[3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000|Processo de gestão de riscos]]. A medida acontece na **análise**; a comparação com os critérios, na **avaliação**. As escalas abaixo seguem a lógica dos referenciais técnicos usados no setor público, como a norma brasileira (NBR) ISO 31000, da Associação Brasileira de Normas Técnicas (ABNT), versão da norma da International Organization for Standardization (ISO), e os modelos do *Committee of Sponsoring Organizations of the Treadway Commission* (COSO), descritos pelo Tribunal de Contas da União (TCU) e pela doutrina.

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão de riscos, governança e conformidade, subitens 1.2 (probabilidade, impacto e níveis de risco), 1.3 (riscos inerentes e residuais) e 1.4 (riscos individuais, coletivos e sistêmicos).

<!-- fonte-doutrinaria: escalas, matrizes e faixas deste artigo são exemplos didáticos, como o próprio texto declara; a lógica segue ABNT NBR ISO 31000:2018, subseção 6.4.3 (análise de riscos), e IEC 31010:2019 (técnicas de avaliação de riscos, entre elas a matriz de consequência e probabilidade). Nenhuma escala aqui é norma oficial. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

## 1. Probabilidade e impacto

**Probabilidade** (ou verossimilhança) é **a chance de o evento ocorrer** num período definido. Pode ser estimada por **frequência histórica** (quantas vezes ocorreu nos últimos anos), por **julgamento de especialistas** ou por modelos. Quanto menos dados, maior a incerteza da própria estimativa.

**Impacto** (ou consequência) é **o efeito do evento sobre os objetivos**, se ele ocorrer. Um mesmo evento pode ter impactos em várias dimensões: financeira, operacional, legal e de conformidade, **reputacional** e, no caso de dados pessoais, sobre **direitos dos titulares**.

| Nota | Probabilidade (exemplo de descritor) | Impacto (exemplo de descritor) |
| --- | --- | --- |
| 1 | **Rara**: pode ocorrer só em circunstâncias excepcionais | **Muito baixo**: efeito desprezível sobre o objetivo |
| 2 | **Improvável** | **Baixo** |
| 3 | **Possível** | **Médio** |
| 4 | **Provável** | **Alto** |
| 5 | **Quase certa**: esperada na maioria das circunstâncias | **Muito alto**: compromete o objetivo |

**As duas dimensões são independentes.** Um evento pode ser muito provável e pouco grave (Risco A) ou raro e muito grave (Risco B). Decidir a resposta olhando só uma das dimensões é erro técnico e de prova: não se define significância de risco sem probabilidade **e** impacto.

**A Lei Geral de Proteção de Dados Pessoais (LGPD) usa as mesmas duas dimensões.** Ao formular regras de boas práticas, controladores e operadores consideram **"a probabilidade e a gravidade dos riscos e dos benefícios"** do tratamento (art. 50, § 1º); o programa de governança em privacidade leva em conta **"a probabilidade e a gravidade dos danos para os titulares"** (art. 50, § 2º).

**Impacto reputacional existe sem efeito financeiro.** A perda de confiança de titulares, regulados e do Judiciário na agência é impacto relevante mesmo que não haja prejuízo em dinheiro.

## 2. Nível de risco: combinar as dimensões

**Nível de risco** (ou magnitude) é a medida que resulta da **combinação** de probabilidade e impacto. A forma mais usada em escalas de 1 a 5 é o produto **P × I**, que vai de 1 a 25, apresentado numa **matriz de riscos** (ou mapa de calor):

| Probabilidade ↓ / Impacto → | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| **5** | 5 | 10 | 15 | 20 | 25 |
| **4** | 4 | 8 | 12 | 16 | 20 |
| **3** | 3 | 6 | 9 | 12 | 15 |
| **2** | 2 | 4 | 6 | 8 | 10 |
| **1** | 1 | 2 | 3 | 4 | 5 |

**Faixas de nível (exemplo de critério aprovado pela alta administração):** 1 a 4 **baixo** (aceitar e monitorar); 5 a 9 **médio** (tratar conforme oportunidade); 10 a 15 **alto** (tratar com prioridade); 16 a 25 **extremo** (tratamento imediato e comunicação à direção).

**Aplicação ao problema de partida:**

- **Risco A:** P = 5 (quase certo) × I = 1 (muito baixo) = **5 → médio**.
- **Risco B:** P = 2 (improvável) × I = 5 (muito alto) = **10 → alto**.

O Risco B é prioritário, embora ocorra menos. A frequência isolada enganaria a decisão.

**Limites da matriz (cobrados em itens de interpretação):**

- Escalas de 1 a 5 são **ordinais**: dizem a ordem, não a distância. Multiplicar notas é convenção útil, não medida exata. Um risco 20 não é "o dobro" de um risco 10.
- **Mesma nota, perfis diferentes:** 5 × 1 e 1 × 5 dão 5, mas pedem respostas distintas (o primeiro pede eficiência e rotina; o segundo, plano de contingência). Por isso muitas organizações dão **peso maior ao impacto** ou tratam separadamente riscos de impacto catastrófico.
- O nível só tem significado **diante dos critérios** definidos na etapa de contexto. "Alto" sem critério é opinião.

**Apetite e tolerância (só a ideia, para situar o nível).** **Apetite a risco** é o quanto de risco a organização aceita buscar para cumprir seus objetivos; **tolerância** é a variação aceitável em torno de um objetivo específico. São eles que fixam as faixas da matriz. O tema, com seus limites jurídicos, é desenvolvido na unidade de riscos a direitos fundamentais desta matéria.

### Não confundir com outras ferramentas de priorização

| Ferramenta | O que mede | Fronteira |
| --- | --- | --- |
| **Matriz de riscos (P × I)** | Eventos **futuros e incertos** | Mede risco |
| **Matriz GUT** (Gravidade, Urgência, Tendência) | **Problemas** existentes, por gravidade, urgência e **tendência** (se piora com o tempo) | A **tendência**, e não a urgência, mede o agravamento com o tempo; maior pontuação indica prioridade, mas empates existem |
| **5W2H** | Plano de ação (o quê, por quê, onde, quando, quem, como, quanto) | Não prioriza nem mede risco |
| **Matriz RACI** | Papéis (responsável, aprovador, consultado, informado) | Não avalia risco |
| **Materialidade, relevância e risco** em auditoria | Critérios para escolher **o que fiscalizar** | A Lei nº 14.133/2021 manda os órgãos de controle adotarem critérios de **oportunidade, materialidade, relevância e risco** na fiscalização (art. 170) |

## 3. Risco inerente e risco residual

| | Risco inerente | Risco residual |
| --- | --- | --- |
| Pergunta | Qual é o risco **antes** de considerar as respostas e os controles da gestão? | Qual é o risco que **permanece depois** da resposta e dos controles? |
| Uso | Mostra a exposição "natural" da atividade e o tamanho do esforço de controle | Mostra se a exposição atual está dentro do apetite; é o que se aceita ou se trata de novo |

**Cálculo com o Risco B:**

1. **Inerente:** sem controles específicos, a anulação judicial por falha processual teria P = 4 e I = 5 → **20 (extremo)**.
2. **Controles existentes:** revisão jurídica obrigatória de toda decisão sancionadora e lista de verificação do devido processo. Eles **reduzem a probabilidade** de 4 para 2; o impacto, se ocorrer, continua 5.
3. **Residual:** 2 × 5 = **10 (alto)**. Ainda acima do critério de aceitação; a agência decide tratar mais (por exemplo, capacitação e modelo padronizado de decisão).

**Regras que decidem itens:**

- **Controles podem agir sobre a probabilidade, sobre o impacto ou sobre ambos.** Um plano de contingência não evita o evento, mas reduz a consequência.
- **O risco residual nunca é zero.** Nem controle automatizado, nem boa governança eliminam todo o risco; eles o gerenciam. Afirmar que um controle "elimina totalmente" o risco é erro típico.
- **Residual não é "o risco que não foi identificado".** É o que sobra **depois da resposta** a riscos identificados. Riscos não identificados são outro problema (falha na identificação).
- **Residual não precisa ser baixo para ser residual.** Se os controles forem fracos, o residual pode ficar próximo do inerente; continua sendo residual.
- **A avaliação do residual depende da eficácia real dos controles.** Controle desenhado mas não executado não reduz nada. Por isso o monitoramento testa o funcionamento, não só a existência.

**Relação com a análise.** Ao analisar, a organização considera **os controles existentes**: identificar e analisar riscos sem olhar os controles já em funcionamento distorce o nível. A comparação inerente × residual é justamente o modo de explicitar o efeito desses controles. O exemplo do art. 16 da Instrução Normativa Conjunta do antigo Ministério do Planejamento e da Controladoria-Geral da União (IN Conjunta MP/CGU) nº 1/2016 e o distrator sobre "eficácia comprovada" estão em [[3 - Materias/Auditoria Governamental/05 - governanca riscos controles e tres linhas#Um mesmo controle: risco, desenho e funcionamento|Um mesmo controle: risco, desenho e funcionamento]].

## 4. Tipos de risco

### 4.1 Individual, coletivo e sistêmico: quem sofre e como se propaga

Este é o subitem 1.4 do edital. A classificação responde a uma pergunta diferente da matriz: **quem é atingido e de que maneira o dano se espalha?** Não há, nas fontes legais consultadas, uma definição legal única dos três termos; o quadro abaixo é a construção doutrinária usada na gestão de riscos e na regulação de dados e plataformas, ancorada nos dispositivos indicados.

<!-- fonte-conferida: não há definição legal de risco individual, coletivo ou sistêmico nas normas lidas: o Decreto nº 8.771/2016, com a redação do Decreto nº 12.975/2026, usa "riscos sistêmicos" sem defini-los (art. 16-C) e define apenas "falha sistêmica" (art. 16-B, § 1º), conferidos no arquivo de fontes em 24/12/2026; a LGPD (arts. 22 e 48) não define os termos. Na UE, o art. 34, n.º 1, do DSA (EUR-Lex, 23/12/2026) enumera as categorias de riscos sistémicos, e o art. 3º (PDF oficial em português, pp. 42 a 44, lido em 24/12/2026) não define "risco sistémico". O quadro é construção doutrinária, como o texto declara. -->

| Tipo | Critério | Exemplo em proteção de dados e ambiente digital | Âncora normativa |
| --- | --- | --- | --- |
| **Individual** | O dano recai sobre **uma pessoa determinada**, e sua avaliação depende da situação dela | Um titular tem seus dados de saúde expostos por erro de envio de um e-mail | A LGPD fala em incidente que possa acarretar **risco ou dano relevante aos titulares** (art. 48) e protege o titular individualmente |
| **Coletivo** | O dano recai sobre **um grupo ou uma coletividade** de pessoas, ao mesmo tempo, pela mesma causa; o conjunto importa mais do que cada caso | Vazamento de base com dados de milhões de clientes; tratamento discriminatório de um grupo inteiro por um algoritmo de crédito | A defesa dos direitos dos titulares pode ser exercida em juízo **individual ou coletivamente** (LGPD, art. 22) |
| **Sistêmico** | O dano **se propaga por interdependências** e compromete o **funcionamento de um sistema** inteiro (um mercado, um ecossistema digital, o debate público), além da soma de danos individuais | Circulação massiva de conteúdo ilícito numa grande plataforma; algoritmos de recomendação que reforçam repetidamente o mesmo conteúdo e fragmentam o debate (filtro-bolha); falha de um provedor de nuvem que derruba muitos serviços ao mesmo tempo | Provedores de aplicações devem **monitorar, identificar, avaliar e gerir, de forma diligente, os riscos sistêmicos criados ou potencializados** por suas atividades (Decreto nº 8.771/2016, art. 16-C, incluído pelo Decreto nº 12.975/2026) |

**Comparação com a União Europeia.** O Regulamento dos Serviços Digitais (DSA, Regulamento (UE) 2022/2065) também trata o risco sistêmico pela **conceção e funcionamento do serviço**, e não por casos isolados: plataformas e motores de pesquisa de muito grande dimensão avaliam, pelo menos uma vez por ano, os riscos sistémicos decorrentes do seu serviço e dos seus **sistemas algorítmicos**, como a difusão de conteúdos ilegais e os efeitos negativos sobre direitos fundamentais, sobre o **discurso cívico e os processos eleitorais** e em relação à violência de género, à saúde pública e aos **menores** (art. 34, n.º 1). O DSA não traz definição geral de "risco sistémico": seu art. 3º, de definições, não inclui o termo, que o regulamento trata pelas categorias do art. 34. Detalhes em [[3 - Materias/Politicas Publicas Digitais/07 - regulacao de plataformas uniao europeia gdpr dsa ai act|Regulação digital na União Europeia]].

**Como decidir num item:**

- Pergunte **quantos** são atingidos e **se o efeito depende da estrutura**. Um dano grave a uma pessoa continua **individual**, por maior que seja. Muitos danos pequenos com a mesma causa formam risco **coletivo**. Quando a falha de uma parte compromete o funcionamento do **todo**, o risco é **sistêmico**.
- **Escala não basta para ser sistêmico.** Um vazamento de um milhão de registros é coletivo; vira sistêmico se, por exemplo, abalar a confiança num sistema de identificação usado por todo o setor público.
- **Ocorrência isolada não é falha sistêmica.** Na regra de responsabilidade dos provedores que intermedeiam conteúdo de terceiros, válida para os conteúdos criminosos listados no art. 16-B (terrorismo, induzimento ao suicídio, crimes sexuais contra crianças e adolescentes, tráfico de pessoas, entre outros), **a existência desses conteúdos de forma isolada não caracteriza, por si só, falha sistêmica** (Decreto nº 8.771/2016, art. 16-B, § 3º, incluído pelo Decreto nº 12.975/2026). Incorre em falha sistêmica o provedor que **não comprova** medidas adequadas de **prevenção ou remoção** desses conteúdos que forneçam, conforme o estado da técnica, os níveis mais elevados de segurança para o tipo de serviço e que **inibam a circulação massiva** deles (§ 1º); a avaliação é da autoridade competente, por **supervisão e análise periódica** (§ 2º).
- **"Sistêmico" não é "sistemático".** Sistemático é o que se repete de modo regular (a "intimidação sistemática virtual", por exemplo); sistêmico é o que afeta o sistema. Um item pode trocar uma palavra pela outra.
- **Os três se acumulam.** O mesmo evento pode gerar dano individual (a vítima identificada), coletivo (o grupo exposto) e sistêmico (a perda de confiança no serviço). A gestão escolhe controles adequados a cada nível: canal de atendimento para o indivíduo, comunicação ao grupo, mudança de desenho do serviço para o sistema.

**Gerenciamento de riscos como dever legal no ambiente digital.** O Estatuto Digital da Criança e do Adolescente (ECA Digital, Lei nº 15.211/2025) obriga fornecedores de produtos e serviços de tecnologia direcionados a crianças e adolescentes ou de acesso provável por eles a **realizar gerenciamento de riscos de seus recursos, funcionalidades e sistemas e de seus impactos direcionados à segurança e à saúde** desse público (art. 8º, I), e a adotar medidas desde a concepção para **prevenir e mitigar riscos** de acesso, exposição, recomendação ou contato com conteúdos e práticas nocivos (art. 6º). O detalhamento fica nos artigos do ECA Digital.

### 4.2 Classificação por natureza

Outra pergunta classificadora: **que tipo de objetivo o risco ameaça?** Os manuais de gestão de riscos do setor público costumam usar categorias como:

| Categoria | Ameaça a | Exemplo na agência |
| --- | --- | --- |
| **Estratégico** | Objetivos de longo prazo e missão | Perda de relevância regulatória por não acompanhar a inteligência artificial |
| **Operacional** | Processos, **pessoas**, sistemas e eventos externos | Sistema de denúncias fora do ar; perda de servidores-chave |
| **De conformidade** (legal) | Cumprimento de leis e normas | Decisão sem motivação exigida em lei |
| **Financeiro ou orçamentário** | Recursos | Contingenciamento que paralisa fiscalizações |
| **Reputacional** (de imagem) | Credibilidade | Decisão polêmica mal comunicada |
| **À integridade** | Probidade e ética | Fraude, corrupção, **conflito de interesses**, vazamento de informação privilegiada |

**Duas armadilhas:** risco **operacional** inclui **pessoas**, não só processos e sistemas; riscos **socioambientais** e de outra natureza também podem gerar impacto **reputacional**. As categorias se sobrepõem: a classificação serve para atribuir responsáveis e controles, não para criar compartimentos estanques.

## Caso integrado: incidente em plataforma de serviços públicos

Uma plataforma governamental de serviços digitais concentra o acesso de milhões de cidadãos.

1. **Medida.** O risco de acesso indevido a contas por senhas fracas recebe P = 4 e I = 4 → 16 (extremo, no critério do exemplo).
2. **Inerente × residual.** Com autenticação em dois fatores obrigatória, P cai para 2: residual 2 × 4 = 8 (médio). O risco não desaparece: golpes de engenharia social continuam possíveis.
3. **Tipo.** Uma conta invadida é dano **individual**. Uma técnica de ataque que atinge milhares de contas ao mesmo tempo gera risco **coletivo**. Se a confiança na plataforma cair a ponto de cidadãos abandonarem os canais digitais de todo o governo, o efeito é **sistêmico**.
4. **Natureza.** É risco **operacional** (sistemas e pessoas), com dimensões de **conformidade** (dever de segurança dos dados) e **reputacional**.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo conferido, do corpus de referência da preparação; enunciados não reproduzidos.

- **Probabilidade e impacto como etapa da análise.** Superior Tribunal Militar (STM) 2025, caderno 072_STM_002_01, item 79: avaliar probabilidade e impacto dos riscos identificados é etapa fundamental.
- **Sem probabilidade não há decisão de resposta.** Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, 040_FUNPRESPEXE_002_01, item 100: o item admitia definir a resposta sem estimar a probabilidade.
- **Impacto reputacional.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 104 (o item negava relevância ao risco reputacional sem efeito financeiro); Transportadora Brasileira Gasoduto Bolívia-Brasil (TBG) 2023, 888_TBG_001_01, item 38 (riscos socioambientais também afetam a imagem).
- **Risco operacional inclui pessoas.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 105.
- **Residual nunca é zero.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 109 (controle automatizado não elimina totalmente o risco); Agência Nacional de Mineração (ANM) 2024, 038_ANM_023_01, item 89 (boa governança não elimina riscos estratégicos e operacionais).
- **Conceito de residual.** Conselho Nacional do Ministério Público (CNMP) 2023, 814_CNMP_007_01, item 89: o item reduzia o residual aos riscos não identificados. Item 95 do mesmo caderno: controles internos reduzem o risco de não alcançar objetivos.
- **Controles existentes na identificação.** Secretaria de Estado do Planejamento, Gestão e Patrimônio de Alagoas (SEPLAG-AL) 2026, 188_SEPLAGAL_002_01, item 114 (validado; referência à ISO/IEC 27005): identificação de riscos considera os controles existentes.
- **Critérios de risco.** Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_008_01, item 81: critérios incluem aceitação e avaliação, não "eliminação".
- **Incerteza da estimativa.** ANM 2024, 038_ANM_025_01, item 69: o item atribuía a incerteza da estimativa de probabilidade a uma origem que não procede.
- **Matriz GUT e ferramentas vizinhas.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 91 (tendência, não urgência, mede o agravamento); Tribunal de Contas do Distrito Federal (TCDF) 2023, 896_TCDF_CE1_01, item 44 (validado; não há regra absoluta de inexistência de empates); Tribunal de Contas do Estado do Rio Grande do Norte (TCE-RN) 2026, 165_TCERN_006_01, item 64 (validado; GUT não equivale a 5W2H); TCE-AC 2024, 993_TCE_AC_008_01, item 107 (RACI não avalia risco).
- **Risco ao longo do ciclo de projetos.** TCE-AC 2024, 993_TCE_AC_009_01, item 90: risco e incerteza são maiores no início e diminuem ao longo do projeto.
- **Materialidade, relevância e risco na fiscalização.** TCU 2026, 142_TCUAUFC_CB1_01, item 97; Tribunal Regional do Trabalho da 10ª Região (TRT10) 2024, 050_TRT10_014_01, item 81 (Lei nº 14.133/2021, art. 170); FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 86 (maior risco exige evidências mais robustas).
- **Risco de efeito ampliado por algoritmos.** Instituto Nacional do Semiárido, do Ministério da Ciência, Tecnologia e Inovação (MCTI/INSA) 2025, 036_MCTIINSA_014_01, item 88: uso de dados e algoritmos por plataformas gerando filtro-bolha. É o único item real do corpus ligado ao subitem 1.4; o restante do subitem não tem cobrança real encontrada e precisa de treino autoral rotulado como tal.
- **Limitações do controle interno.** Serviço Brasileiro de Apoio às Micro e Pequenas Empresas (SEBRAE) 2025, 053_SEBRAE_PSE_001_02, questão 29 (múltipla escolha): origem das limitações de um sistema de controle interno eficaz.

**Mecanismos de erro recorrentes:** decidir prioridade por uma só dimensão; dizer que o controle elimina o risco; confundir residual com risco não identificado; confundir GUT com matriz de risco ou com plano de ação; tomar escala grande por risco sistêmico; trocar sistêmico por sistemático.

## Tensões e pegadinhas

- "Risco muito frequente é sempre prioritário": **errado**; depende também do impacto e do critério.
- "Após a implementação de controles eficazes, o risco residual é nulo": **errado**.
- "Risco residual é o que não foi identificado na análise": **errado**; é o que sobra após a resposta.
- "Um vazamento que afeta milhões de pessoas é, por definição, risco sistêmico": **incompleto**; é coletivo; será sistêmico se comprometer o funcionamento de um sistema.
- "A existência de conteúdo ilícito numa plataforma caracteriza falha sistêmica do provedor": **errado** pela regra do art. 16-B, § 3º, do Decreto nº 8.771/2016.
- "Na matriz GUT, a urgência indica se o problema tende a piorar": **errado**; é a tendência.

## Relações com outros temas

- [[3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000|Processo de gestão de riscos]]: onde a medida é usada.
- [[3 - Materias/Auditoria Governamental/05 - governanca riscos controles e tres linhas|Governança, gestão de riscos e controles internos]]: inerente × residual na IN Conjunta MP/CGU nº 1/2016.
- [[3 - Materias/Auditoria Governamental/planejamento-baseado-em-riscos|Planejamento baseado em riscos]]: materialidade, relevância e criticidade.
- [[3 - Materias/Governanca Riscos e Integridade/03 - maturidade controles e incentivos|Maturidade de controles]]: desenho × funcionamento do controle.
- [[3 - Materias/Informatica/23 - etica em ia vieses discriminacao transparencia e revisao humana|Ética em IA]]: riscos coletivos de discriminação algorítmica.

## Heurísticas

- **Duas dimensões, sempre:** P e I. Uma só não decide.
- **Inerente → controles → residual.** Residual > 0, sempre.
- **Individual (uma pessoa) → coletivo (um grupo, mesma causa) → sistêmico (o funcionamento do todo).**
- **GUT prioriza problemas; matriz de riscos prioriza incertezas; 5W2H planeja ações.**

## Fontes

- [Lei nº 13.709/2018 (LGPD)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 22, 48 e 50, §§ 1º e 2º.
- [Decreto nº 12.975/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12975.htm), que alterou o [Decreto nº 8.771/2016](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2016/Decreto/D8771.htm): arts. 16-B, §§ 1º a 3º, e 16-C, conferidos no texto oficial baixado.
- [Lei nº 15.211/2025 (Estatuto Digital da Criança e do Adolescente)](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm): arts. 6º e 8º, I.
- [Lei nº 14.133/2021](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14133.htm): art. 170.
- [Regulamento (UE) 2022/2065 (Regulamento dos Serviços Digitais), texto oficial em português no EUR-Lex](https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX%3A32022R2065): art. 34, n.º 1, lido em 23/12/2026.
- Referenciais técnicos (ABNT NBR ISO 31000:2018, COSO) e classificações por natureza do risco: descritos conforme a doutrina e os manuais de gestão de riscos do setor público; texto das normas técnicas não reproduzido.
- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo conferido.
