---
articleId: art-6ff3d1f31bfc40e0
articleAliases: ["3 - Materias/Administracao Geral/10 - ia generativa no trabalho publico e protecao de dados.md"]
title: "IA generativa no trabalho do setor público: supervisão, verificação e proteção de dados e de sigilo"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-24
aliases:
  - "Uso de inteligência artificial generativa no setor público"
  - "Supervisão humana e verificação de resultados de IA"
  - "IA generativa, dados pessoais e informações sigilosas"
---

# IA generativa no trabalho do setor público: supervisão, verificação e proteção de dados e de sigilo

## Problema de partida

Uma servidora de uma agência reguladora precisa, até o fim do dia, de uma nota técnica sobre um processo de fiscalização. Para ganhar tempo, ela cola em um assistente de inteligência artificial gratuito, disponível na internet, o relatório do processo, com nomes de titulares, descrições de problemas de saúde, trechos de um documento classificado como reservado e informações comerciais que a empresa fiscalizada pediu que fossem mantidas em segredo. Pede um resumo e uma minuta com "a jurisprudência aplicável". Recebe, em segundos, um texto bem escrito que cita três decisões judiciais. Duas delas não existem.

Em um só gesto, aconteceram quatro problemas: **dados pessoais**, inclusive sensíveis, foram enviados a um terceiro sem base nem contrato; **informação sigilosa** saiu do controle do órgão; **segredo comercial** de um regulado foi exposto; e um texto com **erros fabricados** quase virou documento oficial. A ferramenta não é o problema; o **uso sem regras, sem verificação e sem supervisão** é. Este artigo trata das aplicações, dos limites e dos deveres de quem usa inteligência artificial (IA) generativa no trabalho público.

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão pública, o subitem 6.5 (uso de inteligência artificial no trabalho do setor público: aplicações de IA generativa, supervisão humana, verificação de resultados e proteção de dados pessoais e de informações sigilosas). A parte técnica (arquiteturas, modelos de linguagem, difusão, alucinações) está em [[3 - Materias/Informatica/21 - ia generativa modelos llms difusao usos e limites|Inteligência artificial generativa: arquiteturas, modelos de fundação, difusão, aplicações e alucinações]]; vieses, explicabilidade e revisão humana em [[3 - Materias/Informatica/23 - etica em ia vieses discriminacao transparencia e revisao humana|Ética em inteligência artificial]].

## 1. O que a IA generativa faz, e por que erra

**Aprendizado de máquina** é o ramo da IA em que sistemas **reconhecem e reproduzem padrões** a partir de exemplos (experiência prévia), em vez de seguirem regras escritas uma a uma. **IA generativa** é a que usa esses padrões para **criar conteúdo novo**: texto, imagem, áudio, vídeo, código. Gerar uma imagem a partir de uma descrição em texto, produzir um áudio ou redigir um parágrafo são usos de IA generativa. Os **modelos de linguagem de grande escala** (em inglês, *large language models*, LLM) produzem texto prevendo, a cada passo, a continuação mais provável.

Daí decorrem três limites que todo usuário público precisa conhecer:

1. **Plausível não é verdadeiro.** O modelo gera o que **parece** correto. Pode inventar fatos, números, normas e decisões com aparência perfeita: são as chamadas **alucinações**. A IA generativa **acelera a produção** de conteúdo, mas **não garante veracidade**; exige verificação humana.
2. **Encadear comandos não corrige o erro.** Dividir a tarefa em uma sequência de pedidos (encadeamento de comandos, em inglês *prompt chaining*) pode melhorar a organização, mas **não garante consistência factual**: um erro na primeira etapa se **propaga** às seguintes.
3. **Opacidade.** Em muitos modelos, não é possível explicar por que a resposta saiu assim (problema de **explicabilidade** e **interpretabilidade**, típico dos modelos chamados de "caixa-preta"). E o modelo **não neutraliza vieses**: pode reproduzir os que estavam nos dados de treinamento, mesmo quando esses dados são diversos.

## 2. Onde a IA generativa ajuda no trabalho público

