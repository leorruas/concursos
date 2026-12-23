---
articleId: art-2079d91c41c446b6
articleAliases: ["3 - Materias/Protecao de Dados/03 - lgpd dados sensiveis anonimizacao e pseudonimizacao.md"]
title: "Dados sensíveis, anonimizados e pseudonimizados"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
---

# Dados sensíveis, anonimizados e pseudonimizados

Uma rede de academias registra a digital dos alunos para liberar a catraca, guarda a ficha de avaliação física e quer vender a uma seguradora um relatório sobre o perfil de saúde dos clientes. Um hospital universitário quer usar prontuários antigos numa pesquisa e pergunta se basta trocar os nomes por códigos. **Que dados aqui recebem proteção reforçada, e quando um dado deixa de ser pessoal?** A Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018) responde com duas perguntas independentes: **o que o dado revela sobre a pessoa** (é sensível?) e **se ainda é possível chegar à pessoa** (está anonimizado ou só pseudonimizado?).

**O que o edital cobra (concurso de 2026/27 da Agência Nacional de Proteção de Dados (ANPD), Cargo 3, Proteção de Dados, item 2.2):** dados pessoais, dados pessoais sensíveis, dados anonimizados e pseudonimização. O conceito de dado pessoal e o de tratamento estão em [[3 - Materias/Protecao de Dados/02 - lgpd ambito de aplicacao conceitos e exclusoes|LGPD: âmbito de aplicação, conceitos do art. 5º e hipóteses de não aplicação]]; as hipóteses que autorizam tratar dados sensíveis estão desenvolvidas em [[3 - Materias/Protecao de Dados/04 - lgpd hipoteses legais consentimento e legitimo interesse|Hipóteses legais: consentimento, legítimo interesse e demais bases]].

## Dois eixos que não se confundem

| Pergunta | Categorias | Base legal |
| --- | --- | --- |
| O que o dado revela? | dado pessoal comum × **dado pessoal sensível** | art. 5º, I e II; art. 11 |
| É possível associar o dado a uma pessoa? | dado pessoal (identificado ou identificável, inclusive **pseudonimizado**) × **dado anonimizado** | art. 5º, III e XI; arts. 12 e 13, § 4º |

Os eixos se combinam. Um prontuário com o nome trocado por código continua sendo dado **sensível** (saúde) e continua sendo dado **pessoal** (pseudonimizado). Uma estatística de quantos pacientes tiveram dengue no bairro, sem possibilidade razoável de individualizar ninguém, é dado **anonimizado** e, por isso, deixa de ser dado pessoal, embora trate de saúde.

## Dado pessoal sensível: o rol do art. 5º, II

O [art. 5º, II, da LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) define dado pessoal sensível como dado pessoal sobre:

1. **origem racial ou étnica**;
2. **convicção religiosa**;
3. **opinião política**;
4. **filiação a sindicato ou a organização de caráter religioso, filosófico ou político**;
5. dado referente à **saúde** ou à **vida sexual**;
6. dado **genético** ou **biométrico**, **quando vinculado a uma pessoa natural**.

**Por que esses e não outros?** São informações cujo uso pode levar a discriminação, exclusão ou violência. A proteção reforçada concretiza o princípio da **não discriminação** (art. 6º, IX: impossibilidade de tratamento para fins discriminatórios ilícitos ou abusivos).

**O critério é jurídico, não de "sigilo".** Muitas informações privadas ou confidenciais **não** estão no rol: número no Cadastro de Pessoas Físicas (CPF), documento de identidade, endereço, renda, patrimônio, dívidas, nacionalidade, gosto musical, e-mail. Elas são dados pessoais e merecem proteção, mas não recebem o regime do art. 11. A banca costuma colocar num mesmo conjunto "nome, religião, CPF, nacionalidade, cidade" e perguntar quais são sensíveis: só a religião.

**Biometria e genética exigem vínculo.** A ressalva "quando vinculado a uma pessoa natural" indica que o que importa é o dado ligado a alguém. A digital usada na catraca da academia é biométrica e vinculada ao aluno: sensível.

