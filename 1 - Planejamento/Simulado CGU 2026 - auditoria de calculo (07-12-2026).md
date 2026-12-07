---
title: "Simulado geral CGU: auditoria de cálculo em Finanças, Orçamento e Contabilidade (07/12/2026)"
type: "governanca-operacional"
status: "ativo"
created: 2026-12-07
---

# Auditoria de cálculo do simulado geral CGU (07/12/2026)

**Achado:** o simulado geral de 170 itens não é uma lista fixa. A área autenticada o **sorteia no navegador** (`cguDiagnosticPlan`, `web/15-questoes-ui.js`) entre itens sem exposição identificada; a composição de 02/12 (`cgu26-sim2-*`) é outro roteiro, por ID. O sorteio não tinha filtro de complexidade numérica.

**Mudança:** a constante `CGU_GENERAL_HEAVY_CALC` (76 IDs: 54 de Finanças, 22 de Contabilidade) sai do sorteio. Os itens continuam no banco e no treino; **nenhum ID, enunciado, gabarito ou histórico foi alterado**. Estrutura mantida: 170 itens, P1 40, P2 40, P3 90, rodízio por matéria (13 por matéria de P3) e pesos 1/1/2.

**Critério de exclusão:** 7 ou mais valores numéricos (enunciado mais caso compartilhado), ou álgebra em várias etapas (resolver equilíbrio antes e depois do tributo, perda de bem-estar por triângulo). Os casos curtos de resultado fiscal e de incidência de tributo (`fin-nov29-095/096/109/110`) **ficam**: uma ou duas operações, com tempo de cerca de 1 minuto.

**Evidência:** TCU 2015 (único caderno de P3.2 comparável, Certo/Errado): dados numéricos em ~7% dos itens e cálculo em ~4% do bloco de orçamento; três quartos recuperam ou discriminam. TCE/PR 2024 Contábil tem 51% de itens numéricos, mas é múltipla escolha e outro cargo. Orçamento não teve exclusão: seus itens numéricos já são curtos (até 3 números). Ver [[1 - Planejamento/Como a Cebraspe monta os itens - analise de provas reais|análise de provas reais]], seções 2, 5 e 7.

**Exemplos excluídos (tempo estimado):** `fin-nov29-177r2` tarifa em duas partes (≈3 min), `fin-nov29-094r2` equidade tarifária (≈3 min), `fin-nov29-195r2` perda por tributo excessivo (≈3 min), `fin-nov29-180` equilíbrio com e sem imposto (≈2,5 min), `cont-dez01-073` dois casos de patrimônio e superávit financeiro (≈2 min). Média de referência: 106 s por item.

**Reposição:** os itens saem do pool e o rodízio puxa conceituais das mesmas matérias (restam 548 de Finanças e 427 de Contabilidade).

## Pendências declaradas

- Não li o sorteio já exibido ao usuário (privado) nem consultei `quiz_attempts`; a consulta ao D1 foi negada pelo ambiente. O sorteio só exclui itens já expostos pela própria lógica do site.
- A seleção por dificuldade equivalente é feita só pelo rodízio aleatório; não há controle de dificuldade por item no sorteio.
- Contabilidade e Finanças sem teste automatizado novo para o filtro.
