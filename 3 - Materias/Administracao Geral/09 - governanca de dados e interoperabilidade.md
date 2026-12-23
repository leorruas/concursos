---
articleId: art-2736c7e39b116679
articleAliases: ["3 - Materias/Administracao Geral/09 - governanca de dados e interoperabilidade.md"]
title: "Dados como ativo: qualidade, governança de dados, interoperabilidade e uso de evidências"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
aliases:
  - "Gestão orientada por dados"
  - "Governança de dados e qualidade dos dados"
  - "Interoperabilidade e dados abertos no setor público"
---

# Dados como ativo: qualidade, governança de dados, interoperabilidade e uso de evidências

## Problema de partida

A coordenação de fiscalização de uma agência reguladora quer descobrir quais empresas concentram reclamações de titulares de dados para priorizar a fiscalização. Ela tem três fontes: o sistema de reclamações, os comunicados de incidentes e a lista de processos sancionadores. Ao cruzar, descobre que a mesma empresa aparece com cinco grafias diferentes, que metade dos comunicados não traz o número de inscrição no Cadastro Nacional da Pessoa Jurídica (CNPJ), que ninguém sabe quem é o responsável por corrigir o cadastro e que outra agência tem dados úteis, mas em formato que não conversa com os sistemas da primeira.

Os dados existem; o que falta é tratá-los **como ativo**: com **qualidade** conhecida, com **regras e responsáveis** (governança), capazes de **circular** entre sistemas e órgãos (interoperabilidade) e de **sustentar decisões** (evidências), sem violar a proteção de dados pessoais.

**O que o edital da Agência Nacional de Proteção de Dados (ANPD) cobra:** em Gestão pública, o subitem 6.3 (gestão orientada por dados: dados como ativo institucional, qualidade e governança de dados, interoperabilidade e uso de evidências na tomada de decisão). A diferença entre dado, informação, indicador e métrica está em [[3 - Materias/Informatica/24 - dado informacao variavel atributo indicador e metrica|Dado, informação, variável, atributo, indicador e métrica]]; limpeza e dimensões técnicas de qualidade em [[3 - Materias/Informatica/25 - transformacao de dados limpeza agregacao e qualidade|Transformação de dados: limpeza, tratamento de nulos, agregação e dimensões de qualidade]].

## 1. Dados como ativo institucional

Tratar dados como **ativo institucional** significa reconhecer que eles têm **valor** (sustentam serviços, políticas e decisões), **custo** (coleta, armazenamento, manutenção), **risco** (vazamento, erro, uso indevido) e **ciclo de vida** (coleta, armazenamento, uso, compartilhamento, retenção, descarte), e que, como qualquer ativo, precisam de **inventário, responsáveis e regras**.

O critério que distingue uma organização que trata dados como ativo: ela **sabe que dados tem**, **quem responde por eles**, **qual a sua qualidade** e **para que podem ser usados**. A Lei do Governo Digital (Lei nº 14.129/2021) obriga os órgãos a divulgar na internet "o inventário de bases de dados produzidos ou geridos no âmbito do órgão ou instituição, bem como catálogo de dados abertos disponíveis" (art. 29, § 2º, XI).

**Ativo, e também passivo.** Dados pessoais geram obrigações e riscos. Guardar dado que não se usa não é patrimônio: aumenta o risco e contraria o princípio da **necessidade**, que limita o tratamento "ao mínimo necessário para a realização de suas finalidades" (Lei Geral de Proteção de Dados Pessoais, LGPD, Lei nº 13.709/2018, art. 6º, III).

## 2. Qualidade dos dados

**Qualidade dos dados** é a adequação dos dados ao uso pretendido. A doutrina de gestão de dados a mede por dimensões:

| Dimensão | Pergunta | Falha no caso |
| --- | --- | --- |
| **Exatidão** (acurácia) | O dado corresponde à realidade? | Empresa cadastrada com endereço antigo |
| **Completude** | Os campos necessários estão preenchidos? | Comunicados de incidente sem CNPJ |
| **Consistência** | O mesmo fato aparece igual em todas as bases? | Cinco grafias para a mesma empresa |
| **Atualidade** (tempestividade) | O dado está atualizado para o uso? | Lista de processos atualizada só uma vez por ano |
| **Validade** (conformidade) | O dado segue o formato e as regras definidas? | CNPJ com número de dígitos errado |
| **Unicidade** | Cada entidade aparece uma vez só? | Mesmo titular cadastrado três vezes |

