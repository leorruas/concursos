---
articleId: art-edb4d5d652bb4b7a
articleAliases: ["3 - Materias/Regulacao/14 - dados e ia na atuacao regulatoria e fiscalizatoria.md"]
title: "Dados, tecnologias digitais e IA na atuação regulatória e fiscalizatória: usos, limites e riscos"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
---

# Dados, tecnologias digitais e IA na atuação regulatória e fiscalizatória: usos, limites e riscos

## Núcleo do conceito

**Situação concreta.** A Agência Nacional de Proteção de Dados (ANPD) recebe dezenas de milhares de requerimentos de titulares por ano, monitora milhões de sites e precisa decidir onde fiscalizar com uma equipe pequena. Um sistema de inteligência artificial (IA) poderia ler os requerimentos, agrupar os temas, varrer políticas de privacidade publicadas e indicar as empresas com maior probabilidade de irregularidade. A proposta é tentadora. Mas o sistema pode reproduzir vieses dos dados antigos, errar sem que ninguém perceba, expor dados pessoais dos próprios titulares e gerar decisões que a empresa fiscalizada não consegue contestar. O edital pergunta exatamente isso: **como usar dados, tecnologias digitais e IA na atuação regulatória e fiscalizatória** (subitem 12.1) e **quais limitações, riscos e problemas** esse uso traz no setor público (12.2), dentro do tema "Transformação digital e regulação" (12).

**Transformação digital na regulação** tem duas faces que não se confundem:

1. **Regular o digital**: criar regras para plataformas, IA, dados pessoais e mercados digitais (é o objeto da própria ANPD e de artigos de proteção de dados e políticas digitais);
2. **Regular com o digital**: usar dados e tecnologia **dentro** da atividade do regulador (monitorar, priorizar, fiscalizar, decidir, comunicar). Este artigo trata desta segunda face.

Dois termos ajudam: ***suptech*** (*supervisory technology*) é a tecnologia usada **pelo regulador** na supervisão e fiscalização; ***regtech*** (*regulatory technology*) é a tecnologia usada **pelos regulados** para cumprir obrigações (por exemplo, sistemas de gestão de consentimento). Um item que chame de *regtech* a ferramenta de fiscalização da agência troca os lados.

## Para que o regulador usa dados e tecnologia

| Função regulatória | Uso de dados e tecnologia | Exemplo |
| :--- | :--- | :--- |
| **Monitoramento do mercado** | Coleta contínua e automatizada de dados públicos, painéis de indicadores | Varredura de políticas de privacidade e de anúncios |
| **Priorização baseada em risco** | Modelos que classificam regulados por perfil de risco | Ordenar fiscalizações por probabilidade e gravidade de dano |
| **Fiscalização** | Monitoramento remoto, análise automatizada de documentos, cruzamento de bases | Plataforma digital que acompanha remotamente a prestação de serviços; ferramenta de IA que busca e classifica anúncios irregulares em comércio eletrônico |
| **Tratamento de demandas** | Processamento de linguagem natural para classificar reclamações e requerimentos | Agrupar requerimentos por tema e identificar padrões |
| **Elaboração normativa** | Dados para Análise de Impacto Regulatório (AIR) e Avaliação de Resultado Regulatório (ARR); análise de contribuições de consultas públicas | Estimativa de custos regulatórios; síntese de milhares de contribuições |
| **Transparência e comunicação** | Dados abertos, painéis públicos, serviços digitais | Ranking de setores por resolução de pedidos de titulares |

**Fundamentos normativos que apontam nessa direção.**

- A [Lei nº 13.848/2019](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2019/Lei/L13848.htm) incumbe às agências **monitorar e acompanhar as práticas de mercado** dos regulados (arts. 26 e 31).
- O [Decreto nº 10.411/2020](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2020/Decreto/D10411.htm), art. 17, manda os órgãos **implementarem estratégias específicas e eficientes de coleta e de tratamento de dados**, para permitir análise quantitativa e, quando for o caso, de custo-benefício.
- A [Resolução do Conselho Diretor da ANPD (Resolução CD/ANPD) nº 1/2021](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/resolucao-cd-anpd-no1-2021) define a atividade de **monitoramento** como levantamento de informações e dados para subsidiar decisões (art. 15, § 1º), manda **considerar o risco regulatório** para alocar recursos (art. 18, III), prevê o **Relatório de Ciclo de Monitoramento** com **indicadores e resultados** (art. 20) e determina que os requerimentos sejam **analisados de forma agregada**, com providências padronizadas (art. 26). É um desenho que pressupõe tratamento de dados em escala.
- A [Lei nº 14.129/2021](https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14129.htm) (Lei do Governo Digital), aplicável à administração federal direta e indireta, inclusive **autarquias** (art. 2º, II), tem entre seus princípios e diretrizes o **uso da tecnologia para otimizar processos de trabalho** (art. 3º, VIII), a **interoperabilidade de sistemas e a promoção de dados abertos** (XIV), a **proteção de dados pessoais** nos termos da Lei Geral de Proteção de Dados Pessoais (LGPD) (XVII), o **governo como plataforma** e o uso de dados **preferencialmente anonimizados** (XXIII) e a promoção do **desenvolvimento tecnológico e da inovação** no setor público (XXVI). Permite ainda instituir **laboratórios de inovação**, abertos à sociedade, para experimentar métodos e ferramentas, inclusive para o tratamento de dados produzidos pelo poder público (arts. 4º, VIII, e 44).

