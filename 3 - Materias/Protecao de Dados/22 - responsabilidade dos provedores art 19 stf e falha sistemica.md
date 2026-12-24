---
articleId: art-7e21633fbf350e23
articleAliases: ["3 - Materias/Protecao de Dados/22 - responsabilidade dos provedores art 19 stf e falha sistemica.md"]
title: "Responsabilidade dos provedores por conteúdo de terceiros: art. 19, STF e Decreto nº 12.975/2026"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-24
---

# Responsabilidade dos provedores por conteúdo de terceiros: art. 19, Supremo Tribunal Federal (STF) e Decreto nº 12.975/2026

Um usuário publica numa rede social um vídeo que incita ataques a uma escola; outro publica um texto chamando um vereador de corrupto; um terceiro paga para impulsionar um anúncio com golpe financeiro. **Em qual desses casos a plataforma responde se não retirar o conteúdo? Precisa haver ordem judicial? Basta uma notificação? E se o problema for um único post que escapou da moderação?** Por anos, a resposta brasileira foi o **art. 19 do Marco Civil da Internet (Lei nº 12.965/2014)**: em regra, o provedor de aplicações só respondia civilmente se descumprisse **ordem judicial específica**. Esse quadro mudou em duas frentes: o **Supremo Tribunal Federal (STF)** julgou a constitucionalidade do art. 19 nos Temas 987 e 533 da repercussão geral, e o **Decreto nº 12.975/2026** incluiu no Decreto nº 8.771/2016 um capítulo sobre a **responsabilidade dos provedores de aplicações**, com **dever de cuidado**, **falha sistêmica** e **indisponibilização mediante notificação**.

**O que o edital cobra (concurso de 2026/27 da Agência Nacional de Proteção de Dados (ANPD), Cargo 3, Proteção de Dados, item 4 e subitem 4.2):** Marco Civil da Internet e Decretos nº 12.975/2026 e 12.976/2026; regime de responsabilidade dos provedores de aplicação por conteúdo gerado por terceiros e interpretação do STF. A base do Marco Civil (princípios, neutralidade, direitos, guarda de registros e a leitura detalhada dos Temas 987 e 533) está em [[3 - Materias/Informatica/01 - marco civil da internet|Marco Civil da Internet]]. Os deveres de transparência e riscos sistêmicos estão em [[3 - Materias/Protecao de Dados/23 - deveres dos provedores transparencia denuncia e riscos sistemicos|Deveres dos provedores: transparência, canais de denúncia e riscos sistêmicos]].

## Provedor de conexão e provedor de aplicações

- **Provedor de conexão** habilita o terminal a enviar e receber pacotes (a operadora de banda larga). **Não é responsabilizado civilmente** por danos de conteúdo gerado por terceiros (Marco Civil, art. 18). É uma regra **sem exceção** no texto da lei.
- **Provedor de aplicações** oferece funcionalidades acessíveis por terminal conectado (rede social, buscador, plataforma de vídeos). É sobre ele que recai o regime do art. 19 e do decreto.

### Guarda de registros: o que cada provedor pode e deve guardar

A diferença entre os dois provedores vale também para a **guarda de registros**, e a banca costuma cruzar esse regime com o da responsabilidade civil:

| Provedor | Pode ou deve guardar | Prazo | Proibição | Dispositivo |
| --- | --- | --- | --- | --- |
| **De conexão** (o administrador do sistema autônomo) | **Deve** manter os **registros de conexão** (data e hora de início e término da conexão, duração e endereço IP), sob sigilo, em ambiente controlado e de segurança | **1 ano** | **É vedado guardar os registros de acesso a aplicações de internet**, seja a conexão onerosa ou gratuita | Marco Civil, arts. 13 e 14 |
| **De aplicações** (pessoa jurídica que exerce a atividade de forma organizada, profissional e com fins econômicos) | **Deve** manter os **registros de acesso a aplicações** (data e hora de uso de uma aplicação a partir de um endereço IP), sob sigilo | **6 meses** | | Marco Civil, art. 15 |