| Uso | Exemplo | Cuidado principal |
| --- | --- | --- |
| **Rascunho e revisão de textos** | Primeira versão de ofício, nota, resposta padrão | Conferir fatos, normas e tom; a assinatura é do servidor |
| **Linguagem simples** | Reescrever um aviso técnico para o cidadão | Verificar se o sentido jurídico se manteve |
| **Resumo e organização** | Resumir manifestações de uma consulta pública | Não inserir dados pessoais sem ferramenta autorizada; conferir se nada relevante foi omitido |
| **Classificação e triagem** | Agrupar reclamações por tema | Medir erro por grupo; revisão humana de casos limítrofes |
| **Apoio a análise** | Sugerir hipóteses e consultas sobre uma base de dados | Reproduzir os cálculos por meio confiável |
| **Atendimento** | Assistente que responde perguntas frequentes | Respostas validadas; caminho para atendimento humano |
| **Código e automação** | Rotinas para limpar dados | Revisar e testar antes de usar |

**Contraexemplo:** usar a IA para **decidir** sobre direitos de pessoas (conceder ou negar um pedido, aplicar sanção) sem revisão humana não é "uso de apoio": é decisão automatizada, com regime próprio (ver seção 3).

## 3. Supervisão humana: a responsabilidade não é transferida

**Supervisão humana** é a capacidade efetiva de uma pessoa **entender, acompanhar, corrigir e, se necessário, recusar** o resultado de um sistema de IA antes que ele produza efeitos. Três arranjos aparecem na literatura:

| Arranjo | Como funciona | Quando é adequado |
| --- | --- | --- |
| **Humano no circuito** (*human-in-the-loop*) | Cada resultado é revisto e aprovado por uma pessoa antes de valer | Decisões que afetam direitos; documentos oficiais |
| **Humano sobre o circuito** (*human-on-the-loop*) | O sistema age; uma pessoa monitora e pode intervir | Triagem de grande volume com amostragem e alertas |
| **Humano fora do circuito** | O sistema age sozinho | Só tarefas de baixo risco, sem efeito sobre pessoas |

**Referência normativa estrangeira (UE).** O Regulamento da IA da UE exige, para sistemas de **alto risco**, supervisão eficaz por **pessoas singulares** durante a utilização; quem supervisiona deve compreender capacidades e limitações do sistema, estar consciente do **"enviesamento da automatização"** (tendência a confiar automática ou excessivamente nos resultados), poder **não usar, ignorar, anular ou reverter** o resultado e **interromper** o sistema por um botão de «paragem» (Regulamento (UE) 2024/1689, art. 14, n.ºs 1 e 4, alíneas a, b, d e e). Para a identificação biométrica à distância, exige-se ainda verificação separada por **pelo menos duas pessoas** antes de qualquer decisão (n.º 5). Esses requisitos só se aplicam na UE a partir de 2/12/2027 ou 2/8/2028, conforme o tipo de sistema (art. 113, alínea c), e não obrigam a administração brasileira; servem como parâmetro de comparação.

<!-- fonte-conferida: Regulamento (UE) 2024/1689, versão consolidada de 27/07/2026 (Serviço das Publicações da UE, cópia no acervo assets/fontes-normativas/anpd/ue-2024-1689-ai-act-consolidado-2026-07-27-pt.xhtml.txt), art. 14, n.ºs 1, 4 (alíneas a, b, d, e) e 5, e art. 113, alínea c), i e ii (capítulo III, secções 1 a 3, aplicável em 2/12/2027 para o anexo III e em 2/8/2028 para o anexo I), relidos em 24/12/2026. -->
<!-- fonte-doutrinaria: a tipologia humano no, sobre e fora do circuito é apresentada no texto como formulação da literatura, sem atribuição a obra ou norma; não decide gabarito. Nenhuma norma brasileira específica sobre IA generativa na administração é afirmada neste artigo. (referência bibliográfica indicada, texto da obra não consultado nesta revisão) -->

