---
articleId: art-a760ecbf01b84d2e
articleAliases: ["3 - Materias/Auditoria Governamental/procedimentos-e-testes-de-auditoria.md"]
title: "Procedimentos e testes de auditoria"
type: "conceito"
status: "ativo"
created: 2026-11-04
updated: 2026-11-05
---

# Procedimentos e testes de auditoria

## Núcleo do conceito

Imagine uma auditoria de bolsas estudantis. Há duas perguntas distintas: **o controle de aprovação foi aplicado como deveria?** e **os pagamentos realizados são válidos e corretos?** A primeira exige examinar o controle; a segunda exige evidências diretamente sobre as operações. Em ambos os casos, pode-se **inspecionar documentos**, mas a finalidade do exame muda.

O **procedimento de auditoria**, segundo o Manual de Orientações Técnicas (MOT) da Controladoria-Geral da União (CGU), seção 4.3.4, é o conjunto de exames previsto no programa de trabalho para obter evidências e responder à questão de auditoria. A seleção deve considerar objetivo, risco, critério, evidências, custos e a **natureza, época e extensão** dos exames.

**Pergunta-base:** para que o auditor examina o objeto, por qual técnica e com que alcance poderá concluir? Esta nota aprofunda a unidade 07 do percurso de Auditoria Governamental. Resultados individuais pertencem às sessões e ao contexto automático da matéria.

## Estrutura interna: finalidade e tipo do procedimento

No MOT, seção **4.3.4.3**, a **natureza** do procedimento possui dois eixos:

| Eixo | Categoria | O que distingue |
| :--- | :--- | :--- |
| **Finalidade** | Teste de controle | Avaliar o desenho e a operação de um controle |
| **Finalidade** | Teste substantivo de detalhes | Examinar diretamente atos, transações, saldos e documentos |
| **Finalidade** | Procedimento analítico substantivo | Avaliar adequação de informações por meio de relações e comparações |
| **Tipo ou técnica** | Inspeção, observação, indagação, confirmação externa, recálculo, reexecução, análise etc. | **Como** o exame é realizado, independentemente de sua finalidade |

As duas classificações **se combinam**: inspeção documental pode ser usada para testar se autorizações foram realizadas de forma consistente ou para verificar a ocorrência de um pagamento.

### Mapa: finalidade e técnica são classificações diferentes

```mermaid
flowchart TD
    P["Procedimentos de auditoria"]:::raiz
    P --> F["Finalidade: para quê testar?"]:::criterio
    P --> T["Técnica: como examinar?"]:::criterio
    F --> C["Teste de controle<br/>Desenho e funcionamento"]:::opcao
    F --> D["Teste substantivo de detalhes<br/>Operações e registros"]:::opcao
    F --> A["Procedimento analítico substantivo<br/>Relações e expectativas"]:::opcao
    T --> I["Inspeção ou observação"]:::opcao
    T --> E["Indagação ou confirmação externa"]:::opcao
    T --> R["Recálculo ou reexecução"]:::opcao
    T --> V["Rastreamento ou vouching"]:::opcao
    classDef raiz fill:#f59e0b,stroke:#b45309,color:#111111
    classDef criterio fill:#fff2d9,stroke:#b45309,color:#3d2207
    classDef opcao fill:#fffbeb,stroke:#b68d58,color:#1c1917
```

As técnicas ilustradas **não são categorias exclusivas** nem correspondem uma a uma às finalidades: a inspeção de autorizações pode testar um **controle**, enquanto a inspeção de comprovantes pode constituir teste **substantivo de detalhes**. A análise de relações entre dados também pode servir ao planejamento, sem finalidade substantiva. Além da natureza (finalidade e técnica), o programa estabelece a **época** e a **extensão** dos exames, conforme o objetivo do trabalho.

### Teste de controle: desenho versus efetividade operacional

O **desenho** responde se o mecanismo, como concebido, pode reduzir o risco. A **efetividade operacional** responde se foi realmente aplicado, por quem, com qual frequência e durante o período pertinente (MOT, seção 4.3.4.4).

