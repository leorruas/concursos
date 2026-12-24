---
articleId: art-5f0d569da9dc83e6
articleAliases: ["3 - Materias/Governanca Riscos e Integridade/10 - respostas ao risco e planos de tratamento.md"]
title: "Estratégias de resposta ao risco, planos de tratamento e medidas corretivas e preventivas"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
aliases:
  - "Respostas ao risco: evitar, transferir, aceitar e mitigar"
  - "Plano de tratamento de riscos"
  - "Ação corretiva e ação preventiva"
---

# Estratégias de resposta ao risco, planos de tratamento e medidas corretivas e preventivas

## Problema de partida

Uma agência reguladora avaliou os riscos do projeto de contratar uma empresa para operar, em nuvem, o sistema de recebimento de denúncias de titulares de dados. Três riscos ficaram acima do limite aprovado pela diretoria:

1. **vazamento** de dados dos denunciantes guardados pelo fornecedor;
2. **indisponibilidade** do sistema por falha do fornecedor;
3. **dependência** de um único fornecedor, que pode elevar preços no futuro.

Para cada um, a diretoria pergunta: **vamos desistir, repassar, conviver ou reduzir?** E depois: **quem faz o quê, até quando, e como saberemos se funcionou?** A primeira pergunta é a escolha da **estratégia de resposta**; a segunda é o **plano de tratamento**. E, se algo der errado durante a execução, vem a terceira: **corrigimos só o efeito ou eliminamos a causa?** Essa é a diferença entre **correção**, **ação corretiva** e **ação preventiva**.

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão de riscos, governança e conformidade, o subitem 4 (tratamento de riscos e remediação), o 4.1 (estratégias de resposta ao risco), o 4.2 (planos de tratamento de riscos) e o 4.3 (medidas corretivas e preventivas). Remediação de irregularidades (4.4) e acompanhamento da efetividade (4.5) estão em [[3 - Materias/Governanca Riscos e Integridade/11 - remediacao de irregularidades e avaliacao das medidas|Remediação de irregularidades e acompanhamento da efetividade]].

Pré-requisitos: a etapa de tratamento em [[3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000|Processo de gestão de riscos]]; apetite e limites jurídicos em [[3 - Materias/Governanca Riscos e Integridade/07 - apetite tolerancia e limites juridicos ao risco|Apetite, tolerância e limites jurídicos ao risco]].

## 1. As estratégias de resposta

**Resposta ao risco** é a decisão sobre **o que fazer** com um risco já avaliado. Os referenciais usam nomes um pouco diferentes para as mesmas ideias; o que a banca cobra é reconhecer **o efeito** de cada estratégia.

<!-- fonte-conferida: IN Conjunta MP/CGU nº 1/2016, art. 16, V ("evitar, transferir, aceitar ou tratar"), lida em 24/12/2026 na cópia publicada pela Infra S.A. (infrasa.gov.br). -->
<!-- fonte-doutrinaria: opções de tratamento conforme ABNT NBR ISO 31000:2018, subseção 6.5.2; COSO ERM, 2004 (evitar, reduzir, compartilhar, aceitar); ABNT NBR ISO/IEC 27005; PMI, PMBOK Guide, 6ª ed., 2017, seções 11.5.2.4 e 11.5.2.5 (estratégias para ameaças e oportunidades). Sem citação literal. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

| Estratégia | Também chamada | Efeito sobre o risco | Quando faz sentido | No caso da agência |
| --- | --- | --- | --- | --- |
| **Evitar** | Eliminar a atividade | Elimina a **fonte**: não inicia ou descontinua a atividade que gera o risco | Risco fora do apetite e sem tratamento viável; benefício da atividade não compensa | Desistir da nuvem e manter o sistema em servidores próprios |
| **Mitigar** | Reduzir, tratar | Altera a **probabilidade** e/ou o **impacto** com controles | Risco acima do apetite, mas a atividade vale a pena e há medidas com custo razoável | Criptografar os dados, exigir controle de acesso e testes de segurança do fornecedor |
| **Transferir** | Compartilhar | Repassa a outra parte **parte das consequências** (em geral financeiras), por contrato ou seguro | Outra parte tem mais capacidade de gerir o risco ou de suportar a perda | Cláusula de nível de serviço com multa por indisponibilidade; seguro |
| **Aceitar** | Reter, tolerar | Mantém o risco **conscientemente**, sem ação adicional, monitorando | Risco dentro do apetite; custo do tratamento maior que o benefício | Aceitar a dependência do fornecedor nos dois primeiros anos, revendo na renovação |