**Supervisão real exige condições:** tempo para revisar, competência para entender o tema, informação sobre como o sistema funciona e **autoridade para discordar**. Um revisor que aprova 500 resultados por hora não supervisiona: carimba. Esse risco tem nome: **viés de automação**, a tendência de aceitar o que a máquina diz.

**A responsabilidade continua do agente público.** O servidor deve "exercer com zelo e dedicação as atribuições do cargo" (Lei nº 8.112/1990, art. 116, I); o texto que assina é dele, ainda que gerado com apoio de uma ferramenta. A IA é instrumento, não autora do ato administrativo.

**Decisões automatizadas sobre pessoas.** Quando uma decisão é tomada **unicamente** com base em tratamento automatizado de dados pessoais e afeta interesses do titular, ele pode pedir sua **revisão**, e o controlador deve informar, quando solicitado, os **critérios e procedimentos** usados (Lei Geral de Proteção de Dados Pessoais, LGPD, Lei nº 13.709/2018, art. 20, caput e § 1º). Se o controlador recusar com base em segredo comercial ou industrial, a ANPD pode fazer **auditoria de aspectos discriminatórios** (§ 2º).

## 4. Verificação de resultados

**Verificar** é conferir o resultado contra **fonte independente e confiável**, antes de usá-lo. Uma rotina mínima:

1. **Fatos e citações:** toda norma, decisão, número ou dado citado é conferido na **fonte primária** (o texto oficial da lei, o acórdão no sítio do tribunal, a base de dados de origem). Citação não encontrada é tratada como inexistente.
2. **Cálculos:** refeitos por meio confiável (planilha, sistema oficial).
3. **Completude:** o resumo omitiu algo relevante? Comparar com o original.
4. **Vieses:** o texto ou a classificação trata grupos de forma diferente sem justificativa?
5. **Adequação jurídica e de tom:** o conteúdo está de acordo com a competência do órgão e com a linguagem oficial?
6. **Registro:** documentar que houve uso de IA, para quê e como foi verificado, quando o resultado integra processo ou decisão.

A intensidade da verificação é **proporcional ao risco** do uso: um rascunho de mensagem interna pede menos que uma minuta de decisão sancionadora.

## 5. Proteção de dados pessoais ao usar IA generativa

Inserir dados pessoais em uma ferramenta de IA **é tratamento de dados pessoais**: a LGPD define tratamento como toda operação com dados, como "coleta, produção, recepção, classificação, utilização, acesso, reprodução, transmissão, distribuição, processamento, arquivamento, armazenamento, eliminação, avaliação ou controle da informação, modificação, comunicação, transferência, difusão ou extração" (art. 5º, X). Logo, todas as regras se aplicam:

| Regra | Dispositivo | Pergunta antes de usar a ferramenta |
| --- | --- | --- |
| **Hipótese legal** | LGPD, arts. 7º e 11; no Poder Público, arts. 7º, III, e 23 | O tratamento cabe na finalidade pública e na competência do órgão? |
| **Finalidade e necessidade** | Art. 6º, I e III | Preciso mesmo dos dados pessoais para esta tarefa? Posso **anonimizar ou retirar** nomes e identificadores antes? |
| **Dados sensíveis e de crianças** | Arts. 11 e 14 | Há dados de saúde, biometria, crianças? Exigem cuidado redobrado |
| **Segurança** | Art. 46 | A ferramenta tem controles adequados? Os dados ficam registrados ou são usados para treinar o modelo? |
| **Operador e instruções** | Art. 5º, VII, e art. 39 | O fornecedor trata os dados **em nome do órgão**, segundo suas instruções, por contrato? |
| **Transferência a entidades privadas** | Art. 26, § 1º | Há exceção que permita? Por exemplo, previsão legal ou respaldo em contrato (inciso IV) |
| **Transferência internacional** | Art. 33 | Os servidores do fornecedor estão em outro país? Há uma das hipóteses do art. 33? |
| **Relatório de impacto** | Art. 38 | O uso é de alto risco a ponto de justificar avaliação de impacto? |

