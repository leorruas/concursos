---
articleId: art-45e9d049f80203ea
articleAliases: ["3 - Materias/Governanca Riscos e Integridade/06 - riscos a direitos fundamentais ripd e grupos vulneraveis.md"]
title: "Riscos a direitos e liberdades: relatório de impacto, não discriminação e grupos vulneráveis"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
aliases:
  - "Riscos aos direitos e liberdades fundamentais"
  - "Relatório de impacto à proteção de dados pessoais e gestão de riscos"
  - "Não discriminação e grupos vulneráveis na gestão de riscos"
---

# Riscos a direitos e liberdades: relatório de impacto, não discriminação e grupos vulneráveis

## Problema de partida

Uma secretaria municipal quer usar um sistema que atribui uma pontuação a cada família inscrita em um programa de auxílio. Quem tiver pontuação baixa vai para o fim da fila de análise. O sistema usa renda declarada, endereço, número de filhos, histórico de atendimentos e registros de saúde. A equipe de tecnologia fez a análise de riscos que aprendeu: o sistema pode sair do ar, o contrato pode atrasar, o orçamento pode faltar. Nenhuma linha da matriz pergunta **o que pode acontecer com as famílias**.

Esse é o ponto deste artigo. A gestão de riscos estudada em [[3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000|Processo de gestão de riscos]] pergunta o que pode impedir **a organização** de cumprir seus objetivos. Quando a atividade trata dados pessoais ou decide sobre pessoas, entra uma segunda pergunta: **o que pode ferir os direitos e as liberdades de quem é afetado**, inclusive quando a organização cumpre muito bem os seus objetivos. Um sistema de pontuação eficiente, rápido e barato pode, ainda assim, empurrar sistematicamente para o fim da fila as famílias de um bairro pobre ou as mães solo.

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão de riscos, governança e conformidade, o subitem 2 (gestão de riscos e direitos fundamentais), o 2.1 (riscos aos direitos e liberdades fundamentais) e o 2.2 (igualdade, não discriminação e proteção de grupos vulneráveis). O 2.3 (apetite, tolerância e limites jurídicos ao risco) está em [[3 - Materias/Governanca Riscos e Integridade/07 - apetite tolerancia e limites juridicos ao risco|Apetite, tolerância e limites jurídicos ao risco]].

Pré-requisitos: o processo de gestão de riscos e a medição de probabilidade e impacto, em [[3 - Materias/Governanca Riscos e Integridade/05 - probabilidade impacto niveis e tipos de risco|Probabilidade, impacto, níveis e tipos de risco]]; os conceitos da Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018), em [[3 - Materias/Protecao de Dados/02 - lgpd ambito de aplicacao conceitos e exclusoes|LGPD: âmbito de aplicação, conceitos do art. 5º e hipóteses de não aplicação]].

## 1. Duas perguntas diferentes: risco para a organização e risco para as pessoas

**Risco a direitos e liberdades** é a possibilidade de que uma atividade (um tratamento de dados, um sistema, uma decisão administrativa) produza efeito negativo sobre direitos de pessoas naturais: privacidade, igualdade, acesso a serviços, liberdade de expressão, integridade física, honra, patrimônio. O critério que decide se um risco está nesta categoria é **quem sofre a consequência**: se o dano recai sobre o titular ou sobre um grupo de pessoas, e não apenas sobre o caixa, a reputação ou os prazos da organização, trata-se de risco a direitos.

A lei brasileira exige as duas perguntas.

- **Constituição Federal (CF), art. 5º, LXXIX:** "é assegurado, nos termos da lei, o direito à proteção dos dados pessoais, inclusive nos meios digitais" (incluído pela Emenda Constitucional nº 115/2022). Proteção de dados é direito fundamental autônomo, e não só desdobramento da privacidade.
- **LGPD, art. 1º:** a lei existe "com o objetivo de proteger os direitos fundamentais de liberdade e de privacidade e o livre desenvolvimento da personalidade da pessoa natural".
- **Lei nº 14.129/2021 (Lei do Governo Digital), art. 48:** os órgãos devem manter sistema de gestão de riscos e controle interno sobre os riscos da prestação digital de serviços que possam impactar os objetivos da organização "e na proteção dos usuários", observado, entre outros, o princípio da "proteção às liberdades civis e aos direitos fundamentais" (inciso IV). É a mesma estrutura do art. 17 do Decreto nº 9.203/2017 (governança pública), com um princípio a mais: o dos direitos dos usuários.

