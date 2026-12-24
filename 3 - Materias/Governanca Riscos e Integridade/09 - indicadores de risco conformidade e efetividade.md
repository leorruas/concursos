---
articleId: art-6a3535c759926ae1
articleAliases: ["3 - Materias/Governanca Riscos e Integridade/09 - indicadores de risco conformidade e efetividade.md"]
title: "Indicadores de risco, de conformidade e de efetividade das medidas"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
aliases:
  - "Indicadores-chave de risco"
  - "Indicadores de conformidade"
  - "Indicadores de efetividade de controles"
---

# Indicadores de risco, de conformidade e de efetividade das medidas

## Problema de partida

O Conselho Diretor de uma agência reguladora pede à área de governança um painel de uma página sobre proteção de dados dentro da própria agência. A primeira versão traz: número de servidores treinados no ano, número de reuniões do comitê de privacidade e número de políticas aprovadas. A diretora devolve com três perguntas: "Isso me diz **se o risco está aumentando**? Diz **se estamos cumprindo** o que a lei manda? Diz **se o que fizemos funcionou**?". O painel media **esforço**. Faltavam três famílias de indicadores: de **risco**, de **conformidade** e de **efetividade**.

Este artigo explica o que cada família mede, como se constrói um indicador útil, como se lê a diferença entre indicador que antecipa e indicador que constata, e onde a legislação exige medir.

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão de riscos, governança e conformidade, o subitem 3.3 (indicadores de risco, conformidade e efetividade), dentro do tema 3 (controles e monitoramento). O acompanhamento da efetividade das medidas implementadas (subitem 4.5) usa estes indicadores e é tratado em [[3 - Materias/Governanca Riscos e Integridade/11 - remediacao de irregularidades e avaliacao das medidas|Remediação de irregularidades e acompanhamento da efetividade]].

Pré-requisitos: [[3 - Materias/Governanca Riscos e Integridade/08 - controles preventivos detectivos corretivos e monitoramento|Controles preventivos, detectivos e corretivos e monitoramento contínuo]]. A construção básica de indicadores (numerador, denominador, subnotificação) está em [[3 - Materias/Evidencias Dados e IA/02 - indicadores denominadores e subnotificacao|Indicadores, denominadores e subnotificação]].

## 1. O que é um indicador e o que o torna útil

**Indicador** é uma medida, em geral numérica, que permite acompanhar a evolução de algo que não se observa diretamente por inteiro (um risco, um nível de conformidade, um resultado) e compará-lo com uma referência. Um indicador não é o objetivo nem a meta: o **objetivo** diz aonde se quer chegar; a **meta** fixa o nível e o prazo; o **indicador** é a régua que mostra se a meta está sendo alcançada.

Um indicador útil tem, no mínimo, **ficha**: nome, **fórmula** (numerador e denominador), **fonte dos dados**, **periodicidade**, **responsável**, **linha de base**, **meta** e, para indicadores de risco, **limites de alerta**. Sem essa ficha, o mesmo número é calculado de formas diferentes em cada relatório.

**Atributos de qualidade** cobrados pela doutrina de gestão pública: **validade** (mede o que pretende medir), **confiabilidade** (dados e cálculo consistentes), **sensibilidade** (varia quando a realidade varia), **comparabilidade** (no tempo e entre unidades), **simplicidade e compreensibilidade**, **disponibilidade e custo razoável** de obtenção, **tempestividade**.

<!-- fonte-doutrinaria: atributos de indicadores conforme Brasil, Ministério do Planejamento (Gespública), Guia referencial para medição de desempenho e manual para construção de indicadores, 2009, e TCU, Técnica de indicadores de desempenho para auditorias, 2011; a lista do texto é síntese, não reprodução de nenhum dos dois. KPI, KRI e KCI: terminologia corrente de gestão de riscos, sem norma que a fixe. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Onde a lei pede medir.** O Decreto nº 9.203/2017 (governança pública federal) manda "monitorar o desempenho e avaliar a concepção, a implementação e os resultados das políticas e das ações prioritárias" (art. 4º, III) e exige, entre os mecanismos mínimos de governança, "formas de acompanhamento de resultados" e "instrumentos de promoção do processo decisório fundamentado em evidências" (art. 6º, parágrafo único, I e III). A Lei do Governo Digital (Lei nº 14.129/2021) repete esses mínimos (art. 47, parágrafo único) e cria o **painel de monitoramento do desempenho dos serviços públicos**, com pelo menos a quantidade de solicitações em andamento e concluídas, o **tempo médio de atendimento** e o **grau de satisfação dos usuários** (art. 22).