**Ferramenta gratuita aberta ao público × ferramenta contratada.** Serviços gratuitos de uso geral costumam ter termos que permitem guardar e reutilizar o conteúdo enviado, e não há contrato que torne o fornecedor **operador** sujeito às instruções do órgão. Por isso, **não são adequados ao uso institucional com dados pessoais ou sigilosos**, ainda que sejam rápidos e convenientes. Um fornecedor que usa os dados recebidos para **finalidades próprias** (como treinar seus modelos) deixa de agir só "em nome do controlador", o que agrava o problema.

## 6. Proteção de informações sigilosas e de segredos

Além dos dados pessoais, o servidor lida com informações que a lei manda proteger por outras razões.

| Tipo de informação | Regra | Dispositivo |
| --- | --- | --- |
| **Informação sigilosa** (classificada) | "Aquela submetida temporariamente à restrição de acesso público em razão de sua imprescindibilidade para a segurança da sociedade e do Estado" | Lei de Acesso à Informação (LAI, Lei nº 12.527/2011), art. 4º, III |
| | É dever do Estado controlar seu acesso e divulgação; o acesso fica restrito a quem tem **necessidade de conhecer** e está **credenciado**; quem tem acesso fica **obrigado a resguardar o sigilo** | LAI, art. 25, caput, §§ 1º e 2º |
| | Pessoa física ou entidade privada que, por vínculo com o poder público, trata informações sigilosas deve garantir que seus empregados e prepostos observem as medidas de segurança | LAI, art. 26, parágrafo único |
| **Informação pessoal** relativa à intimidade, vida privada, honra e imagem | Acesso restrito, independentemente de classificação, por até **100 anos**, a agentes autorizados e à própria pessoa | LAI, art. 31, § 1º, I |
| **Dever funcional** | Guardar sigilo sobre assunto da repartição; a **revelação de segredo** apropriado em razão do cargo é hipótese de **demissão** | Lei nº 8.112/1990, arts. 116, VIII, e 132, IX |
| **Conduta ilícita** | Divulgar ou permitir a divulgação, ou acessar ou permitir acesso indevido, a informação sigilosa ou pessoal | LAI, art. 32, IV |
| **Informação privilegiada** | Divulgar ou usar informação privilegiada, em proveito próprio ou de terceiro, configura **conflito de interesses** | Lei nº 12.813/2013, arts. 3º, II, e 5º, I |
| **Segredos comercial e industrial** dos regulados | A ANPD deve **zelar** por sua observância | LGPD, art. 55-J, II |

**Aplicação ao caso.** Colar o trecho do documento reservado em uma ferramenta externa, sem credenciamento e fora do controle do órgão, é **permitir acesso indevido** a informação sigilosa (LAI, art. 32, IV) e descumprir o dever de guardar sigilo (Lei nº 8.112/1990, art. 116, VIII). O segredo comercial da empresa fiscalizada, que a ANPD deve proteger, também foi exposto.

## 7. Governança do uso de IA na organização

O uso seguro não depende só da prudência individual. A organização precisa de **regras e controles**, aplicando a gestão de riscos estudada na matéria de riscos:

- **política de uso** que diga quais tarefas podem usar IA, com que ferramentas e com que nível de supervisão;
- **ferramentas autorizadas**, contratadas com cláusulas de proteção de dados, segurança, localização e não reutilização dos dados;
- **classificação da informação** que diga o que pode ser inserido em cada ferramenta (público, interno, pessoal, sigiloso);
- **capacitação** sobre limites, verificação e proteção de dados;
- **avaliação de riscos** dos usos de maior impacto, com registro e monitoramento;
- **transparência** quando a IA for usada em serviços ou decisões que afetam o público.

A heterogeneidade de usos de IA em uma mesma rede de órgãos dificulta avaliar a consistência e comparar resultados; daí a importância de padrões comuns. E os desafios técnicos, regulatórios e jurídicos da IA **não estão superados**: a cautela continua sendo parte da competência profissional.

## Caso progressivo: a nota técnica

