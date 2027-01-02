---
articleId: art-818a6bdff1647253
articleAliases: ["3 - Materias/Ingles/14 - voz ativa passiva e foco informacional em ingles.md"]
title: "Voz Ativa, Passiva e Foco Informacional em Textos Institucionais em Inglês"
tags:
  - ingles
  - voz-passiva
  - voz-ativa
  - foco-informacional
  - impessoalizacao
  - cebraspe
  - camara-dos-deputados
---

# Voz Ativa, Passiva e Foco Informacional em Textos Institucionais em Inglês

A alternância entre **voz ativa (*active voice*)** e **voz passiva (*passive voice*)** afeta tanto a estrutura gramatical quanto a apresentação da informação. Para ler e comparar versões de uma frase, é necessário distinguir agente, paciente, tempo/aspecto e **foco informacional (*theme and rheme*)**. A omissão do agente pode ser relevante em relatórios institucionais, mas não comprova, isoladamente, uma escolha deliberada de ocultação.

A passiva é um recurso possível em textos legislativos, governamentais e jornalísticos, com distribuição variável conforme o gênero. Não há levantamento neste material que demonstre sua predominância nesses textos ou a frequência dos tipos de questões. Para avaliar transposições em exercícios C/E, verifique:
1. Se a transposição entre as vozes preserva o tempo gramatical e o aspecto verbal originais (a conjugação do verbo auxiliar *BE*);
2. Se há um objeto ou complemento que possa virar sujeito da passiva;
3. Se o agente da passiva (*by-agent*) foi indevidamente distorcido ou inferido sem suporte textual.

---

## 1. Estrutura Canônica da Voz Passiva e Foco Informacional

A transformação passiva redistribui as funções sintáticas da oração, convertendo o paciente/objeto da ativa no sujeito gramatical que abre o período:

```
[Voz Ativa]:  [Agente / Sujeito] + [Verbo Transitivo] + [Paciente / Objeto Direto]
                     ↓                                         ↓
[Voz Passiva]: [Paciente / Sujeito] + [BE no mesmo tempo/modo] + [Particípio Passado] + [by + Agente Opcional]
```

```mermaid
graph TD
    classDef raiz fill:#fff8e7,stroke:#d4a373,stroke-width:2px,color:#2b2b2b;
    classDef criterio fill:#faedcd,stroke:#d4a373,stroke-width:1.5px,color:#2b2b2b;
    classDef opcao fill:#ffffff,stroke:#d4a373,stroke-width:1px,color:#2b2b2b;

    R["Voz Passiva em Inglês Institucional"]:::raiz --> C1["Funções Discursivas"]:::criterio
    R --> C2["Regras de Transposição"]:::criterio
    R --> C3["Passiva com Dois Objetos"]:::criterio

    C1 --> O1["Impessoalidade Administrativa<br/>Foco no resultado e no fato legislativo<br/>Omissão de agente irrelevante ou confidencial"]:::opcao
    C2 --> O2["BE no tempo exato da ativa<br/>has approved -> has been approved<br/>will debate -> will be debated"]:::opcao
    C3 --> O3["Objeto Indireto como Sujeito:<br/>The Chamber gave the rapporteur time -> The rapporteur was given time"]:::opcao
```

### 1.1. Motivações Discursivas para o Emprego da Voz Passiva

Em relatórios, pareceres e notícias, a voz passiva pode deslocar a atenção para o que aconteceu ou para quem recebeu a ação. Veja alguns efeitos possíveis:

1. **Impessoalidade e Objetividade:** Destaca a ação institucional e o interesse público (*The annual budget report was published*), evitando a personificação individualizada de decisões burocráticas.
2. **Desconhecimento ou Irrelevância do Agente:** Quando a identidade do agente não é conhecida com precisão ou não acrescenta informação útil (*The computer servers were targeted by an external cyberattack*).
3. **Coesão e Continuidade Temática (*Information Packaging*):** Mantém como sujeito gramatical o elemento que já vinha sendo debatido no parágrafo (*theme*), empurrando a informação nova para o final (*rheme*).
4. **Agente não nomeado:** *Procedural deadlines were not met* informa que os prazos não foram cumpridos. A frase, sozinha, não diz quem foi responsável nem se o autor quis esconder alguém.