## 2. Três famílias, três perguntas

| Família | Pergunta | O que mede | Exemplos na proteção de dados da agência |
| --- | --- | --- | --- |
| **Indicadores de risco** (indicadores-chave de risco; em inglês, *key risk indicators*, KRI) | **O risco está aumentando ou diminuindo?** | Mudança na **probabilidade** ou no **impacto** de um risco, de preferência **antes** que o evento ocorra | Número de contas com acesso privilegiado sem revisão há mais de 90 dias; percentual de sistemas com dados pessoais sem cópia de segurança testada; alertas de acesso em massa por mês |
| **Indicadores de conformidade** | **Estamos cumprindo as obrigações** (leis, regulamentos, políticas internas)? | **Aderência** a requisitos externos e internos | Percentual de pedidos de titulares respondidos no prazo; percentual de contratos com operadores que têm cláusulas de proteção de dados; registro das operações de tratamento atualizado (sim/não por unidade) |
| **Indicadores de efetividade** (das medidas e controles) | **O que fizemos produziu o efeito esperado** sobre o risco ou o problema? | **Resultado** de controles e tratamentos | Reincidência de incidentes do mesmo tipo após a medida; tempo entre o incidente e sua detecção; queda dos acessos indevidos depois da revisão de perfis |

**As três se complementam e não se substituem.**

- **Conformidade sem efetividade:** a agência pode ter 100% dos contratos com cláusula de proteção de dados (conforme) e continuar sofrendo incidentes em operadores (cláusula não efetiva).
- **Efetividade sem conformidade:** uma medida informal pode reduzir incidentes e, ainda assim, faltar o registro que a lei exige.
- **Risco sem os outros dois:** o indicador de risco avisa que a exposição cresce, mas não diz se a causa é descumprimento ou controle mal desenhado.

**Indicadores de controle** (às vezes chamados de *key control indicators*, KCI) medem se um **controle específico está operando**: percentual de perfis revisados no mês, percentual de alertas tratados em 24 horas. Ficam entre a conformidade (o controle exigido existe) e a efetividade (o controle reduz o risco).

**Indicadores de desempenho** (em inglês, *key performance indicators*, KPI) medem o **alcance dos objetivos** (por exemplo, o tempo médio de resposta a titulares). Um KPI mostra o que foi alcançado; um KRI mostra o que pode impedir o alcance. O mesmo número pode servir aos dois papéis: o tempo médio de resposta é KPI do serviço e, se subir rapidamente, sinal de risco de descumprimento do prazo.

### Conformidade: o que é

**Conformidade** (em inglês, *compliance*) é o **alinhamento** das atividades da organização a **normas externas** (leis, regulamentos do setor, decisões de órgãos reguladores) e a **normas internas** (políticas, códigos, procedimentos). Abrange os aspectos legais e regulatórios **próprios do setor** em que a organização atua. Governança e conformidade devem estar **integradas**: a conformidade não é uma área isolada que "carimba" decisões já tomadas; ela informa as decisões da governança e é supervisionada por ela.

Na proteção de dados, o princípio da **responsabilização e prestação de contas** exige do agente a "demonstração [...] da adoção de medidas eficazes e capazes de comprovar a observância e o cumprimento das normas de proteção de dados pessoais e, inclusive, da eficácia dessas medidas" (Lei Geral de Proteção de Dados Pessoais, LGPD, Lei nº 13.709/2018, art. 6º, X). A lei pede duas demonstrações: **cumprimento** (conformidade) e **eficácia** (efetividade). Indicadores são a forma mais direta de fazê-las. O programa de governança em privacidade deve permitir **demonstrar sua efetividade**, sobretudo a pedido da ANPD (art. 50, § 2º, II).

## 3. Antecipar ou constatar: indicadores direcionadores e de resultado

**Indicador direcionador** (ou antecedente; em inglês, *leading*) mede algo que **acontece antes** e **influencia** o resultado. Permite agir a tempo de mudar o resultado. Exemplo: percentual de servidores com perfil de acesso revisado no trimestre.

**Indicador de resultado** (ou consequente; em inglês, *lagging*) mede o que **já aconteceu**. Confirma se o objetivo foi alcançado, mas tarde demais para mudar aquele período. Exemplo: número de incidentes de acesso indevido no ano.