### Dado que revela dado sensível: art. 11, § 1º

O regime dos sensíveis alcança também "**qualquer tratamento de dados pessoais que revele dados pessoais sensíveis e que possa causar dano ao titular**, ressalvado o disposto em legislação específica" (art. 11, § 1º). Isso cobre **inferências**: o histórico de compras numa farmácia pode revelar uma doença; a geolocalização frequente num templo pode revelar religião. Se o tratamento revela informação sensível e pode causar dano, aplicam-se as regras do art. 11, ainda que os dados de origem sejam comuns.

### O que muda quando o dado é sensível

O tratamento de dado sensível **só pode ocorrer** nas hipóteses do [art. 11](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm):

- **com consentimento** do titular ou de seu responsável legal, **de forma específica e destacada, para finalidades específicas** (inciso I); ou
- **sem consentimento**, quando **indispensável** para uma das hipóteses do inciso II: obrigação legal ou regulatória; tratamento compartilhado necessário à execução de políticas públicas pela administração; estudos por órgão de pesquisa (anonimização sempre que possível); exercício regular de direitos, inclusive em contrato e processo; proteção da vida ou da incolumidade física; tutela da saúde, exclusivamente por profissionais de saúde, serviços de saúde ou autoridade sanitária; garantia da prevenção à fraude e à segurança do titular em processos de identificação e autenticação de cadastro em sistemas eletrônicos, resguardados os direitos do art. 9º e **exceto** quando prevalecerem direitos e liberdades fundamentais do titular que exijam a proteção dos dados.

Três diferenças em relação ao art. 7º (dados comuns) aparecem em quase toda prova: o art. 11 **não tem legítimo interesse**, **não tem proteção do crédito** e exige que a hipótese seja **indispensável**. Em contrapartida, tem uma hipótese própria (prevenção à fraude na autenticação, alínea g). O detalhamento e a comparação completa estão no artigo sobre hipóteses legais.

**Sensível não é proibido.** O erro mais frequente é ler "dado sensível" como "dado que só pode ser tratado com consentimento" ou "dado cujo tratamento é vedado". A lei autoriza o tratamento, com hipóteses mais estreitas.

### Vedações específicas sobre saúde e vantagem econômica

- **§ 3º:** a comunicação ou o uso compartilhado de dados sensíveis **entre controladores com objetivo de obter vantagem econômica** **poderá** ser objeto de vedação ou de regulamentação pela autoridade nacional, ouvidos os órgãos setoriais do Poder Público.
- **§ 4º:** é **vedada** a comunicação ou o uso compartilhado entre controladores de dados sensíveis **referentes à saúde** com objetivo de obter vantagem econômica, **exceto** nas hipóteses relativas a prestação de serviços de saúde, de assistência farmacêutica e de assistência à saúde (incluídos os serviços auxiliares de diagnose e terapia), em benefício dos interesses dos titulares, e para permitir (I) a **portabilidade** solicitada pelo titular ou (II) as **transações financeiras e administrativas** resultantes do uso e da prestação desses serviços.
- **§ 5º:** é vedado às **operadoras de planos privados de assistência à saúde** o tratamento de dados de saúde para a prática de **seleção de riscos** na contratação de qualquer modalidade, assim como na contratação e exclusão de beneficiários.

**Aplicação ao caso da academia:** vender à seguradora o perfil de saúde dos clientes é uso compartilhado de dados de saúde com objetivo de vantagem econômica, fora das exceções de prestação de serviços de saúde em benefício do titular. O § 4º veda. **Variação:** se a academia apenas encaminha a avaliação física ao médico do aluno, a pedido dele, para acompanhamento clínico, não há objetivo de vantagem econômica com o dado.

**§ 2º e o Poder Público:** quando órgãos e entidades públicos tratarem sensíveis sem consentimento com base nas alíneas a (obrigação legal) e b (políticas públicas), deve ser dada **publicidade** à dispensa de consentimento, nos termos do art. 23, I.