**Ambiente regulatório experimental.** O *sandbox* também é instrumento de transformação digital: permite testar inovações com afastamento temporário de normas, sob supervisão, para que o regulador aprenda sobre riscos antes de regular. Ver [[3 - Materias/Regulacao/07 - estrategias e instrumentos de intervencao regulatoria|Estratégias e instrumentos de intervenção regulatória: comando e controle, incentivos, autorregulação, corregulação, risco, desempenho e sandbox]].

**O que a tecnologia muda na lógica da fiscalização.** Dados contínuos permitem passar da fiscalização por amostragem e por denúncia para a **fiscalização orientada por risco** e para a **regulação responsiva**, em que a intensidade da ação acompanha o comportamento de cada regulado ([[3 - Materias/Regulacao/08 - regulacao responsiva piramide e fiscalizacao responsiva|Regulação responsiva: pirâmide regulatória e fiscalização responsiva]]). A IA tende a ser usada para **apoiar** atividades finalísticas (triagem, priorização, detecção), não apenas a gestão documental.

## Limitações, riscos e problemas

O uso de novas tecnologias no setor público tem riscos que o regulador precisa enfrentar duas vezes: como **usuário** da tecnologia e como **exemplo** para os regulados. A tabela organiza os principais.

| Risco | Mecanismo | Exemplo | Salvaguarda |
| :--- | :--- | :--- | :--- |
| **Vieses e discriminação** | O modelo aprende padrões dos dados históricos, inclusive injustos; **dados diversos não garantem, por si sós, a neutralização de vieses** | Modelo que prioriza fiscalização em empresas de certas regiões porque historicamente foram mais fiscalizadas | Testes de viés, métricas por grupo, revisão humana; princípio da **não discriminação** (LGPD, art. 6º, IX) |
| **Opacidade e falta de explicabilidade** | Modelos complexos não mostram por que chegaram ao resultado | Empresa autuada não sabe por que foi selecionada | Documentação, explicação dos critérios, motivação do ato (Lei 13.848, art. 5º) |
| **Erros e alucinações** | Modelos estatísticos e generativos erram; **encadear etapas automatizadas não garante consistência**, e o erro de uma etapa se propaga | Resumo automático que atribui a uma empresa conduta de outra | Verificação humana, validação contra fontes, registro de versões |
| **Viés de automação** | Servidores aceitam a saída do sistema sem crítica | Relatório da IA copiado como fundamento de decisão | Supervisão humana efetiva, treinamento |
| **Privacidade e proteção de dados** | Sistemas tratam dados pessoais em escala | Uso de dados de requerimentos para treinar modelo sem base adequada | Finalidade, necessidade, segurança (LGPD, arts. 6º, 23 e 46); anonimização quando possível |
| **Segurança da informação** | Ferramentas inadequadas expõem dados institucionais | Uso de ferramenta gratuita da internet com dados sigilosos | Ferramentas corporativas avaliadas, controles de acesso |
| **Exclusão e desigualdade** | Tecnologia sem critérios claros reforça desigualdades de acesso | Serviço só digital para população sem acesso | Atendimento presencial mantido conforme o público (Lei 14.129, art. 3º, XVI), acessibilidade |
| **Dependência de fornecedor** | Sistemas proprietários dificultam auditoria e troca | Contrato que impede acesso ao modelo | Padrões abertos (Lei 14.129, art. 3º, XXV), cláusulas de auditoria |
| **Devido processo e responsabilização** | Decisão automatizada que afeta o regulado sem contraditório | Sanção baseada só em pontuação algorítmica | Decisão final humana e motivada; direito de revisão |
| **Qualidade dos dados** | Dados incompletos ou desatualizados geram conclusões erradas | Cadastro desatualizado de agentes regulados | Governança de dados, validação |

