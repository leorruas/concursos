---
articleId: art-f2f3ea6e003c98ce
articleAliases: ["3 - Materias/Regulacao/07 - estrategias e instrumentos de intervencao regulatoria.md"]
title: "Estratégias e instrumentos de intervenção regulatória: comando e controle, incentivos, autorregulação, corregulação, risco, desempenho e sandbox"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
---

# Estratégias e instrumentos de intervenção regulatória: comando e controle, incentivos, autorregulação, corregulação, risco, desempenho e sandbox

## Núcleo do conceito

**Situação concreta.** Aplicativos de saúde coletam dados sensíveis e alguns os compartilham com anunciantes. A Agência Nacional de Proteção de Dados (ANPD) tem várias saídas: (a) editar norma proibindo o compartilhamento e multar quem descumprir; (b) exigir que cada aplicativo publique um selo de transparência; (c) reconhecer um código de conduta elaborado pela associação do setor; (d) concentrar a fiscalização nos aplicativos com mais usuários e dados mais sensíveis; (e) permitir que uma startup teste, por prazo limitado e sob supervisão, um modelo novo de consentimento. Todas são **intervenções regulatórias**; o que muda é a **estratégia**.

**Estratégia regulatória** é a escolha de **como** o Estado vai influenciar o comportamento dos regulados: por ordens e sanções, por incentivos, por informação, pela participação dos próprios regulados na criação das regras, ou por combinações. **Instrumento** é a ferramenta concreta usada dentro da estratégia (padrão técnico, multa, tarifa-teto, selo, código de conduta, ambiente experimental). O edital cobra "Intervenções e estratégias regulatórias" (subitem 4), o mais cobrado de Regulação no corpus de questões reais. A escolha da estratégia é feita, idealmente, na Análise de Impacto Regulatório, que compara alternativas normativas e não normativas ([[3 - Materias/Regulacao/10 - air e ferramentas de planejamento regulatorio|Análise de Impacto Regulatório e ferramentas de planejamento regulatório]]).

As estratégias não são mutuamente exclusivas. A regulação responsiva, que combina persuasão e punição em escala, tem artigo próprio: [[3 - Materias/Regulacao/08 - regulacao responsiva piramide e fiscalizacao responsiva|Regulação responsiva: pirâmide regulatória e fiscalização responsiva]].

## Mapa das estratégias

| Estratégia | Pergunta que responde | Como funciona | Exemplo |
| :--- | :--- | :--- | :--- |
| **Comando e controle** | O Estado manda e pune? | Regra obrigatória + fiscalização + sanção | Proibição de compartilhar dado sensível sem base legal; multa |
| **Incentivos econômicos** | O Estado muda os preços relativos das condutas? | Tributos, subsídios, recompensas, direitos negociáveis | Taxa por unidade de poluição; desconto para quem investe em segurança |
| **Regulação por incentivos (tarifária)** | Como induzir eficiência em monopólio regulado? | Desvincula a receita do custo próprio (preço-teto, comparação) | Tarifa-teto reajustada por índice menos fator de eficiência |
| **Informação** | O problema é falta de informação? | Divulgação obrigatória, rotulagem, selos, rankings | Ranking de reclamações publicado pelo regulador |
| **Comportamental (*nudge*)** | Como influenciar escolhas preservando a liberdade? | Arquitetura de escolha, padrões (*defaults*), simplificação | Opção mais protetiva marcada por padrão |
| **Autorregulação** | Os próprios regulados criam e aplicam regras? | Códigos privados, sem chancela estatal | Código de ética de associação empresarial |
| **Corregulação (autorregulação regulada)** | O Estado fixa o marco e reconhece regras privadas? | Regras privadas dentro de objetivos legais, com supervisão | Regras de boas práticas reconhecidas pela ANPD (LGPD, art. 50, § 3º) |
| **Baseada em risco** | Onde concentrar recursos e exigências? | Exigências e fiscalização proporcionais ao risco | Regime simplificado para pequeno porte, salvo alto risco |
| **Baseada em desempenho (resultados)** | O Estado fixa o fim ou o meio? | Define o resultado; o regulado escolhe o meio | "Reduzir incidentes a X por ano" em vez de "usar o software Y" |
| **Experimental (*sandbox*)** | Como testar inovação com segurança? | Afastamento temporário de normas, sob supervisão | Teste de novo serviço com regras flexibilizadas por prazo certo |