### Dados de crianças e adolescentes não são, por definição, sensíveis

O rol do art. 5º, II, não inclui idade. Dados de crianças e adolescentes têm **regime próprio** (art. 14: melhor interesse; consentimento específico e em destaque de um dos pais ou responsável para crianças, com exceções), agora complementado pelo Estatuto Digital da Criança e do Adolescente (Lei nº 15.211/2025), estudado nos artigos próprios desta matéria. A Resolução do Conselho Diretor da ANPD (Resolução CD/ANPD) nº 2/2022 também trata a utilização de dados sensíveis **ou** de dados de crianças, adolescentes e idosos como critério específico de **alto risco** (Anexo I, art. 4º, II, d), o que mostra que são categorias diferentes, ambas de atenção reforçada. Atenção: o tratamento só é de alto risco nesse regulamento quando o critério específico se soma a **pelo menos um critério geral** (larga escala ou possibilidade de afetar significativamente interesses e direitos fundamentais, art. 4º, I); dado sensível sozinho não basta.

## Dado anonimizado e anonimização

A LGPD tem dois conceitos ligados:

- **Dado anonimizado** (art. 5º, III): dado relativo a titular que **não possa ser identificado**, considerando a utilização de **meios técnicos razoáveis e disponíveis na ocasião de seu tratamento**.
- **Anonimização** (art. 5º, XI): utilização de meios técnicos razoáveis e disponíveis **no momento do tratamento**, por meio dos quais um dado **perde a possibilidade de associação, direta ou indireta**, a um indivíduo.

O critério não é a impossibilidade absoluta de reidentificação; é a **razoabilidade** dos meios disponíveis **naquele momento**. Por isso a anonimização é relativa e datada: técnicas que bastavam há anos podem deixar de bastar.

### O efeito: o anonimizado não é dado pessoal, salvo reversão

O [art. 12](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) dá o efeito jurídico: os dados anonimizados **não serão considerados dados pessoais** para os fins da lei, **salvo** quando o processo de anonimização:

- **for revertido**, utilizando exclusivamente meios próprios; ou
- **puder ser revertido** com **esforços razoáveis**.

O § 1º diz como medir o razoável: **fatores objetivos**, tais como **custo e tempo** necessários para reverter o processo, de acordo com as **tecnologias disponíveis**, e a utilização exclusiva de meios próprios. O § 2º acrescenta que **poderão** ser considerados dados pessoais aqueles utilizados para **formação do perfil comportamental** de determinada pessoa natural, **se identificada**. O § 3º permite à autoridade nacional dispor sobre padrões e técnicas de anonimização e verificar sua segurança, **ouvido o Conselho Nacional de Proteção de Dados Pessoais** (o texto do § 3º usa esse nome; é o mesmo conselho que a lei hoje chama de Conselho Nacional de Proteção de Dados Pessoais e da Privacidade).

**LGPD × norma técnica.** Normas de segurança da informação podem definir anonimização como alteração **irreversível**. Na LGPD, o teste é a perda de associação por **meios técnicos razoáveis e disponíveis**, com a ressalva de reversão do art. 12. Num item que peça o conceito "segundo a LGPD", use o texto legal.

## Pseudonimização

A LGPD define pseudonimização no [art. 13, § 4º](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): tratamento por meio do qual um dado **perde a possibilidade de associação**, direta ou indireta, a um indivíduo, **senão pelo uso de informação adicional mantida separadamente pelo controlador em ambiente controlado e seguro**.

O critério que separa da anonimização é a **chave**: na pseudonimização, o controlador guarda a tabela que liga o código ao nome. Como a reversão é possível com **meios próprios**, o dado pseudonimizado **continua sendo dado pessoal**: a exclusão do art. 12 só beneficia o dado anonimizado e expressamente não vale quando a reversão pode ser feita com meios próprios.

