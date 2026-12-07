---
title: "Simulado geral CGU: auditoria de Finanças, Orçamento e Contabilidade (07/12/2026)"
type: "governanca-operacional"
status: "ativo"
created: 2026-12-07
updated: 2026-12-07
---

# Auditoria do bloco Finanças, Orçamento e Contabilidade

**Fonte do programa:** Edital nº 1 – CGU – AFFC (8/10/2026), versão do Edital nº 3 (6/11/2026), item 15.2.4, Cargo 1. Subitens usados: 1.1 funções, bens públicos, externalidades, monopólios naturais, federalismo; 1.2 progressividade, regressividade, neutralidade, resultados primário e nominal, sustentabilidade fiscal; 2.1 PPA, LDO, LOA, créditos, vinculações; 2.2 programação e limites; 3.1 etapas, restos a pagar, Conta Única; 3.2 limites, metas, dívida e riscos; 4.1 relações entre execução e patrimônio, reconhecimento e mensuração; 4.2 leitura dos balanços e conciliação; 5.1–5.3 custos, MCASP e MIC. Não localizei retificação posterior ao Edital nº 3 na página consultada.

**Como o simulado é montado:** o simulado geral sorteia os 170 itens no navegador (`cguDiagnosticPlan`); o roteiro por ID está em [[1 - Planejamento/Simulado CGU 2026 - roteiro fixo revisado (07-12-2026)|roteiro fixo revisado]]. A "retirada da seleção" é a lista `CGU_GENERAL_HEAVY_CALC` em `web/15-questoes-ui.js`; os itens ficam no banco e no treino.

**Critério:** (a) conceitual, números só de contexto; (b) cálculo simples ligado ao programa; (c) cálculo no centro e método periférico. Só (c) sai.

## Correção da primeira rodada

A primeira lista (76 itens, corte por quantidade de números) excluía conteúdo que o edital pede expressamente: resultado primário e nominal, NFSP, dívida e sustentabilidade, progressividade e incidência líquida, e casos integrados de demonstrações. A lista agora tem **26 itens, todos de Finanças** (de 76), por método periférico: tarifa em duas partes e regulação tarifária, custo de abatimento de emissões, perda de bem-estar e peso morto, divisão do ônus por elasticidades (o edital não exige a fórmula), equalização e contrapartida, análise de projetos excludentes, custo médio e escala, trajetória da dívida em vários exercícios. Orçamento e Contabilidade: nenhuma exclusão. A troca de `cont-dez01-073` por `155` foi desfeita (reconhecimento e mensuração, subitem 4.1, é o foco).

## Auditoria dos 39 itens do roteiro (após a revisão)

Classe: a conceitual; b cálculo simples pertinente. "Operar?" informa se o gabarito exige conta.

