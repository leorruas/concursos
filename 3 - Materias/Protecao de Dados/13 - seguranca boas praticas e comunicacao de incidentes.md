---
articleId: art-cb59e45789b0b471
articleAliases: ["3 - Materias/Protecao de Dados/13 - seguranca boas praticas e comunicacao de incidentes.md"]
title: "Segurança, boas práticas e comunicação de incidentes (Resolução CD/ANPD nº 15/2024)"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
---

# Segurança, boas práticas e comunicação de incidentes (Resolução CD/ANPD nº 15/2024)

Numa sexta-feira à noite, a equipe de tecnologia de uma rede de clínicas descobre que uma credencial vazada permitiu o download de uma planilha com nome, CPF e resultado de exames de 40 mil pacientes. Na segunda-feira, a diretoria pergunta: **precisamos avisar alguém? Quem avisa, em quanto tempo, com que conteúdo, e o que acontece se a empresa ficar calada?** A resposta está em duas camadas. A **Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018)** fixa o dever de segurança (arts. 46 a 49), o estímulo às boas práticas e à governança (arts. 50 e 51) e o dever de comunicar incidentes relevantes (art. 48). O **Regulamento de Comunicação de Incidente de Segurança**, aprovado pela **Resolução do Conselho Diretor da Agência Nacional de Proteção de Dados (Resolução CD/ANPD) nº 15/2024**, detalha o que é risco ou dano relevante, os prazos, o conteúdo e o registro.

**O que o edital cobra (concurso de 2026/27 da Agência Nacional de Proteção de Dados (ANPD), Cargo 3, Proteção de Dados, item 2.9):** segurança, boas práticas e comunicação de incidentes de segurança. Isso inclui: o dever de segurança e a segurança desde a concepção; o programa de governança em privacidade; quem comunica o incidente, quando a comunicação é obrigatória, prazos e conteúdo à ANPD e aos titulares; o registro de incidentes; e o que a ANPD pode determinar depois. O relatório de impacto à proteção de dados pessoais (RIPD) e os deveres gerais dos agentes estão em [[3 - Materias/Protecao de Dados/06 - lgpd agentes de tratamento responsabilidade e pequeno porte|Agentes de tratamento: deveres, responsabilidade, ressarcimento e pequeno porte]].

## O dever de segurança: arts. 46, 47 e 49 da LGPD

**Quem está sujeito:** os **agentes de tratamento** (controlador e operador) e, no caso do art. 47, **qualquer pessoa que intervenha em uma das fases do tratamento** (um prestador de suporte, um terceirizado de arquivo).

**O que exige:**

- adotar **medidas de segurança, técnicas e administrativas**, aptas a proteger os dados de **acessos não autorizados** e de **situações acidentais ou ilícitas** de destruição, perda, alteração, comunicação ou qualquer tratamento inadequado ou ilícito (art. 46, caput). O texto cobre o ataque (acesso não autorizado) **e** o acidente (perda por falha de backup): um incidente não precisa ter um invasor;
- observar essas medidas **desde a fase de concepção do produto ou do serviço até a sua execução** (art. 46, § 2º), a ideia de **privacidade desde a concepção**;
- garantir a segurança **mesmo após o término** do tratamento (art. 47);
- estruturar os sistemas para atender a requisitos de segurança, padrões de boas práticas e governança e princípios da lei (art. 49).

A ANPD **poderá** dispor sobre **padrões técnicos mínimos** de segurança, considerados a natureza das informações, as características do tratamento e o estado atual da tecnologia, **especialmente no caso de dados sensíveis** (art. 46, § 1º). É uma faculdade regulatória, não uma condição para o dever existir: sem regulamento de padrões, o dever do caput vale do mesmo jeito.

**Por padrão não é por concepção.** Segurança **desde a concepção** (embutida no projeto) e privacidade **por padrão** (a configuração inicial é a mais protetiva, coletando só o necessário) são ideias vizinhas. A LGPD escreve a primeira no art. 46, § 2º; a segunda decorre do princípio da necessidade (art. 6º, III). Uma configuração inicial que coleta mais do que o necessário não se salva por ter boa criptografia.

**Contraexemplo:** uma empresa encerra um contrato e manda o arquivo físico para um galpão sem controle de acesso. Não há mais "tratamento ativo", mas o art. 47 continua exigindo segurança depois do término.

## Boas práticas e governança: arts. 50 e 51