A Instrução Normativa Conjunta do antigo Ministério do Planejamento e da Controladoria-Geral da União (IN Conjunta MP/CGU nº 1/2016) usa a tétrade **evitar, transferir, aceitar ou tratar**. A doutrina que descreve a norma ISO 31000 (da International Organization for Standardization, adotada no Brasil como ABNT NBR ISO 31000:2018, pela Associação Brasileira de Normas Técnicas) lista opções mais detalhadas (evitar; assumir ou aumentar o risco para perseguir oportunidade; remover a fonte; alterar a probabilidade; alterar as consequências; compartilhar; reter por decisão fundamentada), que cabem dentro das quatro famílias acima.

**Riscos positivos (oportunidades).** Quando o efeito da incerteza é favorável, as respostas se espelham: **explorar** (garantir que a oportunidade aconteça), **melhorar** (aumentar probabilidade ou benefício), **compartilhar** (com quem melhor a aproveita) e **aceitar** (aproveitar se vier, sem esforço especial). Uma ferramenta nova de análise de dados pode ser oportunidade a explorar.

### Como escolher: os critérios

1. **Nível do risco × apetite.** Dentro do apetite, aceitar é legítimo; fora dele, é preciso agir.
2. **Custo-benefício.** O tratamento deve ser proporcional; o Decreto nº 9.203/2017 manda controles "proporcionais aos riscos", "observada a relação custo-benefício" (art. 17, III). Um tratamento eficaz equilibra **exposição, ganhos e custos**.
3. **Viabilidade e efeitos colaterais.** Toda resposta pode **criar riscos novos** (riscos secundários). Evitar a nuvem pode criar o risco de não ter equipe para manter servidores próprios.
4. **Limites jurídicos.** Algumas respostas não estão disponíveis: não se "aceita" o descumprimento de um dever legal (ver o artigo de apetite).
5. **Perfil do risco, não só a nota.** Dois riscos com o **mesmo impacto** não exigem a mesma resposta: a probabilidade, o custo das alternativas e o contexto mudam a escolha. Um risco raro e catastrófico pede plano de contingência; um frequente e pequeno pede rotina.

**Combinações.** As estratégias não se excluem: transfere-se parte do impacto financeiro por contrato **e** mitiga-se a probabilidade com controles **e** aceita-se o residual. É o mais comum.

### Transferir não é se livrar

A transferência repassa **consequências**, quase nunca a **responsabilidade inteira**. Duas regras mostram isso:

- **Nas contratações públicas**, a matriz de alocação de riscos distribui riscos entre contratante e contratado considerando "a natureza do risco, o beneficiário das prestações a que se vincula e a capacidade de cada setor para melhor gerenciá-lo" (Lei nº 14.133/2021, art. 103, § 1º); riscos com cobertura de seguro "serão preferencialmente transferidos ao contratado" (art. 103, § 2º). O critério é **quem gerencia melhor**, e não "passar tudo para o outro".
- **Na proteção de dados**, contratar um **operador** não tira do **controlador** a responsabilidade: controlador ou operador que causar dano em violação à legislação deve repará-lo (Lei Geral de Proteção de Dados Pessoais, LGPD, Lei nº 13.709/2018, art. 42, caput); o operador responde **solidariamente** quando descumprir a lei ou as instruções lícitas do controlador, equiparando-se a ele, e os controladores diretamente envolvidos no tratamento que causou o dano respondem **solidariamente** (art. 42, § 1º, I e II), ressalvadas as excludentes do art. 43. A agência que terceiriza o sistema de denúncias continua sendo controladora daqueles dados.

### Reservas: dinheiro e tempo separados para o risco

