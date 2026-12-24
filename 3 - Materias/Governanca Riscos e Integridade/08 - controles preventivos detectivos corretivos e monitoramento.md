---
articleId: art-d6fb73b11c07cfb1
articleAliases: ["3 - Materias/Governanca Riscos e Integridade/08 - controles preventivos detectivos corretivos e monitoramento.md"]
title: "Controles preventivos, detectivos e corretivos e monitoramento contínuo"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-24
aliases:
  - "Controles preventivos, detectivos e corretivos"
  - "Monitoramento contínuo de controles"
  - "Controle interno: tipos, limites e monitoramento"
---

# Controles preventivos, detectivos e corretivos e monitoramento contínuo

## Problema de partida

Uma agência reguladora mantém um sistema com milhares de denúncias de titulares de dados, muitas com nome, endereço e relatos de saúde. O risco principal já foi identificado e avaliado: **acesso indevido aos dados dos denunciantes**. Agora a pergunta é prática: **que mecanismos colocar no caminho desse risco, em que momento eles atuam, e como saber, ao longo do tempo, se continuam funcionando?**

Três respostas diferentes surgem na reunião. A analista de segurança quer impedir que qualquer pessoa sem perfil adequado entre no sistema. O coordenador quer um relatório semanal de quem acessou o quê. A diretora quer saber o que será feito quando, apesar de tudo, um acesso indevido acontecer. As três estão certas e falam de coisas diferentes: **controle preventivo, controle detectivo e controle corretivo**. E nenhuma delas resolve sozinha a quarta pergunta: **quem verifica, continuamente, se os controles funcionam?** Isso é **monitoramento**.

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão de riscos, governança e conformidade, o subitem 3 (controles e monitoramento), o 3.1 (controles preventivos, detectivos e corretivos) e o 3.2 (monitoramento contínuo de controles). O 3.3 (indicadores) está em [[3 - Materias/Governanca Riscos e Integridade/09 - indicadores de risco conformidade e efetividade|Indicadores de risco, de conformidade e de efetividade]].

Pré-requisitos: [[3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000|Processo de gestão de riscos]]. Os cinco componentes do controle interno na Instrução Normativa Conjunta do antigo Ministério do Planejamento e da Controladoria-Geral da União (IN Conjunta MP/CGU nº 1/2016) e a diferença entre desenho e funcionamento de um controle estão em [[3 - Materias/Auditoria Governamental/05 - governanca riscos controles e tres linhas|Governança, gestão de riscos e controles internos]]; aqui se usam esses conceitos sem repeti-los.

## 1. O que é controle

**Controle**, no vocabulário da governança pública federal, é o mecanismo que "compreende processos estruturados para mitigar os possíveis riscos com vistas ao alcance dos objetivos institucionais e para garantir a execução ordenada, ética, econômica, eficiente e eficaz das atividades da organização, com preservação da legalidade e da economicidade no dispêndio de recursos públicos" (Decreto nº 9.203/2017, art. 5º, III). Três elementos dessa definição decidem itens de prova:

1. **Controle existe por causa de um risco.** Um procedimento que não enfrenta nenhum risco identificado é burocracia, não controle.
2. **Controle serve aos objetivos.** Ele é meio, não fim.
3. **Controle é processo estruturado.** Uma conversa informal ou uma boa intenção não é controle; é preciso regra, responsável e evidência.

**Controle interno** é o conjunto desses mecanismos **dentro** da organização, desenhado e operado **pela gestão**. Nos referenciais técnicos, em especial o COSO (*Committee of Sponsoring Organizations of the Treadway Commission*) de 2013, controle interno é um **processo** conduzido pela administração e pelo pessoal da organização para dar **segurança razoável** quanto a três categorias de objetivos: **operações**, **informação (relatórios)** e **conformidade**.

<!-- fonte-conferida: IN Conjunta MP/CGU nº 1/2016, art. 11 (cinco componentes dos controles internos da gestão), lida em 24/12/2026 na cópia publicada pela Infra S.A. (infrasa.gov.br); COSO, Internal Control — Integrated Framework, sumário executivo de 2013 (coso.org), conferido em 24/12/2026 (ver nota adiante). -->
<!-- fonte-doutrinaria: separação entre gestão e auditoria interna conforme The Institute of Internal Auditors, Modelo das Três Linhas do IIA, 2020 (independência da terceira linha); a base normativa do texto é o Decreto nº 9.203/2017, arts. 17 e 18. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Controle interno não é auditoria interna.** Os procedimentos que os gestores estabelecem para assegurar os objetivos são controle interno. A auditoria interna **avalia** esses controles de forma independente e **não os implementa**: implantar controles preventivos, detectivos ou corretivos é responsabilidade da gestão (Decreto nº 9.203/2017, art. 18, que dá à auditoria a função de "avaliar e melhorar a eficácia" dos processos de riscos, controles e governança). Se o auditor desenha e opera o controle, perde a independência para avaliá-lo.

