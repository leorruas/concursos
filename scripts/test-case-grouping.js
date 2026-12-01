// Testa keepCasesTogether (web/15-questoes-ui.js): itens do mesmo caso ficam em sequência, sem mudar a quantidade.
const fs = require('fs'), path = require('path'), assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '..', 'web', '15-questoes-ui.js'), 'utf8');
const start = src.indexOf('function keepCasesTogether(ids){');
assert(start >= 0, 'keepCasesTogether não encontrada');
let depth = 0, end = -1;
for (let i = src.indexOf('{', start); i < src.length; i++) {
  if (src[i] === '{') depth++;
  if (src[i] === '}' && --depth === 0) { end = i + 1; break; }
}
const build = data => new Function('data', src.slice(start, end) + '\nreturn keepCasesTogether;')(data);
const q = (id, caseId, caseOrder) => [id, {id, ...(caseId ? {caseId} : {}), ...(caseOrder !== undefined ? {caseOrder} : {})}];
const data = {map: new Map([q('a'), q('b', 'c1', 2), q('c'), q('d', 'c1', 1), q('e', 'c2'), q('f', 'c1', 3), q('g', 'c2')])};
const keep = build(data);
assert.deepStrictEqual(keep(['a', 'b', 'c', 'd', 'e', 'f', 'g']), ['a', 'd', 'b', 'f', 'c', 'e', 'g'], 'agrupa na posição do primeiro item e ordena por caseOrder');
assert.deepStrictEqual(keep(['a', 'c']), ['a', 'c'], 'sem caso, mantém a ordem');
assert.deepStrictEqual(keep([]), [], 'lista vazia');
assert.strictEqual(keep(['b', 'x', 'd']).length, 3, 'id desconhecido é preservado e a quantidade não muda');
assert.deepStrictEqual(keep(['b', 'a']), ['b', 'a'], 'um único item do caso não puxa os demais');
console.log('Casos compartilhados na interface: 5 verificações aprovadas.');