Em gestão de projetos, o orçamento costuma prever **reserva de contingência**, para riscos **identificados** e aceitos (os "conhecidos-desconhecidos"), e **reserva de gerenciamento**, para riscos **não identificados** dentro do escopo (os "desconhecidos-desconhecidos"), que fica fora da linha de base de custos e cujo uso depende de autorização da gestão da organização. Reservar recursos é uma forma de **aceitação ativa**: o risco é retido, mas com provisão para enfrentá-lo.

## 2. O plano de tratamento de riscos

**Plano de tratamento** é o documento que transforma a estratégia escolhida em **ações executáveis**. Sem ele, a resposta é só intenção. Conteúdo típico, segundo a doutrina:

| Elemento | Pergunta | Exemplo (risco de vazamento no fornecedor) |
| --- | --- | --- |
| Risco e justificativa | Que risco, por que esta resposta? | Vazamento; nível 20; fora do apetite; mitigar e transferir |
| Ações | O que será feito? | Criptografia; cláusulas de segurança e de comunicação de incidentes; auditoria anual do fornecedor |
| Responsáveis | Quem faz e quem presta contas? | Gestor do contrato; encarregado; área de segurança |
| Prazos e recursos | Até quando, com quanto? | Antes da assinatura; orçamento da segurança |
| Indicadores | Como saber se funcionou? | Resultado das auditorias; incidentes no fornecedor |
| Risco residual esperado | Onde o risco deve ficar? | Nível 8, dentro do apetite |
| Gatilhos e contingência | O que fazer se acontecer? | Plano de resposta a incidentes; cláusula de rescisão |

Isso se parece com um **5W2H** (o quê, por quê, onde, quando, quem, como, quanto), e de fato muitos órgãos usam esse formato para o plano de ação. A diferença é a ligação explícita ao **risco** e ao **risco residual** esperado.

**O plano de conformidade da ANPD como paralelo.** Quando a ANPD, na atividade preventiva, exige de um agente um **plano de conformidade**, o conteúdo mínimo é: objeto; prazos; ações previstas para reversão da situação identificada; critérios de acompanhamento; e trajetória de alcance dos resultados esperados (Resolução do Conselho Diretor da ANPD, Res. CD/ANPD nº 1/2021, Anexo, art. 36). É um plano de tratamento imposto pelo regulador, com indicadores de acompanhamento e resultado.

### Planos de tratamento nas contratações: mapa de riscos × matriz de riscos

Nas contratações públicas, dois instrumentos com nomes parecidos cumprem papéis diferentes:

| | Mapa de riscos | Matriz de riscos (de alocação de riscos) |
| --- | --- | --- |
| O que é | Documento **interno de gestão** que registra os riscos da contratação, sua avaliação e as ações de tratamento | **Cláusula contratual** que define riscos e responsabilidades entre as partes e caracteriza o equilíbrio econômico-financeiro inicial |
| Fundamento | Normas infralegais do órgão central de contratações de tecnologia (como a Instrução Normativa da Secretaria de Governo Digital do Ministério da Economia, IN SGD/ME nº 94/2022, arts. 2º, XVIII, e 38) | Lei nº 14.133/2021, art. 6º, XXVII, e arts. 22 e 103 |
| Quando | Elaborado na **fase de planejamento**, pela equipe de planejamento, e atualizado nas fases seguintes, inclusive na seleção do fornecedor e na gestão do contrato | No **edital e no contrato**; obrigatória em obras e serviços de grande vulto e nos regimes de contratação integrada e semi-integrada (art. 22, § 3º) |
| Efeito | Orienta a gestão de riscos do órgão | Vincula as partes; permite considerar **taxa de risco** no valor estimado (art. 22, caput) |

<!-- fonte-conferida: IN SGD/ME nº 94/2022, art. 2º, XVIII (mapa de gerenciamento de riscos), art. 8º, § 1º, e art. 38, §§ 1º a 6º (elaboração pela equipe de planejamento na fase de planejamento; atualização na seleção do fornecedor e, continuamente, na gestão do contrato; juntada aos autos; subsídio à matriz de alocação de riscos), lidos em 24/12/2026 no texto publicado no portal Governo Digital (gov.br/governodigital, contratações de TIC, legislação). -->