**Quem é responsável.** A alta administração deve "estabelecer, manter, monitorar e aprimorar" o sistema de gestão de riscos e controles internos (Decreto nº 9.203/2017, art. 17). Nas contratações públicas, a Lei nº 14.133/2021 organiza o controle em **linhas de defesa**: a primeira é formada por servidores, agentes de licitação e autoridades da estrutura de governança; a segunda, pelas unidades de **assessoramento jurídico e de controle interno do próprio órgão**; a terceira, pelo **órgão central de controle interno** e pelo **tribunal de contas** (art. 169, I a III).

## 2. Preventivo, detectivo e corretivo: o critério é o momento em relação ao evento

A classificação responde a uma pergunta só: **em que momento o controle atua em relação ao evento de risco, e o que ele faz?**

| Tipo | Quando atua | O que faz | Exemplos no sistema de denúncias |
| --- | --- | --- | --- |
| **Preventivo** | **Antes** do evento | Reduz a **probabilidade** de o evento ocorrer | Perfis de acesso por função; autenticação forte; **segregação de funções** (quem cadastra usuários não aprova seus próprios acessos); validação de entrada; manuais de procedimento; treinamento; criptografia |
| **Detectivo** | **Durante ou depois** do evento | **Identifica** que o evento ocorreu ou está ocorrendo, para permitir reação | Registro de acessos (*logs*) e revisão periódica; alerta automático de consulta em massa; conciliações; comparação entre o realizado e o planejado; inventários; canal de denúncias |
| **Corretivo** | **Depois** de detectado o evento | **Limita o dano**, restaura a situação e **remove a causa** para evitar repetição | Bloqueio imediato da conta usada; restauração de cópia de segurança; comunicação do incidente; revisão do perfil que permitiu o acesso; mudança do procedimento |

**Leia o controle pela função, não pela aparência.** A mesma ferramenta pode ter funções diferentes: o registro de acessos é **detectivo** quando alguém o revisa; o simples fato de os usuários saberem que tudo é registrado tem efeito **dissuasório** (preventivo). Em prova, classifique pela função descrita no item.

**Comparar o realizado com o orçado** (ou com o planejado) é controle **detectivo**: a comparação só é possível depois que a despesa ou a atividade aconteceu; ela revela o desvio. Já **manuais de procedimentos** e **treinamento** atuam antes: são preventivos.

**Segregação de funções** é o controle preventivo clássico: separar, entre pessoas diferentes, as etapas de **autorizar**, **executar**, **registrar** e **custodiar** (ou conferir) uma mesma operação. Quem autoriza uma venda a crédito não deve controlar os recebimentos; quem altera tabelas de comissão por iniciativa própria viola a segregação. A lógica é que um erro ou fraude passe a exigir a participação de mais de uma pessoa.

### A outra classificação: prévio, concomitante e posterior

A Administração Geral usa uma classificação vizinha, pelo **momento em relação à operação** (e não ao evento de risco):

| Classificação clássica | Momento | Função |
| --- | --- | --- |
| **Prévio (preventivo)** | Antes da operação, sobre os **insumos** | Evitar que a operação comece com falhas |
| **Concomitante** | **Durante** a operação | Acompanhar a atividade em curso e **corrigir o rumo** antes que o dano se complete |
| **Posterior (a posteriori)** | Depois da operação, sobre os **resultados** | Avaliar o que foi feito e corrigir para o futuro |

O **controle concomitante** limita danos porque intervém durante a execução: o fiscal que acompanha a obra percebe o desvio antes da entrega. A banca cobra a diferença entre o preventivo (sobre os insumos, antes) e o concomitante (sobre a atividade em curso).

### Outras distinções úteis

