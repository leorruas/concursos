---
articleId: art-4dd681f097d8445a
articleAliases: ["3 - Materias/Protecao de Dados/18 - afericao de idade e supervisao parental.md"]
title: "Aferição de idade e supervisão parental"
type: "conceito"
status: "ativo"
created: 2026-12-23
updated: 2026-12-23
---

# Aferição de idade e supervisão parental

Um site de apostas pede ao usuário que clique em "tenho mais de 18 anos". Uma loja de aplicativos envia ao app de mensagens a data de nascimento completa do usuário. Um aplicativo infantil oferece controle parental, mas a tela de desativação aparece em destaque e a de ativação fica escondida. **Qual dessas práticas atende ao Estatuto Digital da Criança e do Adolescente?** Nenhuma. A **Lei nº 15.211/2025 (ECA Digital)** e o **Decreto nº 12.880/2026** organizam dois instrumentos complementares: a **aferição de idade**, que permite ao fornecedor saber se o usuário é criança ou adolescente e adequar a experiência; e a **supervisão parental**, que permite aos pais acompanhar e limitar o uso. Ambos têm limites: proteger sem vigiar, coletar o mínimo e respeitar a autonomia progressiva.

**O que o edital cobra (concurso de 2026/27 da Agência Nacional de Proteção de Dados (ANPD), Cargo 3, Proteção de Dados, subitens 3.7 e 3.8):** mecanismos de aferição de idade e supervisão parental. Os conceitos de produto direcionado, acesso provável, loja de aplicações e sistema operacional estão em [[3 - Materias/Protecao de Dados/17 - eca digital ambito conceitos e deveres de prevencao|ECA Digital: âmbito, conceitos e deveres de prevenção]].

## Vocabulário: aferir, verificar, sinalizar, autodeclarar

O decreto distingue (Decreto nº 12.880/2026, art. 2º, IV a VII):

| Termo | O que é | Confiabilidade |
| --- | --- | --- |
| **aferição de idade** | termo **geral**: procedimentos para **verificar, estimar ou inferir** idade ou faixa etária (documentos, biometria, padrões de uso e outros meios idôneos) | variável |
| **verificação de idade** | aferição **específica de alto grau de confiabilidade**, nos termos fixados pela ANPD, que **confere a veracidade** do atributo etário | alta |
| **sinal de idade** | informação ou credencial que **atesta** idade ou faixa etária ao fornecedor **sem revelar dados pessoais adicionais** | depende de quem emite |
| **autodeclaração** | o próprio usuário indica idade ou faixa etária, **sem evidências adicionais** | mínima |

Toda verificação é aferição, mas nem toda aferição é verificação. Onde a lei pede "verificação" e veda autodeclaração, uma estimativa por padrão de uso pode não bastar.

## Quando a idade precisa ser verificada: conteúdo impróprio e proibido

**Regra (ECA Digital, art. 9º):** quem disponibiliza conteúdo, produto ou serviço **impróprio, inadequado ou proibido para menores de 18 anos** deve adotar **medidas eficazes** para impedir o acesso por crianças e adolescentes, com **mecanismos confiáveis de verificação de idade a cada acesso**, **vedada a autodeclaração** (§ 1º). Conteúdo pornográfico é impróprio por definição legal (§ 2º), e provedores de pornografia devem **impedir a criação de contas** por crianças e adolescentes (§ 3º).

**O decreto separa duas situações:**

- **Impróprio ou inadequado** (conforme a classificação indicativa): pode ser disponibilizado **cumulativamente** com classificação indicativa, segurança por padrão desde a concepção proporcional aos riscos e **supervisão parental efetiva** com bloqueio configurável (art. 14); a ANPD pode exigir **medidas adicionais** (parágrafo único).
- **Proibido** por lei (rol do art. 15, § 1º: armas, munições e explosivos; bebidas alcoólicas; produtos fumígenos, inclusive dispositivos eletrônicos para fumar; produtos que causem dependência; fogos de artifício perigosos; jogos de azar, apostas e loterias; **caixas de recompensa**; conteúdo pornográfico; serviços de acompanhantes; aplicações de encontros de cunho sexual; outros vedados por lei): o fornecedor deve **verificar a idade** com mecanismos eficazes e **impedir efetivamente** o acesso (art. 15, caput). Nos itens de apostas a encontros sexuais (incisos VI a X), deve ainda **vedar contas** de crianças e adolescentes e **identificar e remover** as existentes (§ 2º).

**Regras de execução do decreto:**

