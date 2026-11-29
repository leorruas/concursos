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

// 4. Banco real (opcional)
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