A governança das contratações deve implementar processos e estruturas "inclusive de gestão de riscos e controles internos" (Lei nº 14.133/2021, art. 11, parágrafo único), e as contratações se submetem a "práticas contínuas e permanentes de gestão de riscos e de controle preventivo" (art. 169).

## 3. Medidas preventivas e corretivas

O subitem 4.3 cobra uma distinção que aparece em gestão da qualidade, segurança da informação e controle: **o que se faz depois de um desvio, e o que se faz para que ele não aconteça**.

| Medida | O que faz | Sobre o quê atua | Exemplo |
| --- | --- | --- | --- |
| **Correção** (ação imediata) | Elimina o **efeito** de um desvio já ocorrido | O sintoma | Bloquear a conta usada no acesso indevido e recolher os dados copiados, quando possível |
| **Ação corretiva** | Elimina a **causa** de um desvio **já ocorrido**, para **evitar que se repita** | A causa raiz de uma não conformidade real | Descobrir que o acesso ocorreu porque o perfil de estagiário dava acesso total, e corrigir a regra de perfis |
| **Ação preventiva** | Elimina a **causa de um desvio potencial**, que **ainda não ocorreu** | A causa de uma não conformidade possível | Revisar os perfis de todos os sistemas antes que o mesmo problema apareça em outro lugar |

**Regra de ouro:** corrigir o efeito sem atacar a causa deixa o risco igual; por isso, depois de uma não conformidade, avaliam-se ações para **eliminar a causa** e **evitar a recorrência**.

**A função controle da administração** segue o mesmo ciclo: estabelecer padrões, medir o desempenho, comparar com o padrão e **tomar ação corretiva** quando há desvio. É um processo **cíclico**: a ação corretiva realimenta o planejamento.

### Medidas preventivas e corretivas na lei

- **Lei nº 14.133/2021, art. 169, § 3º, I:** quando as linhas de defesa constatarem "simples impropriedade formal", adotarão medidas "para o seu saneamento e para a mitigação de riscos de sua nova ocorrência, preferencialmente com o aperfeiçoamento dos controles preventivos e com a capacitação dos agentes públicos responsáveis". O dispositivo junta os três movimentos: **corrigir** (sanear), **evitar a repetição** (ação corretiva sobre a causa) e **fortalecer a prevenção**.
- **Lei nº 14.133/2021, art. 169, § 3º, II:** quando houver **irregularidade com dano** à Administração, além disso, apuram-se as infrações, com segregação de funções e individualização das condutas, e remete-se cópia ao Ministério Público. A gravidade muda a resposta.
- **LGPD, art. 52, I:** a primeira sanção da lista é a **advertência, "com indicação de prazo para adoção de medidas corretivas"**. Entre os critérios de dosimetria estão "a adoção reiterada e demonstrada de mecanismos e procedimentos internos capazes de minimizar o dano" e "a pronta adoção de medidas corretivas" (art. 52, § 1º, VIII e X).
- **LGPD, art. 6º, VIII:** o princípio da **prevenção** exige "adoção de medidas para prevenir a ocorrência de danos em virtude do tratamento de dados pessoais".
- **Decreto nº 9.203/2017, art. 4º, VI:** controles internos fundamentados na gestão de risco devem privilegiar "ações estratégicas de prevenção antes de processos sancionadores".

### Recomendações de auditoria como fonte de medidas

Auditorias, inclusive as operacionais, emitem **recomendações** que se transformam em ações corretivas e preventivas. Uma boa recomendação **ataca a causa** do achado, mas **não prescreve em detalhe** como o gestor deve corrigir, respeitando sua autonomia e responsabilidade de gestão. A causa é atributo do achado; sem identificá-la, a recomendação trata só o sintoma. O acompanhamento dessas recomendações está em [[3 - Materias/Auditoria Governamental/monitoramento-de-recomendacoes-e-beneficios|Monitoramento de recomendações, ações corretivas e benefícios]].

### Diligência sobre terceiros como resposta