---

## 2. Tabela de Transposição de Tempos Verbais para a Voz Passiva

Um risco importante em reescritas é alterar o tempo ou o aspecto verbal durante a transposição da voz ativa para a passiva. Para conservar a referência temporal e aspectual, a nova construção precisa manter os valores correspondentes por meio dos auxiliares apropriados, incluindo **BE** e, quando cabível, **HAVE**:

| Tempo / Aspecto | Voz Ativa | Voz Passiva (Sujeito + BE conjugado + Past Participle) |
| :--- | :--- | :--- |
| **Simple Present** | *The committee **approves** the bill.* | *The bill **is approved** by the committee.* |
| **Simple Past** | *The committee **approved** the bill.* | *The bill **was approved** by the committee.* |
| **Present Continuous** | *The committee **is reviewing** the bill.* | *The bill **is being reviewed** by the committee.* |
| **Past Continuous** | *The committee **was reviewing** the bill.* | *The bill **was being reviewed** by the committee.* |
| **Present Perfect** | *The committee **has finalized** the report.* | *The report **has been finalized** by the committee.* |
| **Past Perfect** | *The committee **had finalized** the report.* | *The report **had been finalized** by the committee.* |
| **Future (Will)** | *The committee **will debate** the reform.* | *The reform **will be debated** by the committee.* |
| **Modais (Modal Verbs)** | *The plenary **must verify** the quorum.* | *The quorum **must be verified** by the plenary.* |

> [!WARNING]
> **Atenção ao aspecto contínuo na passiva:**
> Se a voz ativa for *The auditors are analyzing the expenditures*, a passiva legítima é *The expenditures are being analyzed*. Propor *The expenditures are analyzed* elimina o aspecto progressivo/contínuo da ação, alterando o sentido do texto original e tornando o item do Cebraspe **ERRADO**.

---

## 3. Particularidades da Voz Passiva no Padrão Cebraspe

### 3.1. Verbos Ditransitivos (Dois Objetos: Direto e Indireto)

Com verbos como *give* e *grant*, a passiva pode pôr em primeiro plano o que foi dado ou quem recebeu. Não é necessário presumir preferência da banca: confira qual participante o enunciado coloca como sujeito e se a informação foi preservada.

- **Ativa:** *The Presidency granted **the rapporteur** (Obj. Indireto) **an extension** (Obj. Direto).*
- **Passiva com quem recebeu como sujeito:**
  *The rapporteur **was granted** an extension by the Presidency.* (O relator recebeu uma prorrogação).
- **Passiva com Objeto Direto como Sujeito:**  
  *An extension **was granted to** the rapporteur by the Presidency.*

### 3.2. Passiva Preposicionada (*Prepositional Passive*)