- **Pornografia:** verificação própria que impeça acesso inclusive a prévias, imagens, títulos ou legendas (art. 16, § 1º); conteúdo educativo, artístico, informativo, jornalístico, de saúde, livros sem imagens e música **não** são pornográficos para esse fim (§ 2º); a ANPD pode **reenquadrar** o conteúdo a qualquer tempo (§ 3º); interação sexual com sistemas de inteligência artificial (IA) **equipara-se** a pornografia (§ 4º). Em plataformas que permitam ver esse conteúdo, para usuário não cadastrado, sem idade verificada ou em conta operada por criança ou adolescente, o padrão é **ocultar ou desfocar**, ou exigir verificação para desbloquear, **vedada a autodeclaração** (art. 17).
- **Comércio de produtos proibidos** (incisos I a VII): verificação no **cadastro**, com bloqueio por padrão da compra, ou na **aquisição**; usuário não cadastrado fica bloqueado por padrão (art. 18).
- **Redes sociais** com conteúdo proibido: criar **versões sem** esse conteúdo (dispensada a verificação) **ou** verificar idade (art. 19).
- **Lojas e sistemas operacionais** devem **impedir** apps de **apostas não autorizadas** e os que não apresentem verificação de idade (art. 21).
- **Dispensas:** serviços com **controle editorial**, conteúdo licenciado e conteúdo musical ou literário ficam dispensados de aferição se tiverem **perfis infantis** e **supervisão parental**; conteúdo **jornalístico e esportivo** com controle editorial não sujeito à classificação indicativa também é dispensado (art. 22).

## Aferição de idade em toda a cadeia (ECA Digital, arts. 10 a 15)

**Por que a cadeia?** Um aplicativo isolado tem dificuldade de saber a idade de quem o usa. A lei distribui o dever:

1. **Todo fornecedor** de produto direcionado ou de acesso provável adota mecanismos para **experiências adequadas à idade**, respeitadas a autonomia progressiva e a diversidade socioeconômica (art. 10).
2. **Lojas de aplicações e sistemas operacionais** (art. 12) devem: (I) aferir idade ou faixa etária com medidas **proporcionais, auditáveis e tecnicamente seguras**, observados os princípios da Lei Geral de Proteção de Dados Pessoais (LGPD); (II) permitir que os pais configurem **supervisão parental voluntária**; (III) fornecer **sinal de idade** aos provedores por **interface de programação de aplicações (API)** segura, exclusivamente para os fins da lei. O sinal observa **minimização**, vedado compartilhamento contínuo, automatizado e irrestrito (§ 1º). O **download** por crianças e adolescentes depende de **consentimento dos pais**, **vedada a presunção** em caso de silêncio (§ 2º).
3. **Os fornecedores** recebem o sinal (art. 14), **mas** devem ter **mecanismos próprios** para impedir acesso a conteúdo inadequado à faixa etária (parágrafo único).
4. **Ninguém se exime:** cumprir o capítulo não afasta a responsabilidade dos demais agentes da cadeia, que garantem **de forma solidária** a proteção integral (art. 15).

**O decreto detalha o sinal** (art. 25): é **gratuito**; limitado ao **estritamente necessário** para confirmar a idade mínima, **vedado** enviar data de nascimento exata, identidade civil ou dados de perfilamento (§ 1º). Para emiti-lo, lojas e sistemas operacionais pedem a **declaração** de idade na criação da conta, **aferem** por método confiável fixado pela ANPD (preferencialmente **credenciais verificáveis**), permitem **contestação e retificação** e evitam **múltiplas contas** para burla (§ 2º); pedem autorização dos pais para download e informam a **classificação indicativa** antes (§ 3º). Se a aferição do fornecedor **divergir** do sinal, prevalece a **alternativa mais protetiva** (§ 4º). Quem recebe o sinal adequa a experiência e **continua responsável** pela efetividade (art. 26, §§ 1º e 3º); serviços acessados por **navegador** devem aferir a idade, podendo usar sinais (§ 2º). Todo fornecedor que afira idade deve permitir **contestação** (art. 27).

## Princípios da aferição (Decreto nº 12.880/2026, art. 24)

A aferição observa: **proporcionalidade** ao risco; **acurácia, robustez e confiabilidade**; **vedação de uso para outra finalidade** (inclusive perfis comportamentais, § 1º; ECA Digital, art. 13); **minimização**; **privacidade**; **vedação ao compartilhamento contínuo, automatizado e irrestrito**; **segurança**; **vedação à rastreabilidade** da identidade e do histórico de verificações; **interoperabilidade** entre soluções públicas e privadas; **inclusão e não discriminação**; **transparência e auditabilidade**. Documento usado na aferição: só o dado de idade; a imagem ou cópia é **eliminada de modo imediato e irreversível** (§ 3º).