Quando o risco vem de terceiros (fornecedores, parceiros, operadores de dados), uma resposta comum é a **diligência prévia** (em inglês, *due diligence*): verificar integridade, capacidade técnica e histórico antes de contratar, e **supervisionar** durante a relação. A diligência mitiga riscos e pode revelar oportunidades; a intensidade deve ser proporcional ao risco. Ver [[3 - Materias/Governanca Riscos e Integridade/02 - integridade privada e diligencia de terceiros|Integridade privada e diligência de terceiros]].

## 4. Como os controles se ligam às respostas

Escolhida a resposta "mitigar", ela se executa por **atividades de controle** (preventivas, detectivas, corretivas), que **asseguram que as respostas aos riscos sejam efetivamente executadas** e **permeiam toda a organização**, e não uma só unidade. Ver [[3 - Materias/Governanca Riscos e Integridade/08 - controles preventivos detectivos corretivos e monitoramento|Controles preventivos, detectivos e corretivos e monitoramento contínuo]].

## Caso progressivo: o sistema de denúncias na nuvem

1. **Risco de vazamento, nível 20.** A agência criptografa os dados, inclui cláusulas de segurança e de comunicação de incidentes, e audita o fornecedor. *Leitura:* **mitigar** (probabilidade e impacto) e **transferir** parte das consequências financeiras; a agência continua controladora (LGPD, art. 42).
2. **Risco de indisponibilidade, nível 12.** Fica dentro do apetite com o acordo de nível de serviço e a multa contratual. *Leitura:* **transferir** parte do impacto e **aceitar** o residual, monitorando.
3. **Muda o fato.** O fornecedor proposto não aceita cláusulas de segurança mínimas. *Leitura:* sem tratamento viável, **evitar** (não contratar esse fornecedor).
4. **Muda a fase.** Em execução, a auditoria encontra servidor do fornecedor com acesso a dados sem necessidade. O acesso é cortado no mesmo dia. *Leitura:* **correção**.
5. **Sem parar no sintoma.** Descobre-se que o contrato não exigia revisão periódica de acessos; a cláusula é aditada e a revisão passa a ser trimestral. *Leitura:* **ação corretiva** (elimina a causa).
6. **Olhando para os outros contratos.** A agência revisa todos os seus contratos com operadores para incluir a mesma exigência. *Leitura:* **ação preventiva**.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo (status conferido ou validado), do corpus de referência da preparação; enunciados não reproduzidos.

**Estratégias de resposta**

- **Resposta não é só evitar.** Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, caderno 040_FUNPRESPEXE_CB1_01, item 27: o item reduzia o tratamento a evitar o evento.
- **Mesmo impacto, respostas diferentes.** Secretaria de Estado do Planejamento, Gestão e Patrimônio de Alagoas (SEPLAG-AL) 2026, 188_SEPLAGAL_002_01, item 113: o tratamento de riscos não impõe a mesma resposta a todos os riscos de igual impacto.
- **Equilíbrio.** Transportadora Brasileira Gasoduto Bolívia-Brasil (TBG) 2023, 888_TBG_001_01, item 63: equilibrar exposição, ganhos e custos.
- **Aceitação formal.** Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_008_01, item 105: decisão de aceitar o risco e sua comunicação às partes interessadas.
- **Propósito da gestão de riscos de segurança.** Polícia Civil do Distrito Federal (PCDF) 2024, 021_PCDF_001_01, item 102: o item atribuía à gestão de riscos de segurança da informação, como propósito declarado, a implementação dos controles selecionados, formulação que a banca não aceitou; implementar controles é consequência da decisão de tratamento, e não a finalidade do processo.
- **Controles executam as respostas.** TBG 2023, 888_TBG_001_01, item 62; Conselho Nacional do Ministério Público (CNMP) 2023, 814_CNMP_007_01, itens 86 (atividades de controle permeiam a entidade) e 96 (combinação de preventivos e detectivos).
- **Diligência sobre terceiros.** TBG 2023, 888_TBG_001_01, item 73 (a diligência prévia mitiga riscos de integridade e pode revelar oportunidades); CNMP 2023, 814_CNMP_007_01, item 99 (risco de integridade relevante justifica diligência e supervisão de terceiros).
- **Reserva de gerenciamento.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_009_01, item 56: reserva para eventos desconhecidos dentro do escopo.
- **Matriz de riscos e taxa de risco.** Conselho Nacional de Justiça (CNJ) 2024, 979_CNJ_007_01, item 95: a matriz de alocação de riscos permite considerar taxa de risco no valor estimado (Lei nº 14.133/2021, art. 22).
- **Instrumento não mitiga por si.** Ministério do Planejamento e Orçamento (MPO) 2024, 958_MPO_ANALISTA_007_01, item 75: adesão a ata de registro de preços não mitiga, por si, os riscos de uma métrica de contratação inadequada.

