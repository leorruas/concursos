---
articleId: art-cfd5e3d3b99f645a
articleAliases: ["3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000.md"]
title: "Processo de gestão de riscos: identificação, análise, avaliação, tratamento e monitoramento"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-24
aliases:
  - "Processo de gestão de riscos"
  - "ISO 31000: princípios, estrutura e processo"
  - "Identificação, análise e avaliação de riscos"
---

# Processo de gestão de riscos: identificação, análise, avaliação, tratamento e monitoramento

## Problema de partida

A coordenação de fiscalização de uma agência reguladora tem 12 servidores e recebe, por ano, centenas de denúncias sobre tratamento irregular de dados pessoais. Não há como fiscalizar tudo. A coordenadora pergunta: **o que pode dar errado para que a agência não cumpra sua missão, quão provável e grave é cada coisa, e o que fazer primeiro?** Responder a essa pergunta de forma organizada, documentada e repetível é **gestão de riscos**.

Este artigo responde a quatro perguntas, na ordem em que um gestor as enfrenta:

1. **O que é risco** e o que é gerenciá-lo?
2. **Qual norma** orienta a administração pública federal e quais referenciais técnicos a banca usa?
3. **Quais são as etapas** do processo e o que acontece em cada uma?
4. **Quem faz o quê** e como isso se aplica à atuação de uma agência reguladora?

A medição do risco (probabilidade, impacto, matriz, níveis), a distinção entre risco inerente e residual e os tipos de risco (individual, coletivo, sistêmico e outros) estão em [[3 - Materias/Governanca Riscos e Integridade/05 - probabilidade impacto niveis e tipos de risco|Probabilidade, impacto, níveis e tipos de risco]]. Os componentes da gestão de riscos na Instrução Normativa Conjunta do antigo Ministério do Planejamento e da Controladoria-Geral da União nº 1/2016 (IN Conjunta MP/CGU nº 1/2016) e o modelo das três linhas estão em [[3 - Materias/Auditoria Governamental/05 - governanca riscos controles e tres linhas|Governança, gestão de riscos e controles internos]].

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão de riscos, governança e conformidade, subitem 1 (fundamentos da gestão de riscos) e 1.1 (identificação, análise, avaliação, tratamento e monitoramento de riscos).

## 1. Núcleo do conceito

**Risco** é a possibilidade de que um evento incerto afete os **objetivos** de uma organização. A formulação corrente nos referenciais técnicos (a norma brasileira (NBR) ISO 31000, editada pela Associação Brasileira de Normas Técnicas (ABNT) como versão da norma da International Organization for Standardization (ISO), descrita pela doutrina e pelos manuais do Tribunal de Contas da União (TCU)) trata o risco como **o efeito da incerteza sobre os objetivos**. Três consequências práticas dessa definição:

- **Não existe risco sem objetivo.** Antes de perguntar "o que pode dar errado?", é preciso saber "errado em relação a quê?". Um mesmo fato (um sistema fora do ar por duas horas) é risco grave para um serviço de atendimento em tempo real e irrelevante para um arquivo histórico.
- **O efeito pode ser negativo ou positivo.** Nos referenciais modernos, a incerteza pode trazer **ameaças** e **oportunidades**. Uma nova tecnologia de análise de dados pode tanto expor a agência a erros quanto permitir fiscalizar mais com menos.
- **Risco não é problema.** **Problema** é algo que já aconteceu; **risco** é algo que pode acontecer. Uma denúncia de vazamento já ocorrido é um problema (um incidente); a chance de um novo vazamento é um risco.

**Gestão de riscos**, na definição normativa federal, é o **"processo de natureza permanente, estabelecido, direcionado e monitorado pela alta administração, que contempla as atividades de identificar, avaliar e gerenciar potenciais eventos que possam afetar a organização, destinado a fornecer segurança razoável quanto à realização de seus objetivos"** (Decreto nº 9.203/2017, art. 2º, IV). Cada expressão tem função:

| Expressão | O que exclui |
| --- | --- |
| "natureza permanente" | Exercício único, feito uma vez para cumprir exigência |
| "estabelecido, direcionado e monitorado pela alta administração" | Atividade delegada só à auditoria ou a um setor técnico isolado |
| "identificar, avaliar e gerenciar" | Mera lista de riscos sem decisão |
| "segurança razoável" | Garantia absoluta: nenhum processo elimina todo o risco |