**Exemplo:** o hospital substitui o nome dos pacientes pelo código "P-0381" e guarda, num servidor separado, a tabela que associa cada código a um prontuário identificado. É pseudonimização. **Contraexemplo:** o hospital agrega os dados em faixas etárias e totais por bairro, descarta os identificadores e não mantém nenhuma tabela de correspondência, de modo que nenhum paciente possa ser individualizado com esforço razoável. É anonimização.

### Onde a pseudonimização aparece: estudos em saúde pública

O conceito está dentro do art. 13, que trata de **estudos em saúde pública**. Nesses estudos, órgãos de pesquisa podem ter acesso a bases de dados pessoais, que serão tratados **exclusivamente dentro do órgão**, **estritamente** para a finalidade de estudo, mantidos em **ambiente controlado e seguro**, incluindo, **sempre que possível, a anonimização ou pseudonimização**, e observados padrões éticos. Ainda:

- a divulgação dos resultados **em nenhuma hipótese** poderá revelar dados pessoais (§ 1º);
- o órgão de pesquisa é **responsável pela segurança** da informação, **não permitida, em circunstância alguma, a transferência dos dados a terceiro** (§ 2º);
- o acesso será regulamentado pela autoridade nacional e pelas autoridades de saúde e sanitárias (§ 3º).

## Criptografia não é anonimização

Cifrar uma base protege os dados contra quem não tem a chave, mas quem tem a chave lê tudo. A LGPD trata esse tipo de medida no campo da **segurança**: no juízo de gravidade de um incidente, considera-se a comprovação de medidas técnicas que tornem os dados afetados **ininteligíveis** para terceiros não autorizados (art. 48, § 3º). O dado cifrado continua sendo pessoal; a cifra reduz o risco, não muda a natureza do dado.

## Onde a anonimização aparece na lei

| Dispositivo | Papel da anonimização |
| --- | --- |
| Art. 7º, IV, e art. 11, II, c | estudos por órgão de pesquisa: anonimização **sempre que possível** (não obrigatória em qualquer caso) |
| Art. 13 | estudos em saúde pública: anonimização **ou** pseudonimização sempre que possível |
| Art. 16, II e IV | conservação após o término do tratamento: para estudo por órgão de pesquisa (anonimização sempre que possível) ou para uso exclusivo do controlador, vedado acesso de terceiro, **desde que anonimizados** |
| Art. 18, IV | direito do titular a obter anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade |
| Art. 18, § 7º | a portabilidade não inclui dados já anonimizados pelo controlador |
| Art. 12, § 3º | a autoridade nacional pode fixar padrões e técnicas, ouvido o Conselho Nacional de Proteção de Dados Pessoais e da Privacidade (CNPD) |

## Caso progressivo: a rede de academias

1. **Ficha cadastral** (nome, CPF, telefone, plano contratado): dados pessoais comuns.
2. **Digital na catraca:** dado biométrico vinculado à pessoa, sensível. O tratamento precisa de hipótese do art. 11; a prevenção à fraude e à segurança do titular na autenticação (alínea g) é candidata, sempre com a pergunta sobre ser indispensável.
3. **Avaliação física com pressão arterial e lesões:** dado de saúde, sensível.
4. **Relatório para a seguradora:** uso compartilhado de dados de saúde com objetivo de vantagem econômica, vedado pelo art. 11, § 4º.
5. **Relatório pseudonimizado:** trocar nomes por códigos e enviar mantendo a tabela de correspondência não resolve. O dado continua pessoal e sensível.
6. **Estatística anonimizada:** "35% dos alunos treinam à noite", sem possibilidade razoável de individualização, não é dado pessoal (art. 12), e o § 4º do art. 11 deixa de ser o problema.

## Como a Cebraspe pode cobrar

Itens reais da Cebraspe, conferidos com o gabarito definitivo no corpus. Sem reprodução do enunciado nem lista de julgamentos; a descrição mostra a regra decisiva e a armadilha.

