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

**O que o edital cobra (concurso de 2026/27 da Agência Nacional de Proteção de Dados (ANPD), Cargo 3, Proteção de Dados, item 4 e subitem 4.2):** Marco Civil da Internet e Decretos nº 12.975/2026 e 12.976/2026; regime de responsabilidade dos provedores de aplicação por conteúdo gerado por terceiros e interpretação do STF. A base do Marco Civil (princípios, neutralidade, direitos, guarda de registros e as camadas literalidade × STF) está em [[3 - Materias/Informatica/01 - marco civil da internet|Marco Civil da Internet]]; a leitura item por item da tese ajustada do Tema 987 está neste artigo. Os deveres de transparência e riscos sistêmicos estão em [[3 - Materias/Protecao de Dados/23 - deveres dos provedores transparencia denuncia e riscos sistemicos|Deveres dos provedores: transparência, canais de denúncia e riscos sistêmicos]].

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

O STF julgou a constitucionalidade do art. 19 em dois recursos extraordinários com repercussão geral: o **Tema 987** (recurso extraordinário (RE) 1.037.396, relator Min. Dias Toffoli) e o **Tema 533** (RE 1.057.258, relator Min. Luiz Fux), julgados em conjunto e com a **mesma tese** em 2025. A tese do Tema 987 declara o art. 19 **parcialmente inconstitucional** e organiza o regime em blocos. Há **duas redações** a não confundir:

- a **tese de 2025**, fixada no julgamento de mérito, com ata de julgamento publicada em **5/8/2025** (data indicada no próprio item 13 da tese ajustada);
- a **tese ajustada de 2026**, fixada em **17/06/2026**, depois dos embargos de declaração. É a redação **vigente**, com **14 itens**, e é a que se estuda abaixo.

**Andamento oficial do RE 1.037.396:** o julgamento dos embargos começou em **10/06/2026**. Na sessão extraordinária de **11/06/2026**, o Plenário **não conheceu**, por maioria, dos embargos de IDEC, ABRAJI, InternetLab, Wikimedia e Sleeping Giants e, por unanimidade, dos da Confederação Nacional do Sistema Financeiro (recebidos como simples manifestação), recebeu pedidos de esclarecimento, **prestou de ofício esclarecimentos que passam a integrar o acórdão** e, por unanimidade, **conheceu dos embargos do Facebook e lhes deu parcial provimento**; o julgamento ficou suspenso só quanto à tese. Em **17/06/2026**, "em continuidade de julgamento", foi fixada a **tese ajustada**. A lista de andamentos registra atas de julgamento publicadas no Diário da Justiça eletrônico (DJE) em **18/06/2026** (divulgado em 17/06) e em **19/06/2026** (divulgado em 18/06) e certidão de **trânsito em julgado** com data de 17/06/2026.

### A tese ajustada de 2026, item por item

Paráfrase fiel da redação final publicada pelo STF; entre aspas, só os trechos curtos que decidem itens. A última coluna diz onde a regra estava na tese de 2025 e o que mudou.