<!-- pendente-fonte: as dimensões de qualidade, os papéis de governança de dados (DAMA-DMBOK) e os níveis de interoperabilidade seguem a doutrina; o Decreto nº 10.046/2019 (governança no compartilhamento de dados na administração federal), o Decreto nº 8.777/2016 (política de dados abertos) e o Decreto nº 10.160/2019 (governo aberto) não estão na pasta de fontes e não são descritos aqui. -->

**A lei usa esse vocabulário.**

- Para o titular de dados pessoais, o princípio da **qualidade dos dados** garante "exatidão, clareza, relevância e atualização dos dados, de acordo com a necessidade e para o cumprimento da finalidade de seu tratamento" (LGPD, art. 6º, V).
- Na transparência ativa de dados, o poder público deve descrever as bases "com informação suficiente sobre estrutura e semântica dos dados, inclusive quanto à sua **qualidade** e à sua **integridade**" (Lei nº 14.129/2021, art. 29, § 1º, III), disponibilizá-las com **completude** e no maior grau de **granularidade** possível (V) e com **atualização periódica**, mantido o histórico (VI).
- O mecanismo de interoperabilidade deve "aumentar a confiabilidade dos cadastros de cidadãos [...] tornando-as devidamente qualificadas e consistentes" (art. 39, II), e as pessoas podem **verificar a exatidão, a correção e a completude** de seus dados nos registros de referência e **monitorar o acesso** a eles (art. 40, § 1º).

**Qualidade não é perfeição.** O nível exigido depende do uso: um dado bom para estatística agregada pode ser insuficiente para notificar uma pessoa. E inconsistências na base **não impedem** a abertura de dados pedida pela sociedade (Lei nº 14.129/2021, art. 32, na parte promulgada após veto).

## 3. Governança de dados

**Governança de dados** é o exercício de **autoridade, controle e tomada de decisão** sobre os dados: quem decide o quê, com que regras, e quem responde. **Gestão de dados** é a execução: coletar, armazenar, tratar, proteger, disponibilizar. A relação é a mesma de governança e gestão em geral: a governança **define e supervisiona**; a gestão **executa**.

**O que a governança de dados define:**

- **políticas e padrões** (nomenclatura, formatos, classificação, retenção, descarte);
- **papéis e responsabilidades**;
- **metadados e catálogo** (o que cada dado significa, de onde vem, quem responde);
- **requisitos de qualidade** e como medi-los;
- **regras de acesso, segurança e compartilhamento**, inclusive de dados pessoais;
- **processos de decisão** para conflitos (duas áreas que definem "empresa ativa" de formas diferentes).

**Papéis típicos** (nomes variam entre referenciais):

| Papel | Responsabilidade | No caso |
| --- | --- | --- |
| **Alta administração** | Patrocina, aprova a política, arbitra conflitos e cobra resultados | Conselho Diretor aprova a política de dados da agência |
| **Comitê ou escritório de governança de dados** | Coordena, propõe padrões, monitora a qualidade | Comitê com representantes das áreas |
| **Proprietário ou gestor do dado** (área de negócio) | Decide sobre o uso e responde pelo conteúdo | Coordenação de fiscalização responde pelo cadastro de regulados |
| **Curador** (em inglês, *data steward*) | Mantém definições, regras de qualidade e corrige problemas no dia a dia | Servidor que padroniza as grafias e o CNPJ |
| **Custodiante** (área de tecnologia) | Guarda e opera a infraestrutura, aplica controles técnicos | Equipe de tecnologia mantém o banco e as cópias de segurança |

**Três regras que a banca cobra:**

1. **Governança de dados não é tarefa só da tecnologia da informação.** Envolve as áreas de negócio, que conhecem o significado e o uso dos dados; a tecnologia custodia.
2. **Papéis não se dispensam por automação.** Ferramentas ajudam a medir qualidade e a catalogar, mas alguém precisa decidir e responder.
3. **Governança de dados é também gestão de riscos.** Regras de classificação, proteção, retenção e descarte previnem incidentes e sua repetição; um processo de gestão de dados inclui classificar, proteger, reter e descartar.

## 4. Interoperabilidade

**Interoperabilidade** é a capacidade de sistemas e organizações **trocarem dados e usá-los com o mesmo significado**, sem retrabalho manual. A doutrina distingue níveis:

| Nível | O que precisa combinar | Exemplo |
| --- | --- | --- |
| **Técnico** | Conexão e protocolos de troca | Interface de programação que permite um sistema consultar outro |
| **Sintático** | Formato e estrutura | Ambos usam o mesmo formato de arquivo e os mesmos campos |
| **Semântico** | Significado | "Empresa ativa" significa a mesma coisa nos dois órgãos; vocabulários e ontologias ajudam, mas **não garantem** interpretação idêntica em qualquer contexto |
| **Organizacional** e **legal** | Processos, responsabilidades e base jurídica para trocar | Acordo entre os órgãos, com finalidade definida e respeito à LGPD |

No governo federal, padrões de interoperabilidade de governo eletrônico regulam o uso de tecnologias da informação e comunicação no Poder Executivo federal para viabilizar essa troca.

**O que a lei manda:**

- **Interoperabilidade de sistemas e promoção de dados abertos** é princípio do governo digital (Lei nº 14.129/2021, art. 3º, XIV).
- Os órgãos que detêm ou gerem bases de dados, inclusive como controladores de dados pessoais, devem gerir suas ferramentas considerando a **interoperabilidade**, "respeitados as restrições legais, os requisitos de segurança da informação e das comunicações, as limitações tecnológicas e a relação custo-benefício", a **otimização de custos** e a **proteção de dados pessoais** (art. 38).
- O mecanismo de interoperabilidade tem por finalidade aprimorar a gestão de políticas, aumentar a confiabilidade dos cadastros, viabilizar meios unificados de identificação do cidadão, facilitar a troca entre órgãos e tratar as bases a partir do número do Cadastro de Pessoas Físicas (CPF) (art. 39); aos dados pessoais tratados por esse mecanismo **aplica-se a LGPD** (art. 39, parágrafo único).
- **Registros de referência** são a "informação íntegra e precisa oriunda de uma ou mais fontes de dados [...] sobre elementos fundamentais para a prestação de serviços e para a gestão de políticas públicas" (art. 4º, X). **Nova base de dados só pode ser criada quando esgotadas as possibilidades de usar os registros de referência existentes** (art. 40, § 2º).
- Os órgãos arcam com os **custos de adaptação** de seus sistemas para a interoperabilidade (art. 41).
- Os prestadores de serviço devem **eliminar, inclusive por interoperabilidade, exigências desnecessárias** ao usuário e **eliminar a replicação de registros**, salvo por desempenho ou segurança (art. 24, IV e V).
- Na LGPD, os dados do Poder Público "deverão ser mantidos em formato interoperável e estruturado para o uso compartilhado", com vistas à execução de políticas públicas, à prestação de serviços, à descentralização e ao acesso pelo público (art. 25).

**Interoperar não é compartilhar sem limites.** O **uso compartilhado** de dados pessoais pelo Poder Público deve atender a **finalidades específicas** de execução de políticas públicas e **atribuição legal**, respeitados os princípios da LGPD (art. 26). A transferência a **entidades privadas** é **vedada**, salvo exceções (art. 26, § 1º), e o compartilhamento entre órgãos ocorre **em ambiente seguro** e **quando indispensável** para o serviço (Lei nº 14.129/2021, art. 3º, IX). O regime do tratamento pelo Poder Público está em [[3 - Materias/Protecao de Dados/10 - lgpd no setor publico tratamento e compartilhamento|Proteção de dados no setor público: tratamento, compartilhamento e LAI]].

## 5. Dados abertos e governo como plataforma

**Dados abertos** são "dados acessíveis ao público, representados em meio digital, estruturados em formato aberto, processáveis por máquina, referenciados na internet e disponibilizados sob licença aberta que permita sua livre utilização, consumo ou tratamento por qualquer pessoa, física ou jurídica" (Lei nº 14.129/2021, art. 4º, IV). **Dado acessível ao público** é o que não está sob sigilo ou restrição de acesso nos termos da Lei de Acesso à Informação (art. 4º, V). Por isso, **dados sigilosos ou com restrição de acesso não são dados abertos**.

**Regras da abertura** (art. 29, § 1º, e arts. 30 a 36):

