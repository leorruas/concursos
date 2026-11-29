#!/usr/bin/env node
// Falha se uma palavra-gatilho revelar o gabarito (viés >70% ou <30% de Certo, amostra mínima 15).
// Uso: node scripts/test-lexical-cues.js [--warn] [arquivo.json ...]
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2), warn = args.includes('--warn');
const files = args.filter(a => !a.startsWith('--'));
if (!files.length) files.push(path.join(__dirname, '..', 'data', 'questoes-camara.json'));
const CUES = {
  necessariamente: /necessariamente/i, sempre: /\bsempre\b/i, 'apenas/somente/exclusivamente': /\b(apenas|somente|exclusivamente)\b/i,
  'basta/dispensa/prescinde': /\b(basta|dispensa|prescinde)\b/i, 'nunca/jamais': /\b(nunca|jamais)\b/i, qualquer: /\bqualquer\b/i,
  'todo/todos/todas': /\b(todo|todos|todas)\b/i, 'pode/poderá': /\bpode(rá|m)?\b/i, 'deve/deverá': /\bdeve(rá|m)?\b/i, 'ainda que/mesmo que': /\b(ainda que|mesmo (que|quando|sem))\b/i,
};
const MIN = 15, HI = 0.70, LO = 0.30;
const load = f => { const d = JSON.parse(fs.readFileSync(f, 'utf8')); return Array.isArray(d) ? d : [].concat(d.expansao || [], d.pilotoDidatico || [], d.questoes || []); };
const itemText = q => (q.statement || '').split('julgue o item a seguir.').pop();
let bad = 0;
for (const f of files) {
  const qs = load(f).filter(q => q.format === 'CE' && (q.correctAnswer === 'C' || q.correctAnswer === 'E'));
  console.log(`${path.basename(f)}: ${qs.length} itens C/E`);
  for (const [k, re] of Object.entries(CUES)) {
    const m = qs.filter(q => re.test(itemText(q)));
    if (m.length < MIN) continue;
    const pc = m.filter(q => q.correctAnswer === 'C').length / m.length;
    const flag = pc > HI || pc < LO;
    if (flag) bad++;
    console.log(`  ${flag ? 'VIÉS' : 'ok  '} ${k.padEnd(32)} n=${String(m.length).padStart(4)} %C=${(pc * 100).toFixed(0)}`);
  }
}
if (bad) { console.error(`${bad} palavra(s)-gatilho com viés.`); process.exit(warn ? 0 : 1); }
console.log('Sem viés lexical acima do limite.');