- **Manual × automatizado.** O controle automatizado é aplicado de forma consistente, mas **não elimina o risco**: depende de parametrização correta, de controles gerais de tecnologia (acesso aos sistemas, gestão de mudanças) e continua deixando risco residual. Muitas vezes se combina um controle de sistema com uma revisão manual de exceções.
- **Controles gerais de tecnologia × controles de aplicação.** Os gerais cobrem o ambiente (quem acessa os sistemas, como se alteram programas, cópias de segurança); os de aplicação cobrem cada processamento (validação de campos, totais de controle).
- **Proporcionalidade e custo-benefício.** Os controles devem ser "proporcionais aos riscos", "observada a relação custo-benefício" (Decreto nº 9.203/2017, art. 17, III). Um controle que custa mais do que o dano esperado que ele evita não se justifica.
- **Adaptação ao contexto.** Catálogos de controles, como os de segurança cibernética, são pontos de partida; a seleção depende do porte, do risco e dos recursos da organização.

### COSO de controle interno × COSO de gestão de riscos corporativos

O COSO publica **dois referenciais distintos** que a banca tenta fundir ou opor:

| | *Internal Control — Integrated Framework* (controle interno, 1992, atualizado em 2013) | *Enterprise Risk Management* (gestão de riscos corporativos, ERM; 2004, atualizado em 2017 como *Integrating with Strategy and Performance*) |
| --- | --- | --- |
| **Foco** | Segurança razoável quanto a operações, informação e conformidade | Riscos ligados à **estratégia** e ao **desempenho**: definir apetite a risco, escolher estratégia, gerir riscos para criar, preservar e realizar valor |
| **Estrutura** | Cinco componentes de controle interno | Na versão de 2017, **cinco componentes** (governança e cultura; estratégia e definição de objetivos; desempenho; análise e revisão; informação, comunicação e divulgação) e **vinte princípios**; na de 2004, oito componentes no cubo |

**A relação entre eles:** o COSO afirma, no sumário executivo do ERM de 2017, que as duas publicações "são distintas e têm focos diferentes; nenhuma substitui a outra", embora se conectem; e o ERM "trata de mais do que o controle interno". O ERM de 2004 já dizia que o controle interno é **parte integrante** da gestão de riscos corporativos e incorporava por referência o referencial de controle interno. Consequência: **adotar o COSO ERM não dispensa o controle interno**; a gestão de riscos pressupõe controles internos funcionando. Contraexemplo: "a entidade que adota o ERM pode abandonar os controles internos tradicionais" trata como alternativos referenciais complementares.

<!-- fonte-conferida: relação ERM × controle interno, componentes e princípios do ERM conferidos nos sumários executivos oficiais do COSO ERM de 2004 e de 2017 (coso.org) em 24/12/2026; componentes do referencial de controle interno (1992, atualizado em 2013) no sumário executivo de 2013 (coso.org), em 24/12/2026. -->

### COSO 2013: componentes de controle interno e princípios da avaliação de riscos

O *Internal Control — Integrated Framework* de 2013 organiza o controle interno em **cinco componentes** sustentados por **dezessete princípios**. Os componentes: (1) **ambiente de controle**; (2) **avaliação de riscos**; (3) **atividades de controle**; (4) **informação e comunicação**; (5) **atividades de monitoramento**. Não confundir com os cinco componentes do COSO ERM de 2017, tratados acima, que têm outros nomes.

O componente **avaliação de riscos** tem **quatro princípios** (6 a 9 do referencial):

| Princípio | O que a organização faz |
| --- | --- |
| 6 | **Especifica objetivos** com clareza suficiente para permitir identificar e avaliar os riscos a eles relacionados |
| 7 | **Identifica** os riscos ao alcance dos objetivos em toda a entidade e os **analisa** como base para decidir como geri-los |
| 8 | **Considera o potencial de fraude** ao avaliar os riscos ao alcance dos objetivos |
| 9 | **Identifica e avalia mudanças** que possam afetar significativamente o sistema de controle interno |

**Ponto decisivo:** fraude e mudança são parte da **avaliação de riscos feita pela gestão**, não assunto exclusivo da auditoria nem etapa posterior. Uma reestruturação da área de fiscalização, a troca do sistema de petições ou uma nova competência legal são mudanças que a Agência Nacional de Proteção de Dados (ANPD) precisa avaliar quanto ao efeito sobre seus controles (princípio 9); a possibilidade de servidor ou terceiro manipular a distribuição de processos é risco de fraude a considerar já na avaliação (princípio 8). **Contraexemplo:** dizer que a avaliação de riscos se limita a riscos externos ou que o risco de fraude só é examinado quando há denúncia contraria os princípios 8 e 9.

**Como a Cebraspe pode cobrar:** Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, caderno 040_FUNPRESPEXE_002_01, item 99 (fraude e mudanças relevantes na avaliação de riscos).