1. **Base.** A servidora cola o relatório com dados pessoais e sigilosos em assistente gratuito. *Leitura:* tratamento de dados pessoais sem operador contratado; acesso indevido a informação sigilosa; exposição de segredo comercial.
2. **Muda a ferramenta.** O órgão contrata solução em que o fornecedor atua como operador, segundo instruções, sem reutilizar dados e com segurança definida. *Leitura:* LGPD, arts. 39 e 46; risco reduzido, não eliminado.
3. **Muda o conteúdo.** Antes de enviar, a servidora retira nomes, identificadores e o trecho reservado. *Leitura:* necessidade e minimização; o sigiloso não entra.
4. **Muda a tarefa.** O sistema passa a sugerir a sanção a aplicar, e o coordenador assina sem ler. *Leitura:* viés de automação; supervisão apenas formal.
5. **Muda a verificação.** A servidora confere as três decisões citadas no sítio dos tribunais e descobre que duas não existem; refaz a fundamentação com fontes primárias. *Leitura:* verificação de resultados; plausível não é verdadeiro.
6. **Muda o público.** O órgão lança assistente para responder titulares sobre seus direitos. *Leitura:* respostas validadas, caminho para atendimento humano, aviso de uso de IA, monitoramento de erros.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo (status conferido ou validado), do corpus de referência da preparação; enunciados não reproduzidos.

- **IA generativa exige verificação.** Agência Nacional de Mineração (ANM) 2025, caderno 038_ANM_013_01, item 63: o item atribuía à IA generativa garantia de veracidade, além da rapidez.
- **Encadear comandos não garante consistência.** Tribunal de Contas do Distrito Federal (TCDF) 2026, Analista Administrativo de Controle Externo, área de Gestão, prova de conhecimentos específicos (P2), item 75: erros de uma etapa se propagam.
- **O que é IA generativa.** Ministério do Planejamento e Orçamento (MPO) 2024, 958_MPO_ANALISTA_007_01, itens 46 (gerar imagens a partir de texto) e 47 (criar conteúdos novos, inclusive áudio); no mesmo caderno, item 48 (aprendizado de máquina reconhece e reproduz padrões a partir de experiência prévia).
- **Explicabilidade e discriminação.** Tribunal de Contas da União (TCU) 2026, 142_TCUAUFC_001_01, itens 163 (modelos caixa-preta dificultam explicar previsões e decisões) e 164 (discriminação algorítmica).
- **Vieses não são neutralizados.** Ministério da Ciência, Tecnologia e Inovação, Instituto Nacional do Semiárido (MCTI/INSA) 2025, 036_MCTIINSA_014_01, item 103: dados diversos não garantem equidade.
- **Desafios não superados.** Tribunal Regional do Trabalho da 10ª Região (TRT-10) 2024, 050_TRT10_014_01, item 64: o item dava por superados os desafios técnicos, regulatórios e jurídicos da IA no Brasil.
- **Heterogeneidade de usos.** Tribunal Regional Federal da 6ª Região (TRF-6) 2024, 034_TRF6_022_01, item 64: o uso crescente e heterogêneo de IA nos tribunais dificulta avaliar consistência e comparabilidade.
- **Ferramentas gratuitas e uso corporativo.** Agência Nacional de Telecomunicações (ANATEL) 2025 (curso de formação), 074_ANATEL_001_01, item 75: ferramentas gratuitas da internet trazem riscos à segurança e à privacidade dos dados no uso institucional.

**Mecanismos de erro recorrentes:** atribuir à IA generativa garantia de verdade; supor que mais etapas ou mais dados eliminam erros e vieses; tratar a supervisão humana como formalidade; esquecer que inserir dados na ferramenta é tratamento sujeito à LGPD; ignorar o sigilo funcional e da LAI; dar por resolvidos os desafios regulatórios da IA.

## Questões inéditas para aprendizagem (autorais, Certo ou Errado)

**Não são questões de prova.**

**1.** Servidor que insere, em ferramenta de IA generativa de uso público e gratuito, relatório com nomes e dados de saúde de titulares realiza tratamento de dados pessoais, ao qual se aplicam os princípios e as hipóteses legais da LGPD.