| | Risco à organização | Risco a direitos e liberdades |
| --- | --- | --- |
| Pergunta | O que pode impedir a organização de cumprir seus objetivos? | O que pode ferir direitos de quem é afetado pela atividade? |
| Quem sofre | A organização (orçamento, prazos, imagem, missão) | Titulares de dados, usuários, grupos de pessoas |
| Medida de impacto | Efeito sobre objetivos | **Gravidade do dano** à pessoa: material, moral, impedimento de exercer direito ou usar serviço |
| Quem decide aceitar | A alta administração, dentro do seu apetite | A organização decide, mas **dentro de limites jurídicos** que ela não pode flexibilizar (ver o artigo de apetite e tolerância) |
| Exemplo no caso | Atraso na entrega do sistema | Famílias vulneráveis sistematicamente preteridas pela pontuação |

**Contraexemplo.** A queda do sistema por duas horas é, antes de tudo, risco operacional da secretaria. Se a queda impedir famílias de pedir o auxílio no último dia do prazo, o mesmo evento passa a ter **consequência sobre direitos** e entra na segunda coluna. Um evento pode estar nas duas; a pergunta é sobre a **consequência**, não sobre a causa.

## 2. Como medir o risco a direitos: probabilidade e gravidade do dano

O método é o mesmo da matriz de riscos (probabilidade × impacto), mas o impacto é medido pelo **dano à pessoa**. A LGPD usa exatamente esse vocabulário:

- ao formular regras de boas práticas, controlador e operador consideram "a natureza, o escopo, a finalidade e a probabilidade e a gravidade dos riscos e dos benefícios decorrentes de tratamento de dados do titular" (art. 50, § 1º);
- ao aplicar os princípios da segurança e da prevenção, o controlador considera "a estrutura, a escala e o volume de suas operações, bem como a sensibilidade dos dados tratados e a probabilidade e a gravidade dos danos para os titulares" (art. 50, § 2º).

Note três coisas nesses dispositivos: (1) a medida é **probabilidade e gravidade**, como em qualquer gestão de riscos; (2) os **benefícios** também entram na conta, o que impede a leitura de que todo risco deve ser evitado a qualquer custo; (3) **escala, volume e sensibilidade** aumentam a gravidade.

### Que danos contam

A ANPD, no Regulamento de aplicação da LGPD para agentes de tratamento de pequeno porte (Resolução do Conselho Diretor da ANPD, Res. CD/ANPD nº 2/2022), descreveu o que é tratamento que pode **afetar significativamente interesses e direitos fundamentais**: situações em que a atividade puder **impedir o exercício de direitos ou a utilização de um serviço**, ou ocasionar **danos materiais ou morais**, "tais como discriminação, violação à integridade física, ao direito à imagem e à reputação, fraudes financeiras ou roubo de identidade" (art. 4º, § 2º). É uma lista exemplificativa ("dentre outras situações").

### Quando o tratamento é de alto risco

O mesmo regulamento define, para seus fins, o **tratamento de alto risco**: aquele que atende **cumulativamente** a pelo menos **um critério geral** e **um critério específico** (art. 4º):

| Critérios gerais (ao menos um) | Critérios específicos (ao menos um) |
| --- | --- |
| a) tratamento em **larga escala** | a) uso de **tecnologias emergentes ou inovadoras** |
| b) tratamento que possa **afetar significativamente** interesses e direitos fundamentais | b) **vigilância ou controle** de zonas acessíveis ao público |
| | c) **decisões unicamente automatizadas**, inclusive para definir perfil pessoal, profissional, de saúde, de consumo e de crédito ou aspectos da personalidade |
| | d) dados **sensíveis** ou de **crianças, adolescentes e idosos** |

