# Índice de análise das questões públicas: esquema 3

**Status:** preparado na branch `claude/indice-compacto`, **não publicado**. Publicar o esquema 3 antes de o Worker de estudo saber decodificá-lo quebra o carregamento do catálogo.

## O que mudou

- `data/questoes-publicas-analysis.json` passa de `analysisSchema: 2` para `3`.
- O campo `e` (editalRef) e o campo `t` (section) deixam de repetir o texto em cada questão. Cada um vira um **índice inteiro** para as listas `editalRefs` e `sections` no topo do arquivo; `null` continua `null`.
- Os demais campos e os `questionDefaults` ficam como no esquema 2.
- Efeito medido com 4.698 questões: de cerca de 2,57 MB para **1.973.684 bytes**, folga de aproximadamente 1.200 questões até o limite de 2.500.000.

## Decodificação (para o Worker)

```js
function decodeAnalysisQuestion(q,catalog){
 const d={...(catalog.questionDefaults||{}),...q};
 const refs=catalog.editalRefs,secs=catalog.sections;
 if(catalog.analysisSchema>=3){
  d.e=d.e==null?null:refs[d.e]??null;
  d.t=d.t==null?null:secs[d.t]??null;
 }
 return {id:d.i,concursoId:d.c,subjectId:d.s,unitId:d.u,format:d.f,estimatedDifficulty:d.d,shardId:d.h,
  examPart:d.p,editalRef:d.e,officialEditalCode:d.o,articleId:d.a,section:d.t,conceptId:d.n,mechanism:d.m,
  origin:d.r,cognitiveOperation:d.g,annulled:d.x===true,statementFingerprint:d.z,practiceStatus:d.q??null};
}
```

No carregador, aceitar `analysisSchema` 1, 2 ou 3 (hoje o código verificado em `concurso-dados`, ramo `codex/camara-preparation-stage2-main`, exige `=== 1` e compara `raw.length > 2500000`).

## Ordem segura

1. Atualizar e **implantar** o Worker com o decodificador acima.
2. Só então mesclar `claude/indice-compacto` na `main` do repositório público.
3. Depois liberar o lote do Regimento Comum (branch `claude/lote-regimento-comum-pendente`).
