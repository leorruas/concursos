---
articleId: art-2e96b7d14a53c80f
articleAliases: ["3 - Materias/Estado e Democracia/24 - sistema eleitoral proporcional quocientes listas e efeitos.md"]
title: "Sistema eleitoral proporcional: quocientes, listas e efeitos"
type: "conceito"
status: "ativo"
created: 2026-11-07
updated: 2026-11-07
---

# Sistema eleitoral proporcional: quocientes, listas e efeitos

## Núcleo do conceito

**Situação concreta.** Em uma eleição para a Câmara dos Deputados, a candidata mais votada de uma legenda pode não obter cadeira, enquanto uma candidatura de outro partido com menos votos individuais consegue se eleger. Isso ocorre porque **a primeira distribuição de cadeiras é feita entre partidos e federações conforme seus votos agregados**; só depois as cadeiras são preenchidas com pessoas segundo a votação nominal e as condições legais. O voto nominal tem dois efeitos: contribui para o total da legenda ou federação e posiciona a pessoa na lista de candidatos desse grupo.

**Sistema eleitoral proporcional** é uma família de regras de conversão de votos em cadeiras que procura aproximar a representação parlamentar da distribuição de apoio eleitoral entre partidos ou listas. No Brasil, aplica-se a **deputados federais, estaduais, distritais e vereadores**. Senadores são eleitos majoritariamente: [[3 - Materias/Estado e Democracia/23 - sistema eleitoral majoritario funcionamento e efeitos|Sistema eleitoral majoritário: funcionamento e efeitos]]. O modelo brasileiro para esses cargos é **proporcional de lista aberta**: a votação nominal ordena candidaturas dentro do partido ou federação, mas **a posição individual na votação geral do território não é garantia de cadeira**.

**Unidade de agregação dos votos:** partido político ou **federação**, considerada em conjunto para a disputa proporcional. Federação partidária não se confunde com coligação eleitoral: **coligações são vedadas nas eleições proporcionais**, mas podem existir nas majoritárias nas condições legais. Federações reúnem partidos com atuação conjunta conforme regras próprias e não equivalem a alianças ocasionais apenas para uma eleição.

**Fonte normativa de referência:** Constituição Federal, art. 45; Código Eleitoral, arts. 106 a 112; Lei nº 9.504/1997 e Resolução TSE nº **23.677/2021, texto compilado com alterações até 2026**, principalmente arts. 7º a 14. A interpretação do STF nas **ADIs 7.228, 7.263 e 7.325** altera a leitura simplista de que a regra 80/20 se aplica a toda vaga remanescente.

## Etapas do cálculo: denominação e procedimento

| Ordem | Objeto | Fórmula ou critério | Erro recorrente |
| :--- | :--- | :--- | :--- |
| 1 | Votos válidos proporcionais | Votos nominais válidos + votos válidos de legenda | Excluir votos de legenda ou incluir brancos e nulos |
| 2 | Quociente eleitoral (QE) | Votos válidos do cargo ÷ número de cadeiras | Confundir com votos de um partido |
| 3 | Quociente partidário (QP) | Votos do partido ou federação ÷ QE, **desprezando a fração** | Arredondar QP para cima |
| 4 | Eleitos pela distribuição inicial | Ordem nominal na legenda ou federação, com **pelo menos 10% do QE** por candidatura | Supor que a lista contém automaticamente tantos eleitos quanto o QP |
| 5 | Sobras, etapa com requisitos | Maiores médias, inicialmente exigindo **80% do QE para a legenda e 20% do QE para a candidatura** | Aplicar 10% ou 80% à pessoa candidata |
| 6 | Sobras remanescentes, etapa aberta | Maiores médias entre **todos** os partidos e federações, **sem requisitos 80/20**, quando esgotadas as hipóteses anteriores | Excluir todas as legendas pequenas até o final |

### 1. Quociente eleitoral (QE)

**QE = total de votos válidos proporcionais para o cargo / quantidade de cadeiras.** A fração do resultado é **desprezada quando igual ou inferior a 0,5** e arredondada para a unidade superior **quando maior que 0,5** (art. 106 do Código Eleitoral; art. 9º da Resolução 23.677).