<!-- fonte conferida: COSO, Internal Control — Integrated Framework, Executive Summary (maio de 2013), coso.org, componentes e princípios 1 a 17, em 24/12/2026; tradução dos nomes segundo o uso corrente em português. -->

### Grupos de implementação dos CIS Controls

Os **CIS Controls** (controles críticos de segurança do Center for Internet Security, CIS), versão 8, organizam as salvaguardas em **três grupos de implementação** (em inglês, *Implementation Groups*, IG), escolhidos conforme o **perfil de risco** e os **recursos** da organização:

- **IG1:** a "higiene cibernética essencial", conjunto básico que **toda** organização deve aplicar contra os ataques mais comuns; é o ponto de partida;
- **IG2:** acrescenta salvaguardas ao IG1, para organizações com mais recursos, dados mais sensíveis ou exposição maior;
- **IG3:** inclui **todos** os controles e salvaguardas.

Os grupos são **cumulativos** (o IG2 contém o IG1; o IG3 contém tudo). É a aplicação concreta da regra geral de **proporcionalidade**: um referencial escalonado não é lista única que toda organização aplica de modo uniforme. Item que exige aplicar todas as salvaguardas igualmente, sem adaptação ao contexto, erra.

<!-- fonte-conferida: grupos de implementação conferidos na página oficial do CIS (cisecurity.org/controls/implementation-groups) em 24/12/2026; o número de salvaguardas por grupo não é afirmado. -->

## 3. Por que se combinam os três tipos

Nenhum controle é "definitivo". As respostas a riscos combinam controles **preventivos e detectivos**, e preparam controles **corretivos**, porque cada tipo tem limites:

- o preventivo falha quando o evento contorna a barreira (uma senha roubada passa pela autenticação);
- o detectivo só funciona se alguém olha o resultado e age a tempo;
- o corretivo não desfaz tudo (dados já copiados não voltam).

**Limitações inerentes a qualquer sistema de controle interno** (por isso a segurança é **razoável**, e não absoluta):

- **Conluio:** duas ou mais pessoas combinadas contornam a segregação de funções.
- **Sobreposição pela administração** (em inglês, *management override*): quem tem autoridade pode ignorar o controle.
- **Erro de julgamento e falhas humanas.**
- **Custo-benefício:** alguns riscos residuais são aceitos porque o controle adicional não compensa.

**Contraexemplo frequente:** "um controle automatizado bem configurado elimina o risco". Errado: reduz a probabilidade, mas sempre resta **risco residual**.

**A LGPD em linguagem de controles.** A Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018) exige dos agentes de tratamento "medidas de segurança, técnicas e administrativas" aptas a proteger os dados (art. 46), observadas "desde a fase de concepção do produto ou do serviço até a sua execução" (art. 46, § 2º): é a exigência de controles **preventivos** desde o desenho. O dever de comunicar incidentes relevantes (art. 48) e de indicar "as medidas que foram ou que serão adotadas para reverter ou mitigar os efeitos do prejuízo" (art. 48, § 1º, VI) é a face **corretiva**. Quando o controlador adota programa de governança em privacidade (a lei diz que ele "poderá" implementá-lo, conforme estrutura, escala, volume e sensibilidade dos dados), o programa deve, no mínimo, contar com "planos de resposta a incidentes e remediação" (art. 50, § 2º, I, *g*).

## 4. Monitoramento contínuo de controles

**Monitoramento** é a atividade de verificar, ao longo do tempo, se os controles **continuam presentes e funcionando** e se ainda são adequados aos riscos, que mudam. Nos referenciais técnicos, é o componente que fecha o sistema de controle interno: avalia a qualidade do controle diante dos objetivos, do ambiente, dos recursos e dos riscos.

**Duas formas, complementares:**

| Forma | Quem faz | Como | Exemplo |
| --- | --- | --- | --- |
| **Avaliações contínuas** (monitoramento contínuo, embutido nas operações) | A **gestão** (primeira linha) e as funções de apoio (segunda linha) | Rotinas incorporadas ao processo, com frequência alta, muitas vezes automatizadas | Painel diário com acessos fora do horário; revisão mensal de perfis pelo gestor da área |
| **Avaliações independentes** (separadas) | A **auditoria interna** (terceira linha) e, de fora, os órgãos de controle | Trabalhos periódicos, com escopo e frequência definidos por risco | Auditoria anual sobre a gestão de acessos |

