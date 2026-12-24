---
articleId: art-4cbf9823a7d145e0
articleAliases: ["3 - Materias/Evidencias Dados e IA/03 - inferencias falacias e falsos positivos.md"]
title: "Inferências, falácias e falsos positivos"
type: "conceito"
status: "ativo"
created: 2026-11-05
updated: 2026-11-05
---

# Inferências, falácias e falsos positivos

## Núcleo do conceito

**Associação** significa que duas variáveis variam juntas em determinado conjunto; **causalidade** afirma que uma intervenção ou fator provoca mudança no resultado, sob hipóteses defendidas. Um dado administrativo pode indicar correlação sem fornecer contrafactual. A validade da conclusão depende de desenho, seleção e explicações alternativas.

**Inferência individual a partir de agregados** é a armadilha da **falácia ecológica**. Se municípios com mais fiscalizações apresentam mais corrupção detectada, não se pode afirmar que cada servidor fiscalizado seja mais corrupto ou que a fiscalização cause corrupção. Pode haver maior detecção.

## Erros de inferência próximos

| Problema | Definição | Exemplo |
| :--- | :--- | :--- |
| Confundimento | Fator influencia tratamento e resultado | Órgãos com maior risco recebem mais auditorias e têm mais achados |
| Viés de seleção | Amostra difere sistematicamente do universo | Selecionar apenas contratos denunciados |
| Causalidade reversa | O resultado influencia a suposta causa | Aumento de irregularidades leva a mais inspeções |
| Falácia ecológica | Propriedade de grupos atribuída a indivíduos | Município com alto índice implica culpa de cada servidor |
| Generalização apressada | Inferir universo a partir de casos inadequados | Dois contratos com fraude provam que todos são fraudulentos |
| Viés de confirmação | Buscar ou pesar apenas fatos que confirmam hipótese | Ignorar documentos que explicam divergência |
| Falso positivo | Alerta identifica caso sem problema real | Match por nome confunde homônimos |
| Falso negativo | Caso com problema não é sinalizado | Sistema não capta fraude com dados ausentes |

### Sensibilidade, especificidade e valor preditivo positivo

**Sensibilidade** é a proporção de casos verdadeiramente positivos que o teste detecta. **Especificidade** é a proporção de negativos reais corretamente descartados. **Valor preditivo positivo** é a proporção de alertas positivos que de fato correspondem a casos positivos. O último depende também da prevalência na população examinada.

**Exemplo de triagem hipotética:** entre 10.000 contratos, 100 têm problema real (1%). Um detector encontra 90 desses (sensibilidade 90%) e classifica como suspeitos 495 contratos regulares (especificidade 95%). Há **585 alertas**, mas apenas **90 confirmados**: valor preditivo positivo = 90/585 ≈ **15,4%**. Os 5% de falsos positivos são calculados sobre os **9.900 contratos regulares** (495/9.900). Já a proporção de alertas que são falsos usa **585 alertas** como denominador (495/585 ≈ 84,6%). Um algoritmo com boa sensibilidade pode gerar muitos falsos positivos quando a ocorrência é rara. As proporções pressupõem universo conhecido e são usadas aqui apenas como ilustração.

**Revisão humana** pode examinar documentos, mas não corrige automaticamente viés se os revisores só veem registros selecionados por modelo. **Precisão de classificação ≠ prova jurídica.**

<!-- concurso:anpd-2026 -->
### Curva ROC: sensibilidade contra taxa de falsos positivos em cada limiar

Um classificador (um modelo que dá a cada caso uma **pontuação** de risco) só vira "positivo" ou "negativo" depois que alguém escolhe um **limiar de decisão**: acima dele, o caso é sinalizado. Mudar o limiar troca um erro pelo outro. Baixar o limiar sinaliza mais casos: a sensibilidade sobe, mas os falsos positivos também. Subir o limiar faz o inverso.

A **curva ROC** (do inglês *receiver operating characteristic*, característica de operação do receptor) mostra essa troca para **todos os limiares possíveis**:

| Eixo | O que mede | Fórmula | Outro nome |
|---|---|---|---|
| **Vertical (y)** | proporção de positivos reais que o modelo sinaliza | VP / (VP + FN) | **sensibilidade**, taxa de verdadeiros positivos, *recall* |
| **Horizontal (x)** | proporção de negativos reais sinalizados por engano | FP / (FP + VN) | **1 − especificidade**, taxa de falsos positivos |

VP = verdadeiros positivos; FN = falsos negativos; FP = falsos positivos; VN = verdadeiros negativos.

**Como ler a curva:**

- Cada ponto é **um limiar**. O canto inferior esquerdo (0, 0) é o limiar que não sinaliza ninguém; o canto superior direito (1, 1) é o que sinaliza todos.
- O ponto ideal é o canto **superior esquerdo** (0, 1): todos os positivos detectados, nenhum falso positivo.
- A **diagonal** liga (0, 0) a (1, 1) e representa um classificador **sem poder de discriminação** (equivalente a sortear).
- A **área sob a curva** (AUC, do inglês *area under the curve*) resume o desempenho em um número: **1** é discriminação perfeita; **0,5** é a diagonal, igual ao acaso. A AUC pode ser lida como a probabilidade de o modelo dar pontuação maior a um positivo sorteado do que a um negativo sorteado.