Exemplo: 100.000 votos válidos para **10 cadeiras** geram QE = **10.000**. Em 11 cadeiras e 11.455 votos válidos, o cálculo 11.455 ÷ 11 ≈ 1.041,36 produz **QE 1.041**. Com 11.458 votos válidos, ≈ 1.041,64 produz **QE 1.042**. Na fronteira exata, em 10 cadeiras e 10.005 votos válidos, **1.000,5 dá QE 1.000**, não 1.001.

**Votos válidos no sistema proporcional** incluem votos nominais e de legenda. Votos em branco e nulos ficam fora do cálculo. **Voto nominal ≠ voto de legenda**: o primeiro marca uma candidatura; o segundo vai diretamente à legenda, sem indicar candidato nominal.

### 2. Quociente partidário (QP)

**QP = parte inteira de (votos válidos do partido ou federação / QE)**. Aqui a regra é **desprezar a fração, qualquer que seja seu valor**, diferente do arredondamento do QE.

Com QE de 10.000, uma federação com **47.000 votos** obtém QP **4** (4,7 não vira 5). Um partido com 32.000 obtém **3**; outro com 21.000 obtém **2**. O conjunto soma **9 vagas iniciais** de um total de dez. A cadeira que resta será apurada pelas regras de **sobras**.

**QP ≠ número garantido de candidaturas aptas:** a pessoa eleita na distribuição inicial precisa obter **ao menos 10% do QE em votos nominais** (Código Eleitoral, art. 108). Com QE de 10.000, são necessários pelo menos **1.000 votos pessoais**. Se o partido conquistou 4 vagas pelo QP, mas dispõe de apenas 3 candidaturas que alcançam o mínimo, a vaga não ocupada ingressa nas sobras. A votação elevada de uma única candidatura pode fortalecer o partido, mas não elimina as condições legais para outras candidaturas.

### 3. Distribuição de sobras: maiores médias

Para cada vaga remanescente, calcula-se a média da legenda **dividindo sua votação total pelo número de cadeiras que já conquistou acrescido de um**:

**Média = votos válidos da legenda ÷ (QP + sobras já atribuídas à legenda + 1).**

A média é recalculada depois de cada atribuição. Uma legenda com 47.000 votos e QP 4 começa com divisor **5**, mesmo que apenas três candidaturas tenham preenchido as quatro vagas iniciais. Se a legenda obtiver uma sobra, o divisor passa a **6** na rodada seguinte: sobras já atribuídas também contam, ainda que não preenchidas (Resolução TSE nº 23.677, art. 11, §§ 1º, 3º e 5º).

**Se as médias empatarem**, compare primeiro a votação total das legendas. Se também empatar, compare os votos nominais das candidaturas que disputam a vaga. Isso é diferente de um empate nominal **dentro da mesma legenda ou federação**, resolvido pela maior idade (arts. 11, §§ 6º e 7º, e 12).

**Primeira etapa das sobras: 80/20.** A legenda precisa alcançar **ao menos 80% do QE** e ter candidatura apta com **ao menos 20% do QE de votos nominais**. Com QE de 10.000, a legenda precisa de **8.000 votos no agregado** e a candidatura de **2.000 votos pessoais**. Essas são condições **diferentes** do mínimo de 10% para a eleição pelo QP.