**Larga escala** considera número significativo de titulares, volume de dados, duração, frequência e extensão geográfica (§ 1º).

**Aplicação ao caso.** O sistema da secretaria trata dados de milhares de famílias (larga escala), pode impedir o acesso a um benefício (afeta significativamente direitos), decide a ordem da fila por pontuação automatizada (critério específico c) e usa registros de saúde, que são dados sensíveis (critério específico d). Atende aos dois lados: é alto risco.

**Cuidado com o alcance.** A Res. CD/ANPD nº 2/2022 define alto risco "para fins deste regulamento", sobretudo para decidir quando o agente de pequeno porte **não** pode usar o regime simplificado (art. 3º do regulamento). É a definição normativa que a ANPD já editou e serve de referência para raciocinar, mas não é uma regra geral de que todo controlador precise classificar seus tratamentos por ela.

## 3. O relatório de impacto à proteção de dados pessoais

**O que é.** O **relatório de impacto à proteção de dados pessoais (RIPD)** é a "documentação do controlador que contém a descrição dos processos de tratamento de dados pessoais que podem gerar riscos às liberdades civis e aos direitos fundamentais, bem como medidas, salvaguardas e mecanismos de mitigação de risco" (LGPD, art. 5º, XVII). Em termos de gestão de riscos, é o **registro e relato** do processo de avaliação de riscos (identificação, análise, avaliação) e do tratamento, aplicado aos riscos para os titulares.

**Quem elabora:** o **controlador** (a definição diz "documentação do controlador"). O operador não é o destinatário da determinação do art. 38, e o encarregado não é o autor obrigatório: ele pode apoiar, mas a responsabilidade é do controlador.

**Quando é exigido.** A LGPD não diz que todo tratamento exige RIPD; ela prevê hipóteses em que a autoridade o pede ou regulamenta:

| Hipótese | Dispositivo | Quem pede e de quem |
| --- | --- | --- |
| A ANPD **determina** ao controlador que elabore RIPD, **inclusive de dados sensíveis**, nos termos de regulamento | LGPD, art. 38 | ANPD → controlador (público ou privado) |
| A ANPD **solicita** RIPD quando o tratamento se fundamenta no **legítimo interesse** | LGPD, art. 10, § 3º | ANPD → controlador |
| A ANPD **solicita a agentes do Poder Público a publicação** de RIPD | LGPD, art. 32 | ANPD → Poder Público |
| A ANPD **edita regulamentos** sobre RIPD "para os casos em que o tratamento representar alto risco" | LGPD, art. 55-J, XIII | ANPD, por norma |
| Quando fornecedor de produto ou serviço de tecnologia da informação direcionado a crianças e adolescentes, ou de acesso provável por eles, trata dados desse público (**sobretudo**, mas não só, para fins além do estritamente necessário à operação do produto ou serviço), o controlador deve **mapear os riscos** e envidar esforços para mitigá-los e elaborar relatório de impacto, de monitoramento e de avaliação, compartilhado sob requisição da autoridade | Lei nº 15.211/2025 (Estatuto Digital da Criança e do Adolescente, conhecido como ECA Digital), art. 16, parágrafo único | Dever legal direto do controlador |

**Conteúdo mínimo**, quando o RIPD é determinado (art. 38, parágrafo único): descrição dos **tipos de dados coletados**; a **metodologia** usada para a coleta e para a **garantia da segurança** das informações; e a **análise do controlador** sobre **medidas, salvaguardas e mecanismos de mitigação de risco** adotados. Segredos comercial e industrial são observados (caput).

**Regulamento da ANPD ainda não editado.** O regulamento sobre RIPD para tratamentos de alto risco (art. 55-J, XIII) consta da Agenda Regulatória 2025-2026 da ANPD como ação **em andamento**, em elaboração interna e sem consulta pública (situação em 21/12/2026). Enquanto isso, vale o conteúdo mínimo legal do art. 38, parágrafo único.