| ID | Subitem | Conhecimento que decide | Classe | Operar? |
| --- | --- | --- | --- | --- |
| fin-nov29-109 | 1.2 | necessidade primária de financiamento = despesas − receitas primárias | b | sim (−30) |
| fin-nov29-110 | 1.2 | juros nominais líquidos (devidos − recebidos) no resultado nominal | b | sim (50, não 80) |
| fin-nov29-095 | 1.2 | quem suporta o ônus pela variação dos preços | b | sim (7 e 3) |
| fin-nov29-096 | 1.2 | arrecadação sobre a quantidade posterior | b | sim (10 × 160) |
| fin-nov29-041 | 1.2 | incidência qualitativa e elasticidade | a | não |
| fin-dez02-112 | 1.2 | ad valorem sobre consumo não é proporcional à renda | a | não |
| fin-dez02-077 | 1.1 | critérios do regulador em monopólio natural | a | não |
| fin-dez02-060 | 1.1 | limite prático do tributo pigouviano | a | não |
| fin-dez02-147 | 1.2 | tributo fixo: neutralidade versus equidade | a | não |
| fin-nov29-182r2 | 1.1 | controle de emissões: ganho líquido | b | sim (40 e 25) |
| fin-nov29-038 | 1.1 | escala e preferências heterogêneas | a | não |
| fin-nov29-037 | 1.1 | externalidade entre municípios | a | não |
| fin-nov29-056 | 1.2 | dívida líquida com ativos financeiros dedutíveis | b | sim |
| orc-dez01-004 | 3.1 | etapas da despesa: dotação, empenho, liquidação | b | sim |
| orc-dez01-005 | 3.1 / 5.1 | pagamento não prova entrega física | a | não |
| orc-dez01-051 | 1.2 / 2.1 | ingressos e receitas primárias | b | sim (soma) |
| orc-dez01-052 | 1.2 | receitas primárias não são resultado primário | a | não |
| orc-dez01-033 | 2.1 | estatal dependente, contrato de gestão e regime (Decreto 12.500/2025 art. 7º, na teoria) | a | não |
| orc-dez01-046 | 2.1 | CF art. 167, §5º, remanejamento | a | não |
| orc-dez01-026 | 2.1 | prazos do ADCT art. 35 e entes subnacionais | a | não |
| orc-dez01-131 | 3.1 | empenho por estimativa | a | não |
| orc-dez01-189 | 3.2 | dívida consolidada versus resultado primário | a | não |
| orc-dez01-061 | 2.1 | LDO 2026: dotações financeiras e primárias | a | não |
| orc-dez01-154 | 3.1 | DEA e empenho retroativo | a | não |
| orc-dez01-176 | 3.2 | metas versus riscos fiscais | a | não |
| orc-dez01-137 | 3.1 | pagamento após liquidação (Lei 4.320, arts. 62 e 64) | a | não |
| cont-dez01-201 | 4.1 | resultados orçamentário e patrimonial | b | sim |
| cont-dez01-202 | 4.2 | ingresso extraorçamentário compensatório no BF | a | não |
| cont-dez01-209 | 4.2 | passivo no quadro principal e financeiro | a | não |
| cont-dez01-210 | 4.2 | ativo permanente e não circulante | a | não |
| cont-dez01-188 | 5.2 | custo total versus unitário | b | sim (divisão) |
| cont-dez01-064 | 4.2 | compensação de RP no BF | a | não |
| cont-dez01-199 | 5.2 | custo parcial com limites declarados | a | não |
| cont-dez01-049 | 4.1 | caixa versus empenhado e pago | b | sim |
| cont-dez02-005 | 4.1 | RPNP em liquidação | a | não |
| cont-dez01-162 | 5.3 | custo direto (MIC) | a | não |
| cont-dez01-073 | 4.1 | PL e superávit financeiro em dois casos | b | sim |
| cont-dez01-080 | 4.2 | quadros do BP | a | não |
| cont-dez01-031 | 4.1 | competência versus regime orçamentário | a | não |

## Itens retirados da seleção do roteiro (5)

| Retirado | Motivo e subitem | Substituto |
| --- | --- | --- |
| fin-nov29-180 | (c) divisão do ônus resolvendo duas equações; fórmula por elasticidade não é exigência (1.2) | fin-nov29-041 (E, média) |
| fin-nov29-194 | (c) custo de abatimento em duas alocações (1.1) | fin-dez02-112 (E, média) |
| fin-nov29-177r2 | (c) tarifa em duas partes com 4 produtos (1.1) | fin-dez02-077 (C, difícil) |
| fin-nov29-195r2 | (c) sistema de equações e área do triângulo (1.1) | fin-dez02-060 (C, difícil) |
| fin-nov29-094r2 | (c) equidade tarifária com proporções de renda (1.1) | fin-dez02-147 (E, difícil) |

Substitutos são itens existentes do banco (IDs, gabaritos e enunciados intactos), do mesmo bloco e matéria, de dificuldade e gabarito iguais. Gabarito do conjunto: 83 C e 87 E.

## Itens com cálculo no roteiro, antes e depois

| Matéria | Antes (composição de 02/12) | Depois |
| --- | --- | --- |
| Finanças Públicas | 11 | 6 |
| Orçamento Público | 2 | 2 |
| Contabilidade Pública | 4 | 4 |

## Limites

- Auditei item a item o roteiro (39). No banco inteiro (1.253 itens nas três matérias) a classificação (c) foi feita por conceito (`conceptId`) sobre os 76 candidatos numéricos, sem leitura de cada enunciado.
- Não consultei respostas anteriores (consulta ao D1 negada pelo ambiente); nenhum dado pessoal entra no repositório. Já exposto continua fora do sorteio pela lógica do site.
- Dificuldade e gabarito dos itens são de revisão por IA, sem pareamento oficial.
