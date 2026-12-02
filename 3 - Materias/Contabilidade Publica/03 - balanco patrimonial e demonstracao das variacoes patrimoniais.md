---
articleId: art-bf384b8a28aa4753
articleAliases: ["3 - Materias/Contabilidade Publica/03 - balanco patrimonial e demonstracao das variacoes patrimoniais.md"]
title: "Balanço Patrimonial e Demonstração das Variações Patrimoniais"
type: "artigo"
status: "ativo"
created: 2026-11-04
updated: 2026-12-02
---

# Balanço Patrimonial e Demonstração das Variações Patrimoniais

## Núcleo do conceito

Duas demonstrações contábeis contam histórias complementares sobre o patrimônio:

- O **Balanço Patrimonial (BP)** é um **retrato em uma data** (por exemplo, 31 de dezembro): mostra o que a entidade tem (ativos), o que deve (passivos) e o que sobra (patrimônio líquido, PL).
- A **Demonstração das Variações Patrimoniais (DVP)** é a **explicação das mudanças durante o período**: mostra os aumentos (**VPA**, Variações Patrimoniais Aumentativas) e as diminuições (**VPD**, Variações Patrimoniais Diminutivas) do PL, e apura o **resultado patrimonial = VPA − VPD**.

A fronteira inicial é, portanto, **estoque de saldos (BP) × fluxo de variações (DVP)**.