<!-- fonte-conferida: na página oficial de acompanhamento da Agenda Regulatória 2025-2026 da ANPD (gov.br/anpd, regulação, agenda regulatória), atualizada em 21/12/2026 e lida em 24/12/2026, a ação 2 (Relatório de Impacto à Proteção de Dados Pessoais, art. 55-J, XIII) está "em andamento", em elaboração interna, sem consulta à sociedade; não há regulamento editado. Nada além da LGPD, da Res. CD/ANPD nº 2/2022 e do ECA Digital é descrito aqui. -->

### O RIPD não se confunde com outros documentos

| Documento | O que registra | Dispositivo |
| --- | --- | --- |
| **Registro das operações de tratamento** | **Quais** operações de tratamento existem (inventário) | LGPD, art. 37 |
| **RIPD** | **Que riscos aos direitos** essas operações geram e **como são mitigados** | LGPD, arts. 5º, XVII, e 38 |
| **Programa de governança em privacidade** | A **estrutura permanente** de políticas, supervisão, resposta a incidentes e melhoria, baseada em "processo de avaliação sistemática de impactos e riscos à privacidade" | LGPD, art. 50, § 2º, I, *d* |
| **Comunicação de incidente** | Um **evento que já ocorreu** e que pode acarretar risco ou dano relevante | LGPD, art. 48 |

O RIPD é **prospectivo** (o que pode acontecer); a comunicação de incidente é **retrospectiva** (o que aconteceu). Um RIPD bem feito antecipa os incidentes possíveis e prepara a resposta, mas não substitui a comunicação quando o incidente ocorre.

## 4. Igualdade e não discriminação

**A regra.** A CF põe entre os objetivos da República "promover o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação" (art. 3º, IV), e a igualdade perante a lei abre o art. 5º. A LGPD traduz isso em princípio do tratamento: **não discriminação**, que é a "impossibilidade de realização do tratamento para fins discriminatórios ilícitos ou abusivos" (art. 6º, IX).

**O que a regra não proíbe.** O princípio veda o tratamento para fins discriminatórios **ilícitos ou abusivos**. Tratar pessoas de forma diferente com base em critério legítimo e proporcional não é discriminação vedada. Dar prioridade a idosos ou a pessoas com deficiência, por exemplo, é diferenciação que a própria ordem jurídica manda fazer. O que se proíbe é a diferenciação **sem justificativa legítima** ou que produza **desvantagem injustificada** a um grupo.

**Onde o risco de discriminação aparece com mais frequência:**

1. **Dados sensíveis.** A LGPD chama de sensíveis os dados sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, saúde, vida sexual, dados genéticos ou biométricos (art. 5º, II). São sensíveis justamente porque seu uso pode levar à discriminação; por isso o tratamento só é permitido nas hipóteses mais restritas do art. 11 (ver [[3 - Materias/Protecao de Dados/03 - lgpd dados sensiveis anonimizacao e pseudonimizacao|Dados sensíveis, anonimizados e pseudonimizados]]).
2. **Variáveis substitutas** (em inglês, *proxies*). Um sistema que não usa raça pode usar o endereço, e o endereço pode estar fortemente associado à raça e à renda em uma cidade segregada. Excluir a variável sensível não elimina o risco se outra variável a reproduz.
3. **Decisões automatizadas.** O titular pode pedir a **revisão** de decisões tomadas **unicamente** com base em tratamento automatizado que afetem seus interesses, inclusive as que definem perfil pessoal, profissional, de consumo e de crédito (LGPD, art. 20). O controlador deve informar, quando solicitado, os **critérios e procedimentos** da decisão (§ 1º). Se recusar essas informações alegando segredo comercial ou industrial, a ANPD **pode realizar auditoria para verificação de aspectos discriminatórios** no tratamento automatizado (§ 2º).

