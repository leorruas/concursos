# Revisão do lote Constitucional/PL (100 itens, 17 casos)

Status: revisado por IA (não é revisão independente). Arquivo: `data/questoes-camara-cpl-cebraspe-rascunho-2026-11-29.json`.

## O que foi corrigido
- MP: item de anterioridade reescrito (misturava afirmação verdadeira e falsa); art. 62 §2º.
- TCU: item de composição passou a depender do caso (oito ministros + vaga); prerrogativas = STJ (art. 73 §3º).
- Convocação: art. 50 atualizado com EC 132/2023 (Comitê Gestor do IBS), conforme a teoria do repo.
- Elegibilidade: item do cônjuge agora fixa que o governador permanece no cargo.
- 11 itens trocados por conceitos que já existiam no banco (similaridade Jaccard); máximo restante 0,20.
- Campo novo `dependenciaDoCaso` (alta/media/baixa): 32/33/35.

## Números
53 C / 47 E; cada caso quase equilibrado; sem pista lexical com viés (todas as pistas ficam em ~50% C).

## Antes de entrar no treino
1. Ingerir somente por `scripts/ingest-safe.js` (dry-run primeiro). Os itens estão `revisada-ia-aguarda-conferencia-humana`.
2. Você ou outro revisor confere os itens de jurisprudência (Súmula 629, Tema 682).
3. Preferir itens com dependência alta/média no simulado; os de dependência baixa são úteis para fixação.