**Alta administração**, para o decreto, inclui **presidentes e diretores de autarquias, inclusive as especiais** (art. 2º, III). O Conselho Diretor da ANPD está nesse grupo.

## 2. Norma federal e referenciais técnicos

| Fonte | Natureza | O que diz sobre o processo |
| --- | --- | --- |
| **Decreto nº 9.203/2017** (política de governança da administração federal direta, autárquica e fundacional) | Norma federal | A alta administração deve **estabelecer, manter, monitorar e aprimorar** sistema de gestão de riscos e controles internos voltado à **identificação, avaliação, tratamento, monitoramento e análise crítica** dos riscos que possam impactar a estratégia e os objetivos (art. 17) |
| **IN Conjunta MP/CGU nº 1/2016** | Norma federal infralegal | Oito componentes da gestão de riscos, inspirados no modelo de 2004 do *Committee of Sponsoring Organizations of the Treadway Commission* (COSO) (ver artigo de Auditoria Governamental) |
| **ABNT NBR ISO 31000:2018** | Norma técnica voluntária | Princípios, estrutura e processo de gestão de riscos, aplicáveis a qualquer organização |
| **COSO ERM (2004 e 2017)** | Referencial do COSO para gestão de riscos corporativos (ERM, do inglês *enterprise risk management*) | Gestão de riscos corporativos integrada à estratégia e ao desempenho |

<!-- fonte-conferida: IN Conjunta MP/CGU nº 1/2016, art. 11 (cinco componentes dos controles internos da gestão) e art. 16 (oito componentes da estrutura de gestão de riscos: ambiente interno, fixação de objetivos, identificação de eventos, avaliação de riscos, resposta a riscos, atividades de controles internos, informação e comunicação, monitoramento), lida em 24/12/2026 na cópia publicada pela Infra S.A. (infrasa.gov.br). -->
<!-- fonte-doutrinaria: ABNT NBR ISO 31000:2018, seção 4 (princípios), seção 5 (estrutura) e seção 6 (processo); o texto pago da norma não foi lido, e as descrições seguem a doutrina e os materiais do TCU que a explicam, sem citação literal. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Princípios do art. 17 do Decreto nº 9.203/2017** (para julgar itens sobre "como" gerir riscos no setor público federal):

1. implementação **sistemática, estruturada, oportuna e documentada**, **subordinada ao interesse público**;
2. **integração** da gestão de riscos ao **planejamento estratégico** e a seus desdobramentos, às atividades, aos processos e aos projetos **em todos os níveis**;
3. **controles internos proporcionais aos riscos**, considerando causas, fontes, consequências e impactos, **observada a relação custo-benefício**;
4. uso dos resultados para **melhoria contínua** do desempenho e dos processos de gerenciamento de risco, controle e governança.

A mesma ideia aparece como diretriz de governança: **implementar controles internos fundamentados na gestão de risco, que privilegiará ações estratégicas de prevenção antes de processos sancionadores** (art. 4º, VI). Para uma agência reguladora, essa diretriz é o elo entre gestão de riscos e regulação responsiva: prevenir e orientar antes de punir.

**Contraexemplo frequente em prova:** afirmar que a gestão de riscos no Poder Executivo federal "ainda carece de regulamentação" ou depende só de boas práticas voluntárias. O Decreto nº 9.203/2017 e a IN Conjunta MP/CGU nº 1/2016 regulam o tema.

### O cubo do COSO ERM (2004) e o que mudou em 2017

O COSO ERM de 2004 representa a gestão de riscos corporativos como um **cubo** de três dimensões, para mostrar que cada componente se aplica a cada categoria de objetivo em cada nível da organização:

| Dimensão do cubo | Conteúdo |
| --- | --- |
| **Categorias de objetivos** (colunas) | **Estratégicos** (metas de alto nível, alinhadas à missão), **operacionais** (uso eficaz e eficiente dos recursos), de **comunicação** (confiabilidade dos relatórios) e de **conformidade** (leis e regulamentos aplicáveis) |
| **Componentes** (linhas) | Oito: **ambiente interno**, **fixação de objetivos**, **identificação de eventos**, **avaliação de riscos**, **resposta a riscos**, **atividades de controle**, **informação e comunicação** e **monitoramento** |
| **Unidades da organização** (profundidade) | Nível da entidade, divisões, unidades de negócio, subsidiárias |