| Item (2026) | Regra | Na tese de 2025 |
| --- | --- | --- |
| 1 | o art. 19 é **parcialmente inconstitucional**: há **omissão parcial**, porque a regra geral da ordem judicial não protege o suficiente bens constitucionais de alta relevância (direitos fundamentais e democracia) | item 1, mesma redação |
| 2 | **enquanto não houver nova lei**, o art. 19 se interpreta de modo que os provedores de aplicações ficam sujeitos à responsabilização civil, ressalvadas a legislação eleitoral e os atos normativos do Tribunal Superior Eleitoral (TSE) | item 2, mesma redação |
| 3 | em **crime ou ato ilícito** praticado por conteúdo de terceiro, o provedor responde civilmente **"de forma solidária"**, **nos termos do art. 21** do Marco Civil (notificação, sem ordem judicial), sem prejuízo do dever de remoção, **"salvo se demonstrada dúvida razoável quanto à ilicitude, após análise de diligência qualificada"** do provedor | item 3, **sem** "de forma solidária" e **sem** a ressalva da dúvida razoável |
| 3.1 | a mesma regra da **responsabilidade solidária** vale para **contas denunciadas como não autênticas**; ficaram vencidos os Mins. André Mendonça e Nunes Marques quanto à solidariedade e o Min. Flávio Dino quanto à ressalva da dúvida razoável | era a segunda frase do item 3 ("contas denunciadas como inautênticas") |
| 3.2 | nos casos de **crime ou ato ilícito civil contra a honra**, aplica-se o **art. 19** (ordem judicial), sem prejuízo da remoção por **notificação extrajudicial**; vencido, quanto aos requisitos da notificação, o Min. Luiz Fux | item 3.1, que falava só em **crime** contra a honra |
| 3.3 | **sucessivas replicações** do fato ofensivo **já reconhecido por decisão judicial**: **todos os provedores de redes sociais** removem as publicações de **conteúdo idêntico**, **independentemente de novas decisões**, a partir de notificação judicial ou extrajudicial | item 3.2, mesma redação |
| 3.4 | aplica-se o **art. 19** a: (a) **e-mail**, **exclusivamente** quanto às **comunicações interpessoais**, protegidas pelo sigilo (Constituição Federal, art. 5º, X e XII); (b) aplicações cuja **finalidade primordial** seja **reuniões fechadas por vídeo ou voz**; (c) **mensageria instantânea** (ou privada), **exclusivamente** quanto às **comunicações interpessoais** (art. 5º, XII); e (d) **outros provedores** que **não interfiram no fluxo comunicativo e informacional** | item 6 ("Incidência do art. 19"): só (a) a (c), e a cláusula "exclusivamente [...] interpessoais" vinha apenas depois da mensageria; (d) é **nova** |
| 4 | **presunção (relativa) de culpa** do provedor por conteúdo ilícito em (a) **anúncios e impulsionamentos pagos** ou (b) **"mecanismos artificiais de disseminação inorgânica"** de conteúdos ilícitos; a responsabilização pode ocorrer **independentemente de notificação**; o provedor se exclui da responsabilidade se **comprovar** que agiu **diligentemente e em tempo razoável** para indisponibilizar o conteúdo | item 4, que falava em **"presunção de responsabilidade"** e em **"rede artificial de distribuição (chatbot ou robôs)"** |
| 5 | **dever de cuidado**: o provedor responde se não promover a **indisponibilização imediata** de conteúdos de um **rol taxativo** de crimes graves: (a) atos antidemocráticos (Código Penal, arts. 286, parágrafo único, 359-L, 359-M, 359-N, 359-P e 359-R); (b) terrorismo e atos preparatórios (Lei nº 13.260/2016); (c) induzimento, instigação ou auxílio a suicídio ou automutilação (CP, art. 122); (d) incitação à discriminação por raça, cor, etnia, religião, procedência nacional, sexualidade ou identidade de gênero (Lei nº 7.716/1989, arts. 20 a 20-C); (e) crimes contra a mulher em razão da condição do sexo feminino, inclusive conteúdos que propagam ódio às mulheres; (f) crimes sexuais contra vulneráveis, pornografia infantil e crimes graves contra crianças e adolescentes; (g) tráfico de pessoas (CP, art. 149-A) | item 5, mesma redação |
| 5.1 a 5.3 | a responsabilidade do item 5 é por **falha sistêmica**: deixar de adotar **medidas adequadas de prevenção ou remoção** dos conteúdos do rol, violando o dever de atuar de forma responsável, transparente e cautelosa; **adequadas** são as medidas que, **conforme o estado da técnica**, dão os **níveis mais elevados de segurança** para o tipo de atividade | itens 5.1 a 5.3, mesma redação |
| 5.4 | conteúdo ilícito **isolado, atomizado**, não basta, por si só, para a responsabilidade do item 5; nesse caso, incide o regime do **art. 21** | item 5.4, mesma redação |
| 5.5 | nas hipóteses do item 5, quem publicou o conteúdo removido pode pedir **judicialmente o restabelecimento**, demonstrando a ausência de ilicitude; ainda que o conteúdo seja restaurado por ordem judicial, **não haverá indenização a cargo do provedor** | item 5.5, mesma regra |
| 5.6 | na hipótese do item 5, **o provedor ou o responsável pela publicação** pode requerer judicialmente também **tutela provisória** para **impedir a retirada** do conteúdo | **novo** |
| 6 | **marketplaces** respondem civilmente pelo **Código de Defesa do Consumidor** (Lei nº 8.078/1990) | item 7 |
| 7 a 9 | deveres adicionais: **autorregulação** com, necessariamente, sistema de notificações, devido processo e **relatórios anuais de transparência** sobre notificações extrajudiciais, anúncios e impulsionamentos; **canais específicos de atendimento** para **usuários e não usuários**, preferencialmente eletrônicos, acessíveis e divulgados de forma permanente; regras **publicadas e revisadas periodicamente** | itens 8 a 10, mesma redação |
| 10 | **sede e representante no Brasil**, necessariamente **pessoa jurídica** com sede no país, com plenos poderes para responder administrativa e judicialmente, prestar informações às autoridades (moderação, reclamações, transparência, riscos sistêmicos, perfilamento, publicidade e impulsionamento), cumprir ordens judiciais e responder por penalidades e multas | item 11, mesma redação |
| 11 | **"Não haverá responsabilidade objetiva"** na aplicação da tese | item 12 |
| 12 | **apelo ao Congresso Nacional** por legislação que sane as deficiências do regime, **sem prejuízo da atribuição do Poder Executivo** de **regulamentar** a matéria (Constituição, art. 84, IV) e de dispor sobre a **organização da Administração Federal** (art. 84, VI, a), especialmente quanto às funções de **regulação, fiscalização e apuração** das obrigações dos provedores | item 13, **só** o apelo ao Congresso; a ressalva do Executivo é **nova** |
| 13 | **modulação**: efeitos **ex nunc**, a partir da publicação da **ata de julgamento (em 5/8/25)**; ficam **ressalvados da modulação apenas os atos continuados ou permanentes**, aos quais **se aplica** a tese; respeitam-se as **decisões transitadas em julgado** | item 14: "somente se aplicará prospectivamente, ressalvadas decisões transitadas em julgado", **sem** o marco de 5/8/2025 e **sem** a ressalva dos atos continuados ou permanentes |
| 14 | **prazo de 60 dias**, contados da **publicação da ata de julgamento dos embargos de declaração**, para os provedores implementarem as obrigações do **item 5** | **novo** |