Exemplo: a norma interna exige autorização de pessoa independente antes de cada pagamento. Examinar essa regra e o fluxo de responsabilidades ajuda a avaliar seu **desenho**. Examinar registros de aprovação distribuídos durante o exercício ajuda a testar a **aplicação efetiva**. Um controle bem desenhado pode não ser executado; um controle executado pode ser inadequado ao risco.

**Erro típico:** chamar de substantivo todo exame de documento financeiro. Quando a pergunta é **se uma etapa de aprovação foi executada**, a finalidade é testar controle, ainda que a técnica seja análise documental.

### Procedimento substantivo: detalhes e análise

Os procedimentos substantivos procuram evidências diretamente sobre operações e registros (MOT 4.3.4.5). **Teste de detalhes**: conferir valores pagos, destinatários, requisitos e documentos de suporte. **Procedimento analítico substantivo**: comparar o total pago com número de beneficiários, períodos anteriores ou outra expectativa apropriada.

#### Procedimento analítico substantivo: definição e razão do nome

**Procedimento analítico substantivo**, também chamado de **revisão analítica**, é o uso de relações plausíveis, comparações e expectativas fundamentadas para **obter evidência sobre a adequação de valores, registros ou transações auditados**. O nome reúne duas dimensões:

- **Analítico** indica **como se examina**: relacionam-se dados financeiros e não financeiros, valores de períodos distintos, índices, volumes e tendências. Diferenças inesperadas ou a ausência de uma variação esperada precisam ser investigadas.
- **Substantivo** indica **para que se examina**: busca-se evidência diretamente sobre a **suficiência, exatidão e validade das informações e operações**, e não apenas sobre a execução de um controle. O termo não significa que a análise seja “mais profunda” ou necessariamente mais complexa.

**Exemplo hipotético:** uma universidade informa **1.000 bolsas de R$ 300** no mês. Com dados confiáveis sobre a quantidade de bolsistas e o valor devido, o auditor desenvolve uma **expectativa de R$ 300 mil** e compara-a aos **R$ 315 mil** registrados. A diferença de **R$ 15 mil** exige examinar possíveis pagamentos retroativos, mudanças no número de beneficiários, erros ou outras explicações. A comparação, isoladamente, **não prova fraude, irregularidade nem o valor correto de cada pagamento**. A força da evidência depende da confiabilidade e da precisão dos dados e da investigação da diferença.

**Fronteira entre finalidades:** comparar gastos para **identificar áreas de risco no planejamento** é empregar um procedimento analítico na avaliação de riscos; usar uma comparação suficientemente confiável e precisa para **obter evidência sobre valores registrados** pode constituir um **procedimento analítico substantivo**. Conferir comprovantes e elegibilidade de pagamentos individualmente constitui **teste substantivo de detalhes**. Já verificar se a autorização prévia foi realizada em cada caso é **teste de controle**. A técnica pode ser semelhante, mas o **objetivo probatório** muda.

Um crescimento inexplicado no gasto por estudante pode indicar necessidade de exames adicionais. Essa diferença **não comprova fraude**. É necessário avaliar a confiabilidade dos dados e executar procedimentos aptos a sustentar a conclusão. Testes substantivos podem complementar testes de controle; verificar a operação de um bloqueio não comprova automaticamente a regularidade de todos os pagamentos.

### Três testes sobre a mesma despesa

Um exemplo hipotético ajuda a separar **finalidade** de **técnica**. Uma instituição prevê pagar 1.200 bolsas de R$ 400 e registra R$ 495 mil no período. Se todas as 1.200 parcelas forem devidas, a expectativa inicial é R$ 480 mil. O mesmo caso permite três perguntas:

| Pergunta de auditoria | Exame | Finalidade |
| :--- | :--- | :--- |
| As aprovações independentes foram realizadas antes dos pagamentos? | Inspecionar registros de aprovação em momentos distintos do período | **Teste de controle**: examinar o funcionamento do controle |
| As bolsas pagas são devidas aos beneficiários e os valores individuais estão corretos? | Examinar comprovantes e requisitos de pagamentos selecionados | **Teste substantivo de detalhes** |
| O total pago corresponde a uma expectativa fundamentada? | Comparar R$ 495 mil com R$ 480 mil e investigar diferenças | **Procedimento analítico substantivo**, se a expectativa tiver dados confiáveis e precisão adequada |