**Planos de tratamento**

- **Mapa de riscos × matriz de riscos.** Coordenação de Aperfeiçoamento de Pessoal de Nível Superior (CAPES) 2024, 947_CAPES_005_01, item 56: matriz é cláusula contratual; mapa registra a gestão de riscos em todas as fases.
- **Quando se elabora o mapa.** Agência Nacional de Mineração (ANM) 2024, 038_ANM_025_01, item 66: o item deslocava a elaboração do mapa para a gestão do contrato; ele nasce na fase de planejamento, pela equipe de planejamento. MPO 2024, 958_MPO_ANALISTA_007_01, item 63: gerenciamento de riscos no planejamento e na seleção do fornecedor.
- **Riscos e oportunidades são planejados.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_009_01, item 66: o item tratava riscos e oportunidades como imponderáveis.
- **Decidir o que tratar é avaliação, não análise.** Secretaria de Estado de Controle e Transparência do Espírito Santo (SECONT-ES) 2022, 690_SECONT_ES_CG1_01, item 54.

**Medidas corretivas e preventivas**

- **Ação corretiva elimina a causa.** TCE-AC 2024, 993_TCE_AC_008_01, item 79: depois de uma não conformidade, avaliar ações para eliminar a causa e evitar a recorrência.
- **Estratégias preventivas e corretivas diante da incerteza.** Tribunal Regional do Trabalho da 10ª Região (TRT-10) 2024, 050_TRT10_014_01, item 57.
- **Ciclo do controle.** ANM 2024, 038_ANM_001_01, item 53: padrões, avaliação, comparação e ação corretiva, em ciclo.
- **Recomendações.** TCE-AC 2024, 993_TCE_AC_014_01, item 106 (recomendação trata a causa sem prescrever em detalhe como corrigir); Tribunal de Contas do Estado do Rio Grande do Norte (TCE-RN) 2026, 165_TCERN_006_01, item 120 (o item descrevia de forma incorreta os atributos causa e efeito do achado).
- **Comunicação de deficiências.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 98 (deficiência significativa comunicada por escrito).
- **Múltipla escolha (formato de alternativas, separado do Certo/Errado):** Serviço Brasileiro de Apoio às Micro e Pequenas Empresas (SEBRAE) 2025, 053_SEBRAE_PSE_001_02, item 21 (conduta diante de deficiência significativa de controle).

**Mecanismos de erro recorrentes:** reduzir resposta a evitar; supor que transferir elimina a responsabilidade; exigir a mesma resposta para riscos de mesmo impacto; confundir mapa (gestão) com matriz (contrato); deslocar o mapa de riscos para depois do planejamento; chamar de ação corretiva a mera correção do sintoma; achar que a recomendação de auditoria deve prescrever a solução em detalhe.

## Questões inéditas para aprendizagem (autorais, Certo ou Errado)

**Não são questões de prova.**

**1.** Ao contratar empresa para hospedar base de dados pessoais, o órgão público transfere ao contratado o risco de vazamento e, com isso, deixa de responder perante os titulares por eventual dano.

**Gabarito: Errado.** A transferência contratual repassa consequências, não a condição de controlador. O controlador que causar dano em violação à legislação responde (LGPD, art. 42, caput), e o operador responde solidariamente nas hipóteses do art. 42, § 1º, I.

**2.** Na matriz de alocação de riscos da Lei nº 14.133/2021, os riscos com cobertura oferecida por seguradoras devem ser preferencialmente transferidos ao contratado.

**Gabarito: Certo.** Art. 103, § 2º.