- **publicidade** das bases de dados **não pessoais** como regra e **sigilo como exceção**; dados legíveis por máquina, em formato aberto, com **permissão irrestrita de uso**;
- **respeito à privacidade** dos dados pessoais e sensíveis;
- **qualquer interessado** pode pedir a abertura de uma base, **sem precisar dizer por quê** (art. 30, caput e § 4º), com os prazos e procedimentos da Lei de Acesso à Informação (§ 2º); bases que não contenham informações protegidas por lei são **automaticamente passíveis de abertura** (§ 6º);
- a negativa por custo desproporcional exige **análise técnica** de inviabilidade orçamentária (art. 34, parágrafo único);
- para **pesquisa acadêmica** e **monitoramento e avaliação de políticas**, os gestores podem disponibilizar dados de pessoas físicas e jurídicas desde que **anonimizados** antes os protegidos por sigilo ou restrição (art. 36).

**Governo como plataforma** (art. 4º, VII) é a etapa seguinte: o Estado oferece infraestrutura e dados para que a própria sociedade crie serviços e análises, com uso "preferencialmente anonimizado" e resguardadas as hipóteses legais de tratamento (art. 3º, XXIII).

**Transparência útil exige granularidade.** Publicar só totais agregados, sem detalhar unidade, natureza da despesa, credor e objeto, limita o controle social; e publicar em formato pouco acessível ou sem padrão aberto não garante transparência.

## 6. Uso de evidências na tomada de decisão

A governança pública deve "manter processo decisório orientado pelas evidências, pela conformidade legal, pela qualidade regulatória, pela desburocratização e pelo apoio à participação da sociedade" (Decreto nº 9.203/2017, art. 4º, VIII) e contar com "instrumentos de promoção do processo decisório fundamentado em evidências" (art. 6º, parágrafo único, III). Os prestadores de serviço digital devem "realizar a gestão das suas políticas públicas com base em dados e em evidências por meio da aplicação de inteligência de dados em plataforma digital" (Lei nº 14.129/2021, art. 24, VII).

**O que significa, na prática:**

1. **Começar pela pergunta**, não pelos dados disponíveis: que decisão precisa ser tomada?
2. **Usar dados de qualidade conhecida** e declarar suas limitações.
3. **Combinar fontes**: dados administrativos, pesquisas, dados qualitativos.
4. **Analisar com método** e de forma **iterativa**: modelos de processo de mineração de dados, como o CRISP-DM (*Cross-Industry Standard Process for Data Mining*: entendimento do negócio, entendimento dos dados, preparação, modelagem, avaliação, implantação), admitem voltar às etapas anteriores.
5. **Estruturar o não estruturado** quando necessário: textos de reclamações podem virar registros estruturados por extração, classificação e normalização.
6. **Decidir com julgamento**: dados apoiam a decisão, não a substituem; em contextos complexos, decisões puramente intuitivas tendem a ser piores que decisões informadas por dados, mas correlação não é causalidade e números exigem interpretação (ver [[3 - Materias/Evidencias Dados e IA/03 - inferencias falacias e falsos positivos|Inferências, falácias e falsos positivos]]).

Na própria ANPD, a fiscalização prioriza a "atuação baseada em evidências e riscos regulatórios" (Resolução do Conselho Diretor da ANPD, Res. CD/ANPD nº 1/2021, Anexo, art. 17, II).

## Caso progressivo: o cruzamento de reclamações

1. **Base.** Três bases sem padrão comum. *Leitura:* dados existem, mas sem qualidade conhecida nem governança.
2. **Muda a governança.** O Conselho Diretor aprova política de dados; a fiscalização é declarada proprietária do cadastro de regulados e designa um curador. *Leitura:* papéis definidos; não é só tarefa da tecnologia.
3. **Muda a qualidade.** O CNPJ vira campo obrigatório e validado; as grafias são unificadas pelo CNPJ. *Leitura:* completude, validade e unicidade.
4. **Muda a troca.** A agência combina com outra agência um formato e um vocabulário comum e uma base legal para o compartilhamento. *Leitura:* interoperabilidade técnica, sintática, semântica e organizacional; uso compartilhado com finalidade específica (LGPD, art. 26).
5. **Muda a proposta.** Um técnico sugere criar uma base nova de empresas, em vez de usar o cadastro oficial de pessoas jurídicas. *Leitura:* só se esgotadas as possibilidades dos registros de referência (Lei nº 14.129/2021, art. 40, § 2º).
6. **Muda o destino.** A agência publica, em formato aberto, estatísticas agregadas de reclamações por setor, sem dados pessoais. *Leitura:* dados abertos; dados pessoais dos reclamantes ficam fora.
7. **Muda a decisão.** A fiscalização prioriza os setores com mais reclamações graves por milhão de titulares. *Leitura:* decisão baseada em evidências, com denominador adequado.