A técnica **inspeção documental** pode aparecer nos dois primeiros exames. O que determina o tipo de teste é a **afirmação examinada**: execução de um controle ou regularidade de transações. A diferença de R$ 15 mil na comparação é um ponto para investigação, e não prova de fraude; a expectativa pode precisar de ajustes por bolsas retroativas ou parcelas não devidas.

Uma comparação semelhante pode servir apenas para **avaliar riscos no planejamento**, sem constituir evidência substantiva sobre valores. Nesse caso, a diferença ajuda a decidir o que testar; ainda não responde se o valor registrado está correto. E **observar** um servidor executar a checagem não é **reexecutar** o procedimento independentemente. Observar uma ocorrência não permite afirmar que o controle operou durante todo o exercício.

**Como recuperar na prova:** primeiro identifique *para quê* o auditor examina; depois *como* ele examina; por último, pergunte o que o resultado permite concluir e quais limites permanecem.

### Natureza, época e extensão

**Natureza** é a finalidade e o tipo do procedimento. **Época** é quando e em qual período se realiza o exame. **Extensão** é a quantidade ou profundidade do exame, considerada a complexidade e os riscos (MOT 4.3.4.1 a 4.3.4.3).

Inspecionar mais pagamentos **do mesmo período e unidade** pode ampliar a extensão. Passar a examinar outro exercício ou outro órgão pode modificar o **escopo**. O programa de trabalho e seus ajustes pertinentes devem ser documentados e aprovados pelo supervisor, conforme [[3 - Materias/Auditoria Governamental/planejamento-individual-de-auditoria|planejamento individual]].

## Técnicas de auditoria e os limites de cada uma

| Técnica | Ação do auditor | Atenção à evidência |
| :--- | :--- | :--- |
| **Inspeção física** | Examinar diretamente bens, quantidade e conservação | Existência do bem não comprova automaticamente titularidade, preço justo ou regularidade da aquisição |
| **Análise documental** | Conferir autorizações, faturas, contratos, registros e autenticidade | Documento presente não garante transação legítima; examinar fonte e conteúdo |
| **Observação** | Acompanhar tarefa executada por outra pessoa | Limitada no tempo; presença do auditor pode alterar o comportamento observado |
| **Confirmação externa ou circularização** | Obter resposta formal escrita de terceiro independente | Cópia apresentada pelo gestor não comprova, por si só, confirmação independente |
| **Indagação / entrevista** | Formular perguntas oralmente ou por escrito | Relato deve ser avaliado e, quando necessário, corroborado |
| **Recálculo** | Conferir aritmética realizada pela unidade ou terceiro | Cálculo exato não valida os dados de entrada |
| **Reexecução** | Executar novamente e de maneira independente um procedimento ou controle | Diferente de observar o servidor executando |
| **Procedimento analítico** | Examinar diferenças, tendências e relações com expectativas | Anomalia é ponto de investigação; técnica pode ter diferentes finalidades |
| **Rastreamento (*tracing*)** | Documento de origem → registro | Investiga **integridade**: omissões ou valores lançados a menor |
| **Vouching** | Registro → documento que o sustenta | Investiga **existência/ocorrência**: lançamento sem suporte |
| **Benchmarking** | Comparar desempenho ou processos com referência pertinente | Diferença de desempenho não constitui, por si, irregularidade |
| **Técnicas assistidas por computador** | Selecionar, combinar e examinar dados por sistemas | Qualidade depende da base, das regras e da validação |

O MOT, seção 4.3.4.6, apresenta técnicas complementares. A lista não deve ser decorada como relação de uma técnica para uma finalidade exclusiva.

### Três fronteiras examinadas em prova

**Observação versus inspeção física versus reexecução:** acompanhar o servidor contar bens é observar; examinar diretamente os bens é inspecionar; repetir independentemente o procedimento de controle é reexecutar. Observação de uma ocasião não permite presumir operação regular em todo o exercício.