**Discriminação algorítmica** é a desvantagem sistemática produzida por um sistema automatizado a pessoas de determinado grupo social, pelo uso injustificado da pertença ao grupo ou de variáveis que a representam. Ela não precisa de intenção: um modelo treinado com decisões passadas enviesadas reproduz o viés. Por isso, **dados diversos ou mais volumosos não garantem, por si, equidade**: se a regra de decisão ou os rótulos históricos carregam o viés, o sistema o aprende. O aprofundamento técnico (vieses, explicabilidade, supervisão humana) está em [[3 - Materias/Informatica/23 - etica em ia vieses discriminacao transparencia e revisao humana|Ética em inteligência artificial: vieses, discriminação algorítmica, explicabilidade e supervisão humana]].

## 5. Grupos vulneráveis

**Grupo vulnerável**, para a gestão de riscos a direitos, é o conjunto de pessoas que, por idade, condição física, situação social ou histórico de discriminação, **tem maior probabilidade de sofrer o dano** ou **menor capacidade de se proteger ou de reagir** a ele. A vulnerabilidade muda a análise de duas formas: aumenta a **gravidade** do mesmo evento (um vazamento de dados de crianças é mais grave que o de adultos) e reduz a eficácia de controles que dependem da ação do titular (consentimento, leitura de aviso, pedido de revisão).

A legislação nomeia vários grupos e, para cada um, um dever diferente:

| Grupo | Regra específica | Dispositivo |
| --- | --- | --- |
| **Crianças e adolescentes** | Tratamento no seu **melhor interesse**; dados de crianças exigem consentimento específico e em destaque de pelo menos um dos pais ou responsável, salvo exceções | LGPD, art. 14 |
| | Pode usar as hipóteses do art. 7º ou do art. 11, **desde que observado e prevalecente o melhor interesse**, avaliado no caso concreto | Enunciado CD/ANPD nº 1/2023 |
| | Fornecedores de produtos ou serviços digitais direcionados a eles, ou de acesso provável, devem **realizar gerenciamento de riscos** de recursos, funcionalidades e sistemas e de seus impactos à segurança e à saúde desse público | ECA Digital, art. 8º, I |
| **Idosos** | A ANPD deve garantir tratamento "de maneira simples, clara, acessível e adequada ao seu entendimento" | LGPD, art. 55-J, XIX |
| | Dados de idosos são critério específico de alto risco | Res. CD/ANPD nº 2/2022, art. 4º, II, *d* |
| **Pessoas com deficiência ou mobilidade reduzida** | **Acessibilidade** é princípio do governo digital | Lei nº 14.129/2021, art. 3º, XIX |
| **População de baixa renda, rural ou isolada** | Serviços digitais por tecnologias de **amplo acesso**, sem prejuízo do atendimento presencial | Lei nº 14.129/2021, art. 14 |
| **Mulheres** | Não discriminação em razão da condição do sexo feminino; **discriminação por múltiplos critérios** reconhecida como **fator de agravamento** da violência contra a mulher em ambiente digital | Decreto nº 12.976/2026, art. 2º, I e V |

**Discriminação por múltiplos critérios** (o que a sociologia chama de interseccionalidade) significa que desvantagens se somam e se transformam: uma mulher negra e pobre não sofre apenas a soma do risco de ser mulher, negra e pobre; a combinação produz riscos próprios. Para a gestão de riscos, a consequência prática é medir os efeitos **por subgrupo**, e não só pela média geral. Um sistema que acerta 95% no total pode acertar muito menos para um subgrupo pequeno. O conceito é desenvolvido em [[3 - Materias/Sociedade Brasileira/04 - diversidade interseccionalidade e acesso efetivo|Diversidade, interseccionalidade e acesso efetivo]].

## 6. O processo de gestão de riscos aplicado aos direitos