A leitura do cubo permite olhar a gestão de riscos como um todo ou focar uma categoria, um componente ou uma unidade. A IN Conjunta MP/CGU nº 1/2016 se inspira nesses oito componentes.

**Versão de 2017.** O *Enterprise Risk Management — Integrating with Strategy and Performance* **abandona o cubo** e passa a usar **cinco componentes inter-relacionados** (governança e cultura; estratégia e definição de objetivos; desempenho; análise e revisão; informação, comunicação e divulgação) sustentados por **vinte princípios**, com ênfase na ligação entre risco, estratégia e desempenho. **Armadilha:** misturar as representações, como atribuir à versão de 2017 o cubo ou os oito componentes, ou à de 2004 os vinte princípios. Quando o item descreve "matriz tridimensional que relaciona objetivos, componentes e unidades da organização", está falando do modelo de 2004.

<!-- fonte-conferida: categorias, componentes e cubo conferidos no sumário executivo oficial do COSO ERM de 2004, e componentes e princípios da versão de 2017 no sumário executivo de 2017 (coso.org), em 24/12/2026; IN Conjunta MP/CGU nº 1/2016, art. 16 (oito componentes), conferida em 24/12/2026; as traduções dos nomes seguem o uso corrente em português. -->

**Como a Cebraspe pode cobrar.** Conselho Nacional do Ministério Público (CNMP) 2023, caderno 814_CNMP_007_01, item 90 (cubo da matriz tridimensional com objetivos, componentes e unidades da organização).

### Os três pilares da ISO 31000

A ISO 31000 organiza a matéria em três blocos que se relacionam, e a banca cobra a distinção entre eles:

| Pilar | Pergunta | Conteúdo, segundo a doutrina |
| --- | --- | --- |
| **Princípios** | Por que e com que qualidades gerir riscos? | O propósito é **criar e proteger valor**. A gestão deve ser **integrada** às atividades, **estruturada e abrangente**, **personalizada** ao contexto, **inclusiva** (participação das partes interessadas), **dinâmica**, baseada na **melhor informação disponível**, atenta a **fatores humanos e culturais** e voltada à **melhoria contínua** |
| **Estrutura** (*framework*) | Como a organização se prepara para gerir riscos? | Centro: **liderança e comprometimento** da alta direção. Ciclo: **integração, concepção, implementação, avaliação e melhoria** da própria estrutura. Inclui arranjos como políticas, papéis, responsabilidades, recursos e processos |
| **Processo** | O que se faz, risco a risco? | Comunicação e consulta; escopo, contexto e critérios; **processo de avaliação de riscos** (identificação, análise, avaliação); tratamento; monitoramento e análise crítica; registro e relato |

**Erro típico:** dizer que a ISO 31000 trata "apenas de princípios" ou "apenas do processo". Ela abrange os três.

## 3. O processo, etapa por etapa

O processo é um ciclo, não uma linha reta. Duas atividades o envolvem do começo ao fim (**comunicação e consulta**; **monitoramento e análise crítica**) e uma o documenta (**registro e relato**). No meio estão as etapas centrais.

```text
Comunicação e consulta (durante todo o processo)
  │
  ├─ 1. Escopo, contexto e critérios
  ├─ 2. Processo de avaliação de riscos
  │     ├─ 2a. Identificação
  │     ├─ 2b. Análise
  │     └─ 2c. Avaliação
  ├─ 3. Tratamento
  │
Monitoramento e análise crítica (durante todo o processo)
Registro e relato (durante todo o processo)
```

Para cada etapa, o mesmo caso: a coordenação de fiscalização da agência do problema de partida.

### Etapa 1. Escopo, contexto e critérios

**Finalidade:** delimitar **o que** será analisado, **em que ambiente** e **com que régua** os riscos serão medidos.

- **Escopo:** o processo de fiscalização de tratamento de dados pelo setor privado, no ciclo anual.
- **Contexto externo:** regulados, titulares, imprensa, Poder Judiciário, órgãos de controle, normas novas, tecnologia.
- **Contexto interno:** número de servidores, sistemas, orçamento, cultura organizacional, objetivos do planejamento estratégico.
- **Critérios de risco:** escalas de probabilidade e impacto, forma de combinar as duas e **limites** a partir dos quais o risco exige tratamento. Os critérios refletem o **apetite a risco** definido pela alta administração.