## Como a Cebraspe pode cobrar

Questões reais com gabarito definitivo (status conferido ou validado), do corpus de referência da preparação; enunciados não reproduzidos.

- **Governança de dados não é só da tecnologia da informação.** Fundação de Previdência Complementar do Servidor Público Federal do Poder Executivo (FUNPRESP-EXE) 2025, caderno 040_FUNPRESPEXE_009_01, item 75 (envolve as áreas de negócio) e item 81 (papéis e responsabilidades não são dispensáveis por automação).
- **Governança de dados e riscos.** Tribunal de Contas da União (TCU) 2026, 142_TCUAUFC_001_01, item 121 (ligada à prevenção de eventos de risco e da recorrência de incidentes) e item 123 (a divisão de papéis entre a equipe de governança de dados e a alta administração estava descrita de forma incorreta).
- **Gestão de dados.** Agência Nacional de Mineração (ANM) 2024, 038_ANM_025_01, item 73 (processo com classificação, proteção, retenção e descarte).
- **Interoperabilidade semântica.** Tribunal de Contas do Estado do Acre (TCE-AC) 2024, 993_TCE_AC_009_01, item 64: ontologias não garantem interpretação idêntica independentemente do contexto.
- **Dados abertos e sigilo.** Ministério do Planejamento e Orçamento (MPO) 2024, 958_MPO_ANALISTA_003_01, item 98: dados sigilosos ou com restrição de acesso não são dados abertos (coerente com a Lei nº 14.129/2021, art. 4º, IV e V).
- **Transparência e formato.** Secretaria de Estado do Planejamento, Gestão e Patrimônio de Alagoas (SEPLAG-AL) 2026, 188_SEPLAGAL_001_01, itens 77 (governo eletrônico não garante transparência com informação em formato pouco acessível e sem padrão aberto) e 78 (só dados agregados limitam o controle social).
- **Decisão com dados.** Superior Tribunal Militar (STM) 2025, 072_STM_002_01, itens 80 (decisões puramente intuitivas não superam as baseadas em dados em contextos complexos) e 81 (etapas do processo racional de solução de problemas); STM 2025, 072_STM_001_01, item 67 (padrões de coleta evitam informações divergentes); ANM 2024, 038_ANM_001_01, item 58 (decisão organizacional busca reduzir incerteza); FUNPRESP-EXE 2025, 040_FUNPRESPEXE_009_01, item 74 (decisões não prescindem de análise de dados).
- **Método e técnica.** ANM 2024, 038_ANM_023_01, item 105 (CRISP-DM é iterativo); TCE-AC 2024, 993_TCE_AC_014_01, item 62 (tratamento estatístico permite avaliar programas quantitativamente); Ministério da Ciência, Tecnologia e Inovação, Instituto Nacional do Semiárido (MCTI/INSA) 2025, 036_MCTIINSA_014_01, item 87 (uso de grandes volumes de dados para mapear comportamento); Tribunal de Contas do Estado do Rio Grande do Norte (TCE-RN) 2026, 165_TCERN_012_01, item 79 (o COBIT 2019, *Control Objectives for Information and Related Technologies*, inclui dados gerenciados entre os objetivos da cascata de metas). Na mesma linha, Tribunal de Contas do Distrito Federal (TCDF) 2026, Analista Administrativo de Controle Externo, área de Gestão, prova de conhecimentos específicos (P2), item 72: dados não estruturados podem ser convertidos em registros estruturados por extração, classificação e normalização.
- **Decisão baseada em evidência na gestão da qualidade.** Justiça Eleitoral (concurso unificado) 2024, 988_CPNUJE_001_01, item 70: no sistema de gestão da qualidade, as decisões se baseiam em fatos e indicadores; o item misturava crenças e opiniões entre as bases da decisão.

**Mecanismos de erro recorrentes:** atribuir a governança de dados só à tecnologia; supor que ferramentas dispensam responsáveis; tratar interoperabilidade como compartilhamento irrestrito; dizer que vocabulários garantem significado idêntico em qualquer contexto; incluir dados sigilosos entre os abertos; achar que publicar totais agregados basta para o controle social; tratar dados como substitutos do julgamento.