Elas não se excluem: as avaliações independentes **complementam** o monitoramento contínuo, e a administração define a frequência de ambas conforme o risco. Não basta à administração apenas fixar a frequência; ela também responde pelo monitoramento contínuo.

**Monitorar não é rever o mapa de riscos a cada dois ou três anos.** Riscos são dinâmicos; o monitoramento é **contínuo**. Revisões formais periódicas (de políticas de segurança, por exemplo) existem, mas não substituem o acompanhamento permanente.

**O que a norma pede.** O Decreto nº 9.203/2017 manda "monitorar" o sistema de gestão de riscos e controles (art. 17) e usar seus resultados "para apoio à melhoria contínua" (art. 17, IV). A Lei nº 14.133/2021 exige nas contratações "práticas contínuas e permanentes de gestão de riscos e de controle preventivo, inclusive mediante adoção de recursos de tecnologia da informação" (art. 169, caput). A LGPD prevê que o programa de governança em privacidade seja "atualizado constantemente com base em informações obtidas a partir de monitoramento contínuo e avaliações periódicas" (art. 50, § 2º, I, *h*). Nos programas de integridade, um dos eixos é o "monitoramento contínuo dos atributos do programa" (Decreto nº 9.203/2017, art. 19, IV).

### Revisão periódica da política de segurança da informação

A **política de segurança da informação** não é documento definitivo. A norma ABNT NBR ISO/IEC 27002 (código de prática de controles de segurança da informação) orienta que as políticas sejam **analisadas criticamente a intervalos planejados** e **quando ocorrerem mudanças significativas** (no negócio, na tecnologia, nos riscos, na legislação), para continuarem **pertinentes, adequadas e eficazes**. Os dois gatilhos são cumulativos: há revisão periódica programada **e** revisão extraordinária quando algo relevante muda. A aprovação cabe à direção, e a política revisada é comunicada às pessoas e partes interessadas pertinentes.

**Relação com o monitoramento:** a revisão periódica da política é um ponto formal do ciclo; o monitoramento dos controles é contínuo. Um não substitui o outro. Item que dispensa a revisão periódica porque a política "já foi aprovada" trata a aprovação como fim do ciclo.

<!-- fonte-doutrinaria: ABNT NBR ISO/IEC 27002:2022, controle 5.1 (Políticas de segurança da informação: análise crítica a intervalos planejados e quando ocorrerem mudanças significativas), correspondente ao controle 5.1.2 da edição de 2013; o texto pago da norma não foi lido, e a regra é descrita em síntese. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Como a Cebraspe pode cobrar.** Superintendência de Seguros Privados (SUSEP) 2025, caderno 065_SUSEP_003_01, item 121 (adoção do COSO ERM como se dispensasse os controles internos tradicionais); Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, 040_FUNPRESPEXE_009_01, itens 77 (aplicação uniforme dos CIS Controls, sem adaptação ao contexto) e 80 (dispensa da revisão periódica da política de segurança da informação).

### O que fazer com o que o monitoramento encontra

1. **Documentar.** A avaliação deve ser registrada inclusive quando conclui que o controle é **ineficaz**; a falha documentada é a base da correção.
2. **Comunicar.** Deficiências **significativas** de controle são comunicadas **por escrito** e tempestivamente aos responsáveis pela governança e pela gestão; a comunicação verbal isolada não basta.
3. **Corrigir.** A gestão adota a medida corretiva e o monitoramento verifica se ela funcionou (ver [[3 - Materias/Governanca Riscos e Integridade/11 - remediacao de irregularidades e avaliacao das medidas|Remediação de irregularidades e acompanhamento da efetividade]]).
4. **Ajustar o trabalho de verificação.** Para o auditor, controles ineficazes não são motivo para encerrar o exame: ele **amplia os testes substantivos** (testes sobre os próprios dados e transações), porque já não pode confiar no controle.

**Testes de controle × testes substantivos** (perspectiva de quem avalia):

| | Teste de controle | Teste substantivo |
| --- | --- | --- |
| Pergunta | O controle **existe e opera** como desenhado? | O **dado ou a transação** está correto? |
| Técnicas | Indagação, observação, inspeção de evidências, reexecução | Exame de documentos, recálculo, confirmação, análise de dados |
| Quando pesa mais | Quando se pretende confiar no controle | Quando o controle é ineficaz ou não testado |

Um teste de controle não se faz "somente" por observação e confirmação; costuma combinar técnicas, inclusive a reexecução do controle.

## 5. Aplicação à agência de proteção de dados

Os mesmos conceitos aparecem em dois planos.