**Gabarito: Certo.** Transmitir, processar e armazenar dados são operações de tratamento (art. 5º, X); dados de saúde são sensíveis (art. 5º, II, e art. 11).

**2.** A supervisão humana sobre sistema de IA está atendida sempre que um servidor assina o documento produzido pelo sistema, independentemente de ter condições de revisá-lo.

**Gabarito: Errado.** Supervisão exige capacidade efetiva de entender, corrigir e recusar o resultado; a assinatura sem revisão real é supervisão apenas formal (viés de automação).

**3.** Pela Lei de Acesso à Informação, quem obtém acesso a informação classificada como sigilosa fica obrigado a resguardar o sigilo, e divulgar ou permitir acesso indevido a ela constitui conduta ilícita do agente público.

**Gabarito: Certo.** Art. 25, § 2º, e art. 32, IV.

**4.** Se a ferramenta de IA generativa apresentar decisão judicial com número, data e ementa completos, o servidor pode citá-la em nota técnica sem consultar a fonte, já que o grau de detalhe indica a existência do precedente.

**Gabarito: Errado.** Modelos geram conteúdo plausível, inclusive com detalhes; a existência e o teor da decisão devem ser conferidos na fonte primária.

## Tensões e pegadinhas

- "Anonimizar os dados resolve tudo": **quase**; dados anonimizados não são considerados dados pessoais, salvo se a anonimização puder ser revertida com esforços razoáveis (LGPD, art. 12); a anonimização precisa ser efetiva, e informação sigilosa não pessoal continua protegida.
- "Se a ferramenta é contratada, não há mais risco": **errado**; reduz o risco de vazamento, mas não elimina erros, vieses nem a necessidade de verificação.
- "IA generativa é proibida no setor público": **errado**; o uso é legítimo com regras, supervisão e proteção de dados e sigilo.
- "O fornecedor da IA responde pelo erro do documento": **errado** perante a administração e o cidadão; o agente que assina responde pelo ato.

## Relações com outros temas

- [[3 - Materias/Evidencias Dados e IA/05 - ia responsavel e validacao de decisoes publicas|IA responsável e validação de decisões públicas]]: validação de decisões apoiadas por IA.
- [[3 - Materias/Governanca Riscos e Integridade/06 - riscos a direitos fundamentais ripd e grupos vulneraveis|Riscos a direitos e liberdades]]: discriminação algorítmica e relatório de impacto.
- [[3 - Materias/Regulacao/14 - dados e ia na atuacao regulatoria e fiscalizatoria|Dados, tecnologias digitais e IA na atuação regulatória e fiscalizatória]]: IA no trabalho do regulador.
- [[3 - Materias/Administracao Geral/09 - governanca de dados e interoperabilidade|Dados como ativo]]: qualidade e governança dos dados que alimentam a IA.

## Heurísticas

- **Plausível ≠ verdadeiro: conferir na fonte primária.**
- **Inserir dado na IA = tratar dado: LGPD inteira.**
- **Sigiloso não entra em ferramenta não autorizada.**
- **Supervisão é poder e condição de dizer não, não assinatura.**
- **Quanto maior o efeito sobre pessoas, mais humano no circuito.**

## Fontes

- [Lei nº 13.709/2018 (LGPD)](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 5º, II, VII e X; 6º, I e III; 7º, III; 11; 12; 14; 20; 23; 26, § 1º; 33; 38; 39; 46; 55-J, II.
- [Lei nº 12.527/2011 (LAI)](https://planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm): arts. 4º, III; 25; 26, parágrafo único; 31, § 1º, I; 32, IV.
- [Lei nº 8.112/1990](https://planalto.gov.br/ccivil_03/leis/l8112compilado.htm): arts. 116, I e VIII; 132, IX.
- [Lei nº 12.813/2013](https://www.planalto.gov.br/ccivil_03/_Ato2011-2014/2013/Lei/L12813.htm): arts. 3º, II, e 5º, I.
- Tipologia de supervisão humana, viés de automação e boas práticas de verificação: doutrina, sem citação literal.
- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo (status conferido ou validado).
