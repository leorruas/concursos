---
title: "Contrato transacional de mudanças"
type: "governanca-operacional"
status: "ativo"
created: 2026-09-14
updated: 2026-09-14
---

# Contrato transacional de mudanças

Este documento define como executar alterações que dependem de vários arquivos do vault. O objetivo é eliminar estados parciais, sobrescritas por concorrência e falsos sucessos em operações de propagação.

## Gate antes da mudança

Antes de iniciar uma operação não corretiva, o estado atual precisa estar saudável. Em ambiente local/Work, executar `node scripts/preflight-vault.js`. Em operações pelo GitHub conectado, verificar o último workflow `Publicar no GitHub Pages` do `HEAD` atual.

Se o preflight ou o workflow atual estiverem em falha, o main está vermelho. Até a correção, somente mudanças diretamente relacionadas à falha são permitidas. Não continuar criando ou refinando conteúdo sobre um estado inválido.

## Quando usar

Usar uma transação multi-arquivo quando a correção só estiver completa se vários arquivos permanecerem sincronizados. Casos prioritários: criação de nota canônica; ingestão de questões e simulados; propagação entre ledger, contextos, painéis e arquivos de projeto; atualizações de catálogo; operações que incluem `log.md`; e qualquer alteração em que um agente ou workflow paralelo possa modificar um dos mesmos arquivos durante a execução.

Mudanças locais e independentes em um único artigo existente não precisam ser artificialmente convertidas em change set.

## Regra de atomicidade

Uma operação multi-arquivo deve obedecer à lógica **tudo ou nada**. Antes da primeira gravação, o aplicador verifica as precondições de todos os arquivos. Se uma única precondição falhar, nenhum arquivo é modificado. Se uma validação posterior à escrita falhar, todos os arquivos tocados retornam ao estado anterior.

Em ambiente local/Work, o mecanismo canônico é:

```bash
node scripts/apply-changeset.js --file caminho/change-set.json
```

A implementação vive em `scripts/changeset-transaction.js` e é coberta por `scripts/test-changeset-transaction.js`.

Quando a operação for executada diretamente pelo conector GitHub e estiverem disponíveis operações de Git Data, o mecanismo preferido é um único:

```text
create_tree → create_commit → update_ref
```

O tree deve partir da árvore do `HEAD` lido imediatamente antes da operação. O `update_ref` deve ser feito sem `force`; se o branch avançar por concorrência, a atualização deve falhar e a operação deve ser refeita sobre o novo `HEAD`, nunca sobrescrita.

## Criação de nota canônica

Criar uma nota em `3 - Materias/` é uma transação editorial indivisível. O mesmo commit deve conter:

1. a nota nova;
2. o hub local da matéria (`type: hub`), quando existir, já com o wikilink da nota;
3. o `index.md` global, já com o caminho canônico da nota.

Não é válido criar a nota num commit e “indexar depois”. `scripts/validate-change-contract.js` exige que essas superfícies apareçam no mesmo diff. Se a matéria não possuir hub local, o contrato exige a nota e o índice global e emite aviso sobre a ausência de hub.

## Precondição por hash

Toda alteração de arquivo existente deve declarar `expectedSha256`. O hash representa a versão lida e aprovada pelo agente antes da edição. Se o arquivo mudar depois dessa leitura, a transação é abortada em vez de sobrescrever silenciosamente a alteração concorrente.

Exemplo:

```json
{
  "version": 1,
  "description": "Propagação de uma bateria de questões",
  "operations": [
    {
      "op": "replace",
      "path": "data/contexto-estudo/camara-2026.json",
      "expectedSha256": "...",
      "content": "conteúdo completo novo"
    }
  ]
}
```

Operações permitidas: `create`, `replace`, `append`, `prepend` e `delete`.

## Regra especial para log.md

`log.md` é histórico acumulativo. O aplicador proíbe `replace`, `delete` e `create` para esse arquivo. Apenas `append` ou `prepend` são aceitos, sempre com hash da versão integral atual como precondição.

Isso impede o erro de reconstruir `log.md` a partir de uma visualização truncada e apagar histórico anterior.

## Fontes protegidas

Change sets não podem alterar fontes brutas protegidas, incluindo `2 - Editais/` e referências imutáveis de Comunicação. A transação não é mecanismo para contornar as regras de proveniência do vault.

## Ingestão de questões

Para ingestões, `scripts/ingest-safe.js` é a porta canônica. O fluxo é:

```text
ingest-safe --dry-run
→ construir change set com todos os destinos obrigatórios
→ ingest-safe --apply --changeset <arquivo>
→ validar invariantes
→ commit atômico
→ CI valida propagação
→ Pages confirma publicação quando houver conteúdo público
```