**Por que a vedação do art. 14:** quem fornece a conexão enxerga o tráfego de todos os usuários; se pudesse guardar quais aplicações cada um acessa, formaria um histórico completo de navegação. A lei separa os papéis: o provedor de conexão guarda **quando** o usuário esteve conectado; o de aplicações guarda **quando** o usuário usou **aquela** aplicação.

**Regra combinada que decide itens sobre o provedor de conexão:** ele **não pode** guardar registros de acesso a aplicações (art. 14) e **não responde** civilmente por danos decorrentes de conteúdo gerado por terceiros (art. 18). Item que atribui ao provedor de conexão o dever de guardar registros de acesso a aplicações, ou a responsabilidade pelo conteúdo de terceiros, aplica a ele regras do provedor de aplicações.

**Como a Cebraspe pode cobrar.** Agência Nacional de Transportes Terrestres (ANTT) 2024, caderno 951_ANTT_002_01, item 92 (regime de guarda de registros e de responsabilidade do provedor de conexão).

## O texto do art. 19 do Marco Civil

**Regra:** "com o intuito de assegurar a liberdade de expressão e impedir a censura", o provedor de aplicações **somente** poderá ser responsabilizado **civilmente** por danos de conteúdo de terceiros se, **após ordem judicial específica**, **não tomar as providências** para, no âmbito e nos limites técnicos do serviço e no prazo assinalado, tornar o conteúdo indisponível, **ressalvadas as disposições legais em contrário** (caput).

- A ordem deve conter, **sob pena de nulidade**, **identificação clara e específica** do conteúdo, que permita sua **localização inequívoca** (§ 1º).
- **Direitos autorais** dependem de previsão legal específica (§ 2º).
- Causas sobre honra, reputação ou direitos da personalidade podem ir aos **juizados especiais**, com tutela antecipada (§§ 3º e 4º).
- Sempre que possível, o provedor comunica ao usuário que publicou os motivos da indisponibilização (art. 20).

**A exceção da própria lei (art. 21):** conteúdo com **nudez ou atos sexuais de caráter privado**, divulgado sem autorização: o provedor responde **subsidiariamente** se, **após notificação do participante** ou de seu representante (**sem ordem judicial**), não indisponibilizar o material de forma diligente. A notificação deve identificar especificamente o material e permitir verificar a legitimidade de quem pede (parágrafo único).

**O Marco Civil não impõe monitoramento prévio:** a lei não cria dever geral de filtrar previamente o que os usuários publicam; os deveres do decreto, como se verá, também se medem por diligência e sistema, não por controle total.

## A interpretação do STF (Temas 987 e 533)

O STF julgou a constitucionalidade do art. 19 em dois recursos extraordinários com repercussão geral: o **Tema 987** (recurso extraordinário (RE) 1.037.396, relator Min. Dias Toffoli) e o Tema 533. A tese do Tema 987 declara o art. 19 **parcialmente inconstitucional** e organiza o regime em blocos. Há **duas redações** a não confundir: a **tese de 2025**, fixada no julgamento de mérito, e a **tese ajustada de 2026**, fixada depois dos embargos de declaração (seção seguinte). A tabela resume, por item, a **tese de 2025**, na redação que a página oficial do tema exibia em 24/12/2026 (a numeração dos itens é a de 2025):