**Sem esta etapa, as seguintes não têm sentido:** um risco só é "alto" em relação a um critério previamente definido.

### Etapa 2. Processo de avaliação de riscos

A expressão "processo de avaliação de riscos" (em inglês, *risk assessment*) é o **conjunto** de três subetapas: identificação, análise e avaliação. "Avaliação de riscos", isoladamente (*risk evaluation*), é **só a terceira**. A banca explora essa ambiguidade.

**2a. Identificação.** Encontrar, reconhecer e descrever os riscos que podem ajudar ou impedir os objetivos. Boa prática: descrever cada risco com **causa → evento → consequência**.
  - *Exemplo:* "Por **falta de critério de priorização das denúncias** (causa), a agência **concentra a fiscalização em casos de baixo impacto** (evento), **deixando sem resposta tratamentos que afetam milhões de titulares** (consequência)."
  - *Técnicas comuns:* entrevistas, oficinas, listas de verificação, análise de incidentes passados, análise de cenários. A matriz **SWOT** (do inglês *strengths, weaknesses, opportunities, threats*: forças, fraquezas, oportunidades e ameaças) ajuda: suas **ameaças** são fatores externos que podem representar riscos.
  - *Fronteira:* identificar **não** é medir nem decidir. Uma lista de riscos sem medida ainda está na etapa 2a.

**2b. Análise.** Compreender a **natureza** do risco e **determinar seu nível**, considerando causas, fontes, **probabilidade**, **consequências** (impacto) e a **eficácia dos controles existentes**. Pode ser qualitativa (escalas como "baixo, médio, alto"), semiquantitativa (notas de 1 a 5) ou quantitativa (valores e frequências).
  - *Exemplo:* o risco do caso recebe probabilidade 4 (provável) e impacto 5 (muito alto) numa escala de 1 a 5. O cálculo e a matriz estão no artigo de probabilidade e impacto.

**2c. Avaliação.** **Comparar** o resultado da análise com os **critérios de risco** para decidir **se o risco precisa de tratamento** e **qual a prioridade**. As decisões possíveis incluem: não fazer nada além de manter os controles; considerar opções de tratamento; aprofundar a análise; ou reconsiderar objetivos.
  - *Exemplo:* o critério da agência diz que nível igual ou superior a 15 exige tratamento imediato. O risco do caso (4 × 5 = 20) entra na prioridade máxima.

**Tabela de distinção (alvo frequente de itens):**

| | Análise | Avaliação |
| --- | --- | --- |
| Pergunta | Qual é o tamanho e a natureza deste risco? | Este risco é aceitável ou precisa de tratamento? Em que ordem? |
| Insumo | Causas, probabilidade, impacto, controles existentes | Nível do risco + critérios de risco |
| Produto | Nível do risco | Decisão e prioridade |

### Etapa 3. Tratamento

**Finalidade:** selecionar e implementar opções para lidar com o risco. A doutrina que descreve a ISO 31000 lista, entre outras: **evitar** o risco (não iniciar ou descontinuar a atividade); **assumir ou aumentar** o risco para perseguir uma oportunidade; **remover a fonte**; **alterar a probabilidade**; **alterar as consequências**; **compartilhar** o risco (contratos, seguros); **reter** o risco por decisão fundamentada. A IN Conjunta MP/CGU nº 1/2016 usa a tétrade **evitar, transferir, aceitar ou tratar** (ver artigo de Auditoria Governamental).

- **Plano de tratamento:** quem faz, o quê, até quando, com que recursos, e como medir o resultado.
- **Tratamento não elimina o risco:** o que sobra é o **risco residual**, que também precisa ser avaliado e monitorado. Tratar também pode **criar novos riscos** (um controle muito rígido pode atrasar o atendimento).
- *Exemplo:* a agência adota uma matriz de priorização de denúncias por número de titulares afetados e sensibilidade dos dados (altera a probabilidade do evento) e cria um canal de orientação para casos de baixo impacto (altera a consequência de não fiscalizar).

O aprofundamento das estratégias de resposta e dos planos de tratamento é feito na unidade de tratamento e remediação desta matéria.

### Atividades transversais