As **regras de boas práticas e de governança** são **facultativas** ("poderão formular"): controladores e operadores, sozinhos ou por associações, podem estabelecer condições de organização, procedimentos (inclusive para reclamações e petições de titulares), normas de segurança, padrões técnicos, ações educativas e mecanismos internos de supervisão e mitigação de riscos (art. 50, caput). Ao fazê-lo, consideram natureza, escopo, finalidade, probabilidade e gravidade dos riscos e benefícios (§ 1º).

O **programa de governança em privacidade** (art. 50, § 2º, I) também é facultativo ("poderá implementar"), mas, **se implementado**, deve, **no mínimo**: demonstrar o comprometimento do controlador; aplicar-se a **todo** o conjunto de dados sob seu controle, independentemente do modo de coleta; ser adaptado à estrutura, escala, volume e sensibilidade; basear-se em **avaliação sistemática de impactos e riscos**; buscar relação de confiança com o titular; estar integrado à governança geral, com supervisão interna e externa; **contar com planos de resposta a incidentes e remediação**; e ser atualizado com base em monitoramento contínuo. O controlador deve **demonstrar a efetividade** do programa quando apropriado, em especial a pedido da ANPD (§ 2º, II). As regras são publicadas e atualizadas e **podem ser reconhecidas e divulgadas** pela ANPD (§ 3º). A ANPD também **estimula padrões técnicos** que facilitem o controle pelos titulares (art. 51).

**Por que importa na sanção:** a adoção de política de boas práticas e governança e de mecanismos internos para minimizar o dano são **critérios** de dosimetria (art. 52, § 1º, VIII e IX), e a regulamentação de sanções prevê atenuante por governança (ver [[3 - Materias/Protecao de Dados/14 - sancoes e dosimetria resolucao cd anpd 4 2023|Sanções administrativas e dosimetria (Resolução CD/ANPD nº 4/2023)]]).

## Incidente de segurança: o que é e quando comunicar

O regulamento traz 19 definições no art. 3º; a de **incidente de segurança** está no inciso XII: "qualquer evento adverso confirmado", relacionado à violação das propriedades de **confidencialidade, integridade, disponibilidade e autenticidade** da segurança **de dados pessoais**. Dois pontos decidem itens: o evento tem de ser **confirmado** (suspeita ainda não é incidente) e tem de atingir **dados pessoais** (sem dado pessoal afetado, a falha é só de segurança da informação). Também não precisa haver vazamento: perder a disponibilidade (dados apagados ou sequestrados) já é incidente.

**Nem todo incidente é comunicado.** A LGPD manda o **controlador** comunicar à ANPD **e** ao titular o incidente **que possa acarretar risco ou dano relevante** aos titulares (art. 48, caput). O regulamento transforma "relevante" em um teste com **dois requisitos cumulativos** (arts. 4º e 5º):

1. o incidente **pode afetar significativamente** interesses e direitos fundamentais dos titulares; **e**
2. envolve **ao menos um** destes critérios (art. 5º, I a VI):
   - dados pessoais **sensíveis**;
   - dados de **crianças, adolescentes ou idosos**;
   - dados **financeiros**;
   - dados de **autenticação** em sistemas, isto é, dados usados como credencial de acesso, como login, token e senha (art. 3º, VI);
   - dados protegidos por **sigilo legal, judicial ou profissional**;
   - dados em **larga escala**.

**O que é afetar significativamente.** O § 1º do art. 5º dá exemplos, sem esgotá-los ("dentre outras situações"): o incidente afeta significativamente quando pode **impedir o exercício de direitos ou a utilização de um serviço**, ou **causar danos materiais ou morais**, como **discriminação**, violação à **integridade física**, ao direito à **imagem e à reputação**, **fraudes financeiras** ou **roubo de identidade**. Os dois requisitos continuam cumulativos: um incidente com dados financeiros (critério do inciso III) que não possa afetar significativamente os titulares, por esses ou por outros efeitos, não precisa ser comunicado (mas é registrado); um incidente que possa causar discriminação, mas não envolva nenhum critério do art. 5º, também não.

A **larga escala** é avaliada pelo número de titulares, volume de dados, duração, frequência e extensão geográfica (art. 5º, § 2º). O § 3º prevê orientações da ANPD para a avaliação.