**Mapa da renumeração (2025 → 2026):** 3 → 3 e 3.1; 3.1 → 3.2; 3.2 → 3.3; 6 → 3.4; 7 → 6; 8 a 11 → 7 a 10; 12 → 11; 13 → 12; 14 → 13. Sem correspondente em 2025: **5.6** e **14**.

### O que a tese ajustada mudou, nos pontos que mais rendem itens

1. **Item 3: solidariedade e dúvida razoável.** A responsabilidade por crime ou ato ilícito notificado passou a ser expressamente **solidária**, e o provedor tem uma saída: demonstrar **dúvida razoável** sobre a ilicitude **depois de diligência qualificada**. Não basta alegar dúvida; ela precisa resultar de análise diligente. Atenção ao cruzamento: o item fala em responsabilidade **solidária** "nos termos do art. 21", mas o art. 21 da lei, na hipótese de nudez íntima, prevê responsabilidade **subsidiária**. Item que troque uma pela outra precisa ser lido pela fonte que o enunciado indica.
2. **Item 3.1: contas não autênticas.** Ganharam item próprio, com a mesma regra da responsabilidade solidária.
3. **Item 4: presunção relativa de culpa.** O nome mudou de "presunção de responsabilidade" para **presunção (relativa) de culpa**. Isso conversa com o item 11: a responsabilidade continua **subjetiva**; o que se inverte é o **ônus da prova** da culpa, e o provedor a afasta provando diligência e tempo razoável. A hipótese (b) deixou de citar "chatbot ou robôs" e passou a falar em **mecanismos artificiais de disseminação inorgânica**.
4. **Item 5.6: tutela provisória contra a retirada.** No dever de cuidado, tanto o **provedor** quanto o **autor da publicação** podem pedir ao Judiciário tutela provisória para **impedir** a retirada, além do restabelecimento posterior do item 5.5.
5. **Item 11 (antigo 12): nada de responsabilidade objetiva.** A regra é a mesma; só a numeração mudou. Item que diga "responsabilidade objetiva por anúncios pagos" erra duas vezes: o item 4 fala em culpa presumida e o item 11 afasta a responsabilidade objetiva.
6. **Item 13 (antigo 14): modulação com marco e ressalva.** Os efeitos são **ex nunc** desde a publicação da ata de julgamento de **5/8/2025**. Mas a modulação **não protege** os **atos continuados ou permanentes**, aos quais a tese se aplica, e respeita a **coisa julgada**. "Nenhum fato anterior a agosto de 2025 é alcançado" é afirmação absoluta que a ressalva desmente.
7. **Item 14: 60 dias para o dever de cuidado.** O prazo conta da publicação da **ata dos embargos** (não da ata de 2025, nem da publicação do Decreto nº 12.975/2026) e vale **só para as obrigações do item 5** (falha sistêmica no rol de crimes graves), não para os deveres adicionais dos itens 7 a 10.
8. **Item 12 (antigo 13): espaço do Executivo.** A tese passou a ressalvar a competência do Executivo para regulamentar e organizar as funções de **regulação, fiscalização e apuração** das obrigações dos provedores. É o espaço em que se inserem o Decreto nº 12.975/2026 e a atribuição dessas funções à ANPD (art. 19-A do Decreto nº 8.771/2016). A tese, porém, **não nomeia a ANPD**: essa escolha vem do decreto.