- **Controles da própria agência:** sobre os dados de denunciantes, sobre o processo sancionador, sobre as contratações.
- **Controles exigidos dos regulados:** ao fiscalizar, a agência verifica se o controlador adotou medidas de segurança (LGPD, art. 46), se tem programa de governança com monitoramento contínuo (art. 50, § 2º, I, *h*) e planos de resposta a incidentes (art. 50, § 2º, I, *g*). A fiscalização da ANPD também se apoia em uma atividade chamada **monitoramento**, mas com outro sentido: o levantamento de informações sobre o ambiente regulado para subsidiar decisões (Resolução do Conselho Diretor da ANPD, Res. CD/ANPD nº 1/2021, Anexo, art. 15, § 1º). Não confunda o monitoramento regulatório (do mercado) com o monitoramento de controles (de uma organização sobre si mesma).

## Caso progressivo: o acesso indevido

1. **Base.** A agência cria perfis de acesso por função e exige dupla autenticação. *Leitura:* controles **preventivos**.
2. **Muda o momento.** Um alerta dispara quando um usuário consulta mais de 200 denúncias em uma hora. *Leitura:* **detectivo**, que só age porque o evento está ocorrendo.
3. **Muda a fase.** Confirmado o acesso indevido, a conta é bloqueada, os titulares afetados são avaliados para comunicação e o perfil é revisto. *Leitura:* **corretivo**, que limita o dano e remove a causa.
4. **Muda o ator.** O servidor que cadastra usuários passa também a aprovar os próprios acessos "para agilizar". *Leitura:* quebra de **segregação de funções**; o controle preventivo perde força.
5. **Muda o tempo.** A gestão revisa os perfis todo mês e acompanha um painel de alertas. *Leitura:* **monitoramento contínuo** (primeira e segunda linhas).
6. **Muda o avaliador.** A auditoria interna testa, por amostra, se os perfis revistos estão corretos e reexecuta o alerta. *Leitura:* **avaliação independente** (terceira linha), com testes de controle; se o controle falhar, ela amplia os testes substantivos e comunica a deficiência por escrito.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo (status conferido ou validado), do corpus de referência da preparação; enunciados não reproduzidos.

**Tipos de controle**

- **Detectivo × preventivo.** Transportadora Brasileira Gasoduto Bolívia-Brasil (TBG) 2023, caderno 888_TBG_001_01, item 64: comparar o realizado com o orçado foi apresentado como controle preventivo; é detectivo. No mesmo caderno, item 65 (manuais de procedimentos contribuem para a gestão preventiva) e item 66 (proteção física dos bens e detecção de riscos).
- **Segregação de funções.** TBG 2023, 888_TBG_001_01, itens 67 (segregação melhora a efetividade dos controles) e 68 (quem autoriza vendas a crédito não deve controlar recebimentos); Conselho Nacional do Ministério Público (CNMP) 2023, 814_CNMP_007_01, item 87 (alterar comissões e tabelas por iniciativa própria viola a segregação).
- **Concomitante.** Tribunal de Contas da União (TCU) 2025, 108_TCUTEFC_001_01, item 106 (controle concomitante corrige o rumo durante a execução e limita danos); Tribunal de Contas do Estado do Rio Grande do Norte (TCE-RN) 2026, 165_TCERN_006_01, item 87 (preventivo sobre insumos antes da operação × concomitante sobre atividades em curso).
- **Nenhum controle é definitivo.** CNMP 2023, 814_CNMP_007_01, item 96: as respostas combinam controles preventivos e detectivos. Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, 040_FUNPRESPEXE_002_01, item 109: controle automatizado não elimina o risco por inteiro.
- **Custo-benefício.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 95: caso numérico em que o custo do controle superava o benefício esperado.
- **Atividades de controle permeiam a organização.** CNMP 2023, 814_CNMP_007_01, item 86 (não ficam restritas a uma unidade); TBG 2023, 888_TBG_001_01, item 62 (asseguram a execução das respostas aos riscos).
- **Quem implementa.** Secretaria de Estado de Controle e Transparência do Espírito Santo (SECONT-ES) 2022, 690_SECONT_ES_CG1_01, item 30: o auditor interno não implementa controles preventivos, detectivos ou corretivos; SECONT-ES 2022, 690_SECONT_ES_001_01, item 82: procedimentos estabelecidos pelos gestores para assegurar objetivos definem controle interno, não auditoria interna.
- **Segurança da informação.** TCE-RN 2026, 165_TCERN_012_01, item 84 (identidade, autenticação e controle de acesso como salvaguardas de proteção); FUNPRESP-EXE 2025, 040_FUNPRESPEXE_009_01, item 77 (catálogos de controles se adaptam ao contexto).