**Aplicando:** a clínica do início vazou resultados de exames (dado de saúde, sensível) de 40 mil pessoas (possível larga escala), com risco de discriminação e constrangimento. Os dois requisitos estão presentes: comunicação obrigatória. **Mude um fato:** se a planilha contivesse apenas nomes e cargos de 30 funcionários, públicos no portal da empresa, sem nenhum critério do art. 5º, o incidente **não** seria de comunicação obrigatória, mas **continuaria tendo de ser registrado** (ver adiante).

## A comunicação à ANPD

| Elemento | Regra | Fonte |
| --- | --- | --- |
| Quem comunica | o **controlador** (não o operador), por meio do **encarregado** ou de **representante com poderes** para atuar perante a ANPD, com os documentos que comprovem o vínculo ou os poderes | LGPD, art. 48; Res. 15/2024, art. 6º, §§ 5º e 6º |
| Prazo | **3 dias úteis**, salvo prazo previsto em legislação específica | art. 6º, caput |
| Termo inicial | o **conhecimento de que o incidente afetou dados pessoais** | art. 6º, § 1º |
| Conteúdo | conteúdo mínimo em 12 incisos, que ampliam o rol mínimo do art. 48, § 1º, da LGPD | art. 6º, § 2º; LGPD, art. 48, § 1º |
| Complementação | informações que faltarem podem ser complementadas, de forma fundamentada, em até **20 dias úteis** contados da comunicação | art. 6º, § 3º |
| Forma | formulário eletrônico disponibilizado pela ANPD | art. 6º, § 4º |
| Pequeno porte | prazos da comunicação e da complementação **em dobro** | art. 6º, § 8º |
| Sigilo | o controlador pode pedir, fundamentadamente, sigilo de informações protegidas por lei | art. 7º |

O conteúdo mínimo da LGPD (art. 48, § 1º) já exigia: natureza dos dados afetados; informações sobre os titulares; medidas técnicas e de segurança utilizadas, observados os segredos comercial e industrial; riscos; **motivos da demora**, se a comunicação não foi imediata; e medidas adotadas ou a adotar para reverter ou mitigar os efeitos. O regulamento ampliou para doze incisos, acrescentando, entre outros: a **categoria** dos dados; o número de titulares afetados, **discriminando crianças, adolescentes e idosos**; a data do incidente (quando possível) e a **data do conhecimento**; os dados do encarregado ou representante; a identificação do controlador (com declaração de pequeno porte, se for o caso) e do operador; a descrição do incidente e sua **causa principal**, se identificável; e o **total de titulares** cujos dados são tratados nas atividades afetadas (art. 6º, § 2º).

**Termo inicial, a armadilha.** O prazo não corre do incidente em si nem da descoberta de "algum problema técnico": corre de quando o controlador **sabe que dados pessoais foram afetados**. Uma pane identificada na sexta, cuja análise só confirma na terça que havia dados pessoais no servidor, abre o prazo na terça.

## A comunicação aos titulares

O controlador também comunica os **titulares afetados** em **3 dias úteis**, com conteúdo mínimo em sete incisos (natureza e categoria dos dados, medidas de segurança, riscos, motivos da demora, medidas de mitigação, data do conhecimento e contato, com os dados do encarregado), em **linguagem simples**, e **de forma direta e individualizada sempre que possível** (art. 9º, caput e § 1º). Comunicação direta é a feita pelos meios que o controlador já usa com o titular: telefone, e-mail, mensagem eletrônica, carta (§ 2º). Quando a comunicação individual **for inviável** ou os titulares não puderem ser identificados, a alternativa é a **divulgação pública** nos meios disponíveis (sítio, aplicativos, redes sociais), mantida por **no mínimo 3 meses** (§ 3º). Em seguida, o controlador junta ao processo, em até **3 dias úteis** depois de esgotado o prazo, **declaração** de que comunicou os titulares, indicando os meios usados (§ 4º). Incluir na comunicação recomendações para o titular reverter ou mitigar os efeitos pode contar como boa prática (§ 5º). O pequeno porte tem prazo em dobro (§ 6º).

## O registro de incidentes: inclusive os não comunicados

O controlador deve **manter registro do incidente**, **inclusive do que não foi comunicado** à ANPD e aos titulares, por **no mínimo 5 anos** (art. 10, caput), com conteúdo mínimo em oito incisos (§ 1º), entre eles a avaliação do risco e dos possíveis danos e os **motivos da ausência de comunicação**, quando for o caso. Para os entes do **art. 23 da LGPD** (Poder Público), o prazo de guarda do art. 10 não se aplica desde que observadas as regras de guarda permanente da tabela de temporalidade ou do Conselho Nacional de Arquivos (§ 2º).