| Item da tese | Regra | Consequência prática |
| --- | --- | --- |
| 1 | o art. 19 é **parcialmente inconstitucional**: a regra geral da ordem judicial não protege o suficiente direitos fundamentais e a democracia (omissão parcial) | a ordem judicial deixa de ser exigência universal |
| 2 | **até nova lei**, o art. 19 se interpreta de modo que os provedores de aplicações ficam sujeitos à responsabilização civil, ressalvadas a legislação eleitoral e os atos do Tribunal Superior Eleitoral (TSE) | o regime é provisório e convida o legislador |
| 3 | em casos de **crime ou ato ilícito**, o provedor responde **nos termos do art. 21** (notificação, sem ordem judicial), sem prejuízo do dever de remoção; o mesmo vale para **contas denunciadas como inautênticas** | a notificação extrajudicial passa a bastar |
| 3.1 | nos **crimes contra a honra**, aplica-se o **art. 19** (ordem judicial), sem prejuízo de remoção por notificação extrajudicial | é a principal exceção que mantém a ordem judicial; em 2026, passou a ser o item 3.2 e a abranger também os **ilícitos civis** contra a honra |
| 3.2 | **replicações** de fato ofensivo já reconhecido por decisão judicial devem ser removidas por todos os provedores de redes sociais a partir de notificação judicial ou extrajudicial, **sem nova decisão** | em 2026, item 3.3 |
| 4 | **presunção de responsabilidade** por conteúdo ilícito em **anúncios e impulsionamentos pagos** e em **rede artificial de distribuição** (robôs), **independentemente de notificação**; o provedor se exime provando que agiu com diligência e em tempo razoável | inverte o ônus para conteúdo pago ou automatizado |
| 5 a 5.5 | **dever de cuidado**: o provedor responde se não indisponibilizar **imediatamente** conteúdos de um **rol taxativo** de crimes graves (atos antidemocráticos, terrorismo, induzimento a suicídio ou automutilação, discriminação, crimes contra a mulher, crimes sexuais contra vulneráveis e graves contra crianças e adolescentes, tráfico de pessoas); a responsabilidade é por **falha sistêmica**, isto é, deixar de adotar medidas adequadas de prevenção ou remoção conforme o estado da técnica; conteúdo **isolado** não basta e segue o art. 21; o autor do conteúdo removido pode pedir judicialmente o restabelecimento, sem indenização a cargo do provedor | é a base que o Decreto nº 12.975/2026 detalha |
| 6 | o **art. 19** continua a valer para **e-mail**, **reuniões fechadas por vídeo ou voz** e **mensageria instantânea**, exclusivamente quanto às **comunicações interpessoais** | comunicação privada segue protegida pela ordem judicial; em 2026, a regra aparece no item 3.4, que acrescenta as aplicações sem interferência no fluxo informacional |
| 7 | **marketplaces** respondem pelo **Código de Defesa do Consumidor** | |
| 8 a 11 | deveres adicionais: **autorregulação** com sistema de notificações, devido processo e **relatórios anuais de transparência**; canais de atendimento para usuários e não usuários; regras publicadas e revisadas; **sede e representante** no Brasil, pessoa jurídica com poderes para responder, informar, cumprir ordens e pagar multas | |
| 12 | **não há responsabilidade objetiva** | responde quem falha no dever, não quem apenas hospeda |
| 13 | apelo ao **Congresso Nacional** por nova legislação | |
| 14 | **modulação**: a decisão só se aplica **prospectivamente**, ressalvadas as decisões transitadas em julgado | não retroage para fatos já decididos |

### O ajuste da tese em 2026 (embargos de declaração)

**Andamento oficial do RE 1.037.396:** em **11/06/2026**, os embargos de declaração do **Facebook** foram **conhecidos e parcialmente providos**, e os esclarecimentos passaram a **integrar o acórdão**; em **17/06/2026**, foi fixada a **tese ajustada**; as atas foram publicadas no Diário da Justiça eletrônico (DJE) de **18 e 19/06/2026**. A lista de andamentos registra ainda, com data de 17/06/2026, os demais embargos (oito não conhecidos) e o trânsito em julgado.

Pontos da **tese ajustada de 2026** conferidos na indexação da decisão:

| Item (2026) | Regra | O que mudou em relação a 2025 |
| --- | --- | --- |
| (tese) | o art. 19 do Marco Civil **permanece parcialmente inconstitucional** | nada: o núcleo do julgamento de 2025 se mantém |
| 3.2 | aplica-se o **art. 19** (ordem judicial) aos **crimes e ilícitos civis contra a honra**, **sem impedir** a remoção por **notificação extrajudicial** | em 2025 (item 3.1), o texto falava só em **crime** contra a honra |
| 3.3 | **replicações idênticas** de fato ofensivo **já reconhecido judicialmente** dispensam **novas decisões** judiciais, bastando a **notificação** | em 2025, a mesma ideia estava no item 3.2 |
| 3.4 | o **art. 19** vale para **e-mail interpessoal**, **reuniões fechadas de voz ou vídeo**, **mensageria interpessoal privada** e **aplicações sem interferência no fluxo informacional** | em 2025 (item 6), a lista tinha só os três primeiros serviços |

**Exemplo:** perfil falso denunciado como inautêntico que segue publicando golpes: responde o provedor que, notificado, não remove (item 3 da tese de 2025). **Contraexemplo:** ofensa à honra de uma pessoa determinada, seja crime, seja ilícito civil: continua valendo a ordem judicial do art. 19 (item 3.2 da tese ajustada de 2026), embora o provedor possa remover por notificação. **Convergência com o decreto:** a redação de 2026 coincide com a do Decreto nº 8.771/2016, art. 16-J, I ("crimes e atos ilícitos contra a honra"), estudado adiante.

**Para não confundir:** item que cite "item 3.1" sobre a honra usa a numeração de **2025**; o ajuste de **2026** renumerou a regra (3.2) e a ampliou aos ilícitos civis. Sem o enunciado indicar a versão, decida pelo conteúdo, que hoje é o da tese ajustada.

<!-- fonte conferida: tese de 2025 do Tema 987 copiada da página oficial do tema no portal do STF (verAndamentoProcesso, incidente 5160549) em 24/12/2026, com a lista de andamentos; texto guardado em fontes/stf-temas-483-e-987-F1.txt. Ajuste de 2026 conferido em 24/12/2026 pelo Léo no andamento oficial do RE 1037396 (ED-nonos, 17/06/2026) e na indexação da decisão: embargos do Facebook conhecidos e parcialmente providos em 11/06/2026, tese ajustada em 17/06/2026, atas de 18 e 19/06/2026, art. 19 parcialmente inconstitucional e itens 3.2, 3.3 e 3.4. -->
<!-- pendente-fonte: a íntegra da tese ajustada de 2026 (arquivo RTF ou ata) não foi lida. Ficam pendentes a redação literal e a numeração dos demais itens de 2026 (o que corresponde hoje aos itens 3, 3.1, 4, 5 a 5.5, 6 e 7 a 14 de 2025), inclusive se o item das contas inautênticas, o rol do dever de cuidado e a modulação mudaram; e o Tema 533 não foi consultado. Não afirmar alteração desses itens nem detalhar o Tema 533 até conferir. -->

**Para a prova:** distinga sempre (1) a **literalidade** do art. 19 (ordem judicial como regra, com a exceção do art. 21) e (2) o **regime vigente** após o STF e o decreto. Um item que pergunte "segundo o Marco Civil" pode querer o texto; um que pergunte "segundo o entendimento do STF" ou "segundo a regulamentação vigente" quer o regime atual.

## O regime do Decreto nº 12.975/2026

O decreto, de 20 de maio de 2026 (publicado em 21 de maio e em vigor **60 dias** após a publicação), incluiu no Decreto nº 8.771/2016 o **Capítulo III-A**, "Da responsabilidade dos provedores de aplicações de internet". A ANPD regula, fiscaliza e apura infrações relativas a esses deveres (art. 19-A, estudado em [[3 - Materias/Protecao de Dados/24 - anpd no marco civil e protecao de mulheres no ambiente digital|Competências da ANPD no Marco Civil e proteção de mulheres (Decretos nº 12.975 e 12.976/2026)]]).