**Tese (Judiciário) × decreto (ANPD).** A tese define quando o provedor **responde civilmente** perante a vítima, em ação judicial. O Decreto nº 8.771/2016, com a redação do Decreto nº 12.975/2026, define **deveres** cujo cumprimento a ANPD **fiscaliza** na esfera **administrativa**. As regras se parecem (dúvida razoável, falha sistêmica, conteúdo isolado, presunção nos anúncios, ordem judicial para a honra e para comunicações privadas), mas a consequência é diferente: indenização num caso, sanção administrativa no outro.

**Para não confundir:** item que cite "item 3.1" sobre a honra usa a numeração de **2025**; em **2026**, a honra está no item 3.2 (ampliada aos ilícitos civis) e o item 3.1 trata das contas não autênticas. Sem o enunciado indicar a versão, decida pelo conteúdo, que hoje é o da tese ajustada.

### Aplicações: plataformas e ANPD

- **Anúncio de golpe impulsionado.** No plano civil, presunção relativa de culpa, sem necessidade de notificação; a plataforma se exime provando diligência e tempo razoável (item 4). No plano administrativo, a ANPD verifica os deveres do decreto, que também presume a responsabilidade nesse caso (art. 16-L) e exige medidas para vedar a contratação de anúncio ilícito (art. 16-K).
- **Perfil denunciado como não autêntico que segue aplicando golpes.** Responsabilidade solidária se, notificada, a plataforma não agir (item 3.1).
- **Post notificado como criminoso, mantido após análise.** A plataforma só se livra da responsabilidade civil se demonstrar dúvida razoável depois de diligência qualificada (item 3). No decreto, a dúvida razoável também permite manter o conteúdo, com análise diligente e fundamentada e comunicação ao notificante (art. 16-G, § 1º).
- **Discurso discriminatório em circulação massiva.** Dever de cuidado e falha sistêmica (itens 5 a 5.3), com prazo de implantação do item 14; um post isolado não basta e segue o art. 21 (item 5.4). O autor pode pedir o restabelecimento (item 5.5) ou tutela provisória para impedir a retirada (item 5.6).
- **Ofensa a um vereador.** Crime ou ilícito civil contra a honra: art. 19, com ordem judicial (item 3.2), embora a plataforma possa remover por notificação; réplicas idênticas de ofensa já reconhecida em juízo saem por notificação (item 3.3).
- **Videoconferência fechada, e-mail e mensageria interpessoal.** Art. 19 (item 3.4, a a c). Serviço que **não interfere no fluxo comunicativo e informacional** também fica no art. 19 (item 3.4, d).

**Exemplo:** perfil falso denunciado como inautêntico que segue publicando golpes: responde solidariamente o provedor que, notificado, não remove (item 3.1 da tese ajustada). **Contraexemplo:** ofensa à honra de uma pessoa determinada, seja crime, seja ilícito civil: continua valendo a ordem judicial do art. 19 (item 3.2), embora o provedor possa remover por notificação. **Convergência com o decreto:** a redação de 2026 coincide com a do Decreto nº 8.771/2016, art. 16-J, I ("crimes e atos ilícitos contra a honra"), estudado adiante.