Esse registro é o que permite à ANPD fiscalizar a **decisão de não comunicar**: se a avaliação de risco foi errada, o registro a expõe.

## O que vem depois: fiscalização e determinações

- A ANPD pode **requisitar informações a qualquer tempo**, inclusive o registro das operações de tratamento e o relatório de impacto (arts. 8º e 16, § 1º).
- O incidente pode ser objeto de **processo de fiscalização** próprio, instaurado **de ofício** ou a partir da comunicação, com auditorias e inspeções a qualquer tempo e **medidas preventivas imediatas**, inclusive com possível multa diária (arts. 11 a 15).
- A ANPD **verifica a gravidade**, pelos critérios do art. 5º, e pode **determinar** ao controlador providências ligadas ao incidente: **ampla divulgação do fato em meios de comunicação** (mídia impressa, radiodifusão ou internet), às custas do controlador quando a comunicação feita por ele não alcançou parcela significativa dos titulares, e **medidas para reverter ou mitigar** os efeitos (LGPD, art. 48, § 2º; Res. 15/2024, art. 19, §§ 1º a 5º). Essa ampla divulgação **não é a sanção de publicização** do art. 52, IV, da LGPD (art. 19, § 6º): as providências do art. 19 não são sanções e equiparam-se a medidas preventivas (art. 22).
- No juízo de gravidade conta a prova de que os dados foram tornados **ininteligíveis** para terceiros (criptografia) (LGPD, art. 48, § 3º). Dados criptografados com chave segura reduzem o risco, mas não apagam o dever de avaliar e registrar.
- O processo de comunicação é **extinto**, entre outros casos, quando não há evidência suficiente do incidente, quando ele não tem potencial de risco ou dano relevante (mesmo assim a ANPD pode determinar medidas de segurança), quando não envolve dados pessoais ou quando as medidas e a comunicação aos titulares já foram feitas (art. 23).
- O descumprimento das obrigações pode levar ao **processo administrativo sancionador** (arts. 17, § 1º, e 21), estudado em [[3 - Materias/Protecao de Dados/09 - fiscalizacao e processo sancionador da anpd|Processo de fiscalização e processo administrativo sancionador (Resolução CD/ANPD nº 1/2021)]].

## Tabela de distinções

| Confusão típica | Como separar |
| --- | --- |
| Operador comunica o incidente | Comunica o **controlador**; o operador informa o controlador e o encarregado operacionaliza o envio |
| Todo incidente é comunicado | Só o que **pode acarretar risco ou dano relevante** (dois requisitos cumulativos); todos são **registrados** |
| Prazo de 72 horas | No Brasil, **3 dias úteis** a partir do conhecimento de que dados pessoais foram afetados |
| Prazo único e definitivo | Comunicação em 3 dias úteis e **complementação em 20 dias úteis** |
| Boas práticas obrigatórias | Facultativas; mas, se o programa existir, tem conteúdo mínimo e pesa na dosimetria |
| Padrões técnicos da ANPD como condição do dever | A ANPD **pode** fixá-los; o dever de segurança existe independentemente |

## Caso progressivo: a rede de clínicas

1. **Sexta-feira:** a equipe vê tráfego anormal. Ainda não sabe se há dados pessoais envolvidos: o prazo não começou.
2. **Sábado:** confirma que a planilha de exames foi baixada. O prazo de **3 dias úteis** começa a correr a partir desse conhecimento.
3. **Avaliação de risco:** dados de saúde (sensíveis), dezenas de milhares de titulares, possível discriminação: **comunicação obrigatória** à ANPD e aos titulares.
4. **Comunicação:** o encarregado envia o formulário pela clínica (controladora), com o documento que comprova seu vínculo. Faltam dados sobre a causa raiz; a clínica complementa em até 20 dias úteis.
5. **Titulares:** e-mail individual a quem tem cadastro; para 2 mil pacientes sem contato, aviso no site e nas recepções por ao menos 3 meses; depois, declaração à ANPD.
6. **Registro:** tudo vai para o registro de incidentes, guardado por 5 anos.
7. **Determinação:** a ANPD considera o caso grave e determina ampla divulgação em meios de comunicação. Se a clínica tivesse ficado calada, haveria base para processo sancionador.
8. **Variação:** se a clínica fosse **agente de pequeno porte** e não estivesse excluída do regime diferenciado (Resolução CD/ANPD nº 2/2022, art. 3º, estudado no artigo sobre agentes), os prazos seriam em dobro.