| | Direcionador | De resultado |
| --- | --- | --- |
| Quando informa | Antes | Depois |
| Uso típico | Alarme, prevenção, ajuste de rota | Prestação de contas, avaliação |
| Risco de uso isolado | Medir esforço que não leva ao resultado | Descobrir o problema tarde demais |

Os **indicadores de risco** bons são, em geral, **direcionadores**: sua função é dar **alerta antecipado**. Por isso, a eles se associam **limites de alerta** derivados da **tolerância ao risco** (ver [[3 - Materias/Governanca Riscos e Integridade/07 - apetite tolerancia e limites juridicos ao risco|Apetite, tolerância e limites jurídicos ao risco]]): verde dentro da tolerância, amarelo perto do limite, vermelho fora dele, com regra de escalonamento.

**Contraexemplo frequente:** "indicadores direcionadores servem para monitorar as causas depois que o resultado ocorreu". Errado: a função deles é **antecipar** e permitir mudar o resultado.

**Sinal de alerta não é prova.** Um indicador de risco aponta **indícios** (em inglês, *red flags*): parentesco entre comprador e fornecedor, contrato aditado muitas vezes, acesso a dados fora do horário. O indício justifica **apurar**; não demonstra, por si, a irregularidade.

## 4. Eficiência, eficácia, efetividade: a cadeia de valor

Indicadores de efetividade se apoiam na **cadeia de valor** usada em gestão pública e em avaliação de políticas: **insumos** (recursos) → **processos** (atividades) → **produtos** (entregas) → **resultados** (mudanças nos destinatários) → **impactos** (efeitos de longo prazo na sociedade). Cada elo pede indicadores diferentes, e as dimensões de desempenho se ligam a eles:

| Dimensão | Pergunta | Elo da cadeia | Exemplo |
| --- | --- | --- | --- |
| **Economicidade** | Os insumos foram obtidos ao menor custo, mantida a qualidade? | Insumos | Custo da licença da ferramenta de monitoramento |
| **Eficiência** | Quanto produto por unidade de insumo? | Insumos → produtos | Perfis revisados por hora de trabalho |
| **Eficácia** | A meta de entrega foi alcançada? | Produtos | 100% dos perfis revisados no trimestre, como planejado |
| **Efetividade** | A entrega mudou o problema que a motivou? | Resultados e impactos | Acessos indevidos caíram após a revisão |

**A confusão clássica:** cumprir a meta de revisar todos os perfis é **eficácia**; os acessos indevidos caírem é **efetividade**. Um painel que só mostra eficácia (atividades cumpridas) não responde se o risco diminuiu. O aprofundamento dessas dimensões em avaliação de políticas está em [[3 - Materias/Avaliacao de Politicas Publicas/03 - monitoramento e avaliacao de politicas publicas|Monitoramento e avaliação de políticas públicas]].

## 5. Como o regulador usa indicadores

Na própria ANPD, indicadores aparecem nos instrumentos de fiscalização (Resolução do Conselho Diretor da ANPD, Res. CD/ANPD nº 1/2021, Anexo):

- o **Relatório de Ciclo de Monitoramento** avalia as atividades de fiscalização do ciclo, "apresentando indicadores e resultados" (art. 20, § 1º, I), e direciona a estratégia seguinte (art. 20, § 1º, II);
- a ANPD pode **divulgar dados setoriais agregados e de desempenho**, "como a taxa de resolução de problemas e pedidos de titulares atendidos", como **medida preventiva** (art. 33): o indicador, publicado, vira incentivo à conformidade;
- o **plano de conformidade** imposto ao regulado deve conter **critérios de acompanhamento** e a **trajetória de alcance dos resultados esperados** (art. 36, IV e V): o regulador exige indicadores de efetividade da correção, e cabe ao agente **comprovar o atendimento ao resultado esperado** (art. 36, § 2º).

## 6. Cuidados na leitura de indicadores

- **Medir esforço em vez de efeito.** Número de treinamentos é indicador de atividade; queda de incidentes causados por erro humano é indicador de efetividade.
- **Indicador que vira alvo deixa de medir.** Quando a equipe é cobrada só pelo número, tende a melhorar o número, não a realidade (classificar menos eventos como "incidente" reduz o indicador sem reduzir o risco).
- **Subnotificação.** Poucos incidentes registrados podem significar pouco risco ou pouca detecção.
- **Dados qualitativos também contam.** Avaliar desempenho e controles não se limita a números; entrevistas, análise de casos e julgamento técnico completam o quadro.
- **Maturidade.** Avaliações de maturidade da gestão de riscos servem para a organização **melhorar a si mesma**, comparando-se com um modelo de estágios; a comparação com outras organizações é secundária.
- **Comunicação.** Indicadores só produzem efeito se forem **reportados** a quem decide, com periodicidade e linguagem adequadas; informação, comunicação e reporte fazem parte da gestão de riscos.