## Questões inéditas para aprendizagem (autorais, Certo ou Errado)

**Não são questões de prova.**

**1.** Conforme a Lei nº 14.129/2021, órgão federal que precise de dados sobre cidadãos pode criar nova base de dados sempre que isso for mais conveniente que integrar seus sistemas aos registros de referência existentes.

**Gabarito: Errado.** Nova base só pode ser criada quando esgotadas as possibilidades de utilização dos registros de referência existentes (art. 40, § 2º).

**2.** O pedido de abertura de base de dados da administração pública deve indicar os motivos que o justificam, para que o órgão avalie o interesse público envolvido.

**Gabarito: Errado.** São vedadas exigências relativas aos motivos determinantes da solicitação (art. 30, § 4º).

**3.** Pela LGPD, o uso compartilhado de dados pessoais pelo Poder Público deve atender a finalidades específicas de execução de políticas públicas e atribuição legal dos órgãos, respeitados os princípios de proteção de dados.

**Gabarito: Certo.** Art. 26, caput.

**4.** Em governança de dados, a área de tecnologia da informação, por custodiar os sistemas, é a responsável por definir o significado dos dados e as regras de seu uso pelas áreas finalísticas.

**Gabarito: Errado.** O significado e as regras de uso cabem às áreas de negócio (proprietárias e curadoras), sob a governança; a tecnologia é custodiante.

## Tensões e pegadinhas

- "Quanto mais dados guardados, maior o ativo": **errado**; dados desnecessários aumentam risco e contrariam a necessidade.
- "Interoperabilidade dispensa base legal para compartilhar dados pessoais": **errado**; aplica-se a LGPD (Lei nº 14.129/2021, art. 39, parágrafo único).
- "Inconsistências na base justificam negar a abertura": **errado** (art. 32, parte promulgada).
- "Gestão orientada por dados é decidir pelo que os dados mostram, sem juízo": **errado**; evidências informam o julgamento.

## Relações com outros temas

- [[3 - Materias/Administracao Geral/08 - servicos publicos digitais centrados no usuario|Serviços públicos digitais centrados no usuário]]: interoperabilidade para eliminar exigências.
- [[3 - Materias/Protecao de Dados/10 - lgpd no setor publico tratamento e compartilhamento|Proteção de dados no setor público]]: limites do compartilhamento.
- [[3 - Materias/Evidencias Dados e IA/01 - perguntas fontes e qualidade da evidencia|Perguntas, fontes e qualidade da evidência]]: qualidade da evidência.
- [[3 - Materias/Regulacao/14 - dados e ia na atuacao regulatoria e fiscalizatoria|Dados, tecnologias digitais e IA na atuação regulatória e fiscalizatória]]: dados no trabalho do regulador.

## Heurísticas

- **Ativo = inventário + responsável + qualidade + regra de uso.**
- **Governança decide e supervisiona; gestão executa; tecnologia custodia.**
- **Interoperar = trocar com o mesmo significado, com base legal.**
- **Aberto: não pessoal, não sigiloso, legível por máquina, uso livre; pedir não exige motivo.**
- **Evidência informa, não substitui, o julgamento.**

## Fontes

- [Lei nº 14.129/2021 (Governo Digital)](https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14129.htm): arts. 3º, IX, XIV e XXIII; 4º, IV, V, VII e X; 24, IV, V e VII; 29, § 1º, I a VI e VIII, e § 2º, XI; 30; 32 (parte promulgada); 34; 36; 38 a 41.
- [Lei nº 13.709/2018 (LGPD)](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): arts. 6º, III e V; 25; 26.
- [Decreto nº 9.203/2017](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2017/Decreto/D9203.htm): arts. 4º, VIII; 6º, parágrafo único, III.
- [Resolução CD/ANPD nº 1/2021](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/resolucao-cd-anpd-no1-2021): Anexo, art. 17, II.
- Dimensões de qualidade, papéis de governança de dados (DAMA-DMBOK, guia de conhecimento em gestão de dados da Data Management Association), níveis de interoperabilidade e CRISP-DM: doutrina, sem citação literal.
- Questões reais: corpus de referência da preparação ANPD 2026, gabarito definitivo (status conferido ou validado).