## Como a Cebraspe pode cobrar

Itens reais da Cebraspe, conferidos com o gabarito definitivo no corpus. Sem reprodução do enunciado e sem lista de julgamentos; a descrição mostra a regra decisiva e a armadilha.

- **Quando comunicar.** [Cebraspe, ANATEL 2025, caderno 074_ANATEL_001_01, item 78](https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/074_ANATEL_001_01.pdf) (prova do curso de formação da Anatel) cobra a obrigatoriedade da comunicação à ANPD quando o incidente envolver dados pessoais e puder acarretar risco ou dano relevante; a armadilha é tratar a comunicação como dever para todo e qualquer incidente ou como mera faculdade.
- **Quem comunica.** [Cebraspe, DPE/RO 2022, caderno 641_DPE_RO_007_01, questão 64 (múltipla escolha)](https://cdn.cebraspe.org.br/concursos/dpe_ro_21_servidor/arquivos/641_DPE_RO_007_01.PDF) pergunta a quem cabe comunicar à ANPD e ao titular o incidente que possa acarretar risco ou dano relevante: o controlador.
- **Gestão de incidentes como processo.** [Cebraspe, TCE/AC 2024, caderno 993_TCE_AC_010_01, item 112](https://cdn.cebraspe.org.br/concursos/tce_ac_24/arquivos/993_TCE_AC_010_01.PDF) cobra a existência de processo formal de gestão de incidentes para quem trata dados pessoais.
- **Programa de governança.** [Cebraspe, TCE/AC 2024, caderno 993_TCE_AC_020_01, item 108](https://cdn.cebraspe.org.br/concursos/tce_ac_24/arquivos/993_TCE_AC_020_01.PDF) cobra o conteúdo mínimo do programa de governança (planos de resposta a incidentes e remediação); [Cebraspe, TCE/AC 2024, caderno 993_TCE_AC_020_01, item 109](https://cdn.cebraspe.org.br/concursos/tce_ac_24/arquivos/993_TCE_AC_020_01.PDF) cobra a estruturação dos sistemas para atender requisitos de segurança, boas práticas e princípios (art. 49).
- **Concepção e padrão.** [Cebraspe, DATAPREV 2023, caderno 893_DATAPREV_020_01, item 95](https://cdn.cebraspe.org.br/concursos/dataprev_23/arquivos/893_DATAPREV_020_01.PDF) cobra a distinção entre proteção ao longo de todo o ciclo (concepção) e proteção automática (padrão), com base no art. 46, § 2º.
- **Relatório de impacto como ferramenta de risco.** [Cebraspe, Polícia Federal 2025, caderno 094_PF_CB1_01, item 50](https://cdn.cebraspe.org.br/concursos/PF_25_ADM/arquivos/094_PF_CB1_01.pdf) e [Cebraspe, UNIVESP 2025, caderno 082_UNIVESP_PSS_008_01, questão 48 (múltipla escolha)](https://cdn.cebraspe.org.br/concursos/UNIVESP_25_PSS/arquivos/082_UNIVESP_PSS_008_01.pdf) cobram a definição legal do relatório de impacto; [Cebraspe, ApexBrasil 2022, caderno 710_APEX_BRASIL_005_01, questão 64 (múltipla escolha)](https://cdn.cebraspe.org.br/concursos/apex_brasil_22_1/arquivos/710_APEX_BRASIL_005_01.PDF) cobra seu conteúdo mínimo; [Cebraspe, Funpresp-Exe 2024, caderno 040_FUNPRESPEXE_002_01, item 118](https://cdn.cebraspe.org.br/concursos/funpresp_24_exe/arquivos/040_FUNPRESPEXE_002_01.PDF) cobra o pedido do relatório pela ANPD em tratamentos de alto risco.
- **Segurança no governo federal.** [Cebraspe, MPO 2024, caderno 958_MPO_ANALISTA_008_01, item 89](https://cdn.cebraspe.org.br/concursos/mpo_24/arquivos/958_MPO_ANALISTA_008_01.PDF) e [Cebraspe, MPO 2024, caderno 958_MPO_ANALISTA_008_01, item 90](https://cdn.cebraspe.org.br/concursos/mpo_24/arquivos/958_MPO_ANALISTA_008_01.PDF) tratam do Programa de Privacidade e Segurança da Informação (PPSI) do Poder Executivo federal: a armadilha do item 89 é a absoluta ("sob nenhuma justificativa"), quando o programa admite justificativa e gradualidade.

## Itens autorais (não são questões de prova)

**Item autoral (não é questão de prova).** Uma operadora de serviços em nuvem detectou acesso indevido a um banco de dados de cliente. Nessa situação, cabe à operadora comunicar o incidente diretamente à ANPD e aos titulares no prazo de três dias úteis.

**Gabarito: Errado.** A comunicação cabe ao **controlador** (LGPD, art. 48; Res. 15/2024, art. 6º). A operadora deve informar o controlador para que ele avalie o risco e comunique.

**Item autoral (não é questão de prova).** Incidente que exponha dados de autenticação de usuários e possa afetar significativamente seus interesses deve ser comunicado à ANPD, ainda que não envolva dados sensíveis.

**Gabarito: Certo.** Dados de autenticação são um dos critérios do art. 5º; somados à afetação significativa (art. 4º), tornam a comunicação obrigatória.

**Item autoral (não é questão de prova).** O controlador que, após avaliar o risco, concluir que o incidente não deve ser comunicado fica dispensado de qualquer registro sobre o evento.

**Gabarito: Errado.** O registro abrange **inclusive** o incidente não comunicado e é mantido por no mínimo cinco anos (Res. 15/2024, art. 10).

**Item autoral (não é questão de prova).** O prazo para comunicar o incidente à ANPD conta-se do momento em que o controlador toma conhecimento de que o incidente afetou dados pessoais, admitida complementação posterior das informações.

**Gabarito: Certo.** Res. 15/2024, art. 6º, §§ 1º e 3º (complementação em até 20 dias úteis).

**Item autoral (não é questão de prova).** A implementação de programa de governança em privacidade é obrigatória para todo controlador, e sua ausência configura, por si só, infração à LGPD.

**Gabarito: Errado.** O art. 50, § 2º, diz que o controlador "poderá" implementar o programa; se o fizer, deve observar o conteúdo mínimo. A governança pesa como critério de dosimetria (art. 52, § 1º, IX), não como obrigação autônoma.

## Relações com outros temas

- [[3 - Materias/Protecao de Dados/06 - lgpd agentes de tratamento responsabilidade e pequeno porte|Agentes de tratamento: deveres, responsabilidade, ressarcimento e pequeno porte]]: controlador, operador, relatório de impacto, responsabilidade por falha de segurança (art. 44) e prazos em dobro do pequeno porte.
- [[3 - Materias/Protecao de Dados/07 - encarregado e resolucao cd anpd 18 2024|Encarregado pelo tratamento de dados pessoais e Resolução CD/ANPD nº 18/2024]]: o encarregado assiste o controlador na comunicação.
- [[3 - Materias/Governanca Riscos e Integridade/04 - processo de gestao de riscos iso 31000|Processo de gestão de riscos: identificação, análise, avaliação, tratamento e monitoramento]]: a avaliação de risco que decide comunicar ou não.
- [[3 - Materias/Protecao de Dados/09 - fiscalizacao e processo sancionador da anpd|Processo de fiscalização e processo administrativo sancionador (Resolução CD/ANPD nº 1/2021)]]: rito depois do incidente.

## Fontes

- [Lei nº 13.709/2018 (LGPD), texto compilado](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 6º, III, 44, 46 a 51 e 52, § 1º.
- [Resolução CD/ANPD nº 15/2024, Biblioteca Digital do Ministério da Justiça e Segurança Pública (HTML)](https://bibliotecadigital.mj.gov.br/bitstream/1/12879/2/RES_ANPD_2024_15.html): Resolução, arts. 1º a 3º, e Regulamento, arts. 1º a 24.
- [Resolução CD/ANPD nº 15/2024, DOU de 26/04/2024, Seção 1, nº 81, pp. 114–115 (PDF na Biblioteca Digital do MJSP)](https://bibliotecadigital.mj.gov.br/bitstream/1/12879/1/RES_ANPD_2024_15.pdf): conferência dos arts. 5º, 6º e 9º.

<!-- revisão 23/12/2026 (auditoria de normas 2): Regulamento, arts. 1º a 24, conferido por dispositivo no HTML da Biblioteca Digital do MJSP e arts. 5º, 6º e 9º no PDF do DOU; art. 5º, § 1º (exemplos de afetação significativa), conferido. Redação literal integral não transcrita; citações limitadas a trechos curtos. -->