**Decisões automatizadas e o direito de revisão.** A LGPD dá ao titular o **direito de solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado** que afetem seus interesses, inclusive de perfilamento (art. 20). O controlador deve fornecer, quando solicitado, informações claras sobre os **critérios e procedimentos** da decisão, observados os segredos comercial e industrial (§ 1º); se recusar com base nesses segredos, a **autoridade nacional pode realizar auditoria** para verificar aspectos **discriminatórios** (§ 2º) ([LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)). A ANPD, que fiscaliza essa regra nos regulados, precisa observá-la no próprio uso de IA, porque o poder público também é controlador de dados.

**Tratamento de dados pelo próprio regulador.** Pessoas jurídicas de direito público tratam dados pessoais para atender à **finalidade pública**, na persecução do interesse público, para executar competências legais (LGPD, art. 23), sujeitas aos princípios do art. 6º e ao dever de segurança do art. 46. A autoridade nacional pode exigir **relatório de impacto à proteção de dados pessoais** (art. 38), instrumento útil também para projetos de IA do setor público.

**Tecnologias emergentes, direitos e sociedade.** Além dos riscos operacionais, tecnologias emergentes podem gerar ruptura social, aprofundar desigualdades e lesar privacidade e outros direitos humanos. Por isso a decisão de adotar uma tecnologia na fiscalização é, ela mesma, uma decisão que pede análise de impacto, transparência e avaliação posterior.

## Regras, condições e contraexemplos

| Regra | Fundamento | Condição ou limite | Contraexemplo |
| :--- | :--- | :--- | :--- |
| Agências monitoram práticas de mercado | Lei 13.848, art. 26 | Para auxiliar órgãos de concorrência; a agência não julga infração concorrencial | IA da agência que aplica sanção concorrencial |
| Órgãos estruturam coleta e tratamento de dados para AIR | Decreto 10.411, art. 17 | Respeitada a LGPD | Coleta indiscriminada de dados pessoais "para a AIR" |
| Requerimentos analisados de forma agregada na ANPD | Res. CD/ANPD 1/2021, art. 26 | Análise individual excepcional, por decisão motivada | "Cada requerimento gera necessariamente um processo individual" |
| Revisão de decisão unicamente automatizada | LGPD, art. 20 | Informações sobre critérios, ressalvados segredos; auditoria pela autoridade | Negar qualquer explicação sobre critérios de perfilamento |
| Uso de dados públicos preferencialmente anonimizados | Lei 14.129, art. 3º, XXIII | Resguardados os arts. 7º e 11 da LGPD | Abrir base com dados identificados sem base legal |

## Caso progressivo

1. **Base.** A ANPD usa processamento de linguagem natural para classificar requerimentos por tema e montar o Relatório de Ciclo de Monitoramento. Uso de apoio, alinhado à análise agregada (art. 26) e ao monitoramento.
2. **Muda o uso: o modelo passa a indicar quais empresas fiscalizar.** Priorização por risco, legítima, mas exige documentação dos critérios, testes de viés e decisão final humana e motivada.
3. **Muda o dado: o treinamento usa requerimentos com nomes e números do Cadastro de Pessoas Físicas (CPF).** Risco à proteção de dados: minimizar, anonimizar quando possível, garantir finalidade e segurança.
4. **Muda a ferramenta: um servidor cola trechos de processos sigilosos em ferramenta gratuita da internet.** Risco de segurança da informação e de vazamento; o uso deve ser de ferramenta corporativa avaliada.
5. **Muda a decisão: uma empresa é autuada apenas porque o modelo lhe deu pontuação alta.** Problema de devido processo e de motivação: a pontuação pode orientar a fiscalização, mas a autuação depende de fatos apurados e de decisão fundamentada.
6. **Fechamento.** A ANPD avalia o projeto depois de um ano (como faria em uma avaliação de resultado), publica os critérios gerais e ajusta o modelo.

## Como a Cebraspe pode cobrar

Itens reais Cebraspe, por órgão, ano, caderno e número (sem reproduzir o enunciado):

- **Usos na fiscalização.** Agência Nacional de Transportes Aquaviários (ANTAQ) 2025 (curso de formação), 061_ANTAQ_001_01, item 99 (plataforma digital de monitoramento remoto torna a fiscalização mais efetiva); Agência Nacional de Telecomunicações (ANATEL) 2025 (curso de formação), 074_ANATEL_001_01, item 63 (ferramenta de IA que busca e classifica anúncios em comércio eletrônico); Anvisa 2024 (curso de formação), 023_ANVISACF_001_01, item 33 (a armadilha é restringir o uso de IA à gestão documental).
- ***Sandbox*.** Agência Nacional de Transportes Terrestres (ANTT) 2024 (curso de formação), 019_ANTTCF_001_01, item 18; ANATEL 2025 (curso de formação), 074_ANATEL_001_01, item 77; ANATEL 2024, 961_ANATEL_006_01, item 91.
- **Riscos.** Instituto Nacional do Semiárido, do Ministério da Ciência, Tecnologia e Inovação (MCTI/INSA) 2025, 036_MCTIINSA_014_01, itens 100 e 103 (tecnologias sem critérios claros reforçam desigualdades; IA não neutraliza vieses preexistentes, mesmo com dados diversos); ANATEL 2025 (curso de formação), 074_ANATEL_001_01, itens 75 e 76 (ferramentas gratuitas não são adequadas ao uso corporativo; tecnologias emergentes e direitos humanos); Tribunal de Contas do Distrito Federal (TCDF) 2026, prova de Analista (P2), item 75 (encadeamento de comandos em IA generativa não garante consistência factual).