- **Comunicação e consulta:** envolver as partes interessadas internas e externas **em todas as etapas**, para reunir conhecimento, construir consenso e garantir que os responsáveis entendam as razões das decisões. Não é uma etapa final de "divulgar o resultado".
- **Monitoramento e análise crítica:** acompanhar continuamente se os riscos, os controles e o próprio processo continuam adequados; contexto muda, riscos surgem e desaparecem. Monitoramento **não é auditoria**: a primeira e a segunda linhas monitoram; a auditoria interna avalia de forma independente.
- **Registro e relato:** documentar o processo e seus resultados (por exemplo, em um **registro ou mapa de riscos**) e informar a alta administração e as partes interessadas, para apoiar decisões e responsabilização.

## 4. Quem faz o quê

| Instância | Papel no processo | Fundamento |
| --- | --- | --- |
| **Alta administração** | Estabelece, mantém, monitora e aprimora o sistema; define apetite e critérios; responde pela estrutura | Decreto nº 9.203/2017, arts. 2º, IV, e 17 |
| **Gestores das unidades** (primeira linha) | Identificam, analisam, tratam e monitoram os riscos dos seus processos; operam controles | Referenciais de três linhas |
| **Funções de apoio** (segunda linha) | Metodologia, apoio técnico, monitoramento e consolidação | Referenciais de três linhas |
| **Auditoria interna** (terceira linha) | **Avalia e melhora a eficácia** dos processos de gerenciamento de riscos, controles e governança, com **abordagem baseada em risco** no próprio planejamento | Decreto nº 9.203/2017, art. 18, I e II |

**Fronteira importante:** a governança (alta administração e conselhos) **aprova** a estrutura, **delega** a implementação e **supervisiona**; a gestão **identifica, avalia e trata** riscos. Itens que invertem os papéis, atribuindo à instância de governança a execução cotidiana ou à gestão a supervisão de si mesma, estão errados.

**Integração, não isolamento.** A gestão de riscos deve estar **integrada ao planejamento estratégico** e aos processos (Decreto nº 9.203/2017, art. 17, II). Uma "área de riscos" que produz relatórios que ninguém usa nas decisões contraria esse princípio.

## 5. Aplicação à agência de proteção de dados

A gestão de riscos aparece em três planos diferentes no trabalho da ANPD, e é útil não confundi-los:

| Plano | De quem é o risco | Exemplo | Fundamento |
| --- | --- | --- | --- |
| **Risco institucional** | Da própria agência (não cumprir objetivos) | Atraso na edição de regulamentos previstos na agenda regulatória | Decreto nº 9.203/2017 |
| **Risco regulatório** | Do mercado regulado para os titulares, usado para priorizar a fiscalização | Setor que trata dados sensíveis em grande escala recebe mais atenção | Diretriz de prevenção antes de sanção (Decreto nº 9.203/2017, art. 4º, VI) |
| **Risco no tratamento de dados** | Do tratamento para os titulares, gerido pelo controlador | Boas práticas devem considerar **a probabilidade e a gravidade dos riscos e dos benefícios** do tratamento (LGPD, art. 50, § 1º); comunicação de incidente que **possa acarretar risco ou dano relevante aos titulares** (LGPD, art. 48) | Lei Geral de Proteção de Dados Pessoais (LGPD) |

No terceiro plano, o mesmo processo (contexto, identificação, análise, avaliação, tratamento, monitoramento) fundamenta o **relatório de impacto à proteção de dados pessoais**, definido como a documentação que descreve os processos de tratamento que **podem gerar riscos às liberdades civis e aos direitos fundamentais**, com medidas, salvaguardas e mecanismos de mitigação (LGPD, art. 5º, XVII). Esse tema é desenvolvido na unidade de riscos a direitos fundamentais.

## Caso progressivo: o novo sistema de denúncias