## Papel do poder público e da ANPD na aferição

- O poder público **pode** atuar como **regulador, certificador ou promotor** de soluções de verificação, com **participação social** (consulta pública) (ECA Digital, art. 11).
- A **ANPD** regulamenta requisitos mínimos de **transparência, segurança e interoperabilidade** da aferição (decreto, art. 24, § 2º; ECA Digital, art. 12, § 3º); disciplina a **certificação** de soluções, diretamente ou por **entidades acreditadoras** (art. 30); pode determinar **medidas técnicas adicionais contra burla**, sem vigilância massiva (art. 29); e define **etapas de implementação**, com abordagem responsiva, recomendações e prioridades de monitoramento (art. 49).
- O **Ministério da Gestão e da Inovação em Serviços Públicos** pode oferecer **soluções públicas gratuitas** de verificação de idade (art. 28) e solução para confirmar o **vínculo** entre criança e responsável (art. 20).

## Supervisão parental (ECA Digital, arts. 16 a 18)

**Fundamento:** a criança e o adolescente têm direito de ser **educados, orientados e acompanhados** pelos pais quanto ao uso da internet, e a estes cabe o **cuidado ativo e contínuo** com ferramentas adequadas à idade (art. 3º, parágrafo único).

**Deveres do fornecedor:**

- informar pais, responsáveis, crianças e adolescentes, **independentemente da aquisição** do produto, sobre riscos e medidas de segurança e privacidade (art. 16);
- oferecer ferramentas **acessíveis e fáceis** de supervisão; informar sobre elas em local de fácil acesso; exibir **aviso claro e visível** quando a supervisão estiver ativa e quais controles foram aplicados; e oferecer funções para **limitar e monitorar o tempo de uso** (art. 17, I a IV).

**Configurações-padrão das ferramentas** (art. 17, § 4º): o **mais alto nível de proteção**, com, no mínimo: restrição de comunicação com usuários não autorizados; limitação de recursos que estendem artificialmente o uso (reprodução automática, recompensas por tempo, notificações); ferramentas de acompanhamento do uso saudável; visualização e limitação do tempo; **controle sobre sistemas de recomendação**, com opção de **desativação**; restrição ao compartilhamento da **geolocalização** e aviso sobre rastreamento; educação digital midiática; **revisão regular das ferramentas de inteligência artificial**, com possibilidade de desabilitar funções não essenciais; e, quando viável, conexão a serviços de **suporte emocional**.

**O que os pais devem poder fazer** (art. 18): ver, configurar e gerenciar conta e privacidade; **restringir compras**; **identificar os adultos** com quem a criança se comunica; ver **métricas de tempo de uso**; ativar e desativar salvaguardas; ter informações e controles **em português**.

**Vedações e limites:**

- informações sobre as ferramentas devem ser adequadas à idade e **não incentivar a desativação** das salvaguardas (art. 18, § 1º);
- é **vedado** projetar ou manipular **interfaces** para comprometer a autonomia ou a escolha do usuário, especialmente se enfraquecerem a supervisão (art. 18, § 2º);
- a supervisão é orientada pelo **melhor interesse** e pelo **desenvolvimento progressivo** (art. 17, § 2º): não é vigilância total sobre o adolescente.

**Papel da ANPD:** fixa por regulamento **diretrizes e padrões mínimos** de supervisão parental (art. 17, § 1º); o fornecedor **pode** submeter seus mecanismos à apreciação da ANPD, mas isso **não é pré-requisito** para usá-los ou oferecer o produto (§ 3º).

**Produtos de monitoramento infantil** (art. 19): garantem a **inviolabilidade** de imagens, sons e informações captadas; **informam a criança**, em linguagem apropriada, de que está sendo monitorada; e orientam-se pelo melhor interesse.

**Embalagens:** equipamentos eletrônicos com acesso à internet trazem **adesivo** em português alertando os pais (ECA Digital, art. 38); até a regulamentação da ANPD, aparelhos com embalagem exclusivamente direcionada a crianças trazem mensagem padrão fixada pelo decreto (Decreto nº 12.880/2026, art. 50).

## Caso progressivo: as três práticas do início