| Etapa | Pergunta adaptada | No caso da secretaria |
| --- | --- | --- |
| **Contexto e critérios** | Quem é afetado? Que direitos estão em jogo? Que limites jurídicos não podem ser ultrapassados? | Famílias inscritas; direito ao benefício, igualdade, proteção de dados; não discriminação (LGPD, art. 6º, IX) |
| **Identificação** | Que eventos podem ferir esses direitos? (causa → evento → consequência) | Endereço funciona como substituto de renda e raça → pontuação baixa concentrada em um bairro → famílias elegíveis esperam meses |
| **Análise** | Qual a probabilidade e a **gravidade para as pessoas**, inclusive por subgrupo? | Teste com dados de anos anteriores mostra que famílias chefiadas por mulheres caem desproporcionalmente para o fim |
| **Avaliação** | O risco é aceitável diante dos critérios e dos limites jurídicos? | Desvantagem sistemática sem justificativa legítima não é aceitável |
| **Tratamento** | Que medidas reduzem probabilidade ou gravidade? | Retirar variáveis substitutas; revisão humana das pontuações baixas; canal para contestar; alternativa presencial; minimizar dados de saúde (princípio da **necessidade**, art. 6º, III) |
| **Monitoramento** | As medidas funcionam para todos os grupos? | Indicadores de tempo de espera e de taxa de concessão **por subgrupo**, revisados periodicamente |
| **Registro e relato** | O que foi analisado e decidido está documentado? | RIPD do sistema, pronto para ser apresentado se a ANPD o determinar (art. 38) ou solicitar sua publicação (art. 32) |

## Caso progressivo: o sistema de pontuação

1. **Base.** A secretaria analisa só riscos de prazo, custo e disponibilidade. *Leitura:* gestão de riscos institucional; falta a pergunta sobre direitos (Lei nº 14.129/2021, art. 48, IV).
2. **Muda o objeto.** O sistema passa a usar registros de saúde. *Leitura:* dados sensíveis (LGPD, art. 5º, II); a gravidade sobe e o tratamento só é possível nas hipóteses do art. 11.
3. **Muda o grau de automação.** A ordem da fila passa a ser definida só pelo algoritmo, sem revisão. *Leitura:* decisão unicamente automatizada; a família pode pedir revisão (art. 20) e o controlador deve informar os critérios (art. 20, § 1º).
4. **Muda a resposta do controlador.** Uma família pede os critérios e a secretaria nega, alegando segredo do fornecedor. *Leitura:* o § 2º do art. 20 permite à ANPD **auditar aspectos discriminatórios** quando a informação é negada com base em segredo comercial ou industrial.
5. **Muda o público.** O mesmo sistema passa a classificar crianças para vagas em creche. *Leitura:* entra o melhor interesse (LGPD, art. 14; Enunciado CD/ANPD nº 1/2023); a gravidade aumenta.
6. **Muda a fase.** Um ano depois, a secretaria verifica que a espera média caiu, mas caiu menos para famílias chefiadas por mulheres. *Leitura:* monitoramento por subgrupo detectou risco residual de discriminação; o ciclo volta à análise e ao tratamento.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo (status conferido ou validado), do corpus de referência da preparação; enunciados não reproduzidos. Os subitens 2 a 2.2 têm poucos itens próprios; a banca chega ao tema por proteção de dados, ética em inteligência artificial e políticas de equidade.

