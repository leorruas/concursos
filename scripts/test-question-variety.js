// Testes do sorteio com variedade: node scripts/test-question-variety.js [caminho-do-banco]
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { pickVaried, sectionKey, conceptKey } = require('../web/15a-question-variety.js');

function seeded(seed) {
  return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
}

// 1. Fixture sintética: seção grande não domina e conceito não repete
const pool = [];
for (let i = 0; i < 40; i++) pool.push({ id: 'big' + i, subjectId: 'dc', section: 'S-grande', conceptId: 'c' + (i % 4) });
for (let s = 0; s < 8; s++) pool.push({ id: 'small' + s, subjectId: 'dc', section: 'S' + s, conceptId: 'k' + s });
const ids = pickVaried(pool, 10, { random: seeded(1) });
const picked = ids.map(id => pool.find(q => q.id === id));
assert.strictEqual(ids.length, 10);
assert.strictEqual(new Set(ids).size, 10, 'sem IDs repetidos');
assert.ok(picked.filter(q => q.section === 'S-grande').length <= 2, 'seção grande limitada');
assert.strictEqual(new Set(picked.map(conceptKey)).size, 10, 'sem conceito repetido');

// 2. Conceito já visto perde prioridade para conceito novo
const p2 = [
  { id: 'a1', subjectId: 'x', section: 'S', conceptId: 'visto' },
  { id: 'a2', subjectId: 'x', section: 'S', conceptId: 'visto' },
  { id: 'b1', subjectId: 'x', section: 'S', conceptId: 'novo' },
];
assert.deepStrictEqual(pickVaried(p2.slice(1), 1, { seenIds: new Set(['a1']), catalog: p2, random: seeded(2) }), ['b1']);

// 3. Esgotados os conceitos, completa a quantidade pedida
assert.strictEqual(pickVaried(p2, 3, { random: seeded(3) }).length, 3);

// 4. Irmãos (siblingGroup): nunca dois na mesma bateria, mesmo com conceitos diferentes e repetição liberada
{
  const { siblingBlockedIds, SIBLING_RETEST_MS } = require('../web/15a-question-variety.js');
  const sib = [
    { id: 's1', subjectId: 'pd', section: 'A', conceptId: 'x', siblingGroup: 'irmaos-1' },
    { id: 's2', subjectId: 'pd', section: 'B', conceptId: 'y', siblingGroup: 'irmaos-1' },
    { id: 'o1', subjectId: 'pd', section: 'C', conceptId: 'z' },
    { id: 'o2', subjectId: 'pd', section: 'C', conceptId: 'z' },
  ];
  for (let r = 0; r < 200; r++) {
    const got = pickVaried(sib, 4, { random: seeded(r + 500) });
    assert.ok(!(got.includes('s1') && got.includes('s2')), 'dois irmãos na mesma bateria');
    assert.strictEqual(got.length, 3, 'completa com os demais itens, sem o segundo irmão');
  }
  const now = Date.parse('2027-01-10T12:00:00Z'), day = 86400000;
  const catalog = new Map(sib.map(q => [q.id, q]));
  assert.deepStrictEqual([...siblingBlockedIds(sib, [{ questionId: 's1', answeredAt: now - 3 * day }], catalog, now)], ['s2'],
    'irmão de item respondido há 3 dias fica fora; o próprio item não');
  assert.strictEqual(siblingBlockedIds(sib, [{ questionId: 's1', answeredAt: now - SIBLING_RETEST_MS }], catalog, now).size, 0,
    'com 7 dias o irmão volta como reteste espaçado');
  assert.strictEqual(siblingBlockedIds(sib, [{ questionId: 'o1', answeredAt: now - day }], sib, now).size, 0, 'item sem grupo não bloqueia');
  assert.strictEqual(siblingBlockedIds([{ id: 'c1', subjectId: 'dc', conceptId: 'c' }], [{ questionId: 'c1', answeredAt: now }], [], now).size, 0,
    'catálogo sem siblingGroup (Câmara) não muda');
}