### 1. Dever de cuidado e falha sistêmica (art. 16-B)

**Quem:** provedores de aplicações que fazem **intermediação de conteúdo gerado por terceiro**.

**Quando respondem:** em caso de **falha sistêmica** na **indisponibilização imediata** de conteúdo que caracterize:

1. **terrorismo** ou atos preparatórios (Lei nº 13.260/2016);
2. **induzimento, instigação ou auxílio a suicídio ou automutilação** (Código Penal, art. 122);
3. **incitação à discriminação** por raça, cor, etnia, religião, procedência nacional, sexualidade ou identidade de gênero, inclusive condutas homofóbicas e transfóbicas (Lei nº 7.716/1989);
4. **crimes contra a mulher** em razão da condição do sexo feminino, inclusive ódio ou aversão a mulheres;
5. **crimes sexuais contra vulneráveis**, exploração sexual e crimes graves contra crianças e adolescentes;
6. **tráfico de pessoas**;
7. condutas contra o **Estado Democrático de Direito** tipificadas no Código Penal (incitação a animosidade das Forças Armadas contra os Poderes e crimes dos arts. 359-L a 359-R).

**O que é falha sistêmica (§ 1º):** o provedor que **não comprovar** medidas adequadas de prevenção ou remoção que (I) forneçam, **conforme o estado da técnica**, os **níveis mais elevados de segurança** para o tipo de serviço e (II) **inibam a circulação massiva** desses conteúdos. **Ônus:** é do provedor comprovar; por isso deve disponibilizar às autoridades as informações que permitam verificar as medidas (§ 4º).

**Limites:** a avaliação é feita pela autoridade **a partir de mecanismos de supervisão e análise periódica** (§ 2º); a **existência isolada** de conteúdo ilícito **não caracteriza, por si só**, falha sistêmica (§ 3º), caso em que se aplica o regime de notificação do art. 16-G. Para crimes contra crianças, aplica-se no que couber o Estatuto Digital da Criança e do Adolescente (§ 5º).

**Riscos sistêmicos:** além do dever de cuidado, o provedor deve **monitorar, identificar, avaliar e gerir** de forma diligente os riscos sistêmicos criados ou potencializados por suas atividades ou pela circulação desses conteúdos (art. 16-C).

### 2. Indisponibilização mediante notificação (arts. 16-D a 16-I)

**Regra (art. 16-G):** sem prejuízo do dever de cuidado, o provedor deve **indisponibilizar**, em resposta a **notificações**, o conteúdo de terceiros que **configure crime** conforme a legislação nacional, **excetuados os crimes contra a honra**.

- **Notificação válida** (art. 16-D): pelo canal de denúncia do provedor, com, **sob pena de nulidade**, elementos que identifiquem a possível conduta, identificação **específica** do conteúdo e **identificação do notificante** (e fundamento da legitimidade, se couber). A autoridade pode regulamentar forma, prazos, legitimados e contestação.
- **Devido processo** (art. 16-E): confirmar o recebimento; avaliar; comunicar a remoção (ao notificante e ao autor, com fundamento e meios de contestação) ou a manutenção (ao notificante, com fundamento e contestação); comunicar a reconsideração.
- **Dúvida razoável** (art. 16-G, § 1º): o provedor pode **manter** o conteúdo se, após análise **diligente e fundamentada**, houver dúvida razoável sobre o caráter criminoso, ponderada a **gravidade** do crime, e comunica as razões ao notificante.
- **Liberdade de expressão** (§ 2º): consideram-se o **contexto**, a **liberdade religiosa e de crença** e a finalidade **informativa, educativa, de crítica, sátira e paródia**.
- **Abuso das notificações** (art. 16-F): o provedor deve coibir o uso ilícito ou abusivo das notificações, em especial contra a liberdade de expressão.
- **Comunicação ao Poder Público** (art. 16-H): identificado conteúdo criminoso, o provedor encaminha conteúdo e informações de autoria e materialidade.
- **Como a autoridade avalia** (art. 16-I): na apuração da **responsabilidade administrativa** pelo art. 16-G, avalia a atuação **diligente, proporcional e célere** no tratamento das notificações, **vedada a responsabilização** fundada **exclusivamente** na manutenção ou remoção **isolada** de um conteúdo; e é **vedado à autoridade** notificar provedores para moderar conteúdos **de forma isolada** (parágrafo único).