## Questões inéditas Cebraspe: Certo ou Errado

Itens **autorais**, inéditos, redigidos para esta preparação no formato Certo ou Errado da banca. **Não são questões de prova.**

**1.** A utilização, por agência reguladora, de modelo de aprendizado de máquina treinado com dados históricos de fiscalização para priorizar inspeções elimina o risco de tratamento discriminatório, uma vez que as decisões passam a ser tomadas com base em critérios estatísticos objetivos.

**Gabarito: Errado.** Modelos treinados com dados históricos podem reproduzir vieses desses dados; critério estatístico não é sinônimo de neutralidade. São necessárias salvaguardas como testes de viés e supervisão humana.

**2.** Nos termos da LGPD, recusado o fornecimento de informações sobre os critérios de decisão automatizada com base em segredo comercial e industrial, a autoridade nacional poderá realizar auditoria para verificar aspectos discriminatórios do tratamento.

**Gabarito: Certo.** Art. 20, § 2º.

## Relações com outros temas

- [[3 - Materias/Informatica/23 - etica em ia vieses discriminacao transparencia e revisao humana|Ética em inteligência artificial: vieses, discriminação algorítmica, explicabilidade e supervisão humana]]: vieses, explicabilidade e supervisão humana em profundidade.
- [[3 - Materias/Informatica/21 - ia generativa modelos llms difusao usos e limites|Inteligência artificial generativa: arquiteturas, modelos de fundação, difusão, aplicações e alucinações]]: limites técnicos da IA generativa.
- [[3 - Materias/Evidencias Dados e IA/05 - ia responsavel e validacao de decisoes publicas|IA responsável e validação de decisões públicas]]: governança de IA em decisões públicas.
- [[3 - Materias/Auditoria Governamental/dados-analise-e-ia-na-auditoria|Dados, análise automatizada e inteligência artificial na auditoria]]: uso análogo no controle.
- [[3 - Materias/Regulacao/08 - regulacao responsiva piramide e fiscalizacao responsiva|Regulação responsiva: pirâmide regulatória e fiscalização responsiva]]: monitoramento como condição da responsividade.

## Tensões e pegadinhas

**Regular o digital ≠ regular com o digital. *Suptech* (regulador) ≠ *regtech* (regulado). IA na agência não se limita à gestão documental. Dados diversos não neutralizam vieses por si sós. Encadear etapas automatizadas não garante consistência. Ferramenta gratuita ≠ ferramenta adequada para dados institucionais. Pontuação algorítmica orienta a fiscalização, não substitui a decisão motivada. O regulador também é controlador de dados e se sujeita à LGPD. *Sandbox* tem supervisão e prazo.**

## Heurísticas

Para avaliar um uso de tecnologia pelo regulador, pergunte: (1) qual **função** (monitorar, priorizar, fiscalizar, decidir)? (2) a tecnologia **apoia** ou **substitui** a decisão humana? (3) quais **dados pessoais** entram, com que base e que segurança? (4) o resultado é **explicável e contestável** pelo afetado? (5) há **avaliação** posterior do uso? Itens que tratam a tecnologia como neutra, infalível ou isenta de controle tendem a estar errados.

## Fontes e validade

- [Lei nº 13.709/2018 (LGPD), arts. 6º, IX e X, 20, 23, 38 e 46](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), conferidos em 23/12/2026.
- [Lei nº 14.129/2021, arts. 1º a 4º e 44](https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14129.htm), conferida em 23/12/2026.
- [Lei nº 13.848/2019, arts. 5º, 26 e 31](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2019/Lei/L13848.htm), conferida em 23/12/2026.
- [Decreto nº 10.411/2020, art. 17](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2020/Decreto/D10411.htm), conferido em 23/12/2026.
- [Resolução CD/ANPD nº 1/2021, arts. 15, 18, 20 e 26](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/resolucao-cd-anpd-no1-2021), conferida em 23/12/2026.
- Termos *suptech* e *regtech*: uso consolidado na literatura de regulação, sem fonte normativa.
- Itens reais: corpus Cebraspe da preparação ANPD 2026/27, referenciados por caderno e número.