// 5. Ligações secundárias (ANPD): filtro por matéria e capítulo inclui o subitem secundário, sem duplicar
{
  const src = fs.readFileSync(path.join(__dirname, '../web/15-questoes-ui.js'), 'utf8');
  const grab = name => { const m = new RegExp('function ' + name + '\\([^)]*\\)\\{[\\s\\S]*?\\n\\}').exec(src); assert.ok(m, name); return m[0]; };
  const { inSubject, inSubjectRange } = new Function(grab('inSubject') + grab('inSubjectRange') + 'return {inSubject,inSubjectRange};')();
  const item = { id: 'r1', subjectId: 'direito-administrativo', articleId: 'art-adm', secondaryLinks: [
    { editalRef: 'anpd3-etica-3.2', subjectId: 'etica-publica', unitId: 'et-u3', articleId: 'art-etica' }] };
  const camara = { id: 'c1', subjectId: 'direito-constitucional', articleId: 'art-dc' };
  assert.ok(inSubject(item, 'etica-publica') && inSubject(item, 'direito-administrativo'));
  assert.ok(!inSubject(camara, 'etica-publica') && inSubject(camara, 'direito-constitucional'));
  const range = ids => ({ field: 'articleId', ids: new Set(ids), unitId: null });
  assert.ok(inSubjectRange(item, 'etica-publica', range(['art-etica'])), 'capítulo do subitem secundário');
  assert.ok(!inSubjectRange(item, 'etica-publica', range(['art-adm'])), 'artigo principal não conta na matéria secundária');
  assert.ok(inSubjectRange(item, 'direito-administrativo', range(['art-adm'])));
  assert.ok(!inSubjectRange(item, 'direito-administrativo', range(['art-etica'])), 'artigo secundário não conta na matéria principal');
  const pool = [item, camara].filter(q => ['etica-publica', 'direito-administrativo'].some(s => inSubject(q, s)));
  assert.deepStrictEqual(pool.map(q => q.id), ['r1'], 'item aparece uma vez só na seleção de várias matérias');
}

// 6. Banco real (opcional)
const bankPath = process.argv[2] || path.join(__dirname, '../data/questoes-camara.json');
if (fs.existsSync(bankPath)) {
  const bank = JSON.parse(fs.readFileSync(bankPath, 'utf8'));
  const all = Object.values(bank).filter(Array.isArray).flat().filter(q => q.format === 'CE' && q.id);
  for (const subject of ['direito-constitucional', 'direito-administrativo', 'comunicacao', 'orcamento-publico']) {
    const sub = all.filter(q => q.subjectId === subject);
    let oldSec = 0, newSec = 0, oldCon = 0, newCon = 0, runs = 200;
    for (let r = 0; r < runs; r++) {
      const rnd = seeded(r + 10);
      const naive = [...sub].sort(() => rnd() - 0.5).slice(0, 20);
      const varied = pickVaried(sub, 20, { random: rnd }).map(id => sub.find(q => q.id === id));
      oldSec += 20 - new Set(naive.map(sectionKey)).size;
      newSec += 20 - new Set(varied.map(sectionKey)).size;
      oldCon += 20 - new Set(naive.map(conceptKey)).size;
      newCon += 20 - new Set(varied.map(conceptKey)).size;
      assert.strictEqual(new Set(varied.map(conceptKey)).size, 20, subject + ': conceito repetido');
    }
    console.log(`${subject}: repetições de seção por bateria de 20 — antes ${(oldSec / runs).toFixed(2)}, agora ${(newSec / runs).toFixed(2)}; de conceito — antes ${(oldCon / runs).toFixed(2)}, agora ${(newCon / runs).toFixed(2)}`);
  }
}
console.log('✓ test-question-variety: ok');