## Caso progressivo: o painel da diretoria

1. **Base.** O painel mostra treinamentos, reuniões e políticas aprovadas. *Leitura:* indicadores de **atividade**, insuficientes para as três perguntas.
2. **Acrescenta risco.** Entra "contas privilegiadas sem revisão há mais de 90 dias", com limite de alerta em 5%. *Leitura:* **indicador de risco**, direcionador, ligado à tolerância.
3. **Acrescenta conformidade.** Entra "pedidos de titulares respondidos no prazo". *Leitura:* **conformidade** com obrigação legal e regulamentar.
4. **Acrescenta efetividade.** Entra "reincidência de acessos indevidos depois da revisão de perfis". *Leitura:* **efetividade** da medida.
5. **Muda o número.** O indicador de risco sai do limite (8%). *Leitura:* tolerância ultrapassada; escalonamento à diretoria e ação corretiva.
6. **Muda o incentivo.** A equipe passa a ser avaliada pelo número de incidentes registrados e o número cai pela metade sem mudança nos controles. *Leitura:* suspeita de subnotificação; o indicador precisa ser confrontado com outra fonte.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo (status conferido ou validado), do corpus de referência da preparação; enunciados não reproduzidos.

- **Direcionadores × de resultado.** Superior Tribunal Militar (STM) 2025, caderno 072_STM_001_01, item 66: o item dizia que indicadores direcionadores monitoram causas depois do resultado; a função deles é antecipar e permitir mudar o resultado.
- **Indício não é prova.** Transportadora Brasileira Gasoduto Bolívia-Brasil (TBG) 2023, 888_TBG_001_01, item 70: parentesco entre comprador e fornecedor foi apresentado como evidência de fraude; é sinal de alerta que pede apuração.
- **Conceito de conformidade.** Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, 040_FUNPRESPEXE_002_01, itens 82 (abrange aspectos legais e regulatórios do setor) e 84 (alinhamento a controles, políticas e diretrizes internas e externas).
- **Governança e conformidade integradas.** Agência Nacional de Mineração (ANM) 2024, 038_ANM_023_01, item 97: o item separava governança e conformidade; devem caminhar juntas. No mesmo caderno, item 99: conformidade regulatória não é dispensável em compras privadas que não envolvem recursos públicos.
- **Integridade em duas posições.** ANM 2024, 038_ANM_023_01, item 111: a integridade aparece no Decreto nº 9.203/2017 como princípio da governança (art. 3º, II) e como condição da liderança, que é mecanismo de governança (art. 5º, I, *a*); o item explorava essa dupla posição.
- **Métricas e riscos em projetos.** ANM 2024, 038_ANM_023_01, item 88: o escritório de projetos favorece alinhamento estratégico, análise contínua de riscos e uso de métricas.
- **Programas de integridade e cultura de conformidade.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_CB1_01, item 26 (programa de integridade reduz imprevisibilidade e dá segurança à governança); TBG 2023, 888_TBG_001_01, itens 37 (comprometimento da alta administração como parâmetro de avaliação), 39 (regras e valores claros contribuem para a cultura de conformidade) e 71 (alta administração patrocina o programa).
- **Comunicação e reporte de riscos.** Superintendência de Seguros Privados (SUSEP) 2025, 065_SUSEP_003_01, item 120 (o item minimizava a comunicação e o reporte, que são componente relevante do COSO ERM, o modelo de gestão de riscos corporativos do Committee of Sponsoring Organizations of the Treadway Commission); Tribunal Regional do Trabalho da 10ª Região (TRT-10) 2024, 050_TRT10_014_01, item 56 (comunicação transparente aumenta a confiança).
- **Maturidade.** STM 2025, 072_STM_001_01, item 72: a avaliação de maturidade visa aprimorar a gestão de riscos da própria organização, e não primordialmente compará-la com líderes do mercado.
- **Dimensões de desempenho dos indicadores.** Ministério do Planejamento e Orçamento (MPO) 2024, 958_MPO_ANALISTA_001_01, item 51: classificação de indicadores por economicidade, eficiência, eficácia e efetividade.
- **Múltipla escolha (formato de alternativas, separado do Certo/Errado):** Serviço Brasileiro de Apoio às Micro e Pequenas Empresas (SEBRAE) 2025, 053_SEBRAE_PSE_001_02, item 25 (quando controles internos são considerados eficazes).