1. **Base.** A agência vai implantar sistema eletrônico de denúncias. A equipe lista dez riscos. *Leitura:* identificação (2a). Ainda não há análise nem decisão.
2. **Muda o passo.** A equipe atribui probabilidade e impacto a cada risco, considerando os controles já existentes. *Leitura:* análise (2b).
3. **Muda o passo.** Compara os níveis com o limite aprovado pela diretoria e decide tratar os três maiores. *Leitura:* avaliação (2c). Se a equipe tivesse decidido sem limite aprovado, faltaria a etapa 1 (critérios).
4. **Muda o passo.** Para o risco de vazamento de dados de denunciantes, decide criptografar a base e restringir acessos. *Leitura:* tratamento (3), alterando a probabilidade e a consequência. Permanece risco residual.
5. **Muda o tempo.** Seis meses depois, um ataque novo a sistemas semelhantes é noticiado e a equipe reabre a análise. *Leitura:* monitoramento e análise crítica, que realimentam o ciclo.
6. **Muda o ator.** A auditoria interna examina se o processo inteiro funciona e se os controles são eficazes. *Leitura:* avaliação independente (Decreto nº 9.203/2017, art. 18), não gestão do risco.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo conferido, do corpus de referência da preparação; enunciados não reproduzidos.

- **Conceito de risco e de gestão de riscos.** Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, caderno 040_FUNPRESPEXE_002_01, item 85 (risco envolve incerteza sobre eventos futuros); Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_008_01, item 61 (gestão de riscos como atividades coordenadas sobre o efeito da incerteza nos objetivos); FUNPRESP-EXE 2025, 040_FUNPRESPEXE_CB1_01, item 27 (o item desligava o risco dos objetivos e reduzia o tratamento a evitar o evento); Tribunal Regional do Trabalho da 10ª Região (TRT10) 2024, 050_TRT10_014_01, item 57 (a incerteza é inerente ao risco).
- **Oportunidades, não só ameaças.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 102: o item limitava a gestão de riscos a ameaças. Na mesma linha, 040_FUNPRESPEXE_009_01, item 66 (riscos e oportunidades devem ser planejados e tratados).
- **Pilares da ISO 31000.** Tribunal de Contas do Estado do Rio Grande do Norte (TCE-RN) 2026, 165_TCERN_012_01, item 81 (validado): o item restringia a norma a princípios.
- **Integração ao planejamento estratégico.** Agência Nacional de Mineração (ANM) 2024, 038_ANM_025_01, item 108 (o item isolava a gestão de riscos do planejamento); Secretaria de Estado de Controle e Transparência do Espírito Santo (SECONT-ES) 2022, 690_SECONT_ES_CG1_01, itens 23 e 24 (arranjos da estrutura e integração às políticas e práticas); FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 101 (objetivos, metas e indicadores ligados à estratégia como pressuposto).
- **Escopo, contexto e critérios.** ANM 2024, 038_ANM_025_01, item 107 (ambientes interno e externo e critérios de risco); TCE-AC 2024, 993_TCE_AC_008_01, item 106 (definir o contexto é etapa).
- **Processo de avaliação de riscos = identificação + análise + avaliação.** TCE-AC 2024, 993_TCE_AC_008_01, item 60: o item incluía tratamento e eliminação no processo de avaliação.
- **Análise × avaliação.** SECONT-ES 2022, 690_SECONT_ES_CG1_01, item 54: decidir quais riscos tratar e em que ordem é da avaliação, não da análise.
- **Probabilidade antes da resposta.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 100: não se decide a resposta sem avaliar probabilidade e impacto.
- **Comunicação, consulta e monitoramento fazem parte do processo.** Superior Tribunal Militar (STM) 2025, 072_STM_002_01, item 77: o item excluía essas atividades; Superintendência de Seguros Privados (SUSEP) 2025, 065_SUSEP_003_01, item 120 (informação, comunicação e reporte no COSO ERM); TRT 10ª Região 2024, 050_TRT10_014_01, item 56 (comunicação transparente de riscos aumenta a confiança).
- **Identificar e informar os responsáveis.** ANM 2024, 038_ANM_023_01, item 86; FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 83 (identificar e classificar riscos como etapas).
- **Governança × gestão.** Conselho Nacional de Justiça (CNJ) 2024, 979_CNJ_007_01, item 65 (papéis invertidos); ANM 2024, 038_ANM_023_01, item 87 (governança aprova, delega e supervisiona); STM 2025, 072_STM_001_01, itens 68 (relação invertida entre conselho e comitê de auditoria) e 70 (gerenciar riscos e controles é atribuição da diretoria).
- **Regulamentação no Executivo federal.** ANM 2024, 038_ANM_023_01, item 85: o item negava a existência de regulamentação expressa; existem o Decreto nº 9.203/2017 e a IN Conjunta MP/CGU nº 1/2016.
- **COSO.** Conselho Nacional do Ministério Público (CNMP) 2023, 814_CNMP_007_01, item 90 (cubo do COSO ERM de 2004) e item 88 (eventos previstos e imprevistos); FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 99 (avaliação de risco inclui potencial de fraude e mudanças relevantes).
- **Riscos de integridade.** CNMP 2023, 814_CNMP_007_01, item 98 (fraude, conflito de interesses e vazamento de informação como riscos à integridade); Transportadora Brasileira Gasoduto Bolívia-Brasil (TBG) 2023, 888_TBG_001_01, item 72.
- **Auditoria baseada em risco.** TCU 2026, 142_TCUAUFC_CB1_01, itens 94 e 95 (matriz de planejamento e revisão analítica na avaliação preliminar de riscos); TBG 2023, 888_TBG_001_01, item 55 (a análise de riscos ocorre no planejamento, não depois dele).