O change set deve declarar `ingestionFingerprint` igual ao fingerprint produzido no dry-run. `scripts/ingestion-propagation-policy.js` define o conjunto mínimo de arquivos exigido para baterias, simulados e teoria.

O próprio `ingest-safe.js` acrescenta à transação o registro em `data/ingestoes-processadas.json` e, quando a entrada é a inbox canônica, a limpeza de `00 inbox/00 ingestão.md`. Assim, dados, ledger e housekeeping são efetivados ou revertidos juntos.


**Árvore pública sem sobreposição privada:** em `leorruas/concursos`, use `node scripts/apply-changeset.js --file caminho/change-set.json --public-only`. Esse perfil mantém as precondições e o rollback transacional e executa `node scripts/preflight-vault.js` após a escrita, incluindo invariantes públicas, testes específicos, build e privacidade. O perfil padrão permanece obrigatório para a árvore completa com os dados privados; o modo público não substitui validações nem acessa/grava o cofre.

## Critério de conclusão

Uma operação multi-arquivo só pode ser descrita como concluída quando:

1. o estado-base estava saudável ou a operação era explicitamente corretiva;
2. todas as precondições de hash/HEAD foram satisfeitas;
3. todas as superfícies dependentes entraram no mesmo commit atômico quando a ferramenta permitia;
4. todas as operações previstas foram aplicadas;
5. as validações pós-escrita passaram;
6. o CI passou pelo `validate-change-contract.js` e pelas invariantes globais;
7. quando houver conteúdo público, o contrato de publicação do GitHub Pages também foi satisfeito.

Se algum desses pontos estiver pendente, declarar o estado real em vez de anunciar conclusão.


## Sessões do chat e projeção automática: 03/11/2026

O fluxo aprovado em `CHAT.md` e `data/sessoes/README.md` recebe microtreinos em arquivos individuais. `scripts/study-sessions.js` valida e projeta ledger, blocos marcados nos avanços locais existentes e globais, log diário, hub por edital e contexto compacto por concurso. `scripts/test-study-sessions.js` verifica correção sem duplicação, preservação histórica e entradas inválidas. O restante das notas e métricas históricas permanece preservado, identificado como histórico. O ledger legado não é reimportado. Simulados integrais e ingestão via `scripts/ingest-safe.js` mantêm seus contratos próprios.

No workflow, o contrato do commit de entrada é verificado antes da projeção. Depois, geração determinística, teste de consistência e validadores existentes verificam as saídas, que são persistidas juntas em um commit automático antes da publicação na mesma execução. Este commit derivado pode alterar apenas os destinos enumerados pelo gerador; dispensa incluir no diff arquivos cujo resultado não mudou. Sem force ou rebase em concorrência. Checkpoint salvo, consolidação validada e publicação confirmada são estados distintos. A aula pode continuar enquanto o workflow roda; uma falha deve ser reparada antes de outra gravação não relacionada.


## Continuidade por matéria: formato 2

O contrato vigente de continuidade está em [[1 - Planejamento/Continuidade de estudo por materia|Continuidade por matéria]]. `study-sessions.js` recebe um checkpoint único com respostas e estado pedagógico; `study-context.js` deriva o índice, os contextos por concurso/matéria e as filas paginadas. `test-study-context.js` cobre alternância, recuperação/retencão, correções, matérias sem Avancos e fontes normativas sem nota. O formato 1 e o histórico permanecem preservados. No formato 2, diagnósticos sem nota específica aceitam fonte catalogada com localizador; a lacuna teórica fica editorialmente pendente. As páginas de revisão excedentes são removidas na mesma transação e commit gerado. O workflow valida a origem e todos os derivados antes de persistir/publicar.


## Correções editoriais em lote: PR sem mutação no CI (12/11/2026)

A edição de dezenas de artigos deve ocorrer em uma **branch de trabalho**, com plano e diff revisados; usar um commit atômico quando possível. Cada gravação precisa confirmar SHA atual, e operações concorrentes devem ser reconciliadas antes do push. Um fluxo de `pull_request` é **somente de validação**: não editar arquivos, criar commits nem enviar `git push` a partir do workflow. Se a validação produzir relatório de ocorrências, publicá-lo como artefato sem alterar a branch. O evento de PR pode avaliar um merge sintético/detached HEAD; qualquer tentativa de aplicar correções ali é suscetível a rejeição por branch avançada. Em conflito, refazer a mudança com base no HEAD atual e executar novos testes, sem `force`.

Falhas de validação devem ser investigadas pelo **primeiro job/etapa que falhou**. Um erro técnico no parser de referências, um link para material privado fora do escopo ou a presença intencional de códigos de edital em metadados não justificam alterações cegas nos artigos. O critério editorial verificável para referências cruzadas é título real do destino e rota válida; a migração de referências históricas obsoletas é um trabalho distinto.