**Recálculo versus validade do dado:** uma bolsa pode ter valor matematicamente correto e destinatário inelegível. O recálculo comprova a aritmética; a veracidade dos dados exige outros testes.

**Rastreamento versus vouching:** no rastreamento, parte-se de documentos de concessão e procura-se o registro correspondente. No vouching, parte-se do lançamento e procura-se documentação que prove sua ocorrência. Os sentidos são opostos. O MOT, 4.3.4.6.9, relaciona o primeiro à **integridade** e o segundo à **existência/ocorrência**.

**Exemplo aplicado: duas suspeitas sobre bolsas estudantis.** Imagine que uma instituição possua documentos de concessões **autorizadas para pagamento naquele período**, mas algumas delas talvez não estejam no sistema de pagamentos. O auditor começa por essas concessões e procura os registros correspondentes: **documento de origem → registro**. Esse é o **rastreamento (*tracing*)**, direcionado à **integridade dos registros**, isto é, a investigar operações que deveriam ter sido registradas e podem estar ausentes. A concessão documentada, isoladamente, não comprova que a parcela era efetivamente devida: é necessário verificar as condições do pagamento.

Em outra hipótese, o sistema contém pagamentos para os quais não se sabe se há concessão válida ou outro suporte. O auditor parte das operações **já registradas** e procura a documentação que as sustenta: **registro → documento**. Esse é o **vouching**, direcionado principalmente à **ocorrência/existência** da transação registrada. Encontrar um documento não comprova automaticamente sua autenticidade, a elegibilidade do beneficiário ou a legalidade da despesa; esses aspectos exigem outros procedimentos.