**Mecanismos de erro recorrentes:** trocar análise por avaliação; incluir tratamento no "processo de avaliação de riscos"; restringir o risco a ameaças; desligar risco de objetivos; tratar comunicação e monitoramento como etapas finais ou opcionais; inverter papéis de governança e gestão; supor que tratamento elimina o risco.

## Tensões e pegadinhas

- "A gestão de riscos visa eliminar os riscos da organização": **errado**; fornece **segurança razoável** e convive com risco residual aceito.
- "O processo de avaliação de riscos compreende identificação, análise, avaliação e tratamento": **errado**; tratamento é etapa seguinte.
- "A análise de riscos define quais serão tratados prioritariamente": **errado**; isso é avaliação.
- "Comunicação e consulta ocorrem ao final, para divulgar o mapa de riscos": **errado**; ocorrem em todas as etapas.
- "Monitorar riscos é função da auditoria interna": **errado**; a auditoria **avalia** de forma independente; quem monitora continuamente é a gestão (com apoio da segunda linha).
- "Uma vez elaborado, o mapa de riscos vale até a próxima revisão do planejamento estratégico": **errado**; o processo é dinâmico e permanente.

## Relações com outros temas

- [[3 - Materias/Governanca Riscos e Integridade/05 - probabilidade impacto niveis e tipos de risco|Probabilidade, impacto, níveis e tipos de risco]]: como medir e classificar.
- [[3 - Materias/Auditoria Governamental/05 - governanca riscos controles e tres linhas|Governança, gestão de riscos e controles internos]]: IN Conjunta MP/CGU nº 1/2016, componentes e respostas.
- [[3 - Materias/Auditoria Governamental/planejamento-baseado-em-riscos|Planejamento baseado em riscos]]: uso do risco para priorizar auditorias.
- [[3 - Materias/Governanca Riscos e Integridade/01 - integridade publica prevencao e sitai|Integridade pública]]: riscos à integridade.
- [[3 - Materias/Administracao Publica/02 - governanca publica|Governança pública]]: Decreto nº 9.203/2017 como política de governança.

## Heurísticas

- **Objetivo antes do risco.** Sem objetivo, não há risco.
- **Causa → evento → consequência** para descrever; **probabilidade × impacto** para analisar; **critério** para avaliar.
- **"Análise mede, avaliação decide."**
- **Dois fios que atravessam tudo:** comunicação e consulta; monitoramento e análise crítica.

## Fontes

- [Decreto nº 9.203/2017](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2017/Decreto/D9203.htm): art. 2º, III e IV; art. 4º, VI; art. 17; art. 18.
- [Lei nº 13.709/2018 (LGPD)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): art. 5º, XVII; art. 48; art. 50, § 1º.
- ABNT NBR ISO 31000:2018 e documentos COSO (2004 e 2017): referenciais técnicos descritos conforme a doutrina e os materiais do TCU; o texto das normas não foi reproduzido nem conferido literalmente nesta rodada.
- [COSO ERM, sumários executivos de 2004](https://www.coso.org/_files/ugd/3059fc_ae81f45d98474c9188045cbacbd510bf.pdf) [e de 2017](https://www.coso.org/_files/ugd/3059fc_61ea5985b03c4293960642fdce408eaa.pdf): cubo, oito componentes e categorias de objetivos (2004); cinco componentes e vinte princípios (2017); conferidos em 24/12/2026.

- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo conferido.