### 3. Onde a ordem judicial continua exigida (art. 16-J)

A responsabilização do provedor por conteúdo de terceiro **depende de ordem judicial específica**, nos termos do art. 19 do Marco Civil, nas hipóteses de: (I) **crimes e atos ilícitos contra a honra** (calúnia, difamação, injúria); e (II) serviços do art. 16-O (**e-mail**, **mensageria instantânea** em comunicações interpessoais e **videoconferência** em grupo restrito). **Exceção à exceção** (parágrafo único): reconhecido por decisão judicial um fato ofensivo, **réplicas idênticas** devem ser removidas por **todos** os provedores de intermediação **sem novas decisões**, a partir de notificação judicial ou extrajudicial.

### 4. Anúncios, impulsionamentos e redes artificiais (arts. 16-K a 16-N)

- Quem vende anúncio ou impulsionamento adota medidas para **vedar a contratação** de conteúdo criminoso ou ilícito (art. 16-K).
- **Presume-se a responsabilidade** do provedor quando o conteúdo ilícito for veiculado em **anúncios, impulsionamentos pagos** ou por **redes artificiais de distribuição**, **independentemente de notificação**; a presunção cai se o provedor **comprovar** que agiu **diligentemente e em tempo razoável** (art. 16-L).
- Publicidade **enganosa, abusiva ou fraudulenta** (Código de Defesa do Consumidor, art. 37) é indisponibilizada mediante notificação de autoridade do Sistema Nacional de Defesa do Consumidor ou, se ligada a políticas públicas, da **Advocacia-Geral da União**; conteúdo não identificável como publicidade é considerado **publicidade enganosa** (art. 16-N).

## Quadro-síntese: qual regime se aplica?

| Conteúdo | Regime | Ordem judicial? | Fonte |
| --- | --- | --- | --- |
| qualquer conteúdo, para o provedor de **conexão** | não responde civilmente | — | Marco Civil, art. 18 |
| crimes graves do rol (terrorismo, suicídio, discriminação, mulher, crianças, tráfico, Estado Democrático) em circulação massiva | **dever de cuidado**: responde por **falha sistêmica** | não | Decreto nº 8.771/2016, art. 16-B |
| outros crimes, notificados | **indisponibilizar** após notificação válida, salvo dúvida razoável | não | art. 16-G |
| crimes e ilícitos **contra a honra** | responde só após **ordem judicial específica** | **sim** (salvo réplicas) | art. 16-J; Marco Civil, art. 19 |
| e-mail, mensageria privada, videoconferência restrita | ordem judicial | **sim** | arts. 16-J, II, e 16-O |
| nudez íntima sem autorização | responde **subsidiariamente** após notificação | não | Marco Civil, art. 21 |
| conteúdo ilícito em **anúncio pago** ou rede artificial | **responsabilidade presumida**, afastável por diligência | não (nem notificação) | art. 16-L |

## Caso progressivo: os três posts do início