**Componentes e limitações do controle interno**

- FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, itens 93 (ambiente de controle não se limita a ética, competência e estilo de gestão), 94 (segurança razoável sobre operações, relatórios e conformidade) e 97 (monitoramento avalia a qualidade do controle diante de objetivos, ambiente, recursos e riscos).
- CNMP 2023, 814_CNMP_007_01, itens 94 (conluio limita a efetividade), 95 (controles reduzem o risco de não alcançar objetivos), 97 (ambiente de controle como cultura de controle) e 92 (o item distorcia a descrição dos componentes e da comunicação de deficiências).
- Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_014_01, itens 118 (componentes incluem avaliação de riscos e atividades de controle) e 120 (responsabilidade primária por prevenir e detectar fraude é da administração, não do auditor).
- Superintendência de Seguros Privados (SUSEP) 2025, 065_SUSEP_003_01, item 121: adotar o COSO de gestão de riscos corporativos não dispensa os controles internos tradicionais.

**Monitoramento**

- **Contínuo, não por ciclos longos.** Agência Nacional de Mineração (ANM) 2024, 038_ANM_025_01, item 72.
- **Contínuo + independente.** CNMP 2023, 814_CNMP_007_01, item 93 (avaliações independentes complementam as contínuas).
- **Terceira linha.** Superior Tribunal Militar (STM) 2025, 072_STM_001_01, item 71 (avaliação independente da auditoria interna é a terceira linha); ANM 2024, 038_ANM_023_01, item 84 (auditoria interna não executa a atividade-fim); Ministério do Planejamento e Orçamento (MPO) 2024, 958_MPO_ANALISTA_007_01, item 58 (na Lei nº 14.133/2021, assessoria jurídica e controle interno do órgão são segunda linha).
- **Consultoria sem assumir a gestão.** SECONT-ES 2022, 690_SECONT_ES_CG1_01, item 28.
- **Comunicar e documentar deficiências.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_002_01, item 98 (comunicação por escrito); SUSEP 2025, 065_SUSEP_003_01, item 83 (avaliação de controles ineficazes também é documentada).
- **Testes.** TCE-RN 2026, 165_TCERN_006_01, item 114 (controles ineficazes levam a ampliar testes substantivos); TBG 2023, 888_TBG_001_01, itens 54 (teste de controle não se faz só por observação e confirmação) e 57 (verificar a adequação dos controles é objetivo do teste de controle).
- **Revisão periódica e capacitação.** FUNPRESP-EXE 2025, 040_FUNPRESPEXE_009_01, item 80 (política de segurança exige revisão periódica); TCE-AC 2024, 993_TCE_AC_008_01, item 99 (treinamento sobre riscos e mitigação); TBG 2023, 888_TBG_001_01, item 74 (canal de denúncias com proteção contra retaliação).
- **Múltipla escolha (formato de alternativas, separado do Certo/Errado):** Serviço Brasileiro de Apoio às Micro e Pequenas Empresas (SEBRAE) 2025, 053_SEBRAE_PSE_001_02, itens 16 (objetivo principal dos controles internos), 20 (técnica que verifica se o controle opera como desenhado), 21 (conduta diante de deficiência significativa), 26 (exemplo de controle interno), 31 (cinco componentes) e 38 (avaliações independentes no monitoramento).

**Mecanismos de erro recorrentes:** classificar pelo nome da ferramenta e não pela função; chamar de preventivo o que só compara depois; atribuir ao auditor a implantação de controles; dizer que um controle elimina o risco; tratar o monitoramento como revisão a cada poucos anos; supor que avaliações independentes substituem as contínuas; aceitar comunicação apenas verbal de deficiência significativa.

## Questões inéditas para aprendizagem (autorais, Certo ou Errado)

**Não são questões de prova.**

**1.** Em órgão que mantém base de denúncias com dados pessoais, o alerta automático gerado quando um usuário consulta número anormal de registros em curto intervalo é exemplo de controle preventivo, pois impede o acesso indevido.

**Gabarito: Errado.** O alerta dispara quando o acesso já está ocorrendo: identifica o evento, função detectiva. Preventivo seria, por exemplo, limitar por perfil o que cada usuário pode consultar.

**2.** A segregação de funções reduz o risco de fraude porque passa a exigir a participação de mais de uma pessoa para que o desvio ocorra, mas não elimina o risco de conluio.