- **Discriminação algorítmica.** Tribunal de Contas da União (TCU) 2026, caderno 142_TCUAUFC_001_01, item 164 (validado): conceito de discriminação algorítmica como desvantagem sistemática ligada à pertença a grupo ou a variáveis substitutas; a regra decisiva é que a desvantagem decorre do uso **injustificado** da característica, não de intenção.
- **Dados diversos não garantem equidade.** Ministério da Ciência, Tecnologia e Inovação, Instituto Nacional do Semiárido (MCTI/INSA) 2025, 036_MCTIINSA_014_01, item 103: o item atribuía à inteligência artificial a capacidade de neutralizar vieses e garantir equidade a grupos marginalizados desde que treinada com dados diversos. A armadilha é tratar diversidade de dados como garantia; vieses da regra e dos rótulos permanecem.
- **Tecnologia e desigualdade de acesso.** MCTI/INSA 2025, 036_MCTIINSA_014_01, item 100: tecnologias adotadas sem critérios claros podem aprofundar desigualdades no acesso à informação.
- **Perfis comportamentais e privacidade.** MCTI/INSA 2025, 036_MCTIINSA_014_01, item 89: rastrear e comercializar perfis comportamentais pode causar dano à privacidade, exemplo de risco a direito fundamental gerado por um modelo de negócio.
- **RIPD em tratamentos de alto risco.** Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, 040_FUNPRESPEXE_002_01, item 118 (validado): a ANPD pode exigir relatório de impacto em tratamentos de alto risco, combinando os arts. 38 e 55-J, XIII, da LGPD.
- **Definição legal do RIPD.** Polícia Federal 2025, 094_PF_CB1_01, item 50: a definição do art. 5º, XVII (documentação do controlador, riscos às liberdades civis e aos direitos fundamentais, medidas de mitigação).
- **Quem a ANPD pode obrigar.** Agência Nacional de Energia Elétrica (ANEEL) 2025 (curso de formação do concurso unificado), 063_ANEEL_CF_001_01, item 6: o item deslocava a determinação do art. 38 para o operador e excluía os dados sensíveis; a lei fala em **controlador** e diz "inclusive de dados sensíveis".
- **Não discriminação entre os princípios.** Conselho Nacional de Justiça (CNJ) 2024, 979_CNJ_CB2_01, item 21: além da boa-fé, o tratamento observa princípios como adequação, prevenção, não discriminação e segurança.
- **Políticas de equidade.** CNJ 2024, 979_CNJ_007_01, item 64: o item restringia a "apenas três eixos" uma política judiciária de equidade racial. A armadilha é a enumeração fechada, útil de lembrar para itens que limitam medidas de proteção a grupos.
- **Múltipla escolha (formato de alternativas, separado do Certo/Errado):** Agência Brasileira de Promoção de Exportações e Investimentos (ApexBrasil) 2022, 710_APEX_BRASIL_005_01, item 64 (conteúdo mínimo do RIPD do art. 38, parágrafo único).

**Mecanismos de erro recorrentes:** atribuir o RIPD ao operador ou ao encarregado; dizer que todo tratamento exige RIPD; excluir os dados sensíveis do art. 38; tratar toda diferenciação como discriminação vedada (o princípio fala em fins **ilícitos ou abusivos**); supor que retirar a variável sensível elimina o risco; avaliar risco só pela média, sem olhar subgrupos.

## Questões inéditas para aprendizagem (autorais, Certo ou Errado)

**Não são questões de prova.**

**1.** Uma autarquia federal adota sistema que define, de forma unicamente automatizada, a ordem de análise de pedidos de benefício. Um requerente pede os critérios usados e a autarquia nega, alegando segredo industrial do fornecedor. Nessa situação, a LGPD autoriza a ANPD a realizar auditoria para verificar aspectos discriminatórios do tratamento.

**Gabarito: Certo.** O art. 20, § 2º, prevê a auditoria justamente quando as informações sobre critérios e procedimentos são negadas com base em segredo comercial e industrial.

**2.** Pelo princípio da não discriminação da LGPD, é vedado ao controlador tratar dados pessoais para conceder condições diferentes a grupos distintos de titulares, ainda que a diferenciação tenha fundamento legal.

**Gabarito: Errado.** O art. 6º, IX, veda o tratamento para fins discriminatórios **ilícitos ou abusivos**. Diferenciação com fundamento legítimo e proporcional, como a prioridade legal a idosos, não é vedada.

**3.** O relatório de impacto à proteção de dados pessoais é documento elaborado pelo operador para registrar quais operações de tratamento realiza por conta do controlador.

**Gabarito: Errado.** Duas trocas: o RIPD é documentação **do controlador** (art. 5º, XVII) e descreve **riscos e medidas de mitigação**; o inventário de operações é o registro do art. 37.