**Aplicação com o exemplo dos contratos acima:** o ponto do detector (sensibilidade 90%, especificidade 95%) fica em x = 0,05 e y = 0,90. Se a equipe baixar o limiar e passar a detectar 98 dos 100 contratos problemáticos (sensibilidade 98%), mas sinalizar 1.980 contratos regulares (20% de 9.900), o novo ponto é x = 0,20 e y = 0,98: subiu na curva e andou para a direita.

**Limites que a banca explora:**

- Os eixos usam denominadores **dentro de cada classe real** (positivos reais no eixo y; negativos reais no eixo x). Por isso a curva ROC e a AUC **não dependem da prevalência**, ao contrário do **valor preditivo positivo**, que despenca quando o problema é raro. Uma AUC alta não garante que a maioria dos alertas seja verdadeira.
- O eixo horizontal é **1 − especificidade**, não a especificidade. Trocar os eixos, ou pôr a especificidade no lugar de seu complemento, descreve outra figura.
- A curva compara **modelos** e ajuda a **escolher o limiar**; a escolha final depende do custo de cada erro (deixar escapar uma irregularidade grave × sobrecarregar a fiscalização com alertas falsos).

**Situação aplicada à Agência Nacional de Proteção de Dados (ANPD):** um modelo pontua comunicações de incidente de segurança para priorizar a análise. Dois modelos têm AUC de 0,85 e 0,70: o primeiro discrimina melhor em geral. Ainda assim, se só 2% das comunicações exigirem medida urgente, a equipe precisa calcular o valor preditivo positivo no limiar escolhido antes de dizer que "a maioria dos alertas é procedente".

**Como a Cebraspe pode cobrar:** [Cebraspe, Petróleo Brasileiro S.A. (Petrobras) 2022, caderno 658_PETROBRAS_007_01, item 53](https://cdn.cebraspe.org.br/concursos/petrobras_21_ns/arquivos/658_PETROBRAS_007_01.PDF) (ênfase em ciência de dados) trocou os eixos da curva ROC. O detalhe decisivo é saber que o eixo vertical é a sensibilidade e o horizontal é 1 − especificidade.
<!-- /concurso -->

## Caso comentado

A região X possui maior número de denúncias e o órgão lança ali mais auditorias. O aumento de achados depois das auditorias pode refletir maior capacidade de detecção, mudança de critérios, nova propensão a denunciar ou aumento de ilícitos. A conclusão causal exige estratégia adequada para separar explicações.

## Como a Cebraspe cobra

Pode apresentar taxa agregada e atribuí-la a indivíduo, trocar falso positivo por falso negativo, ou afirmar que classificador de 95% de especificidade gera 95% de alertas verdadeiros. Essas proporções descrevem coisas diferentes.

## Questões comentadas: inéditas C/E

**Item 1.** Se um sistema apresenta especificidade de 95%, então 95% dos casos que ele classifica como positivos são necessariamente verdadeiros positivos.

**Gabarito: Errado.** Especificidade mede acerto entre negativos reais; valor preditivo dos positivos depende da prevalência.

**Item 2.** A alta frequência de denúncias em um município permite, isoladamente, inferir que cada servidor municipal tem alta probabilidade individual de praticar irregularidade.

**Gabarito: Errado.** Há falácia ecológica e confundimento pela propensão à denúncia e à detecção.

## Relações com outros temas

- [[3 - Materias/Avaliacao de Politicas Publicas/05 - identificacao causal e avaliacao economica|Identificação causal: desenhos e hipóteses]].
- [[3 - Materias/Evidencias Dados e IA/02 - indicadores denominadores e subnotificacao|Indicadores e denominadores]].
- [[3 - Materias/Auditoria Governamental/dados-analise-e-ia-na-auditoria|Análise de dados na auditoria]].

## Tensões e pegadinhas

**Associação ≠ efeito causal.** **Taxa do grupo ≠ propriedade individual.** **Especificidade ≠ valor preditivo positivo.** **Alerta ≠ irregularidade comprovada.**

## Heurísticas

Ao ler uma afirmação sobre causa, procure **quem foi selecionado, o que teria ocorrido sem a intervenção e que fatores concorrentes mudaram**. Para um teste, identifique o denominador de cada taxa.

## Fontes

- [Edital CGU 2026, Evidências 3.1 e 3.2](https://cdn.cebraspe.org.br/concursos/CGU_26_AFFC/arquivos/90B861E07F72AFB1ECB1B3AE8974443779FFF17388907D1F7F5FDB621761295F.html).
- [CGU, MOT: limites de evidência e testes](https://wiki.cgu.gov.br/index.php/Manual_de_Orienta%C3%A7%C3%B5es_T%C3%A9cnicas_da_Atividade_de_Auditoria_Interna_Governamental_do_Poder_Executivo_Federal).

**Limites:** teoria causal aprofundada na nota canônica de Avaliação de Políticas Públicas. Evitar inferir prevalência real a partir do exemplo numérico.