1. **Incitação a ataque a escola:** cai no dever de cuidado (crimes graves contra crianças e terrorismo, conforme o enquadramento). Se a plataforma não tinha medidas no estado da técnica para inibir circulação massiva, há **falha sistêmica**; um único post que escapou, isoladamente, não basta (§ 3º), mas, notificado, deve ser indisponibilizado (art. 16-G).
2. **"Vereador corrupto":** possível crime contra a honra; a responsabilização depende de **ordem judicial específica** (art. 16-J, I). A plataforma pode manter o post enquanto não houver ordem.
3. **Anúncio de golpe impulsionado:** responsabilidade **presumida**, independentemente de notificação; a plataforma afasta a presunção provando diligência e tempo razoável (art. 16-L).
4. **Variação:** se o vídeo sobre a escola circulasse num grupo privado de mensageria, o regime seria o da ordem judicial (arts. 16-J, II, e 16-O), resguardado o sigilo das comunicações.

## Como a Cebraspe pode cobrar

Itens reais da Cebraspe, conferidos com o gabarito definitivo no corpus. Sem reprodução do enunciado e sem lista de julgamentos; a descrição mostra a regra decisiva e a armadilha. Os itens são anteriores ao Decreto nº 12.975/2026: leia-os com o quadro acima.

- **Sem monitoramento prévio.** [Cebraspe, EMBRAPA 2025, caderno 042_EMBRAPA_ANALISTA_035_01, item 99](https://cdn.cebraspe.org.br/concursos/embrapa_24/arquivos/042_EMBRAPA_ANALISTA_035_01.pdf) afirma que o Marco Civil impõe ao provedor de aplicações o dever de filtrar previamente o conteúdo dos usuários; a lei não cria esse dever.
- **Provedor de conexão.** [Cebraspe, ANATEL 2024, caderno 961_ANATEL_003_01, item 61](https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_003_01.PDF) e [Cebraspe, ANTT 2024, caderno 951_ANTT_002_01, item 92](https://cdn.cebraspe.org.br/concursos/antt_23/arquivos/951_ANTT_002_01.PDF) atribuem responsabilidade civil ao provedor de conexão por conteúdo de terceiros (e, no item da ANTT, guarda de registros de acesso a aplicações); o art. 18 afasta a responsabilidade e o art. 14 veda essa guarda.
- **Base do Marco Civil.** [Cebraspe, ANATEL 2024, caderno 961_ANATEL_003_01, item 64](https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_003_01.PDF) restringe ao consentimento a exceção ao não fornecimento de dados a terceiros, omitindo as hipóteses legais; [Cebraspe, Funpresp-Exe 2022, caderno 648_FUNPRESP_EXE_008_01, item 65](https://cdn.cebraspe.org.br/concursos/funpresp_21/arquivos/648_FUNPRESP_EXE_008_01.PDF) cobra a nulidade de pleno direito de cláusulas que violem o sigilo das comunicações; [Cebraspe, CAPES 2024, caderno 947_CAPES_005_01, item 76](https://cdn.cebraspe.org.br/concursos/capes_23/arquivos/947_CAPES_005_01.PDF) cobra que o sigilo alcança fluxo e comunicações armazenadas; [Cebraspe, AGU 2023, caderno 804_AGU_ADVOGADO_001_01, questão 56 (múltipla escolha)](https://cdn.cebraspe.org.br/concursos/agu_22_advogado/arquivos/804_AGU_ADVOGADO_001_01.PDF) e [Cebraspe, INPI 2024, caderno 930_INPI_CC2_01, item 89](https://cdn.cebraspe.org.br/concursos/inpi_23/arquivos/930_INPI_CC2_01.PDF) cobram a neutralidade de rede e sua regulamentação por decreto.

## Itens autorais (não são questões de prova)

**Item autoral (não é questão de prova).** De acordo com o Decreto nº 8.771/2016, com a redação do Decreto nº 12.975/2026, a existência isolada de conteúdo de incitação ao suicídio numa rede social caracteriza, por si só, falha sistêmica do provedor.

**Gabarito: Errado.** A existência isolada não caracteriza, por si só, falha sistêmica (art. 16-B, § 3º); aplica-se o regime de notificação do art. 16-G.

**Item autoral (não é questão de prova).** Para os crimes contra a honra, a responsabilização do provedor de aplicações por conteúdo de terceiro continua a depender de ordem judicial específica, mas réplicas idênticas de fato ofensivo já reconhecido judicialmente devem ser removidas mediante notificação, sem nova decisão.

**Gabarito: Certo.** Art. 16-J, I e parágrafo único.

**Item autoral (não é questão de prova).** Presume-se a responsabilidade do provedor de aplicações por conteúdo ilícito veiculado em impulsionamento pago, independentemente de notificação, presunção que pode ser afastada se o provedor comprovar atuação diligente e em tempo razoável.

**Gabarito: Certo.** Art. 16-L e parágrafo único.

**Item autoral (não é questão de prova).** Na apuração da responsabilidade administrativa do provedor que deixa de indisponibilizar conteúdo criminoso notificado, a autoridade pode responsabilizá-lo com base exclusivamente na manutenção de um único conteúdo objeto de notificação.

**Gabarito: Errado.** É vedada a responsabilização fundada exclusivamente na manutenção ou remoção isolada; avalia-se a atuação diligente, proporcional e célere (art. 16-I).

**Item autoral (não é questão de prova).** Os deveres de cuidado e de indisponibilização mediante notificação aplicam-se às comunicações interpessoais em serviços de mensageria instantânea.

**Gabarito: Errado.** Os deveres dos arts. 16-B a 16-J não se aplicam a e-mail, mensageria instantânea (comunicações interpessoais) e videoconferência em grupo restrito (art. 16-O).

**Item autoral (não é questão de prova).** O provedor de aplicações notificado sobre conteúdo potencialmente criminoso pode mantê-lo disponível se, após análise diligente e fundamentada, concluir haver dúvida razoável sobre seu caráter criminoso, comunicando as razões ao notificante.

**Gabarito: Certo.** Art. 16-G, § 1º.

## Relações com outros temas

- [[3 - Materias/Informatica/01 - marco civil da internet|Marco Civil da Internet]]: base da lei e leitura dos Temas 987 e 533.
- [[3 - Materias/Protecao de Dados/23 - deveres dos provedores transparencia denuncia e riscos sistemicos|Deveres dos provedores: transparência, canais de denúncia e riscos sistêmicos]]: representante legal, canal de denúncia, riscos sistêmicos e relatórios.
- [[3 - Materias/Protecao de Dados/24 - anpd no marco civil e protecao de mulheres no ambiente digital|Competências da ANPD no Marco Civil e proteção de mulheres (Decretos nº 12.975 e 12.976/2026)]]: quem aplica e o regime das mulheres.
- [[3 - Materias/Protecao de Dados/20 - violacoes graves notificacao remocao e transparencia|Violações graves, notificação, remoção e relatórios de transparência]]: retirada sem ordem judicial no ECA Digital.

## Fontes

- [PDF oficial da tese revisada do STF em 17/06/2026](https://noticias-stf-wp-prd.s3.sa-east-1.amazonaws.com/wp-content/uploads/wpallimport/uploads/2026/06/17180658/MCI_tese.pdf) — [cópia de consulta arquivada, 4 páginas](https://github.com/leorruas/concursos/blob/c1fc0bac08e848868947f07e8fa4326067d4cf7f/assets/fontes-normativas/anpd/stf-tema-987-tese-revisada-2026-06-17.pdf). A tese não equivale à íntegra dos votos/acórdãos dos embargos.

- [Lei nº 12.965/2014 (Marco Civil da Internet)](https://planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm): arts. 14, 18 a 21.
- [Lei nº 12.965/2014 (Marco Civil da Internet)](https://planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm), guarda de registros e responsabilidade do provedor de conexão: arts. 5º, VI e VIII; 13; 14; 15; 18.
- [Decreto nº 8.771/2016, texto compilado](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2016/Decreto/D8771.htm): arts. 16-B a 16-O.
- [Decreto nº 12.975/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12975.htm): art. 1º (inclusão do Capítulo III-A) e art. 2º (vigência).