Em construções como *deal with*, o complemento da preposição pode virar sujeito da passiva. Nessa reescrita, a preposição permanece. Já *The chair arrived* não tem objeto que possa virar sujeito. Veja [Cambridge Grammar: formas da passiva](https://dictionary.cambridge.org/grammar/british-grammar/passive-forms).

- **Ativa:** *The committee **dealt with** the ethical allegations.*
- **Passiva:** *The ethical allegations **were dealt with** by the committee.*
- **Ativa:** *Observers **called for** immediate administrative scrutiny.*
- **Passiva:** *Immediate administrative scrutiny **was called for** by observers.*
- Se uma proposta apagar *with* em *The allegations were dealt with*, ela não preserva a construção que significa lidar com as alegações.

---

## 4. Questões Comentadas no Estilo Cebraspe

### Questão 1
*(Inédita: estilo Cebraspe / Câmara dos Deputados – Analista Legislativo)*

*Text segment: "The special commission is currently examining the proposed constitutional amendments to ensure alignment with fiscal responsibility standards."*

**Item:** The sentence "The proposed constitutional amendments are currently being examined by the special commission" is grammatically correct and preserves every piece of explicitly stated information from the excerpt.

- ( ) Certo
- ( ) Errado

**Gabarito: Errado**  
**Comentário:** *Are currently being examined* preserva a forma progressiva na passiva, com concordância correta e agente expresso. Porém, a reescrita elimina a finalidade **to ensure alignment with fiscal responsibility standards**. Assim, a frase proposta é gramatical, mas não conserva integralmente o conteúdo informativo original. Uma transformação fiel manteria a finalidade: *The proposed constitutional amendments are currently being examined by the special commission to ensure alignment with fiscal responsibility standards.*

---

### Questão 2
*(Inédita: estilo Cebraspe / Câmara dos Deputados – Analista Legislativo)*

*Text segment: "The presiding officer granted the opposition leaders additional time to analyze the budgetary revisions."*

**Item:** In the sentence "The opposition leaders were granted additional time to analyze the budgetary revisions", the grammatical shift to the passive voice results in an error because only direct objects can function as grammatical subjects in English passive structures.

- ( ) Certo
- ( ) Errado

**Gabarito: Errado**  
**Comentário:** Na Língua Inglesa, os verbos ditransitivos admitem com perfeição e preferência que o objeto indireto de pessoa (*the opposition leaders*) seja alçado a sujeito da voz passiva (*The opposition leaders were granted additional time*). A assertiva do item é falsa ao aplicar uma restrição típica da gramática tradicional da Língua Portuguesa à sintaxe do inglês.

---

### Questão 3
*(Inédita: estilo Cebraspe / Câmara dos Deputados – Analista Legislativo)*

*Text segment: "Administrative technicians have finalized the security audit on the electronic voting terminals."*

**Item:** The meaning and grammatical tense of the text segment would be strictly preserved if it were rewritten as: "The security audit on the electronic voting terminals was finalized by administrative technicians".

- ( ) Certo
- ( ) Errado

**Gabarito: Errado**  
**Comentário:** A voz ativa original emprega o *Present Perfect* ("have finalized"), que denota relevância presente. A proposta de reescrita transpôs a oração para o *Simple Past* passivo ("was finalized"), apagando o aspecto perfeito original e quebrando a correspondência estrita de tempos verbais. A forma correta seria "has been finalized".

---

### Questão 4
*(Inédita: estilo Cebraspe / Câmara dos Deputados – Analista Legislativo)*

*Text segment: "Internal auditors must strictly monitor discretionary procurement expenditures throughout the fiscal year."*

**Item:** The fragment can be correctly converted into the passive voice as: "Discretionary procurement expenditures must strictly be monitored by internal auditors throughout the fiscal year."

- ( ) Certo
- ( ) Errado

**Gabarito: Certo**  
**Comentário:** A transposição passiva de verbos com modal (*must monitor*) é realizada por meio da estrutura *modal + be + particípio* (*must be monitored*). O advérbio "strictly" pode intercalar-se entre o modal e o auxiliar sem prejuízo sintático. O paciente converteu-se em sujeito e o agente foi explicitado por "by internal auditors".

---

### Questão 5
*(Inédita: estilo Cebraspe / Câmara dos Deputados – Analista Legislativo)*

*Text segment: "The parliamentary inquiry committee has carefully looked into the whistleblower allegations."*

**Item:** In the passive voice, the sentence is correctly rewritten as: "The whistleblower allegations have been carefully looked by the parliamentary inquiry committee."

- ( ) Certo
- ( ) Errado

**Gabarito: Errado**  
**Comentário:** O verbo *look into* é um *prepositional verb* inseparável que significa investigar/examinar. Na transposição passiva, a preposição *into* **deve ser obrigatoriamente retida** após o particípio: "The whistleblower allegations have been carefully looked **into** by...". A omissão da preposição corrompe a gramaticalidade e o significado do verbo.

---

### Questão 6
*(Inédita: estilo Cebraspe / Câmara dos Deputados – Analista Legislativo)*

*Text segment: "Official legislative summaries were disseminated to the press without partisan interference."*

**Item:** In the sentence above, the passive voice is employed to highlight the action and the distributed material, leaving the specific individual agents unexpressed.

- ( ) Certo
- ( ) Errado

**Gabarito: Certo**  
**Comentário:** O item descreve com perfeita propriedade a função discursiva da voz passiva com omissão de agente (*agentless passive*): colocar em primeiro plano os sumários e sua divulgação, deixando o agente não identificado. A frase permite observar esse **efeito de foco informacional**, sem demonstrar a intenção psicológica de quem a redigiu ou garantir, por si só, impessoalidade institucional.

---

## 4.1. Transformações progressivas: evento, agente e finalidade

**Caso original autoral:** *The research team is reviewing the applications to identify incomplete records.*

O núcleo é uma ação em curso (*is reviewing*), com agente (*the research team*), paciente (*the applications*) e finalidade (*to identify incomplete records*).

**Transformação fiel:** *The applications are being reviewed by the research team to identify incomplete records.* A passiva mantém aspecto progressivo, agente e finalidade, alterando o elemento em foco.

**Transformação incompleta:** *The applications are being reviewed by the research team.* A frase é correta, mas omite a finalidade. Em um item que exija preservar **todas as informações explícitas**, essa perda importa.

**Transformação com mudança temporal:** *The applications were reviewed by the research team to identify incomplete records.* O *simple past* não preserva o aspecto em andamento que o *present progressive* expressava.

**Omissão legítima em outro comando:** *The applications are being reviewed to identify incomplete records.* O agente deixa de ser expresso. Se o item pedir apenas uma passiva gramatical que mantenha ação e finalidade, isso pode ser suficiente; se exigir preservação de todos os participantes, não.

**Item adicional A (inédito, C/E).** The full passive transformation preserves the progressive aspect and the purpose of the review.

**Gabarito: Certo.** *Are being reviewed* preserva o aspecto; *to identify incomplete records* mantém o propósito.

**Item adicional B (inédito, C/E).** The incomplete transformation is ungrammatical because it omits the purpose clause.

**Gabarito: Errado.** Omitir um adjunto de finalidade pode reduzir a informação, mas não torna a frase agramatical.

**Item adicional C (inédito, C/E).** The simple past transformation explicitly presents the review as an ongoing action at the moment of speaking.

**Gabarito: Errado.** *Were reviewed* situa a ação no passado sem o mesmo aspecto progressivo.

**Item adicional D (inédito, C/E).** A passive sentence without a *by*-phrase proves that the writer intended to conceal the identity of the agent.

**Gabarito: Errado.** A ausência do agente pode servir a vários propósitos discursivos; a intenção de ocultar não é demonstrável apenas pela escolha da voz.

**Fonte de consulta:** [Cambridge Dictionary, passive voice](https://dictionary.cambridge.org/grammar/british-grammar/passive-voice).

---

## 5. Relações com Outros Artigos e Síntese de Revisão

- **Pré-requisitos e Vínculos Teóricos:**
  - [[3 - Materias/Ingles/08 - informacoes explicitas inferencias e limites da deducao|Informações explícitas, inferências e limites da dedução em língua inglesa no padrão Cebraspe]]: A voz passiva sem agente impede a inferência indevida de que um ator específico praticou o ato.
  - [[3 - Materias/Ingles/12 - estrutura de frases negacao interrogacao e inversao sintatica em ingles|Estrutura de Frases, Negação, Interrogação e Inversão Sintática em Inglês]]: Foco informacional e estruturação temática da oração em inglês.
  - [[3 - Materias/Ingles/13 - tempos verbais aspecto e sequencia temporal em ingles|Tempos Verbais, Aspecto e Sequência Temporal em Textos Institucionais em Inglês]]: A conservação do tempo e do aspecto de *BE* durante a transposição passiva.
  - [[3 - Materias/Ingles/15 - modalizacao possibilidade obrigacao deducao e conselho em ingles|Modalização em Inglês: Possibilidade, Obrigação, Dedução Lógica e Gradação de Certeza]]: Voz passiva com verbos modais (*must be verified*, *should be implemented*).