## Comando e controle

**O que é.** O Estado edita uma **regra obrigatória** (proibição, obrigação, padrão técnico, licença), **fiscaliza** e **sanciona** o descumprimento. É a forma clássica de regulação e inclui o **controle de entrada**: o regulador pode impor requisitos, taxas, procedimentos e padrões como condição para entrar no mercado.

**Vantagens.** Clareza, previsibilidade, força simbólica, adequação a riscos graves (onde não se pode esperar adesão voluntária).

**Limitações.** Exige muita informação do regulador; regras detalhadas ficam desatualizadas e engessam a inovação; o custo de fiscalizar é alto; o regulado cumpre o mínimo exigido (*compliance* formal) sem buscar o fim; o excesso de regras gera barreiras à entrada; há risco de captura na definição dos padrões.

**Prescritiva × desempenho.** Dentro do comando e controle, a regra pode **prescrever o meio** (instalar tal filtro, usar tal criptografia) ou **fixar o resultado** (não exceder tal emissão, garantir tal nível de segurança). A regulação **baseada em desempenho** dá liberdade ao regulado para escolher o meio mais barato de atingir o resultado e acompanha melhor a mudança tecnológica, mas exige medir resultados. A regulação **baseada em princípios** vai além: fixa objetivos gerais (por exemplo, os princípios do art. 6º da Lei Geral de Proteção de Dados Pessoais, LGPD) e confia na interpretação e na prestação de contas do regulado.

## Incentivos econômicos

**O que é.** Em vez de proibir, o Estado **altera o custo ou o benefício** da conduta: tributo por unidade de dano (tributo pigouviano), subsídio a condutas desejadas, **recompensas** a práticas eficientes ou sustentáveis, licenças negociáveis. A decisão fica com o regulado, que compara o custo de mudar a conduta com o custo do tributo ou o benefício do subsídio.

**Exemplo.** Se cada tonelada de efluente custa uma taxa maior que o custo de instalar o filtro, a empresa instala o filtro; se a taxa é menor, prefere pagar. O regulador calibra a taxa para obter o nível desejado de redução.

**Limite.** Incentivos **não substituem a fiscalização**: é preciso medir a conduta para cobrar o tributo ou pagar o prêmio. E incentivos podem ser combinados com consequências negativas (por exemplo, restringir a distribuição de dividendos de concessionária com mau desempenho).

## Regulação tarifária: custo do serviço × incentivos

Em monopólios naturais (energia, saneamento, transporte concedido), a pergunta é **"como fixar a tarifa sem que a empresa abuse do poder de mercado e sem tirar dela o incentivo à eficiência?"**. A teoria do monopólio natural está em [[3 - Materias/Regulacao/01 - estado regulador pressupostos objetivos e instrumentos|Estado regulador: pressupostos, objetivos, regulação econômica e social e falhas de mercado]].

| Método | Como define a tarifa | Incentivo à eficiência | Informação exigida | Risco típico |
| :--- | :--- | :--- | :--- | :--- |
| **Custo do serviço / taxa de retorno** (*cost plus*) | Receita cobre custos operacionais, depreciação e **remuneração razoável do capital investido** | **Baixo**: custo menor gera tarifa menor; custos são repassados | **Alta**: o regulador precisa conhecer custos e capital | **Efeito Averch-Johnson** (sobreinvestimento se a taxa permitida supera o custo do capital); assimetria de informação |
| **Preço-teto** (*price cap*, IPC − X, sendo IPC um índice de preços ao consumidor) | Preço máximo reajustado por **índice de preços menos fator de eficiência (X)**; revisões periódicas | **Alto**: entre revisões, a empresa fica com o ganho de reduzir custos | **Menor** no dia a dia | Queda de qualidade para cortar custos (exige metas de qualidade) |
| **Receita-teto** (*revenue cap*) | Limita a **receita permitida** total, não o preço unitário | Alto | Menor | Desvincula receita do volume |
| **Competição por comparação** (*yardstick*) | Tarifa vinculada a um **referencial de empresas comparáveis** (empresa de referência), não aos custos próprios | Alto: quem é mais eficiente que a média lucra | Dados de várias empresas | Comparabilidade imperfeita |

