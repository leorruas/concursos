#!/usr/bin/env node
// Relatório: itens por matéria e estado de revisão; seções de teoria (topicId) com mais/menos itens.
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'data');
const files = fs.readdirSync(dir).filter(f => /^questoes-(camara|cgu)/.test(f) && f.endsWith('.json') && !/ 2\.json$/.test(f) && !/-rascunho-/.test(f));
const all = [];
for (const f of files) { const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); const a = Array.isArray(d) ? d : [].concat(d.expansao || [], d.pilotoDidatico || [], d.questoes || []); a.forEach(q => q && q.id && all.push([f, q])); }
const by = {};
for (const [f, q] of all) { const s = q.subjectId || '?'; (by[s] ||= { n: 0, st: {}, topics: new Set(), conc: new Set() }); const b = by[s]; b.n++; const st = q.reviewStatus || '-'; b.st[st] = (b.st[st] || 0) + 1; b.topics.add(q.section || (q.theoryRefs || [])[0] || q.unitId || '?'); b.conc.add(q.conceptId || q.id); }
console.log('matéria'.padEnd(24), 'itens'.padStart(6), 'seções'.padStart(7), 'conceitos'.padStart(10), ' estados');
for (const [s, b] of Object.entries(by).sort((a, b) => b[1].n - a[1].n)) console.log(s.padEnd(24), String(b.n).padStart(6), String(b.topics.size).padStart(7), String(b.conc.size).padStart(10), ' ', JSON.stringify(b.st));
console.log(`\nTotal: ${all.length} itens em ${files.length} arquivos. Conceitos ~= itens indica conceptId pouco agrupador.`);