**Mecanismos de erro recorrentes:** trocar direcionador por resultado; tratar indício como prova; confundir eficácia (meta de entrega) com efetividade (mudança no problema); isolar a conformidade da governança; reduzir a avaliação a números financeiros ou quantitativos; tratar maturidade como ranking.

## Questões inéditas para aprendizagem (autorais, Certo ou Errado)

**Não são questões de prova.**

**1.** O percentual de pedidos de titulares de dados respondidos dentro do prazo, acompanhado mensalmente por órgão público, é exemplo de indicador de conformidade.

**Gabarito: Certo.** Mede aderência a obrigação de atender o titular em prazo; é conformidade (pode servir também de sinal de risco se piorar).

**2.** Se, após campanha de capacitação, 100% dos servidores de uma agência concluíram o curso de proteção de dados, conforme a meta, fica demonstrada a efetividade da medida.

**Gabarito: Errado.** Cumprir a meta de capacitação mostra **eficácia** da entrega. Efetividade exige verificar se o problema mudou (por exemplo, menos incidentes causados por erro humano).

**3.** Pela LGPD, o agente de tratamento deve ser capaz de demonstrar não apenas a adoção de medidas de proteção de dados, mas também a eficácia dessas medidas.

**Gabarito: Certo.** Art. 6º, X (responsabilização e prestação de contas).

**4.** Na Resolução CD/ANPD nº 1/2021, a divulgação, pela ANPD, de dados setoriais agregados de desempenho, como a taxa de pedidos de titulares atendidos, é medida repressiva aplicada após processo sancionador.

**Gabarito: Errado.** O art. 33 do Anexo a prevê como **medida preventiva** (art. 32, I), e as medidas da atividade preventiva não constituem sanção (art. 31).

## Tensões e pegadinhas

- "Quanto mais indicadores, melhor o monitoramento": **errado**; poucos indicadores válidos, com ficha e limites, informam mais que muitos sem critério.
- "Indicador de risco mede incidentes ocorridos": em regra **não**; incidente ocorrido é resultado. O bom indicador de risco antecipa.
- "Conformidade garante efetividade": **errado**; cumprir o requisito formal não prova que o risco caiu.
- "Indicadores dispensam análise qualitativa": **errado**.

## Relações com outros temas

- [[3 - Materias/Governanca Riscos e Integridade/03 - maturidade controles e incentivos|Maturidade, controles e incentivos]]: maturidade e incentivos que distorcem indicadores.
- [[3 - Materias/Governanca Riscos e Integridade/08 - controles preventivos detectivos corretivos e monitoramento|Controles preventivos, detectivos e corretivos e monitoramento contínuo]]: o monitoramento que os indicadores alimentam.
- [[3 - Materias/Governanca Riscos e Integridade/11 - remediacao de irregularidades e avaliacao das medidas|Remediação de irregularidades e acompanhamento da efetividade]]: efetividade das medidas corretivas.
- [[3 - Materias/Evidencias Dados e IA/02 - indicadores denominadores e subnotificacao|Indicadores, denominadores e subnotificação]]: construção do indicador.

## Heurísticas

- **Risco pergunta "vai piorar?"; conformidade, "cumprimos?"; efetividade, "funcionou?".**
- **Direcionador antecipa; resultado constata.**
- **Eficácia = meta entregue; efetividade = problema mudou.**
- **Indicador sem ficha (fórmula, fonte, periodicidade, meta, limite) não é indicador.**
- **Indício pede apuração, não condenação.**

## Fontes

- [Decreto nº 9.203/2017](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2017/Decreto/D9203.htm): art. 4º, III; art. 6º, parágrafo único, I e III.
- [Lei nº 14.129/2021](https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14129.htm): arts. 22 e 47, parágrafo único.
- [Lei nº 13.709/2018 (LGPD)](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 6º, X; 50, § 2º, II.
- [Resolução CD/ANPD nº 1/2021](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/resolucao-cd-anpd-no1-2021): Anexo, arts. 20, § 1º, I e II; 31; 32, I; 33; 36, IV e V, e § 2º.
- Doutrina de gestão pública e de gestão de riscos sobre atributos de indicadores, KPI, KRI e KCI: descrita sem citação literal.
- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo (status conferido ou validado).