**Gabarito: Certo.** Conluio é limitação inerente do controle interno.

**3.** Constatada pela auditoria interna a ineficácia de um controle de concessão de acessos, cabe à própria auditoria implantar o controle corretivo, para preservar a confiabilidade do sistema.

**Gabarito: Errado.** Implantar e operar controles é responsabilidade da gestão; a auditoria avalia e comunica (Decreto nº 9.203/2017, art. 18). Se implantasse, perderia independência.

**4.** De acordo com a LGPD, o programa de governança em privacidade deve ser atualizado com base em monitoramento contínuo e em avaliações periódicas, o que indica que as duas formas de verificação são complementares.

**Gabarito: Certo.** Art. 50, § 2º, I, *h*.

## Tensões e pegadinhas

- "Controle detectivo é inútil, porque o evento já ocorreu": **errado**; sem detecção não há correção, e a detecção rápida limita o dano.
- "Controle corretivo é o mesmo que punição do responsável": **errado**; corretivo restaura a situação e remove a causa; responsabilização é outra resposta.
- "O controle interno é atribuição exclusiva da unidade de controle interno": **errado**; é da gestão em todos os níveis, com apoio da segunda linha e avaliação da terceira.
- "Monitoramento e auditoria são a mesma coisa": **errado**; monitoramento contínuo é da gestão; auditoria é avaliação independente.
- "Se o controle está bem documentado, ele funciona": **errado**; desenho não prova operação.

## Relações com outros temas

- [[3 - Materias/Governanca Riscos e Integridade/03 - maturidade controles e incentivos|Maturidade, controles e incentivos]]: controles e comportamento.
- [[3 - Materias/Auditoria Governamental/modelo-das-tres-linhas-e-controle|Modelo das três linhas e sistema de controle]]: papéis das linhas.
- [[3 - Materias/Governanca Riscos e Integridade/09 - indicadores de risco conformidade e efetividade|Indicadores de risco, de conformidade e de efetividade]]: como o monitoramento mede.
- [[3 - Materias/Governanca Riscos e Integridade/10 - respostas ao risco e planos de tratamento|Respostas ao risco e planos de tratamento]]: controles como forma de tratar o risco.

## Heurísticas

- **Antes = preventivo; durante ou depois, para descobrir = detectivo; depois, para consertar = corretivo.**
- **Prévio sobre insumos; concomitante sobre a atividade em curso; posterior sobre resultados.**
- **Gestão faz e monitora; auditoria avalia.**
- **Contínuo + independente, nunca um no lugar do outro.**
- **Controle ineficaz: documenta, comunica por escrito, corrige; o auditor amplia os testes substantivos.**

## Fontes

- [Decreto nº 9.203/2017](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2017/Decreto/D9203.htm): arts. 5º, III; 17, III e IV; 18; 19, IV.
- [Lei nº 14.133/2021](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14133.htm): art. 169, caput, I a III.
- [Lei nº 13.709/2018 (LGPD)](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 46, caput e § 2º; 48, § 1º, VI; 50, § 2º, I, *g* e *h*.
- [Resolução CD/ANPD nº 1/2021](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/resolucao-cd-anpd-no1-2021): Anexo, art. 15, § 1º.
- COSO 2013, IN Conjunta MP/CGU nº 1/2016 e normas do Instituto dos Auditores Internos (The Institute of Internal Auditors, IIA): referenciais descritos conforme a doutrina, sem citação literal; textos não conferidos nesta rodada.
- [COSO, *Internal Control — Integrated Framework*, Executive Summary (2013)](https://www.coso.org/_files/ugd/3059fc_1df7d5dd38074006bce8fdf621a942cf.pdf): cinco componentes e dezessete princípios, conferidos em 24/12/2026.
- [COSO, *Enterprise Risk Management — Integrating with Strategy and Performance*, sumário executivo (2017)](https://www.coso.org/_files/ugd/3059fc_61ea5985b03c4293960642fdce408eaa.pdf) e [*Enterprise Risk Management — Integrated Framework*, sumário executivo (2004)](https://www.coso.org/_files/ugd/3059fc_ae81f45d98474c9188045cbacbd510bf.pdf): relação com o controle interno, componentes e princípios.
- [CIS, grupos de implementação](https://www.cisecurity.org/controls/implementation-groups): IG1 a IG3.
- ABNT NBR ISO/IEC 27002: revisão das políticas de segurança, descrita conforme a doutrina, sem citação literal.

- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo conferido.