**Regulação por incentivos** é o nome genérico dos métodos que **desvinculam a receita dos custos próprios** da firma (preço-teto, receita-teto, *yardstick*, empresa de referência), para que reduzir custos seja vantajoso. Vincular a tarifa aos custos reais é a lógica do custo do serviço, não da regulação por incentivos. Na regulação por incentivos, o regulador **não se prende ao acompanhamento dos custos passados** do regulado. O fator X é traço do preço-teto, não do custo do serviço.

**Reajuste × revisão.** **Reajuste** é a atualização periódica (em geral anual) por índice e fórmula contratual, para preservar o valor real da tarifa. **Revisão** é a reavaliação **periódica, em ciclos plurianuais**, da base de custos e investimentos, que redefine o nível tarifário e **compartilha com os usuários os ganhos de eficiência** obtidos no ciclo. Há ainda revisões extraordinárias para reequilíbrio.

**Nível × estrutura.** **Nível tarifário** é quanto a empresa pode arrecadar no total (receita requerida); **estrutura tarifária** é como esse total se distribui entre classes de consumidores, horários e serviços. Subsídios podem ser **cruzados** (entre usuários) ou financiados por outras fontes; não precisam ser compensados obrigatoriamente pelos usuários da mesma área. Nem todo tributo da empresa é repassável à tarifa.

**Preço de acesso a redes.** Quando um entrante precisa usar a rede do incumbente, o regulador fixa o preço de acesso: por custo histórico (*backward-looking*), por **custo incremental de longo prazo** (*forward-looking*, que reduz o incentivo a inflar custos, mas dá discricionariedade ao regulador) ou pela regra do componente eficiente (que considera o custo de oportunidade do incumbente). A **desagregação de redes** (*unbundling*) obriga o incumbente a dar acesso a elementos da rede, promovendo competição.

## Regulação por informação e regulação comportamental

**Informação.** Quando a falha é assimetria de informação, a resposta pode ser **tornar a informação pública**: rotulagem, divulgação obrigatória de indicadores, rankings de qualidade, selos. O regulador pode ele mesmo divulgar dados setoriais agregados e de desempenho. A Resolução do Conselho Diretor da ANPD (Resolução CD/ANPD) nº 1/2021, art. 33, prevê como medida preventiva a divulgação, pela ANPD, de informações e dados setoriais agregados e de desempenho (como a taxa de resolução de pedidos de titulares) e permite determinar ao agente que divulgue tais dados.

**Comportamental (*nudge*).** A economia comportamental (Richard Thaler e Cass Sunstein, *Nudge*) mostra que pessoas reais têm vieses: inércia, aversão à perda, preferência pelo presente, excesso de confiança. Um ***nudge*** é uma intervenção na **arquitetura de escolha** que **estimula o comportamento desejado preservando a liberdade de escolha**: a opção protetiva como padrão, avisos no momento certo, formulários simples. Não é proibição nem incentivo financeiro relevante. Para os reguladores, a abordagem comportamental recomenda **simplificar exigências** e **compreender o que move indivíduos e organizações**, porque regras que ignoram como as pessoas decidem tendem a falhar.

## Autorregulação e corregulação

**Autorregulação** é a criação e aplicação de regras **pelos próprios regulados** (empresas ou associações), sem participação estatal obrigatória: códigos de conduta, padrões técnicos privados, conselhos de autorregulação. Vantagens: conhecimento técnico, flexibilidade, menor custo público. Riscos: regras brandas, aplicação seletiva, uso como barreira à entrada.

**Corregulação** (ou **autorregulação regulada**) é o arranjo intermediário: o **Estado fixa objetivos e limites** em lei ou norma, e as **regras privadas** elaboradas pelo setor são **reconhecidas, supervisionadas ou exigidas** pelo regulador. A LGPD é um exemplo: controladores e operadores, individualmente ou por associações, **poderão formular regras de boas práticas e de governança** (art. 50), considerando natureza, escopo, finalidade, probabilidade e gravidade dos riscos (§ 1º); essas regras **deverão ser publicadas e atualizadas** e **poderão ser reconhecidas e divulgadas pela autoridade nacional** (§ 3º) ([LGPD, art. 50](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)). A Resolução CD/ANPD nº 1/2021 inclui entre as medidas de orientação o **reconhecimento e a divulgação das regras de boas práticas e de governança** e a recomendação de **códigos de conduta** (art. 29, IV e V, "c"), e lista entre as premissas da fiscalização a previsão de **mecanismos de autorregulação** (art. 17, VI).