**3.** Após acesso indevido a dados pessoais, o bloqueio imediato da credencial utilizada caracteriza ação preventiva, uma vez que impede novos acessos pela mesma credencial.

**Gabarito: Errado.** O bloqueio elimina o efeito imediato de um desvio já ocorrido: é **correção**. Ação corretiva seria eliminar a causa (por exemplo, a regra de perfis que permitiu o acesso); preventiva, eliminar causas de desvios ainda não ocorridos em outros sistemas.

**4.** Constatada simples impropriedade formal em contratação, as linhas de defesa devem adotar medidas de saneamento e de mitigação do risco de nova ocorrência, preferencialmente pelo aperfeiçoamento dos controles preventivos e pela capacitação dos agentes.

**Gabarito: Certo.** Lei nº 14.133/2021, art. 169, § 3º, I.

## Tensões e pegadinhas

- "Aceitar o risco é não fazer nada": **errado**; aceitar é decisão formal, registrada, com monitoramento e, às vezes, reserva.
- "Mitigar elimina o risco": **errado**; resta risco residual.
- "A resposta é escolhida na análise de riscos": **errado**; a análise mede, a avaliação decide se trata e a prioridade, e o tratamento escolhe a resposta.
- "Ação corretiva e correção são sinônimos": **errado**; correção trata o efeito, ação corretiva trata a causa.
- "Toda contratação deve ter matriz de alocação de riscos": **errado**; o edital **poderá** contemplá-la, sendo **obrigatória** em obras e serviços de grande vulto e nos regimes de contratação integrada e semi-integrada (art. 22, caput e § 3º).

## Relações com outros temas

- [[3 - Materias/Governanca Riscos e Integridade/05 - probabilidade impacto niveis e tipos de risco|Probabilidade, impacto, níveis e tipos de risco]]: o nível que motiva a resposta.
- [[3 - Materias/Administracao Geral/01 - gestao de projetos|Gestão de projetos]]: riscos de projeto e reservas.
- [[3 - Materias/Protecao de Dados/06 - lgpd agentes de tratamento responsabilidade e pequeno porte|Agentes de tratamento: deveres, responsabilidade, ressarcimento e pequeno porte]]: responsabilidade de controlador e operador.
- [[3 - Materias/Protecao de Dados/09 - fiscalizacao e processo sancionador da anpd|Processo de fiscalização e processo administrativo sancionador]]: plano de conformidade e advertência com medidas corretivas.

## Heurísticas

- **Evitar tira a fonte; mitigar muda probabilidade ou impacto; transferir repassa consequência; aceitar retém com consciência.**
- **Transfere-se para quem gerencia melhor, e a responsabilidade do controlador fica.**
- **Plano sem responsável, prazo e indicador é desejo.**
- **Correção = efeito; corretiva = causa do que houve; preventiva = causa do que pode haver.**
- **Mapa é gestão; matriz é contrato.**

## Fontes

- [Decreto nº 9.203/2017](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2017/Decreto/D9203.htm): arts. 4º, VI, e 17, III.
- [Lei nº 14.133/2021](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14133.htm): arts. 6º, XXVII; 11, parágrafo único; 22, caput e § 3º; 103, §§ 1º e 2º; 169, caput e § 3º, I e II.
- [Lei nº 13.709/2018 (LGPD)](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 6º, VIII; 42, caput e § 1º, I e II; 52, I, e § 1º, VIII e X.
- [Resolução CD/ANPD nº 1/2021](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/resolucao-cd-anpd-no1-2021): Anexo, art. 36.
- IN Conjunta MP/CGU nº 1/2016, ABNT NBR ISO 31000:2018, COSO ERM (modelo de gestão de riscos corporativos do Committee of Sponsoring Organizations of the Treadway Commission), ABNT NBR ISO/IEC 27005 (norma da ISO e da International Electrotechnical Commission sobre riscos de segurança da informação), Guia PMBOK (*Project Management Body of Knowledge*) e IN SGD/ME nº 94/2022: referenciais descritos conforme a doutrina e os conceitos cobrados, sem citação literal; textos não conferidos nesta rodada.
- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo (status conferido ou validado).
