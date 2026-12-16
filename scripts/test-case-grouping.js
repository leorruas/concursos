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
const caseKey = src.slice(src.indexOf('function caseKey('),src.indexOf('function sharedCasePracticeIds('));
const build = data => new Function('data', caseKey + src.slice(start, end) + '\nreturn keepCasesTogether;')(data);
const q = (id, caseId, caseOrder) => [id, {id, ...(caseId ? {caseId} : {}), ...(caseOrder !== undefined ? {caseOrder} : {})}];
const data = {map: new Map([q('a'), q('b', 'c1', 2), q('c'), q('d', 'c1', 1), q('e', 'c2'), q('f', 'c1', 3), q('g', 'c2')])};
const keep = build(data);
assert.deepStrictEqual(keep(['a', 'b', 'c', 'd', 'e', 'f', 'g']), ['a', 'd', 'b', 'f', 'c', 'e', 'g'], 'agrupa na posição do primeiro item e ordena por caseOrder');
assert.deepStrictEqual(keep(['a', 'c']), ['a', 'c'], 'sem caso, mantém a ordem');
assert.deepStrictEqual(keep([]), [], 'lista vazia');
const legacy = build({map:new Map([['a',{calibration:{caseId:'old'},caseOrder:2}],['b',{}],['c',{calibration:{caseId:'old'},caseOrder:1}]])});
assert.deepStrictEqual(legacy(['a','b','c']),['c','a','b'],'casos legados também ficam juntos');
assert.strictEqual(keep(['b', 'x', 'd']).length, 3, 'id desconhecido é preservado e a quantidade não muda');
assert.deepStrictEqual(keep(['b', 'a']), ['b', 'a'], 'um único item do caso não puxa os demais');
// groupSimuladoBySubject: simulado agrupa por matéria (e parte) sem mudar quantidade nem a ordem dos grupos.
const gs = src.indexOf('function groupSimuladoBySubject(');
assert(gs >= 0, 'groupSimuladoBySubject não encontrada');
let gd = 0, ge = -1;
for (let i = src.indexOf('{', gs); i < src.length; i++) {
  if (src[i] === '{') gd++;
  if (src[i] === '}' && --gd === 0) { ge = i + 1; break; }
}
const group = d => new Function('data', src.slice(gs, ge) + '\nreturn groupSimuladoBySubject;')(d);
const sub = (id, subjectId) => [id, {id, subjectId}];
const g = group({map: new Map([sub('a', 'x'), sub('b', 'y'), sub('c', 'x'), sub('d', 'y'), sub('e', 'x'), sub('f', 'x')])});
assert.deepStrictEqual(g(['a', 'b', 'c', 'd', 'e'], true), ['a', 'c', 'e', 'b', 'd'], 'agrupa por matéria na ordem do primeiro aparecimento');
assert.deepStrictEqual(g(['a', 'b', 'c'], false), ['a', 'b', 'c'], 'fora do simulado mantém a ordem');
assert.deepStrictEqual(g(['a', 'b', 'f', 'e'], true, {a: 'P1', b: 'P1', f: 'P2', e: 'P2'}), ['a', 'b', 'f', 'e'], 'partes não se misturam: P1 antes de P2');
assert.deepStrictEqual(g(['a', 'f', 'e', 'b'], true, {a: 'P1', f: 'P2', e: 'P2', b: 'P1'}), ['a', 'f', 'e', 'b'], 'mesma matéria em partes diferentes forma grupos separados, um por parte');
assert.strictEqual(g(['a', 'zz'], true).length, 2, 'id desconhecido é preservado');
console.log('Casos compartilhados e agrupamento de simulado na interface: 11 verificações aprovadas.');