- **O rol dos sensíveis.** [Cebraspe, Tribunal de Contas do Estado do Rio Grande do Norte (TCE/RN) 2026, caderno 165_TCERN_005_01, item 69](https://cdn.cebraspe.org.br/concursos/tce_rn_25/arquivos/F76B359685CEB1E2FC5733837BC9E9D34C248F466B0C323B3C2D765582283A44.pdf), [Cebraspe, Agência Brasileira de Promoção de Exportações e Investimentos (ApexBrasil) 2022, caderno 711_APEX_BRASIL_CB1_01, questão 26 (múltipla escolha)](https://cdn.cebraspe.org.br/concursos/apex_brasil_22_2/arquivos/711_APEX_BRASIL_CB1_01.PDF), [Cebraspe, Conselho Nacional do Ministério Público (CNMP) 2023, caderno 814_CNMP_009_01, item 100](https://cdn.cebraspe.org.br/concursos/cnmp_23/arquivos/814_CNMP_009_01.PDF) e [Cebraspe, Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (IBAMA) 2022, caderno 651_IBAMA_CB1_01, item 14](https://cdn.cebraspe.org.br/concursos/ibama_21/arquivos/651_IBAMA_CB1_01.PDF) cobram o reconhecimento do rol (origem racial, religião, opinião política, saúde, vida sexual, genéticos e biométricos vinculados). [Cebraspe, Ministério do Planejamento e Orçamento (MPO) 2024, caderno 958_MPO_ANALISTA_008_01, item 95](https://cdn.cebraspe.org.br/concursos/mpo_24/arquivos/958_MPO_ANALISTA_008_01.PDF) apresenta uma lista mista e exige separar o que é sensível do que é apenas pessoal, como nacionalidade e documentos. [Cebraspe, CNMP 2023, caderno 814_CNMP_002_01, item 118](https://cdn.cebraspe.org.br/concursos/cnmp_23/arquivos/814_CNMP_002_01.PDF) e [Cebraspe, Petróleo Brasileiro S.A. (PETROBRAS) 2022, caderno 658_PETROBRAS_006_01, item 82](https://cdn.cebraspe.org.br/concursos/petrobras_21_ns/arquivos/658_PETROBRAS_006_01.PDF) exploram a fronteira entre dado pessoal (CPF, informação de pessoa identificável) e sensível.
- **Sensível ou anonimizado.** [Cebraspe, Superior Tribunal Militar (STM) 2025, caderno 072_STM_001_01, item 116](https://cdn.cebraspe.org.br/concursos/stm_25/arquivos/072_STM_001_01.pdf) troca as categorias: dados de saúde e vida sexual são sensíveis; o fato de serem sensíveis não os torna anonimizados.
- **Sensível não é proibido nem só por consentimento.** [Cebraspe, Agência Nacional de Telecomunicações (ANATEL) 2024, caderno 961_ANATEL_002_01, item 84](https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_002_01.PDF) parte de um dado sensível (convicção religiosa) para testar se o candidato aceita a falsa regra de que ele só pode ser tratado com consentimento.
- **Anonimizado e reversão.** [Cebraspe, Conselho Nacional de Desenvolvimento Científico e Tecnológico (CNPq) 2024, caderno 917_CNPQ_ANALISTA_002_01, item 72](https://cdn.cebraspe.org.br/concursos/cnpq_23/arquivos/917_CNPQ_ANALISTA_002_01.PDF) cobra o art. 12: o anonimizado não é dado pessoal, salvo quando a anonimização puder ser revertida com esforços razoáveis. [Cebraspe, PETROBRAS 2022, caderno 658_PETROBRAS_006_01, item 83](https://cdn.cebraspe.org.br/concursos/petrobras_21_ns/arquivos/658_PETROBRAS_006_01.PDF) pede a definição de dado anonimizado pelos meios técnicos razoáveis.
- **Anonimização × pseudonimização.** [Cebraspe, Empresa de Tecnologia e Informações da Previdência (DATAPREV) 2023, caderno 893_DATAPREV_020_01, item 70](https://cdn.cebraspe.org.br/concursos/dataprev_23/arquivos/893_DATAPREV_020_01.PDF) descreve a informação adicional mantida separadamente pelo controlador e testa se o candidato a atribui à anonimização. [Cebraspe, TCE/RN 2026, caderno 165_TCERN_005_01, item 113](https://cdn.cebraspe.org.br/concursos/tce_rn_25/arquivos/F76B359685CEB1E2FC5733837BC9E9D34C248F466B0C323B3C2D765582283A44.pdf) compara a definição de norma técnica de segurança da informação com a da LGPD.
- **Conservação para pesquisa.** [Cebraspe, Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio) 2022, caderno 654_ICMBIO_CB2_01, item 24](https://cdn.cebraspe.org.br/concursos/ICMBIO_21/arquivos/654_ICMBIO_CB2_01.PDF) cobra o art. 16, II: após o término do tratamento, a conservação para estudo por órgão de pesquisa é autorizada, garantida a anonimização sempre que possível.

## Questões inéditas para aprendizagem (autorais, Certo ou Errado)

**Não são questões de prova.**

**1.** Um aplicativo de mapas registra que um usuário frequenta, todas as sextas-feiras, o mesmo templo religioso, e usa essa informação para direcionar publicidade. Ainda que a geolocalização não seja, em si, dado pessoal sensível, o tratamento que revela convicção religiosa e pode causar dano ao titular submete-se às regras do art. 11 da LGPD.

**Gabarito: Certo.** É a regra do art. 11, § 1º, para tratamentos que revelam dados sensíveis.

**2.** Um órgão público que substitui os nomes dos beneficiários de um programa por códigos numéricos e guarda, em servidor separado e seguro, a tabela de correspondência, deixa de tratar dados pessoais, pois os dados passaram por processo de anonimização.

**Gabarito: Errado.** Há pseudonimização (art. 13, § 4º): a associação é possível pela informação adicional mantida pelo controlador. Como a reversão pode ser feita com meios próprios, o dado continua pessoal (art. 12).

**3.** Operadora de plano de saúde pode utilizar dados de saúde de proponentes para recusar a contratação de pessoas com doenças preexistentes, desde que obtenha consentimento específico e destacado de cada proponente.

**Gabarito: Errado.** O art. 11, § 5º, veda às operadoras o tratamento de dados de saúde para seleção de riscos na contratação de qualquer modalidade, assim como na contratação e exclusão de beneficiários. O consentimento não afasta uma vedação legal específica.

## Relações com outros temas

- [[3 - Materias/Protecao de Dados/02 - lgpd ambito de aplicacao conceitos e exclusoes|LGPD: âmbito de aplicação, conceitos do art. 5º e hipóteses de não aplicação]]: dado pessoal, tratamento e demais conceitos do art. 5º.
- [[3 - Materias/Protecao de Dados/04 - lgpd hipoteses legais consentimento e legitimo interesse|Hipóteses legais: consentimento, legítimo interesse e demais bases]]: comparação entre os arts. 7º e 11.
- [[3 - Materias/Protecao de Dados/05 - lgpd direitos dos titulares e procedimento|Direitos dos titulares: conteúdo, exercício e decisões automatizadas]]: anonimização, bloqueio e eliminação a pedido do titular; término do tratamento.
- [[3 - Materias/Administracao Publica/03 - transparencia acesso a informacao e protecao de dados|Transparência, acesso à informação e proteção de dados pessoais]]: princípio da não discriminação e demais princípios do art. 6º.
- O tratamento de dados de crianças e adolescentes é aprofundado nos artigos sobre o Estatuto Digital da Criança e do Adolescente (ECA Digital), na mesma matéria.

## Fontes

- [Lei nº 13.709/2018 (LGPD), texto compilado](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 5º (I, II, III, XI), 6º, IX, 7º, IV, 11, 12, 13, 14, 16, 18 (IV e § 7º) e 48, § 3º.
- [Resolução CD/ANPD nº 2/2022](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022): Anexo I, art. 4º.