1. **Site de apostas com "tenho mais de 18 anos":** apostas são **proibidas** a crianças e adolescentes; exige-se verificação eficaz, vedada a autodeclaração, e vedação de contas (ECA Digital, art. 9º; decreto, arts. 15 e 18). Prática ilegal.
2. **Loja que envia data de nascimento completa:** o sinal de idade deve revelar apenas o necessário para confirmar a idade mínima; data exata é vedada (decreto, art. 25, § 1º).
3. **App com desativação em destaque:** viola a vedação de incentivar a desativação e de manipular interfaces (art. 18, §§ 1º e 2º); as configurações-padrão devem ter a proteção mais alta (art. 17, § 4º).
4. **Variação:** se a loja aferir 15 anos e o app, por padrão de uso, estimar 11, o app aplica a alternativa **mais protetiva** (decreto, art. 25, § 4º).

## Como a Cebraspe pode cobrar

Não há, no corpus de questões reais, itens da Cebraspe sobre aferição de idade e supervisão parental no ECA Digital. A banca tende a cobrar: vedação da autodeclaração; distinção entre aferição e verificação; quem fornece o sinal de idade e o que ele pode conter; o caráter não obrigatório da submissão dos mecanismos à ANPD; e as listas mínimas dos arts. 17 e 18.

## Itens autorais (não são questões de prova)

**Item autoral (não é questão de prova).** Para impedir o acesso de adolescentes a conteúdo pornográfico, é suficiente que o provedor exija do usuário a declaração de ter mais de dezoito anos, desde que a declaração seja renovada a cada acesso.

**Gabarito: Errado.** Exigem-se mecanismos confiáveis de verificação a cada acesso, **vedada a autodeclaração** (ECA Digital, art. 9º, § 1º).

**Item autoral (não é questão de prova).** O sinal de idade fornecido por lojas de aplicações aos provedores pode incluir a data de nascimento do usuário, desde que transmitido por interface segura.

**Gabarito: Errado.** O sinal limita-se ao estritamente necessário para confirmar a idade mínima, vedado o envio de data de nascimento exata, identidade civil ou dados de perfilamento (Decreto nº 12.880/2026, art. 25, § 1º).

**Item autoral (não é questão de prova).** O fornecedor pode submeter seus mecanismos de supervisão parental à apreciação da ANPD, mas essa submissão não é pré-requisito para oferecê-los ao público.

**Gabarito: Certo.** ECA Digital, art. 17, § 3º. Errado seria exigir aprovação prévia da ANPD.

**Item autoral (não é questão de prova).** Se a idade aferida pelo próprio fornecedor divergir do sinal de idade enviado pelo sistema operacional, o fornecedor deve adotar as medidas correspondentes à alternativa mais protetiva para crianças e adolescentes.

**Gabarito: Certo.** Decreto nº 12.880/2026, art. 25, § 4º.

**Item autoral (não é questão de prova).** As ferramentas de supervisão parental devem permitir aos pais identificar os perfis de adultos com os quais a criança se comunica e restringir compras e transações financeiras.

**Gabarito: Certo.** ECA Digital, art. 18, II e III.

**Item autoral (não é questão de prova).** Recebido o sinal de idade da loja de aplicações, o fornecedor fica isento de responsabilidade pela adequação etária do serviço.

**Gabarito: Errado.** O recebimento do sinal não isenta o fornecedor da responsabilidade pela efetividade da adequação (decreto, art. 26, § 3º), e ele deve ter mecanismos próprios (ECA Digital, art. 14, parágrafo único).

## Relações com outros temas

- [[3 - Materias/Protecao de Dados/16 - dados de criancas e adolescentes lgpd e eca digital|Tratamento de dados pessoais de crianças e adolescentes]]: finalidade única dos dados de aferição e consentimento para download.
- [[3 - Materias/Protecao de Dados/19 - jogos eletronicos publicidade e redes sociais no eca digital|Jogos eletrônicos, caixas de recompensa, publicidade digital e redes sociais]]: verificação nas redes sociais e nas caixas de recompensa.
- [[3 - Materias/Protecao de Dados/15 - protecao integral e melhor interesse no ambiente digital|Proteção integral, melhor interesse e direitos de crianças e adolescentes no ambiente digital]]: autonomia progressiva e vedação de vigilância massiva.

## Fontes

- [Lei nº 15.211/2025 (ECA Digital)](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm): arts. 3º, parágrafo único, 9º a 19 e 38.
- [Decreto nº 12.880/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12880.htm): arts. 2º, IV a VII, 14 a 30, 49 e 50.