<!-- fonte conferida: tese ajustada do Tema 987 conferida item por item no PDF oficial do STF com a redação final dos 14 itens revisada em 17/06/2026 (MCI_tese.pdf, 4 páginas), enviado pelo Léo em 24/12/2026 e arquivado em assets/fontes-normativas/anpd/stf-tema-987-tese-revisada-2026-06-17.pdf; tese de 2025 copiada da página oficial do tema no portal do STF (verAndamentoProcesso, incidente 5160549) em 24/12/2026, texto em fontes/stf-temas-483-e-987-F1.txt; andamento do RE 1037396 (ED-nonos, 17/06/2026) conferido pelo Léo em 24/12/2026. No PDF, o item 5.5 traz trecho truncado ("previstas o texto as neste item") que não altera a regra. -->

**Tema 533 (RE 1.057.258).** O título do tema é o "dever de empresa hospedeira de sítio na internet fiscalizar o conteúdo publicado e de retirá-lo do ar quando considerado ofensivo, sem intervenção do Judiciário". No julgamento conjunto de 2025, o STF **deu provimento** a esse recurso (afastou a condenação do Google por danos morais, vencidos os Mins. Luiz Fux, Dias Toffoli, Alexandre de Moraes e Nunes Marques), enquanto **negou provimento** ao RE 1.037.396, e fixou para os dois a mesma tese; o acórdão de mérito do Tema 533 foi publicado em **5/11/2025**. Os embargos de declaração no RE 1.057.258 receberam voto do relator para alinhar a tese à redação ajustada do Tema 987, mas o julgamento foi **suspenso para posterior proclamação do resultado** (sessão virtual de 4 a 14/9/2026) e, até 24/12/2026, a página oficial do Tema 533 ainda exibe a **tese de 2025**. Para a prova, a redação vigente estudada é a do Tema 987 ajustado.

<!-- fonte-conferida: andamentos e decisões do RE 1.037.396 (incidente 5160549) e página do Tema 533 com andamentos do RE 1.057.258 (incidente 5217273), lidos no portal do STF pelo navegador remoto em 24/12/2026 (lote M3; textos em work/anpd/fontes/M3/stf-tema-987-andamentos-embargos-2026.txt e stf-tema-533-pagina-oficial.txt): decisões de 10, 11 e 17/06/2026, nomes dos vencidos dos itens 3, 3.1 e 3.2, atas no DJE de 18 e 19/06/2026, trânsito em julgado; Tema 533: título, leading case, resultado de 2025, publicação do acórdão em 5/11/2025, embargos sem resultado proclamado. -->
<!-- pendente-fonte: lacuna não decisiva (o texto acima não afirma nada além da literalidade da tese). Faltam: a íntegra das decisões de julgamento em RTF de 11/06/2026 e 17/06/2026 (portal do STF, downloadTexto.asp, ids 6892353 e 6897493 do ED-nonos), as certidões de julgamento das sessões de 11 e 17/06/2026, as duas atas de julgamento do DJE de 18/06/2026 e de 19/06/2026 (número do DJE e conteúdo; a página do DJE respondeu 403) e o acórdão dos embargos (ausente da base de jurisprudência do STF em 24/12/2026). Sem eles, não afirmar: o alcance de "diligência qualificada" (item 3) e de "atos continuados ou permanentes" (item 13), nem qual das duas atas inicia os 60 dias do item 14 e a data final do prazo. -->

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

1. **Incitação a ataque a escola:** cai no dever de cuidado (crimes graves contra crianças e terrorismo, conforme o enquadramento). Se a plataforma não tinha medidas no estado da técnica para inibir circulação massiva, há **falha sistêmica**; um único post que escapou, isoladamente, não basta (§ 3º), mas, notificado, deve ser indisponibilizado (art. 16-G). Na tese ajustada, o mesmo raciocínio está nos itens 5 a 5.4, e o prazo de 60 dias do item 14 para implantar essas obrigações conta da publicação da ata dos embargos.
2. **"Vereador corrupto":** possível crime ou ilícito civil contra a honra; a responsabilização depende de **ordem judicial específica** (art. 16-J, I; item 3.2 da tese ajustada). A plataforma pode manter o post enquanto não houver ordem, mas pode também removê-lo por notificação extrajudicial.
3. **Anúncio de golpe impulsionado:** responsabilidade **presumida**, independentemente de notificação; a plataforma afasta a presunção provando diligência e tempo razoável (art. 16-L). Na ação civil da vítima, o fundamento é o item 4 da tese ajustada: presunção **relativa de culpa**, não responsabilidade objetiva (item 11).
4. **Variação:** se o vídeo sobre a escola circulasse num grupo privado de mensageria, o regime seria o da ordem judicial (arts. 16-J, II, e 16-O), resguardado o sigilo das comunicações.