**Segunda etapa, se remanescerem cadeiras e não houver mais legendas com candidatos que satisfaçam 80/20:** todas as legendas ou federações participantes podem disputar as demais cadeiras pelas maiores médias **independentemente de alcançarem 80% do QE e da votação pessoal de 20%**. A regra decorre da interpretação do STF e está expressa no art. 11, § 4º, do texto compilado. **A primeira fase 80/20 não desapareceu; os pisos não se repetem na fase final.** Nos embargos das ADIs 7.228 e 7.263, o STF definiu que a abertura da etapa final vale desde a eleição de 2022 ([Informativo STF 1169](https://www.stf.jus.br/arquivo/informativo/documento/informativo1169.htm)).

**Exceção estrutural:** se **nenhuma legenda atingir o QE**, a Resolução 23.677, art. 12-A, prevê distribuição de todas as cadeiras por médias, inicialmente na fase 80/20 e, depois, de modo aberto. Isso difere de simplesmente declarar eleitos os candidatos mais votados do território, sem considerar legendas. Essa era a regra do art. 111 do Código Eleitoral, declarado inconstitucional pelo [Supremo Tribunal Federal no julgamento conjunto das Ações Diretas de Inconstitucionalidade 7.228, 7.263 e 7.325](https://portal.stf.jus.br/processos/detalhe.asp?incidente=6458957). O antigo art. 13 da resolução, que reproduzia essa regra, foi revogado pela Resolução nº 23.734/2024.

### Caso progressivo, com alteração de uma variável por vez

**Cenário-base:** 10 cadeiras, 100.000 votos válidos, QE = 10.000. A federação A tem 47.000 votos; o partido B, 32.000; o partido C, 21.000. Pelo QP, A recebe 4 cadeiras, B recebe 3, C recebe 2. **Sobra 1**. Presuma candidaturas aptas em todas as listas.

| Legenda | Votos | Vagas pelo QP | Média para primeira sobra |
| :--- | ---: | ---: | ---: |
| Federação A | 47.000 | 4 | 47.000 / 5 = **9.400** |
| Partido B | 32.000 | 3 | 32.000 / 4 = **8.000** |
| Partido C | 21.000 | 2 | 21.000 / 3 = **7.000** |

Como as três legendas superam 8.000 votos e **A tem candidata ou candidato ainda não eleito com pelo menos 2.000 votos pessoais**, A obtém a sobra por maior média. Resultado: **A 5, B 3, C 2**.

**Variação 1: candidata ou candidato de A com apenas 1.500 votos pessoais.** Mantenha constantes as demais votações e suponha que **A não tenha outra candidatura apta para a sobra**, mas que B tenha candidatura remanescente com 2.500 votos e C com 2.100. Na fase 80/20, A não pode preencher a vaga, apesar de sua maior média; **B** é a elegível de maior média e recebe a cadeira. A conta é aplicada apenas entre legendas com candidaturas que atendam aos critérios. Resultado: A 4, B 4, C 2.

**Variação 2: nenhuma das legendas dispõe de candidatura remanescente que alcance 20% do QE.** A distribuição passa à etapa aberta, sem os requisitos de 80/20. Retomando o cenário de 4, 3 e 2 vagas iniciais, **A** tem a maior média (9.400) e pode ficar com a cadeira mesmo que sua candidatura remanescente tenha menos de 2.000 votos pessoais. A condição para mudar a resposta foi **a passagem de uma fase à outra**, não mudança no cálculo da média.

**Caso de fronteira:** um partido com 7.500 votos (abaixo de 80% de QE 10.000) não disputa a primeira etapa restrita das sobras, mas **pode disputar a etapa aberta**, se ela ocorrer. Dizer que “jamais participa das sobras” está errado.

### Quem ocupa as vagas e quem fica como suplente

**Lista aberta:** as pessoas candidatas são classificadas pela votação nominal dentro do partido ou da federação, observadas as exigências da etapa pertinente. O partido com mais votos pode obter mais cadeiras; a pessoa mais votada nominalmente na circunscrição **pode não se eleger** se seu grupo não conquistar vaga, conforme as regras de distribuição.

**Suplentes:** são candidaturas não eleitas da mesma legenda ou federação **que conquistou cadeira**, ordenadas por votação nominal; os pisos de votação nominal de 10% e de 20% do QE **não se aplicam à suplência** (Código Eleitoral, art. 112, e Resolução TSE nº 23.677/2021, art. 14, §§ 1º a 3º). Isso difere do Senado, cuja eleição majoritária define suplentes vinculados à candidatura.

**Lista fechada:** em desenhos eleitorais proporcionais de lista fechada, o partido determina previamente a ordem de candidatos, e a votação da lista define as vagas. **Não é o modelo brasileiro de deputado e vereador.** **Lista flexível:** arranjos comparados nos quais o eleitor pode afetar uma ordem predefinida, segundo regras próprias. O fato de um sistema ser proporcional **não determina sozinho** se a lista é aberta, fechada ou flexível.

## Comparação teórica: fórmula, magnitude e efeitos

**Magnitude distrital** é o número de cadeiras da circunscrição para aquela eleição. Distritos de maior magnitude podem oferecer mais oportunidades de representar partidos menores, **mantidas outras condições**, mas efeitos também dependem de distribuição territorial dos votos, fórmula de cálculo, limiares e regras de sobras.

**Douglas Rae** compara os efeitos das leis eleitorais e mostra a importância de observar conjuntamente regras e resultados. **Arend Lijphart** contrasta sistemas de representação e arquiteturas institucionais; proporcionalidade eleitoral e **democracia consensual** se relacionam em seus modelos, mas não são sinônimos. **Giovanni Sartori** ressalta que fórmulas eleitorais interagem com sistemas partidários e contextos de competição: a magnitude, a estrutura partidária e os incentivos condicionam efeitos. **Gary Cox** trabalha mecanismos de coordenação estratégica e viabilidade das candidaturas, não uma previsão automática de quantos partidos existirão no país.

**Representação descritiva × proporcionalidade partidária:** mais proporcionalidade de cadeiras em relação a votos partidários **não garante** por si só representação de grupos sociais em termos de gênero, raça ou trajetória. A conversão de votos pode ser proporcional entre partidos e ainda produzir sub-representação de grupos sociais nas candidaturas eleitas.

**Proporcionalidade × fragmentação × governabilidade:** sistemas proporcionais podem ampliar a presença de partidos e demandas no Legislativo, mas a fragmentação partidária depende de instituições e estratégias adicionais. A necessidade de coalizões, discutida em [[3 - Materias/Estado e Democracia/22 - relacoes executivo legislativo e coalizoes|Relações Executivo-Legislativo e formação de coalizões]], depende da distribuição efetiva de cadeiras e da capacidade de coordenação política.

## Como a Cebraspe pode cobrar

A prova pode deslocar a regra **de um sujeito para outro** (80% da votação nominal do candidato, em vez de 80% do QE da legenda), **de uma etapa para outra** (exigir 10% em toda sobra), **de uma fórmula para outra** (arredondar QP pelo critério do QE), ou ignorar o efeito da decisão do STF (afirmar que todas as sobras seguem 80/20). Também pode confundir **federação com coligação**, **lista aberta com vitória dos mais votados gerais**, **suplência proporcional com suplência senatorial** e **proporcionalidade partidária com garantia de representação social**.

## Questões inéditas Cebraspe: Certo ou Errado

**1.** Na eleição proporcional brasileira, o quociente partidário é obtido a partir da votação nominal e de legenda atribuída ao partido ou à federação, dividida pelo quociente eleitoral, desprezada a parte fracionária; a ocupação das vagas iniciais depende ainda de votação nominal mínima das candidaturas.

**Gabarito: Certo.** Arts. 107 e 108 do Código Eleitoral e arts. 8º a 10 da Resolução TSE 23.677/2021. O ponto decisivo é separar **cálculo de vagas para o grupo** de **condições de preenchimento individual**.

**2.** A regra de desempenho de 80% do quociente eleitoral para a legenda e 20% do mesmo quociente para cada candidatura deve ser observada durante toda a distribuição das sobras, inclusive quando esgotados os partidos e federações que atendam a tais requisitos.

**Gabarito: Errado.** O art. 11, § 4º, da Resolução 23.677, conforme interpretação do STF, abre a etapa final a todas as legendas e candidaturas sem esses limiares. **Erro de escopo e de etapa:** o item descreve corretamente um filtro inicial e o aplica indevidamente a toda a distribuição.

**3.** Na eleição proporcional de lista aberta, ser o candidato mais votado de uma circunscrição não basta, por si só, para assegurar uma cadeira, pois o desempenho do partido ou federação na distribuição de vagas também é relevante.

**Gabarito: Certo.** A votação nominal define posição na lista, enquanto cadeiras são atribuídas a partidos e federações. **Erro provável:** projetar a regra majoritária sobre eleição proporcional.

## Relações com outros temas

- [[3 - Materias/Estado e Democracia/23 - sistema eleitoral majoritario funcionamento e efeitos|Sistema eleitoral majoritário: funcionamento e efeitos]]: diferença de fórmula, cargo, magnitude e seleção nominal.
- [[3 - Materias/Estado e Democracia/22 - relacoes executivo legislativo e coalizoes|Relações Executivo-Legislativo e formação de coalizões]]: distribuição de cadeiras e coordenação do governo.
- [[3 - Materias/Estado e Democracia/19 - representacao politica mandato delegacao e responsabilizacao|Representação política: mandato, delegação e responsabilização]]: autorização eleitoral não se reduz à regra aritmética.
- [[3 - Materias/Estado e Democracia/03 - federalismo e capacidades estatais|Federalismo]]: distrito eleitoral e representação territorial são dimensões diferentes.
- **Próxima unidade [[3 - Materias/Estado e Democracia/25 - partidos politicos origem funcoes e organizacao|Partidos políticos: origem, funções e organização]]:** partidos políticos, sua origem, suas funções e a organização interna.

## Tensões e pegadinhas

**QE ≠ QP. Arredondamento do QE ≠ descarte obrigatório de fração do QP. 10% do QE para vagas iniciais ≠ 20% para candidaturas na etapa restrita das sobras. 80% para legenda ≠ 80% para candidatura. Fase 80/20 ≠ fase final aberta. Voto nominal ≠ voto de legenda. Federação ≠ coligação. Lista aberta ≠ vitória automática dos candidatos mais votados em toda a circunscrição.**

## Exemplos comentados

**Empate de médias não é empate de votos.** Em outra eleição, A tem 30.000 votos e divisor 5; B tem 24.000 votos e divisor 4. Ambas alcançam média 6.000. Se as duas forem elegíveis na mesma etapa, **A leva a sobra**, porque tem maior votação total. Só se esse total também empatar é que se compara a votação nominal de quem disputa a vaga.

## Heurísticas

**Identifique cargo e circunscrição → total de válidos → número de vagas → QE (arredondamento próprio) → votos por legenda ou federação → QP (sempre descarte de fração) → candidaturas com 10% → sobras por maiores médias, primeiro 80/20 → etapa aberta, se necessária → lista nominal e suplentes.** Se um item fizer afirmação sobre “todas as vagas”, verifique se a condição citada pertence à **etapa inicial, restrita ou aberta**.

## Contribuição para discursiva

Apresente o sistema proporcional pela relação entre **voto individual, agregação partidária e distribuição de cadeiras**. Em seguida, exponha os quocientes, a seleção nominal e a lógica das sobras. Compare com a eleição majoritária para o Senado. Ao discutir consequências, separe **proporcionalidade em cadeiras, diversidade de representação, fragmentação e governabilidade**, pois não há equivalência automática entre esses resultados.

## Fontes e recorte de validade

- [Resolução TSE nº 23.677/2021, compilada com alterações até 2026, arts. 7º a 14](https://www.tse.jus.br/legislacao/compilada/res/2021/resolucao-no-23-677-de-16-de-dezembro-de-2021?texto=compilado).
- [TRE-MG: Sistema proporcional, eleições 2026](https://www.tre-mg.jus.br/eleicoes/eleicoes-2026/sistema-proporcional).
- [Câmara dos Deputados: como funciona a eleição proporcional, 2026](https://especial.camara.leg.br/eleicoes-2026/eleicoes-2026-como-funciona/).
- [Código Eleitoral, Lei nº 4.737/1965, arts. 106 a 112, com decisões de controle de constitucionalidade](https://www.tse.jus.br/legislacao/codigo-eleitoral/codigo-eleitoral-1/codigo-eleitoral-lei-nb0-4.737-de-15-de-julho-de-1965).
- Rae, Douglas W. *The Political Consequences of Electoral Laws*; Lijphart, Arend. *Patterns of Democracy*; Sartori, Giovanni. *Comparative Constitutional Engineering*; Cox, Gary W. *Making Votes Count*.

**Nota de controle:** artigo escrito com base em normas e materiais explicativos oficiais consultados em 07/11/2026. Regras e interpretações posteriores devem ser cotejadas antes de aplicar a outros pleitos. Sua existência não registra exposição, retenção ou desempenho de estudo.
