---
title: "Auditoria do banco CGU 2026: Finanças, Orçamento e Contabilidade (07/12/2026)"
type: "governanca-operacional"
status: "ativo"
created: 2026-12-07
---

# Auditoria do banco ativo: Finanças, Orçamento e Contabilidade

Programa: Edital nº 1 – CGU – AFFC (8/10/2026), versão do Edital nº 3 (6/11/2026), item 15.2.4, Cargo 1; não encontrei retificação posterior na página consultada. Relação com a [[1 - Planejamento/Simulado CGU 2026 - auditoria de calculo (07-12-2026)|auditoria do roteiro]].

## Mecanismo de retirada

`practiceStatus` do item, que o site já usa para tirar itens do treino sem apagá-los. Foi adicionado o valor `retirada-escopo-cgu` e a função filtro `practiceStatus` em `web/15-questoes-ui.js`, aplicada em treino por matéria e capítulo, retestes, baterias, recomendações, plano diário e simulado geral. O item mantém ID, enunciado, gabarito e explicação; só ganha `practiceStatus` e `practiceStatusMotivo`. Nada foi apagado e nenhuma sessão ou resposta foi tocada. Os próprios simulados continuam com a lista separada `CGU_GENERAL_HEAVY_CALC` (26 itens, só do sorteio).

## O que foi auditado

Todos os **1.273 itens** CGU das três matérias (622 Finanças, 202 Orçamento, 449 Contabilidade), todos Certo/Errado, `revisada-ia`.

- **Escopo por seção e subitem:** as 160 seções do banco mapeiam para os subitens 1.1, 1.2, 2.1, 2.2, 3.1, 3.2, 4.1, 4.2, 5.x e 6.x. Nenhuma seção inteira está fora do programa.
- **Verificação automática em todos os itens:** gabarito C/E, explicação ausente ou curta, enunciado curto, explicação que contradiz o gabarito, duplicata exata, referência anafórica sem caso, termos de fora do programa. 
- **Leitura integral** dos itens sinalizados e dos 39 do roteiro. **Não li um a um os demais** enunciados: por isso a classificação "aderente" do restante vale por seção e verificação automática, não por leitura individual.

## Retirados da oferta (3)

| Matéria | ID | Motivo | Subitem |
| --- | --- | --- | --- |
| Finanças | fin-dez02-173 | "No mesmo caso" sem trazer o caso; o gabarito depende de premissas ausentes | 1.2 |
| Finanças | fin-dez02-186 | idem | 1.2 |
| Contabilidade | cont-dez02b-164 | idem | 4.2 |

Valem também como defeito conhecido do guia de elaboração (premissa omitida). Substituição de cobertura: não foi preciso; as seções de origem têm outras dezenas de itens (Resultado fiscal 73, DFC 19 e outras), e o pool do simulado continua folgado.

## Casos duvidosos (anotados, sem exclusão)

- **Curva de Laffer** (9 itens, `fin-dez06-019/050/068/069/070/071/106/119/176`): tema periférico ao subitem 1.2; os itens são conceituais e corretos, mas a aderência é discutível.
- **Cálculo como centro e método periférico** (26 itens de Finanças, lista `CGU_GENERAL_HEAVY_CALC`): tarifa em duas partes, custo de abatimento, perda de bem-estar, divisão do ônus por elasticidades, equalização, projetos excludentes. Seguem no treino; saem só do sorteio do simulado geral.
- **cont-dez02b-168:** "No mesmo caso", mas traz receita, empenho e saldos; supõe caixa inicial nulo, não dito.
- **DFC** (cerca de 30 itens): o edital 4.2 não a nomeia, mas o MCASP (5.3) e a relação entre execução e patrimônio (4.1) a sustentam. Mantida como aderente.
- **Normas recentes citadas** (LC 239/2026, Lei 15.321/2025, Decreto 12.500/2025): constam na teoria do repositório; não as verifiquei contra a fonte oficial nesta rodada.

## Cálculo no banco

| Matéria | Total | Com 2+ números | Exigem cálculo (operação Q) | Só contexto numérico |
| --- | --- | --- | --- | --- |
| Finanças | 622 | 303 | 213 | 91 |
| Orçamento | 202 | 47 | 13 | 34 |
| Contabilidade | 449 | 174 | 106 | 72 |

"Exige cálculo" segue a classificação `cognitiveOperation: Q` do próprio lote, não conferi item a item se a conta era indispensável ao julgamento. Nenhum item saiu só por ter conta; a conciliação e a leitura de demonstrativos foram mantidas.

## Limites

- Não consultei as respostas anteriores (D1 negado pelo ambiente); a retirada não depende delas e não altera registros.
- Gabarito e explicação de cada item não foram refeitos; só o conjunto sinalizado foi conferido.
- Itens de outros concursos não foram tocados.