**Fronteira decisiva:** o sentido da busca depende da **afirmação que se quer testar**. Perguntar se houve **omissão de registros** sugere rastreamento. Perguntar se houve **registro sem operação de suporte** sugere vouching. A mesma inspeção documental pode ser usada com finalidades distintas; ver [[3 - Materias/Auditoria Governamental/02 - ciclo de auditoria#2. Execução: testar, comparar e documentar|execução dos testes]].

#### Caso alternativo: registro patrimonial e direção da verificação

No exemplo hipotético, **20 termos de baixa patrimonial concluída** demonstram retiradas de bens efetivamente realizadas, mas o sistema possui somente **18 registros** correspondentes. A verificação parte dos **documentos de origem** e procura os lançamentos: rastreamento (*tracing*), útil para investigar **integridade** e possíveis omissões. É necessário conferir quais eventos exigiam registro; um documento de mera intenção ou autorização futura não equivale a baixa concluída.

Agora inverta a suspeita: o sistema apresenta **20 baixas registradas**, e duas carecem de termo ou outra evidência de suporte. O auditor começa pelos **registros** e busca documentos comprobatórios: *vouching*, voltado à **ocorrência/existência** das baixas registradas. A ausência de documento exige investigação; não autoriza, isoladamente, concluir fraude ou invalidade definitiva.

Essa distinção não depende do **formato físico ou digital** da prova. O sentido da seleção e a afirmação testada definem o procedimento. Em ambos os cenários, se o auditor examina o mesmo documento para verificar a **observância de uma aprovação obrigatória**, a finalidade pode ser **teste de controle**. Se verifica a **validade da própria baixa**, pode ser **procedimento substantivo de detalhes**.

### Indagação, confirmação externa e procedimentos analíticos

Indagar ajuda a conhecer processos, causas possíveis e pontos que ainda precisam ser testados. Uma entrevista assinada **não elimina a necessidade de verificar as informações**. A confirmação externa é uma declaração formal de terceiro independente; sua confiabilidade depende das circunstâncias de obtenção e autenticidade. Uma mensagem apenas atribuída a terceiro não basta para afirmar que houve confirmação independente.

Nos procedimentos analíticos, diferenças inesperadas ou ausência de diferenças esperadas merecem investigação. Podem ser usadas comparações entre dados financeiros e não financeiros, mas as expectativas e a qualidade da base precisam ser examinadas. A expressão “procedimento analítico” pode nomear **uma técnica**; “procedimento analítico substantivo” identifica **a finalidade** em determinado emprego dessa técnica.

## Exemplo progressivo: auditoria hipotética de 1.200 bolsas

A equipe precisa avaliar o bloqueio de pagamentos sem aprovação. Primeiro, analisa a regra, os perfis de acesso e as etapas de autorização: **desenho do controle**. Em seguida, seleciona pagamentos de períodos distintos e inspeciona os registros de aprovação: **operação do controle**. Depois, verifica diretamente comprovantes e requisitos de elegibilidade: **teste substantivo de detalhes**. Por fim, compara valores pagos e quantidade de beneficiários, investigando divergências: possível **procedimento analítico substantivo**.

As técnicas podem se repetir entre etapas, mas as **perguntas de auditoria** mudam. A equipe deve ainda avaliar se a seleção de pagamentos permite falar do universo: veja [[3 - Materias/Auditoria Governamental/amostragem-e-generalizacao|Amostragem e generalização]].

## Como o Cebraspe pode cobrar

Os mecanismos possíveis são transposição de uma técnica correta para a finalidade errada; inversão entre observar e reexecutar; extrapolação temporal da evidência; e troca entre divergência analítica e fraude comprovada. São **hipóteses didáticas**, não taxas estatísticas verificadas do corpus.

**Item didático C/E:** “A inspeção documental de registros de autorização, empregada para verificar a aplicação contínua de um controle de pagamentos, caracteriza necessariamente procedimento substantivo.” **Errado.** O objetivo é testar o controle. A técnica documental não determina a finalidade.

**Item didático C/E:** “Um recálculo matematicamente correto dispensa examinar a origem dos dados usados no cálculo da operação.” **Errado.** A exatidão matemática não garante a veracidade dos insumos.

Esses dois exemplos **não foram respondidos pelo estudante** e não integram a contagem de exercícios realizados.

## Relações com outros temas e heurísticas

A finalidade dos procedimentos também importa quando uma auditoria examina políticas públicas: verificar controles, custos e metas **não identifica automaticamente um efeito causal**. A avaliação de impacto exige estratégia de identificação apropriada. Veja [[3 - Materias/Avaliacao de Politicas Publicas/03 - monitoramento e avaliacao de politicas publicas#Auditoria operacional × avaliação de impacto: a finalidade da evidência|auditoria operacional e avaliação de impacto]].


- [[3 - Materias/Auditoria Governamental/planejamento-individual-de-auditoria|Planejamento individual]]: objetivo, escopo, programa e supervisão.
- [[3 - Materias/Auditoria Governamental/evidencias-e-documentacao|Evidências]]: suficiência, confiabilidade e documentação dos resultados.
- [[3 - Materias/Auditoria Governamental/amostragem-e-generalizacao|Amostragem]]: extensão, seleção e limites de generalização.
- [[3 - Materias/Auditoria Governamental/02 - ciclo de auditoria|Ciclo de auditoria]]: procedimento planejado, executado e documentado.

**Heurística:** “Para quê?” identifica finalidade. “Como?” identifica técnica. “Quando?” indica época. “Quanto?” indica extensão. “Até onde posso concluir?” identifica o alcance da evidência.

## Fontes

- [CGU: Manual de Orientações Técnicas (MOT), seções 4.3.4.1 a 4.3.4.6, especialmente 4.3.4.5 (procedimentos substantivos) e 4.3.4.6.7 (analíticos)](https://wiki.cgu.gov.br/index.php/Manual_de_Orienta%C3%A7%C3%B5es_T%C3%A9cnicas_da_Atividade_de_Auditoria_Interna_Governamental_do_Poder_Executivo_Federal).
- [CGU: Normas de Auditoria Interna, com o Referencial Técnico da IN SFC nº 3/2017 e MOT da IN SFC nº 8/2017](https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/normas-de-auditoria-interna).
- [[2 - Editais/CGU 2026 - Auditoria|CGU 2026, programa P3.1.3]]. Confirmar o edital e eventuais retificações para regras de prova.