| | Autorregulação pura | Corregulação | Comando e controle |
| :--- | :--- | :--- | :--- |
| Quem escreve a regra | Setor privado | Setor privado, dentro de marco estatal | Estado |
| Quem aplica | Setor privado | Setor privado, com supervisão estatal | Estado |
| Força | Voluntária ou contratual | Reconhecimento estatal; pode atenuar sanções | Obrigatória com sanção |

## Regulação baseada em risco

**O que é.** O regulador **concentra exigências e fiscalização onde o risco é maior** (probabilidade e gravidade do dano) e alivia onde é menor. Serve para alocar recursos escassos e evitar ônus desnecessários.

**Exemplos no direito positivo.**

- A Resolução CD/ANPD nº 1/2021 manda priorizar a atuação "baseada em evidências e riscos regulatórios" (art. 17, II) e considerar o risco regulatório "em função do comportamento dos agentes de tratamento, de modo a alocar recursos e adotar ações compatíveis com o risco" (art. 18, III); o **Mapa de Temas Prioritários** usa como critérios **risco, gravidade, atualidade e relevância** (art. 22).
- A Resolução CD/ANPD nº 2/2022 dá **tratamento jurídico diferenciado** a agentes de tratamento de pequeno porte, mas exclui desse benefício quem realiza **tratamento de alto risco** para os titulares (Anexo I, art. 3º, I).
- A [Lei nº 13.874/2019](https://planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13874.htm) dispensa atos públicos de liberação para **atividade de baixo risco** (art. 3º, I), com fiscalização posterior (§ 2º), e adota a **dupla visita** antes de autuar atividades de baixo ou médio risco (art. 4º-A, III).

**Regulação assimétrica.** É a imposição de **obrigações diferenciadas** conforme características do regulado: **poder de mercado** (o incumbente com poder significativo recebe obrigações pró-competitivas específicas que os pequenos não têm) ou **porte** (redução de ônus para pequenos prestadores, para estimular entrada e permanência). Na regulação concorrencial **ex ante** (preventiva, antes da conduta), a assimetria só se justifica se o problema não for mais bem tratado pelo direito da concorrência **ex post** (depois da conduta); mercados com rivalidade intensa podem ficar fora, e mercados emergentes podem ter "férias regulatórias" para atrair investimento.

## Ambiente regulatório experimental (*sandbox*)

**O que é.** Um ***sandbox* regulatório** permite que empresas testem produtos, serviços ou modelos de negócio inovadores em **ambiente real controlado**, com **afastamento temporário** de determinadas normas, **por prazo determinado**, **sob supervisão do regulador** e mediante condições (número de usuários, salvaguardas, relatórios). O objetivo é conhecer riscos e benefícios antes de decidir se e como regular.

**O que não é.** Não é abandono do controle (o regulador continua supervisionando e pode encerrar o teste) nem "regulação por resultados" (que fixa metas para todos de forma permanente). Agências brasileiras como a Agência Nacional de Telecomunicações (Anatel) e a Agência Nacional de Transportes Terrestres (ANTT) instituíram procedimentos de *sandbox*: a ANTT, pela Resolução nº 5.999/2022 (autorização temporária de até 24 meses, prorrogável por até 12, acompanhada por uma Comissão de Sandbox, com possibilidade de suspensão ou cancelamento); a Anatel, pela Resolução nº 776/2025 (Regulamento de Ambiente Regulatório Experimental, com acompanhamento pela superintendência competente e encerramento ao fim do prazo ou a qualquer momento, se a agência não vir interesse em continuar).

**Base legal.** A Lei Complementar nº 182/2021 (marco legal das startups) define o ambiente regulatório experimental (*sandbox* regulatório) como um "conjunto de condições especiais simplificadas" para que pessoas jurídicas participantes recebam autorização temporária para desenvolver modelos de negócios inovadores e testar técnicas e tecnologias experimentais (art. 2º, II), e autoriza os órgãos e entidades com competência de regulamentação setorial a **afastar a incidência de normas sob sua competência** em relação à entidade regulada, em programas de ambiente regulatório experimental (art. 11).

<!-- fonte-conferida: Lei Complementar 182/2021, art. 2º, II, e art. 11, caput, lidos por WebFetch no Planalto (planalto.gov.br/ccivil_03/leis/lcp/lcp182.htm) em 24/12/2026, trechos curtos, sem marcas de alteração. O restante do inciso II (autorização temporária, modelos de negócios inovadores, técnicas e tecnologias experimentais, critérios e limites prévios, procedimento facilitado) foi conferido em trechos literais consecutivos. -->
<!-- fonte-conferida: Resolução ANTT nº 5.999/2022, arts. 2º, 10, 18, 20, 22, 23 e 30, lida por WebFetch no ANTTlegis (anttlegis.antt.gov.br) em 24/12/2026; Resolução Anatel nº 776/2025, descrita na página oficial "Sandbox Regulatório" da Anatel (gov.br/anatel, cópia de 14/10/2026), lida por WebFetch em 24/12/2026; o texto integral da resolução da Anatel não foi lido. -->

## Regras, condições e contraexemplos

| Regra | Fundamento | Condição ou limite | Contraexemplo |
| :--- | :--- | :--- | :--- |
| Boas práticas privadas podem ser reconhecidas pela ANPD | LGPD, art. 50, § 3º | Devem ser publicadas e atualizadas | "A ANPD é obrigada a aprovar todo código de conduta" |
| Regime diferenciado para pequeno porte | Res. CD/ANPD 2/2022, Anexo I, art. 3º | Não vale para tratamento de alto risco, receita acima do limite ou grupo econômico acima do limite | Startup de pequeno porte que faz tratamento de alto risco reivindica o regime simplificado |
| Atividade de baixo risco dispensa liberação prévia | Lei 13.874/2019, art. 3º, I e § 2º | Fiscalização posterior | "Baixo risco significa ausência de fiscalização" |
| Prioridade por risco na fiscalização da ANPD | Res. CD/ANPD 1/2021, arts. 17, II, e 22 | Critérios: risco, gravidade, atualidade e relevância | Fiscalização por sorteio sem critério |

## Caso progressivo

1. **Base.** Para o problema dos aplicativos de saúde, a ANPD edita norma proibindo compartilhamento com anunciantes sem base legal e aplica multa a infratores. **Comando e controle.**
2. **Muda a estratégia: a ANPD reconhece um código de boas práticas da associação dos desenvolvedores.** **Corregulação**: regra privada, objetivos e reconhecimento estatais.
3. **Muda o foco: a fiscalização se concentra nos aplicativos com mais usuários e dados sensíveis.** **Regulação baseada em risco**.
4. **Muda o instrumento: a ANPD publica ranking de aplicativos que atendem pedidos de titulares.** **Regulação por informação**.
5. **Muda o desenho: a opção "não compartilhar" passa a ser o padrão nas telas de consentimento.** ***Nudge***, desde que a escolha continue livre.
6. **Muda o caso: uma startup quer testar consentimento por voz.** ***Sandbox***: prazo, salvaguardas, supervisão e possibilidade de encerramento.

## Como a Cebraspe pode cobrar

Itens reais Cebraspe, por órgão, ano, caderno e número (sem reproduzir o enunciado):

- **Comando e controle e controle de entrada.** ANTT 2024 (curso de formação), 019_ANTTCF_001_01, item 13 (requisitos, taxas e padrões como condição de entrada); Agência Nacional de Transportes Aquaviários (ANTAQ) 2014, 112ANTAQ14_CBNS02_01, itens 48 e 50 (variáveis reguladas: preço, quantidade, entrada); Agência Nacional de Aviação Civil (ANAC) 2024, 945_ANAC_23_003_01, itens 77, 80 e 86 (restrição de entrada gera ineficiência; limitar preço não tem por objetivo restringir quantidade; objeto da regulação de serviços públicos).
- **Incentivos.** ANTT 2024 (curso de formação), 019_ANTTCF_001_01, itens 11, 16 e 89 (escalonamento é da responsiva, não da regulação por incentivos; recompensas como incentivo; incentivos não substituem fiscalização); Agência Nacional de Águas e Saneamento Básico (ANA) 2024, 957_ANA_001_01, item 76 (decisão de instalar filtro compara taxa e custo de abatimento).
- **Métodos tarifários.** ANTT 2024, 951_ANTT_CB1_01, item 21; ANTAQ 2025 (curso de formação), 061_ANTAQ_001_01, itens 50 e 51; Agência Nacional de Energia Elétrica (ANEEL) 2025 (curso de formação), 063_ANEEL_CF_001_01, itens 70 a 74 e 98; Agência Nacional de Telecomunicações (ANATEL) 2014, 106ANATEL14_CBNS01_01, itens 41 e 43; ANATEL 2014, 106ANATEL14_009_21, itens 66 a 69; ANA 2024, 957_ANA_001_01, itens 88 a 94; ANATEL 2024, 961_ANATEL_006_01, itens 93, 94 e 95; Agência Nacional de Mineração (ANM) 2024, 038_ANM_CG1_01, item 39; ANM 2024, 038_ANM_CG4_01, item 35; Agência Nacional do Cinema (ANCINE) 2013, ANCINE13_CBNS2_01, itens 51 e 52; Ministério da Educação (MEC) 2014, MEC14_008_14, item 97; ANTT 2013, ANTT13_CBNS3_05, itens 38 e 41; ANTT 2024, 951_ANTT_003_01, item 45; ANEEL 2014 (curso de formação), 101ANEELCF14_CB_01, itens 17 e 20. Armadilhas recorrentes: atribuir o fator X ao custo do serviço; dizer que a taxa de retorno é simples ou induz eficiência; dizer que o *price cap* aumenta riscos e custos regulatórios; confundir reajuste e revisão, nível e estrutura; afirmar que todo tributo é repassável ou que subsídio só pode ser compensado na mesma área.
- **Comportamental.** ANTAQ 2025 (curso de formação), 061_ANTAQ_001_01, itens 16, 17 e 18.
- **Assimétrica, ex ante × ex post.** ANATEL 2024, 961_ANATEL_004_01, itens 79, 83, 91 e 92; ANATEL 2025 (curso de formação), 074_ANATEL_001_01, itens 32 a 35. A banca troca o órgão que impõe medidas assimétricas (agência, não Cade), torna alternativos critérios cumulativos, diz que empresa com poder significativo fica isenta (é o contrário) ou que a regulação assimétrica é ex post.
- ***Sandbox*.** ANTT 2024 (curso de formação), 019_ANTTCF_001_01, item 18 (não há abandono do controle); Anvisa 2024 (curso de formação), 023_ANVISACF_001_01, item 29 (teste em ambiente real é *sandbox*, não regulação por resultados); ANATEL 2024, 961_ANATEL_006_01, item 91; ANATEL 2025 (curso de formação), 074_ANATEL_001_01, item 77; ANTT 2024, 951_ANTT_003_01, itens 51 e 52; ANTT 2024, 951_ANTT_004_01, item 39.
- **Captura e práticas de mercado.** ANM 2024, 038_ANM_CG4_01, item 36; ANEEL 2025 (curso de formação), 063_ANEEL_CF_001_01, item 13 (práticas verticais × horizontais).

## Questões inéditas Cebraspe: Certo ou Errado

Itens **autorais**, inéditos, redigidos para esta preparação no formato Certo ou Errado da banca. **Não são questões de prova.**

**1.** Na regulação tarifária por preço-teto, a empresa regulada que reduz seus custos entre duas revisões tarifárias apropria-se, até a revisão seguinte, do ganho obtido, o que constitui incentivo à eficiência produtiva inexistente, em igual intensidade, na regulação por custo do serviço.

**Gabarito: Certo.** O preço-teto desvincula a receita do custo próprio no intervalo entre revisões; no custo do serviço, custo menor implica tarifa menor, o que reduz o incentivo.

**2.** A corregulação caracteriza-se pela elaboração e aplicação de normas exclusivamente pelos agentes privados do setor, sem qualquer participação do Estado na definição de objetivos ou na supervisão do cumprimento.

**Gabarito: Errado.** Essa é a autorregulação pura. Na corregulação, o Estado fixa o marco e reconhece ou supervisiona as regras privadas (como no reconhecimento de boas práticas pela ANPD, LGPD, art. 50, § 3º).

**3.** O agente de tratamento de pequeno porte que realiza tratamento de dados pessoais de alto risco para os titulares não pode, em regra, beneficiar-se do tratamento jurídico diferenciado previsto na regulamentação da ANPD para esse tipo de agente.

**Gabarito: Certo.** Resolução CD/ANPD nº 2/2022, Anexo I, art. 3º, I, com a ressalva do art. 8º.

## Relações com outros temas

- [[3 - Materias/Regulacao/08 - regulacao responsiva piramide e fiscalizacao responsiva|Regulação responsiva: pirâmide regulatória e fiscalização responsiva]]: combinação escalonada de persuasão e sanção.
- [[3 - Materias/Regulacao/02 - teorias da regulacao falhas de governo desregulacao e re-regulacao|Teorias da regulação: interesse público, captura, escolha pública, falhas de governo, desregulação e re-regulação]]: efeito Averch-Johnson e captura.
- [[3 - Materias/Regulacao/10 - air e ferramentas de planejamento regulatorio|Análise de Impacto Regulatório e ferramentas de planejamento regulatório]]: comparação de alternativas.
- [[3 - Materias/Regulacao/14 - dados e ia na atuacao regulatoria e fiscalizatoria|Dados, tecnologias digitais e IA na atuação regulatória e fiscalizatória: usos, limites e riscos]]: *sandbox* e regulação de inovação.
- [[3 - Materias/Regulacao/13 - lei 13874 declaracao de direitos de liberdade economica|Lei nº 13.874/2019: Declaração de Direitos de Liberdade Econômica, abuso do poder regulatório e AIR]]: baixo risco e abuso do poder regulatório.

## Tensões e pegadinhas

**Comando e controle ≠ única forma de regular. Incentivos não dispensam fiscalização. Regulação por incentivos desvincula receita de custo; custo do serviço vincula. Fator X = preço-teto. Taxa de retorno: muita informação, pouco incentivo, risco de sobreinvestimento. Reajuste (índice, anual) ≠ revisão (ciclo, base de custos, compartilha ganhos). Nível ≠ estrutura tarifária. *Nudge* preserva a escolha. Autorregulação ≠ corregulação. *Sandbox* tem supervisão e prazo. Assimetria regulatória: obrigações maiores para quem tem poder de mercado; ex ante, e só se o direito concorrencial ex post não bastar. Pequeno porte com alto risco perde o regime diferenciado.**

## Heurísticas

Identifique primeiro a **falha** e depois o **instrumento**: comando e controle para riscos graves e condutas claras; incentivos quando o regulado sabe reduzir o dano mais barato que o Estado; informação para assimetria; corregulação quando o setor tem conhecimento técnico e há como supervisionar; risco para alocar fiscalização; *sandbox* para inovação incerta. Em itens tarifários, pergunte: **a receita depende do custo próprio da firma?** Se sim, custo do serviço; se não, incentivos.

## Fontes e validade

- [Lei nº 13.709/2018 (LGPD), art. 50](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), conferido em 23/12/2026.
- [Resolução CD/ANPD nº 1/2021, arts. 17, 18, 22, 29 e 33](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/resolucao-cd-anpd-no1-2021), conferida em 23/12/2026 (texto com alterações da Res. CD/ANPD 4/2023).
- [Resolução CD/ANPD nº 2/2022, Anexo I, arts. 1º a 3º](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022), conferida em 23/12/2026.
- [Lei nº 13.874/2019, arts. 3º, I e § 2º, e 4º-A, III](https://planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13874.htm), conferida em 23/12/2026.
- Doutrina consolidada, sem transcrição: Richard Thaler e Cass Sunstein (*Nudge*); teoria da regulação de preços (custo do serviço, preço-teto, *yardstick*).
- Itens reais: corpus Cebraspe da preparação ANPD 2026/27, referenciados por caderno e número.