**4.** Na gestão de riscos da prestação digital de serviços públicos, a Lei nº 14.129/2021 inclui entre os princípios a proteção às liberdades civis e aos direitos fundamentais, de modo que o impacto sobre os usuários integra a análise, e não apenas o impacto sobre os objetivos do órgão.

**Gabarito: Certo.** Art. 48, caput ("e na proteção dos usuários") e inciso IV.

## Tensões e pegadinhas

- "Risco aos direitos é o mesmo que risco legal (de a organização ser multada)": **errado**; o risco legal é da organização; o risco a direitos é de quem sofre o dano. A multa é consequência para a organização; a discriminação é consequência para a pessoa.
- "Se o sistema não usa raça nem sexo, não há risco de discriminação": **errado**; variáveis substitutas reproduzem o efeito.
- "O RIPD deve ser elaborado para todo e qualquer tratamento": **errado** na LGPD; há hipóteses de determinação, solicitação e regulamentação (arts. 10, § 3º; 32; 38; 55-J, XIII) e deveres legais específicos, como o do ECA Digital.
- "Grupos vulneráveis exigem apenas consentimento reforçado": **errado**; a vulnerabilidade aumenta a gravidade e pede medidas de desenho (acessibilidade, alternativa presencial, configurações protetivas por padrão), não só mais formulários.
- "Melhor interesse da criança impede usar o legítimo interesse ou outras hipóteses legais": **errado**; o Enunciado CD/ANPD nº 1/2023 admite as hipóteses dos arts. 7º e 11, desde que o melhor interesse prevaleça.

## Relações com outros temas

- [[3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000|Processo de gestão de riscos]]: as etapas aplicadas aqui.
- [[3 - Materias/Governanca Riscos e Integridade/07 - apetite tolerancia e limites juridicos ao risco|Apetite, tolerância e limites jurídicos ao risco]]: até onde a organização pode aceitar riscos a direitos.
- [[3 - Materias/Protecao de Dados/06 - lgpd agentes de tratamento responsabilidade e pequeno porte|Agentes de tratamento: deveres, responsabilidade, ressarcimento e pequeno porte]]: registro das operações, RIPD e alto risco no regime do pequeno porte.
- [[3 - Materias/Protecao de Dados/05 - lgpd direitos dos titulares e procedimento|Direitos dos titulares: conteúdo, exercício e decisões automatizadas]]: revisão de decisões automatizadas.
- [[3 - Materias/Protecao de Dados/01 - privacidade e protecao de dados como direito fundamental|Privacidade e proteção de dados pessoais como direito fundamental]]: fundamento constitucional.

## Heurísticas

- **Duas perguntas:** "o que pode dar errado para nós?" e "o que pode dar errado para eles?".
- **Gravidade é medida na pessoa:** impede direito ou serviço? causa dano material ou moral?
- **Alto risco = um geral + um específico.**
- **RIPD é do controlador, olha para a frente e mostra a mitigação.**
- **Não discriminação veda o ilícito ou abusivo, não toda diferença.**
- **Mede-se por subgrupo, não pela média.**

## Fontes

- [Constituição Federal de 1988](https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm): art. 3º, IV; art. 5º, caput e LXXIX.
- [Lei nº 13.709/2018 (LGPD)](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 1º; 5º, II e XVII; 6º, III e IX; 10, § 3º; 11; 14; 20; 32; 37; 38; 48; 50, §§ 1º e 2º; 55-J, XIII e XIX.
- [Lei nº 14.129/2021 (Governo Digital)](https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14129.htm): arts. 3º, XIX; 14; 48, IV.
- [Lei nº 15.211/2025 (ECA Digital)](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm): arts. 8º, I; 16, parágrafo único.
- [Resolução CD/ANPD nº 2/2022](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022): art. 4º.
- [Enunciado CD/ANPD nº 1/2023](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes/Enunciado1ANPD.pdf/@@display-file/file).
- [Decreto nº 12.976/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12976.htm): art. 2º, I e V.
- [Decreto nº 9.203/2017](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2017/Decreto/D9203.htm): art. 17.
- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo (status conferido ou validado).