As referências são a Lei nº 4.320/1964 (arts. 104 e 105) e o **Manual de Contabilidade Aplicada ao Setor Público (MCASP), 11ª edição, Parte V, capítulos 4 e 5**. No Plano de Contas Aplicado ao Setor Público (PCASP), o Quadro Principal do BP usa as classes **1 (ativo)** e **2 (passivo e PL)**, e a DVP usa as classes **3 (VPD)** e **4 (VPA)**. **Classes** são grandes grupos de contas, não etapas de execução. A organização completa das oito classes está em [[3 - Materias/Contabilidade Publica/01 - patrimonio publico e regimes de reconhecimento#Como o PCASP ajuda a separar os registros|artigo 01]].

| Demonstrativo | Pergunta | Não confundir |
| :--- | :--- | :--- |
| BP | Qual a situação patrimonial na data? | saldo de ativos não é dinheiro de livre utilização |
| DVP | Quais fatos modificaram quantitativamente o PL? | VPA/VPD não equivalem a arrecadação/empenho |
| Balanço Orçamentário (BO) | Qual receita arrecadada e qual despesa empenhada? | resultado orçamentário não é resultado patrimonial |
| Balanço Financeiro (BF) | Quais ingressos/dispêndios e saldos financeiros? | ingresso compensatório de restos a pagar (RP) não é caixa recebido |
| Demonstração dos Fluxos de Caixa (DFC) | Quais fluxos efetivos de caixa ocorreram? | depreciação não é saída atual de caixa |

## Como começar: balanço, demonstração e quadro

Três palavras organizam a leitura:

- **Demonstração (ou balanço):** um relatório contábil inteiro, que responde a uma pergunta. BO, BF, BP, DVP e DFC são demonstrações diferentes, no mesmo nível.
- **Quadro:** uma seção dentro de uma demonstração, com critérios e finalidade próprios. **Só o BP** se desdobra nos quatro quadros abaixo.
- **Classificação ou conta:** a forma de organizar os valores dentro do quadro (circulante/não circulante, financeiro/permanente, por fonte).

| Ordem | Quadro do BP | Pergunta própria | Critério principal |
| :--- | :--- | :--- | :--- |
| **1º** | Principal | Quais ativos, passivos e PL existem na data? | Reconhecimento patrimonial; **circulante/não circulante** |
| **2º** | Ativos e Passivos Financeiros e Permanentes | Como bens, direitos e compromissos se enquadram nos critérios legais? | **Financeiro/permanente**, com informações patrimoniais e de execução orçamentária |
| **3º** | Contas de Compensação | Que atos potenciais ainda a executar precisam ser acompanhados? | Controles de efeitos futuros possíveis |
| **4º** | Superávit ou Déficit Financeiro | Qual é a diferença entre ativo e passivo financeiros, discriminada por fonte? | Usa valores do **2º quadro** |

O **4º quadro usa os componentes financeiros do 2º**. Por exemplo, R$ 100 de ativo financeiro menos R$ 30 de passivo financeiro resultam, em cálculo básico, em R$ 70 de superávit financeiro, cuja distribuição por fonte precisa ser verificada. O **3º quadro não entra nessa subtração**: acompanha situações potenciais que não são ativos ou passivos reconhecidos no Quadro Principal. Na prova, identifique o quadro **pelo nome e pela finalidade**.

### onde cada conceito entra?

```mermaid
flowchart TB
    R["Demonstrações contábeis<br/>relatórios diferentes"]:::raiz
    R --> BO["Balanço Orçamentário<br/>BO"]:::criterio
    R --> BF["Balanço Financeiro<br/>BF"]:::criterio
    R --> BP["Balanço Patrimonial<br/>BP"]:::criterio
    R --> DVP["Demonstração das Variações<br/>Patrimoniais: DVP"]:::criterio
    R --> DFC["Demonstração dos Fluxos<br/>de Caixa: DFC"]:::criterio
    BO --> O["Previsão, dotação e execução<br/>arrecadação, empenho, liquidação e pagamento"]:::opcao
    BF --> F["Ingressos e dispêndios<br/>saldo de caixa inicial e final"]:::opcao
    BP --> Q1["1º quadro: Principal"]:::criterio
    BP --> Q2["2º quadro: Financeiro e Permanente"]:::criterio
    BP --> Q3["3º quadro: Contas de Compensação"]:::criterio
    BP --> Q4["4º quadro: Superávit ou Déficit Financeiro"]:::criterio
    Q1 --> P1["Ativo e passivo patrimoniais<br/>circulante / não circulante e patrimônio líquido"]:::opcao
    Q2 --> P2["Ativo financeiro e permanente<br/>passivo financeiro e permanente"]:::opcao
    Q3 --> P3["Atos potenciais a executar<br/>como certas garantias"]:::opcao
    Q4 --> P4["Ativo financeiro menos passivo financeiro<br/>apurado por fonte de recursos"]:::opcao
    Q2 -. dados financeiros .-> Q4
    DVP --> V["Variação Patrimonial Aumentativa (VPA)<br/>e Diminutiva (VPD)"]:::opcao
    DFC --> C["Recebimentos e pagamentos<br/>efetivos de caixa"]:::opcao
    classDef raiz fill:#f59e0b,color:#111111,stroke:#b45309,stroke-width:1.5px
    classDef criterio fill:#fff2d9,color:#3d2207,stroke:#b45309,stroke-width:1.5px
    classDef opcao fill:#fffbeb,color:#1c1917,stroke:#b68d58,stroke-width:1.5px
```

**Por que "financeiro" aparece no BF e dentro do BP?** O **BF é uma demonstração inteira**: mostra como os ingressos e dispêndios do exercício se relacionam com os saldos de recursos financeiros. O **2º quadro do BP** é **parte de outra demonstração**: classifica, em uma data, ativos e passivos como **financeiros ou permanentes**, conforme o art. 105 da Lei nº 4.320/1964. Aqui, *financeiro* não significa "dinheiro que entrou ou saiu no ano": inclui também créditos realizáveis e compromissos classificados pelo critério legal.

**Mesmo caso, três leituras.** Uma universidade começa o ano sem dinheiro, **arrecada R$ 100 mil**, **empenha R$ 60 mil** por serviços prestados e liquidados, mas **paga R$ 40 mil** até 31 de dezembro. Os **R$ 20 mil não pagos** são regularmente inscritos em **restos a pagar processados**. Não há outros saldos ou obrigações.

| Onde olhar | O que aparece | O que se aprende |
| :--- | :--- | :--- |
| **Balanço Financeiro (BF)** | Arrecadação de **R$ 100 mil**, despesa orçamentária de **R$ 60 mil**, **recebimento extraorçamentário compensatório de R$ 20 mil** (inscrição dos RP) e **saldo final de caixa de R$ 60 mil** | Como as operações do ano foram registradas e quanto dinheiro restou; os R$ 20 mil compensatórios **não são novo dinheiro** |
| **2º quadro do BP** | **Ativo financeiro de R$ 60 mil** (caixa) e **passivo financeiro de R$ 20 mil** (RP) | Quais recursos e compromissos existentes **na data** têm classificação financeira para o art. 105 |
| **4º quadro do BP** | **R$ 60 mil − R$ 20 mil = R$ 40 mil** de diferença financeira positiva, supondo a mesma fonte e nenhum outro ajuste | Resultado da comparação entre ativos e passivos financeiros, **discriminado por fonte**; não é automaticamente livre para gastar |

**RP processados continuam sendo dívida.** Se o serviço foi prestado e liquidado e faltam R$ 20 mil de pagamento, esse valor **permanece como passivo patrimonial no Quadro Principal** e integra o **passivo financeiro do 2º quadro**. A inscrição em RP não apaga a obrigação nem tira dinheiro da conta. Por isso, o **caixa final é R$ 60 mil**, mas o **superávit financeiro do 4º quadro é R$ 40 mil (60 − 20)**. Os R$ 40 mil podem coincidir com o PL deste caso simplificado, mas são cálculos diferentes e não coincidem sempre.

**Conferência do caixa:** entraram **R$ 100 mil**, saíram **R$ 40 mil** e ficaram **R$ 60 mil**. O BF fecha assim: **R$ 100 mil + R$ 20 mil = R$ 60 mil + R$ 60 mil** (despesa orçamentária + saldo final). O **superávit de R$ 40 mil do 4º quadro não é o saldo bancário de R$ 60 mil**. Aqui, ele coincide com o resultado orçamentário, mas **essa igualdade não é regra geral**. Para o BF, ver o [[3 - Materias/Contabilidade Publica/02 - balanco orcamentario e balanco financeiro#Finalidade dos demonstrativos e apresentação conjunta|artigo 02]].

**A mesma realidade pode aparecer em mais de um quadro.** R$ 100 mil no banco são **ativo circulante** no **1º quadro** e **ativo financeiro** no **2º**. Computadores usados por vários anos são **ativo não circulante** no **1º** e, em regra, **ativo permanente** no **2º**. Um **empenho por serviço ainda não prestado**, inscrito em restos a pagar não processados, **pode integrar o passivo financeiro do 2º quadro sem criar passivo patrimonial no 1º**. Os quadros não são grupos de dinheiro nem etapas sucessivas: são formas diferentes de apresentar e controlar informações.

**Heurística de leitura:** ao encontrar uma expressão desconhecida, identifique primeiro **a demonstração**, depois **o quadro** e por último **o critério de classificação**. Isso evita igualar ativo circulante a ativo financeiro ou confundir o BF com o quadro financeiro do BP.

## Estrutura do BP: quatro quadros com critérios diferentes

Conforme o MCASP 11, Parte V, seção 4.1, o BP compreende **(1) Quadro Principal, (2) Quadro dos Ativos e Passivos Financeiros e Permanentes, (3) Quadro das Contas de Compensação e (4) Quadro do Superávit ou Déficit Financeiro**.

### Quadro Principal: ativo, passivo e PL

**Primeira leitura:** uma universidade tem R$ 100 mil no banco e um prédio em uso: ambos são ativos. Uma empresa já prestou um serviço e a universidade deve pagá-lo: há obrigação patrimonial, a avaliar como passivo. O PL é a diferença: **ativo − passivo**. A igualdade é **Ativo = Passivo + PL**. Só **depois** de identificar o ativo ou o passivo é que se classifica em circulante ou não circulante.

**Ativo** é recurso presentemente controlado, decorrente de evento passado, com benefício econômico ou potencial de serviços (um equipamento usado em serviço gratuito pode ser ativo público). **Passivo** é obrigação presente que atende aos critérios de reconhecimento. **PL** é o valor residual.

**Circulante e não circulante.** Em termos simples, **circulante** é o que deve virar dinheiro, ser consumido ou ser pago em até 12 meses (um tributo a receber em 5 meses; salários a pagar no mês seguinte); **não circulante** é o que fica além disso (o prédio da universidade; um financiamento que vence em 4 anos). A referência é de **12 meses após a data do balanço**, mas o **ciclo operacional normal** e outras condições também contam.

**Ciclo operacional normal** é o tempo habitual entre adquirir insumos destinados às operações e realizá-los no curso delas. Num hospital, vai da compra de medicamentos ao seu consumo no atendimento. Considera-se esse ciclo quando identificável, **mesmo que passe de 12 meses**; se não for claro, presume-se **12 meses**. Ciclo operacional não é sinônimo de exercício financeiro (ano civil) nem de prazo de pagamento. Medicamentos a consumir em oito meses são, em regra, **ativo circulante**; um prédio usado continuamente é **ativo não circulante**.

| Classificação | Significado | Exemplo numa universidade |
| :--- | :--- | :--- |
| **Ativo circulante** | Dinheiro disponível ou recursos que se espera realizar, vender ou consumir no ciclo operacional normal ou em até 12 meses | Dinheiro em conta; crédito com recebimento previsto para daqui a seis meses |
| **Ativo não circulante** | Ativos que não atendem aos critérios de circulante, como bens de uso duradouro e créditos de prazo mais longo | Prédio da universidade e computadores usados por vários anos |
| **Passivo circulante** | Obrigações cuja liquidação é esperada no ciclo operacional normal ou exigível em até 12 meses | Valor devido a um fornecedor com vencimento no mês seguinte |
| **Passivo não circulante** | Obrigações que não atendem aos critérios do circulante, normalmente com liquidação além de 12 meses e direito de diferir o pagamento | Parcela de financiamento que vence em quatro anos |

Um mesmo financiamento pode ter parcelas circulantes e não circulantes. Uma obrigação já reconhecida **não é automaticamente circulante**: um compromisso que vence em 15 meses pode ser circulante se estiver dentro do ciclo operacional normal identificável; fora dele, será não circulante.

**Pegadinhas:** (1) o prazo de 12 meses é a referência, mas **não é o único critério**; dinheiro com restrição de uso que impeça sua utilização para quitar passivo por pelo menos 12 meses pode ter classificação diferente. (2) **Circulante/não circulante** é divisão do **1º quadro**; **financeiro/permanente** é divisão do **2º**, com critério legal e orçamentário. **Um computador é ativo não circulante e, em regra, ativo permanente, mas as expressões não são sinônimas.**

### Quadro financeiro e permanente: art. 105 da Lei nº 4.320/1964

**Segunda leitura, mudando a pergunta.** A universidade tem R$ 100 mil em conta e empenhou R$ 30 mil por serviço **ainda não prestado**, regularmente inscrito em **restos a pagar não processados a liquidar** (empenho cujo objeto ainda não foi entregue). Pelo critério patrimonial do **1º quadro**, o empenho isolado ainda não cria passivo. No **2º quadro**, o compromisso pode integrar o **passivo financeiro**. O que mudou foi o critério de classificação, não o fato.

Se o serviço tivesse sido **prestado e consumido** antes do encerramento, haveria VPD e obrigação patrimonial, mesmo com a liquidação pendente. O nome da etapa orçamentária não substitui a análise da entrega. Por isso o passivo financeiro do 2º quadro **não pode ser copiado mecanicamente** do passivo do 1º.

A classificação em financeiro/permanente atende a critérios legais e orçamentários, **distintos** do prazo que define circulante e não circulante:

- **Ativo financeiro:** numerário, créditos e valores realizáveis independentemente de autorização orçamentária.
- **Ativo permanente:** bens, créditos e valores cuja mobilização ou alienação depende de autorização legislativa.
- **Passivo financeiro:** obrigações e compromissos exigíveis cujo pagamento independe de autorização orçamentária.
- **Passivo permanente:** dívidas e compromissos que dependem de autorização legislativa para amortização ou resgate.

#### Dois exemplos que desarmam a confusão

**1. Tributo lançado de R$ 50 e ainda não arrecadado.** O ente pode reconhecer o **crédito tributário a receber como ativo patrimonial**, mesmo sem entrada de caixa. Nos exemplos do **MCASP 11, Parte I, seção 3.3, e Parte II, seção 14.6.1**, esse crédito tem atributo **P (permanente)**. Na **arrecadação**, é baixado e surge **dinheiro em caixa com atributo F (financeiro)**. Portanto, **crédito tributário a receber não é automaticamente ativo financeiro**, embora seja ativo patrimonial. A palavra *crédito*, sozinha, não define o atributo.

**2. Serviço de R$ 30 ainda não prestado, mas empenhado.** O empenho pode integrar o **passivo financeiro** do 2º quadro; **ainda não há passivo patrimonial** por esse serviço, pois falta o fato gerador. Quando o serviço é **prestado e consumido**, nasce a obrigação patrimonial, mesmo com a **liquidação** pendente. O PCASP usa a fase **"em liquidação"** para identificar que o fato gerador já ocorreu, sem confundir esse momento com o ato formal de liquidar nem contar o passivo financeiro duas vezes.

### Comparação direta entre os quatro conceitos

| Conceito | Critério | Onde aparece | Exemplo e contraexemplo |
| :--- | :--- | :--- | :--- |
| **Ativo patrimonial** | Algo que a entidade controla e que trará benefício ou serviço, por fato que já aconteceu; não precisa ter entrado dinheiro | **1º quadro**; circulante ou não circulante | Caixa, computadores, tributo já lançado e não pago. Contraexemplo: doação apenas prometida |
| **Ativo financeiro** | Dinheiro, ou valor que pode virar dinheiro sem autorização do Legislativo (atributo **F**); não depende de dotação nem de fonte livre | **2º quadro** | R$ 10 mil na conta. Contraexemplo: imposto a receber, que **nem sempre** recebe atributo F |
| **Ativo permanente (legal)** | Bem, crédito ou valor que só pode ser vendido ou usado como dinheiro com autorização do Legislativo (atributo **P**) | **2º quadro** | Computadores de uso; crédito tributário ainda não arrecadado (P). Quando o tributo é pago, o dinheiro passa a F |
| **Passivo patrimonial** | Dívida que a entidade já tem porque o fato gerador aconteceu (serviço prestado e usado), mesmo sem liquidação ou pagamento | **1º quadro**; circulante ou não circulante | Serviço prestado e consumido, sem liquidação formal. Contraexemplo: serviço ainda não prestado |
| **Passivo financeiro (legal)** | Dívida pagável sem nova autorização do Legislativo e despesa já **empenhada** e não paga, mesmo sem serviço prestado; inclui certos valores de terceiros guardados pelo ente | **2º quadro** | Empenho válido de serviço não prestado (passivo financeiro, não patrimonial); fornecedor empenhado e não pago; caução a devolver |
| **Passivo permanente (legal)** | Dívida de prazo longo que só pode ser amortizada ou resgatada com autorização do Legislativo; ao ser empenhada, a parcela pode passar a financeira | **2º quadro** | Parcela de empréstimo ainda não empenhada, nas condições do MCASP; depois do empenho, muda de atributo |

A classificação financeira **não equivale** a circulante/não circulante. **Circulante ≠ financeiro** e **não circulante ≠ permanente**. O MCASP, seção 4.2.2, inclui nesse quadro informações da **classe 6** (por exemplo, Crédito Empenhado a Liquidar e Restos a Pagar Não Processados a Liquidar) para calcular passivos financeiros **mesmo sem passivo patrimonial correspondente** no Quadro Principal. Questão que equipare os dois quadros integralmente está errada.

**Três perguntas distintas:** *o direito ou a obrigação já existe?* (patrimonial); *houve empenho ou existe obrigação extraorçamentária sem nova autorização de despesa?* (passivo financeiro legal); *o recurso já foi arrecadado e está em caixa, sujeito a qual fonte/destinação?* (controle financeiro). **Fonte vinculada**, **dotação autorizada** e **atributo F/P** são informações diferentes e podem coexistir. Referências: [MCASP 11, Parte IV, seções 3.3.2 e 3.4, e Parte V, seção 4.5.2](https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf); Lei nº 4.320/1964, art. 105.

**Crédito tributário com realização parcial.** A entidade começa sem saldos e reconhece crédito tributário de **R$ 80 mil**, com VPA correspondente e atributo **P**. Arrecada **R$ 30 mil** e compra à vista equipamento de **R$ 20 mil** (empenhado, entregue e liquidado, sem depreciação). O crédito remanescente é **R$ 50 mil** (P); o equipamento de R$ 20 mil é ativo de uso, em regra permanente; o caixa final é **R$ 10 mil** (F). **Resultado patrimonial: +R$ 80 mil** (a incorporação do equipamento não é VPD). **Resultado orçamentário: +R$ 10 mil** (30 arrecadados − 20 empenhados). No 4º quadro, R$ 10 mil de ativo financeiro e nenhum passivo financeiro dão **superávit financeiro de R$ 10 mil**. Assim, **um crédito patrimonial reconhecido não entra automaticamente no ativo financeiro**, e **VPA de R$ 80 mil não é arrecadação de R$ 80 mil**.

#### Autorização orçamentária × autorização legislativa

A lei usa expressões diferentes, que devem ser preservadas.

- **Autorização orçamentária** é a permissão jurídica para executar uma despesa, com valor e finalidade definidos. O **crédito orçamentário** expressa essa autorização; a **dotação** indica o valor atribuído na Lei Orçamentária Anual (LOA) ou em créditos adicionais. **Ter caixa não é ter dotação**, e dotação não é dinheiro pago.
- No **ativo financeiro**, créditos e valores podem ser **realizados** (recebidos ou convertidos em dinheiro) sem autorização orçamentária. Isso **não significa que o dinheiro possa ser gasto sem dotação**: realizar o ativo e executar uma despesa são atos diferentes.
- No **ativo permanente**, a lei trata da **autorização legislativa** necessária para mobilizar ou alienar o bem. Para os passivos, o art. 105 diferencia o pagamento sem nova autorização orçamentária e a amortização ou resgate dependentes de autorização legislativa.

Na União, o **Executivo elabora e encaminha** o Projeto de Lei Orçamentária Anual (PLOA), o **Congresso Nacional discute e aprova**, e há **sanção presidencial**. Na execução, o Executivo e as unidades, dentro de suas competências, empenham despesas; **não é preciso nova aprovação do Congresso para cada empenho**. Autarquias federais integram o orçamento da União e **não aprovam LOA própria**.

Se a dotação não existir ou for insuficiente, pode ser preciso **crédito adicional**: o **suplementar** reforça dotação existente; o **especial** cria autorização para despesa sem dotação específica e exige autorização legislativa própria; o **extraordinário** segue regime excepcional para despesas imprevisíveis e urgentes. **Autorizar um crédito e abrir ou executar esse crédito são atos distintos.** Aprofunde em [[3 - Materias/Orcamento Publico/01 - orcamento publico e ciclo orcamentario#Dotação orçamentária: autorização e limite de gasto|crédito e dotação]], [[3 - Materias/Orcamento Publico/02 - ppa ldo e loa#Do projeto de orçamento à lei: onde entra a dotação?|aprovação da LOA]] e [[3 - Materias/Orcamento Publico/05 - creditos adicionais e emendas parlamentares#Autorização × abertura|autorização e abertura de créditos adicionais]].

**Exemplo:** uma autarquia federal tem **R$ 100 mil no banco**, classificados como ativo financeiro, **mesmo sem dotação para comprar computadores**. A compra depende de crédito orçamentário adequado. A classificação contábil do dinheiro e a autorização para uma nova despesa respondem a perguntas diferentes.

### Quadro de compensação

**Terceira leitura, sem inventar um ativo.** O fornecedor apresenta uma **garantia bancária** para assegurar a execução do contrato. A universidade precisa acompanhar seu valor e validade, mas a apresentação **não é entrada de caixa** nem ativo automático no 1º quadro. Enquanto for ato potencial a executar, o acompanhamento pode aparecer no **3º quadro**.

O quadro de compensação evidencia **atos potenciais ativos e passivos a executar**, que podem alterar futuramente o patrimônio, como obrigações e garantias contratuais ainda potenciais. O registro de controle **não é reconhecimento automático de ativo ou passivo patrimonial**. Atos já executados não pertencem ao grupo de potenciais a executar.

**Acompanhamento temporal.** Uma garantia contratual de R$ 50 mil ainda sujeita a execução pode figurar como **ato potencial a executar**. Se o contrato terminar e as obrigações forem integralmente cumpridas, o ato deixa de aparecer entre os potenciais **a executar**; a entidade pode manter registros históricos, mas o ato cumprido já não é compromisso pendente. **Ter existido um contrato** não autoriza tratá-lo como **ainda a executar**.

### Quadro do superávit ou déficit financeiro

**Quarta leitura, retomando o 2º quadro.** Nas condições simplificadas, o ativo financeiro é R$ 100 mil (caixa) e o passivo financeiro é R$ 30 mil (RP regularmente inscritos). A diferença é **R$ 70 mil**, positiva. O **4º quadro** apresenta essa apuração por fonte/destinação: valor positivo é superávit financeiro; negativo, déficit. Os R$ 70 mil **não são automaticamente dinheiro livre** (pode haver vinculação de recursos) nem o PL do 1º quadro.

**Fonte/destinação** é um identificador que permite acompanhar **de onde vieram os recursos e quais usos são permitidos**. Recursos vinculados devem respeitar sua finalidade. Exemplo: fonte A com ativo financeiro de R$ 80 mil e passivo financeiro de R$ 30 mil apresenta **+R$ 50 mil**; fonte B com ativo de R$ 10 mil e passivo de R$ 20 mil apresenta **−R$ 10 mil**. A soma é **+R$ 40 mil**, mas a diferença positiva da fonte A **não cobre livremente** despesas da fonte B.

O **superávit financeiro** é, na forma básica, a **diferença positiva entre ativo financeiro e passivo financeiro**, por **fonte/destinação**. O MCASP usa a Disponibilidade por Destinação de Recursos (DDR) e admite fontes superavitárias e deficitárias no mesmo ente. O superávit financeiro de exercício anterior é uma das fontes de créditos adicionais pelo **art. 43 da Lei nº 4.320/1964**, respeitados os ajustes e restrições legais.

Exemplo: ativo financeiro de R$ 200 e passivo financeiro de R$ 160 indicam diferença de R$ 40. **Isso não permite afirmar que todo R$ 40 esteja livre** para qualquer despesa. Superávit financeiro também não é a variação de caixa da DFC.

### passivo financeiro e classe 6

O [MCASP 11, Parte V, § 4.2.2, e Parte IV, § 3.5.3.2](https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf), inclui contas orçamentárias da **classe 6**, como **crédito empenhado a liquidar** e **restos a pagar não processados (RPNP) a liquidar**, na apuração do quadro de **Ativos e Passivos Financeiros e Permanentes**, inclusive quando **não existe passivo patrimonial do mesmo valor no Quadro Principal**. O passivo financeiro não é mera soma dos passivos circulantes.

**Caso independente.** A entidade dispõe de **R$ 100 em caixa**, sem outras restrições, e tem **empenho regular de R$ 30 por serviço ainda não prestado**, inscrito como **RPNP a liquidar**. O Quadro Principal **não reconhece passivo patrimonial de R$ 30** só por esse empenho; o quadro financeiro/permanente inclui **R$ 30 em passivo financeiro**. Nas hipóteses: **ativo financeiro 100 − passivo financeiro 30 = superávit financeiro 70**, a detalhar por fonte antes de qualquer uso.

Quando **o serviço tiver sido prestado** e ainda não houver liquidação formal, a classificação passa a **RPNP em liquidação**, com análise de VPD/passivo patrimonial pelo fato gerador. **"Não processado" não significa sempre "sem passivo patrimonial".** Ver [[3 - Materias/Contabilidade Publica/04 - fluxos de caixa notas explicativas e conciliacoes#Novo exemplo: competência, RPNP e cinco demonstrações|caso com BO, BF, BP, DVP e DFC]].

**Item C/E:** "O quadro financeiro do BP não pode incluir compromissos derivados de contas de execução orçamentária que não correspondam a passivos reconhecidos no quadro principal." **Errado.** O MCASP inclui essas contas da **classe 6** no quadro financeiro/permanente.

## Estrutura da DVP: VPA e VPD

**Volte ao mesmo caso, observando o tempo.** Se o serviço de R$ 30 mil for prestado e consumido só em janeiro do ano seguinte, a VPD pertence a esse ano, pela competência patrimonial, ainda que o empenho tenha sido no ano anterior. Quando a obrigação for paga, caixa e passivo diminuem juntos; o pagamento não produz **outra** VPD. A DVP explica a variação ocorrida **no período**; o BP mostra os saldos **na data**.

A DVP registra **variações patrimoniais quantitativas** (as que alteram o PL) e calcula:

**Resultado patrimonial do exercício = VPA − VPD.**

**VPA** pode decorrer do reconhecimento de tributos, ganhos, serviços e transferências, conforme o fato gerador. **VPD** pode decorrer do consumo de bens e serviços, pessoal, benefícios, transferências concedidas e **depreciação**. Uma arrecadação pode apenas quitar direito já reconhecido, sem nova VPA; um empenho pode anteceder o fato gerador e não ser VPD.

**Variação qualitativa (permutativa)** altera a composição de ativos e passivos sem mudar o PL de imediato (comprar equipamento com pagamento ou obrigação). **Variação quantitativa** muda o PL (a depreciação posterior gera VPD, sem desembolso por esse fato).

| Evento | Efeito patrimonial | DVP |
| :--- | :--- | :--- |
| Reconhecimento tributário conforme fato gerador | direito a receber e PL aumentam | VPA |
| Arrecadação de crédito tributário já reconhecido | caixa aumenta e crédito diminui | nenhuma VPA nova pelo mero recebimento |
| Recebimento de equipamento comprado a prazo | imobilizado e obrigação aumentam | nenhuma VPD pela mera incorporação |
| Pagamento ao fornecedor do equipamento | caixa e obrigação diminuem | nenhuma VPD nova pelo pagamento |
| Depreciação do equipamento em uso | valor líquido do ativo e PL diminuem | VPD |

O resultado patrimonial **integra o PL do BP**, mas nem toda variação do PL é resultado da DVP: integralizações de capital, ajustes e movimentos específicos podem passar direto pelo PL. Não conclua que **resultado da DVP = PL final − PL inicial** sem examinar esses eventos.

A DVP lembra a Demonstração do Resultado do Exercício (DRE), mas o MCASP assinala que o **resultado patrimonial não representa, sozinho, o desempenho da gestão pública**. Serviços públicos podem produzir VPD relevante sem ineficiência. Resultado contábil, qualidade do serviço e efetividade da política são dimensões distintas.

## Exemplo comentado: continuidade do equipamento

A entidade começa 2026 com caixa, ativos, passivos e PL **zero**. Reconhece e arrecada **R$ 100** em tributos (fato gerador em 2026), empenha e liquida **R$ 60** em equipamento recebido, paga **R$ 40** e inscreve **R$ 20** em restos a pagar processados. Como extensão dos artigos anteriores, suponha **R$ 6 de depreciação** em 2026. Não há outros eventos.

| BP em 31/12/2026 | Valor |
| :--- | ---: |
| Caixa | R$ 60 |
| Equipamento (valor bruto) | R$ 60 |
| (−) Depreciação acumulada | (R$ 6) |
| **Total de ativos líquidos** | **R$ 114** |
| Passivo do fornecedor | R$ 20 |
| **Patrimônio líquido** | **R$ 94** |
| **Passivo + PL** | **R$ 114** |

| DVP do exercício | VPA | VPD |
| :--- | ---: | ---: |
| Tributo reconhecido | 100 | 0 |
| Aquisição do ativo | 0 | 0 |
| Depreciação | 0 | 6 |
| **Totais** | **100** | **6** |

**Resultado patrimonial: R$ 94.** No mesmo exemplo, o **resultado orçamentário** do BO é R$ 40 (100 − 60) e a **variação de caixa** é R$ 60 (100 − 40). Os três valores são compatíveis. Os artigos anteriores não consideravam depreciação (PL de R$ 100); esta extensão acrescenta VPD de R$ 6, sem alterar o resultado orçamentário nem o caixa.

**Contrafactual:** se os R$ 60 fossem um **serviço integralmente consumido** em vez de equipamento incorporado, haveria VPD de R$ 60. A natureza patrimonial do gasto, não o valor empenhado ou pago, altera a DVP.

## Como a Cebraspe pode cobrar: itens didáticos inéditos

**Item 1 (C/E):** "Um passivo circulante no Quadro Principal do BP necessariamente integra o passivo financeiro do quadro legal com os mesmos critérios." **Errado.** Circulante se baseia em prazo/ciclo; financeiro, em exigibilidade e regras orçamentárias.

**Item 2 (C/E):** "Uma aquisição de equipamento pode gerar despesa orçamentária sem VPD equivalente no mesmo momento; a depreciação posterior pode reduzir o resultado patrimonial." **Certo.** Incorporação de ativo e consumo do potencial de serviços são eventos diferentes.

**Item 3 (C/E):** "O resultado da DVP corresponde obrigatoriamente a toda a diferença entre PL final e inicial, mesmo havendo integralização de capital." **Errado.** Integralização e outros movimentos diretos de PL não são necessariamente VPA.

Os itens são **exercícios novos**, não questões oficiais do Cebraspe.

## Relações, armadilhas e heurísticas

- [[3 - Materias/Contabilidade Publica/01 - patrimonio publico e regimes de reconhecimento|Patrimônio e regimes]]: competência e fato permutativo.
- [[3 - Materias/Contabilidade Publica/02 - balanco orcamentario e balanco financeiro|BO e BF]]: empenho, pagamento e compensação de restos a pagar processados (RPP).
- [[3 - Materias/Contabilidade Publica/04 - fluxos de caixa notas explicativas e conciliacoes|DFC, notas e conciliações]]: relaciona os resultados de R$ 40, R$ 60 e R$ 94.
- [[3 - Materias/Orcamento Publico/05 - creditos adicionais e emendas parlamentares|Créditos adicionais]]: superávit financeiro anterior e restrições legais.
- [[3 - Materias/Auditoria Governamental/evidencias-e-documentacao|Evidências]]: comprovação física de ativos.

**Armadilhas:** circulante × financeiro; BP × DVP; ativo × dinheiro livre; empenho × VPD; resultado patrimonial × desempenho; PL × resultado. **Heurística de prova:** posição em uma data → BP; variações quantitativas → DVP; receita arrecadada e despesa empenhada → BO; caixa efetivo → DFC.

## Fontes e limites

- [MCASP, 11ª edição, Parte V, capítulos 4 e 5, Tesouro Nacional](https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf), páginas impressas **571–588**, conferidas em 04/11/2026.
- [Lei nº 4.320/1964, arts. 43, 104 e 105](https://www.planalto.gov.br/ccivil_03/leis/l4320.htm).
- [Normas NBC TSP do CFC](https://cfc.org.br/tecnica/normas-brasileiras-de-contabilidade/nbc-tsp-do-setor-publico/): requisitos específicos conforme o ente.