## Como a Cebraspe pode cobrar

Itens reais da Cebraspe, conferidos com o gabarito definitivo no corpus. Sem reprodução do enunciado e sem lista de julgamentos; a descrição mostra a regra decisiva e a armadilha. Os itens são anteriores ao Decreto nº 12.975/2026: leia-os com o quadro acima.

- **Sem monitoramento prévio.** [Cebraspe, EMBRAPA 2025, caderno 042_EMBRAPA_ANALISTA_035_01, item 99](https://cdn.cebraspe.org.br/concursos/embrapa_24/arquivos/042_EMBRAPA_ANALISTA_035_01.pdf) afirma que o Marco Civil impõe ao provedor de aplicações o dever de filtrar previamente o conteúdo dos usuários; a lei não cria esse dever.
- **Provedor de conexão.** [Cebraspe, ANATEL 2024, caderno 961_ANATEL_003_01, item 61](https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_003_01.PDF) e [Cebraspe, ANTT 2024, caderno 951_ANTT_002_01, item 92](https://cdn.cebraspe.org.br/concursos/antt_23/arquivos/951_ANTT_002_01.PDF) atribuem responsabilidade civil ao provedor de conexão por conteúdo de terceiros (e, no item da ANTT, guarda de registros de acesso a aplicações); o art. 18 afasta a responsabilidade e o art. 14 veda essa guarda.
- **Base do Marco Civil.** [Cebraspe, ANATEL 2024, caderno 961_ANATEL_003_01, item 64](https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_003_01.PDF) restringe ao consentimento a exceção ao não fornecimento de dados a terceiros, omitindo as hipóteses legais; [Cebraspe, Funpresp-Exe 2022, caderno 648_FUNPRESP_EXE_008_01, item 65](https://cdn.cebraspe.org.br/concursos/funpresp_21/arquivos/648_FUNPRESP_EXE_008_01.PDF) cobra a nulidade de pleno direito de cláusulas que violem o sigilo das comunicações; [Cebraspe, CAPES 2024, caderno 947_CAPES_005_01, item 76](https://cdn.cebraspe.org.br/concursos/capes_23/arquivos/947_CAPES_005_01.PDF) cobra que o sigilo alcança fluxo e comunicações armazenadas; [Cebraspe, AGU 2023, caderno 804_AGU_ADVOGADO_001_01, questão 56 (múltipla escolha)](https://cdn.cebraspe.org.br/concursos/agu_22_advogado/arquivos/804_AGU_ADVOGADO_001_01.PDF) e [Cebraspe, INPI 2024, caderno 930_INPI_CC2_01, item 89](https://cdn.cebraspe.org.br/concursos/inpi_23/arquivos/930_INPI_CC2_01.PDF) cobram a neutralidade de rede e sua regulamentação por decreto.

### Armadilhas prováveis sobre a tese ajustada (pelo método, sem estatística da banca)

O banco não tem item real da Cebraspe sobre a tese ajustada de 2026. As armadilhas abaixo seguem as famílias de mecanismo do método de correção, não a frequência de cobrança:

- **Numeração trocada:** citar o "item 3.1" para a honra ou o "item 12" para a vedação de responsabilidade objetiva (numeração de 2025). Hoje: honra no 3.2, contas não autênticas no 3.1, responsabilidade objetiva afastada no 11.
- **Presunção absoluta ou responsabilidade objetiva:** o item 4 fala em presunção **relativa** de culpa, afastável por diligência e tempo razoável.
- **Solidária × subsidiária:** a tese diz "de forma solidária, nos termos do art. 21" (itens 3 e 3.1); o art. 21 da lei, para nudez íntima, diz "subsidiariamente".
- **Dúvida razoável sem diligência:** a ressalva do item 3 exige análise de **diligência qualificada**; a mera alegação de dúvida não basta.
- **Honra restrita a crime:** desde 2026, o item 3.2 alcança também o **ilícito civil** contra a honra.
- **Termo inicial e alcance do prazo de 60 dias:** conta da ata dos **embargos** e vale só para o **item 5**.
- **Modulação absoluta:** os atos **continuados ou permanentes** ficam fora da modulação (item 13).
- **Quem pede a tutela provisória do item 5.6:** o provedor **ou** o responsável pela publicação, não só o autor.
- **Rol do item 3.4:** e-mail e mensageria **só** quanto às comunicações interpessoais; a alínea (d) estende o art. 19 a provedores sem interferência no fluxo comunicativo e informacional.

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

**Item autoral (não é questão de prova).** Segundo a tese do Tema 987 ajustada pelo STF em 17/06/2026, nas hipóteses de crime ou ato ilícito, o provedor de aplicações notificado não responde civilmente se demonstrar dúvida razoável quanto à ilicitude do conteúdo, após análise de diligência qualificada.

**Gabarito: Certo.** É a ressalva final do item 3 da tese ajustada, que não existia na tese de 2025. A dúvida precisa resultar de diligência qualificada, não de simples alegação.

**Item autoral (não é questão de prova).** Na tese ajustada do Tema 987, a modulação de efeitos impede a aplicação da tese a qualquer ato anterior à publicação da ata de julgamento de 2025, inclusive aos atos continuados ou permanentes.

**Gabarito: Errado.** Os efeitos são ex nunc desde a ata de 5/8/2025, mas os atos continuados ou permanentes ficam ressalvados da modulação, e a eles se aplica a tese; respeitam-se as decisões transitadas em julgado (item 13).

## Relações com outros temas

- [[3 - Materias/Informatica/01 - marco civil da internet|Marco Civil da Internet]]: base da lei e distinção entre a literalidade do art. 19 e o entendimento do STF.
- [[3 - Materias/Protecao de Dados/23 - deveres dos provedores transparencia denuncia e riscos sistemicos|Deveres dos provedores: transparência, canais de denúncia e riscos sistêmicos]]: representante legal, canal de denúncia, riscos sistêmicos e relatórios.
- [[3 - Materias/Protecao de Dados/24 - anpd no marco civil e protecao de mulheres no ambiente digital|Competências da ANPD no Marco Civil e proteção de mulheres (Decretos nº 12.975 e 12.976/2026)]]: quem aplica e o regime das mulheres.
- [[3 - Materias/Protecao de Dados/20 - violacoes graves notificacao remocao e transparencia|Violações graves, notificação, remoção e relatórios de transparência]]: retirada sem ordem judicial no ECA Digital.

## Fontes

- [Andamentos do RE 1.037.396 no portal do STF](https://portal.stf.jus.br/processos/detalhe.asp?incidente=5160549) e [página do Tema 533](https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=533), consultados em 24/12/2026.
- [PDF oficial da tese revisada do STF em 17/06/2026](https://noticias-stf-wp-prd.s3.sa-east-1.amazonaws.com/wp-content/uploads/wpallimport/uploads/2026/06/17180658/MCI_tese.pdf) — [cópia de consulta arquivada, 4 páginas](https://github.com/leorruas/concursos/blob/c1fc0bac08e848868947f07e8fa4326067d4cf7f/assets/fontes-normativas/anpd/stf-tema-987-tese-revisada-2026-06-17.pdf). A tese não equivale à íntegra dos votos/acórdãos dos embargos.

- [Lei nº 12.965/2014 (Marco Civil da Internet)](https://planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm): arts. 14, 18 a 21.
- [Lei nº 12.965/2014 (Marco Civil da Internet)](https://planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm), guarda de registros e responsabilidade do provedor de conexão: arts. 5º, VI e VIII; 13; 14; 15; 18.
- [Decreto nº 8.771/2016, texto compilado](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2016/Decreto/D8771.htm): arts. 16-B a 16-O.
- [Decreto nº 12.975/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12975.htm): art. 1º (inclusão do Capítulo III-A) e art. 2º (vigência).
