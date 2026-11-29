#!/usr/bin/env node
// Similaridade de um lote contra o banco publicado (Jaccard sobre a proposição julgada).
// Uso: node scripts/check-lote-similarity.js <lote.json> [--limite 0.5]   (requer build-site.js já executado)
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2);
const lim = Number(args[args.indexOf('--limite') + 1]) || 0.5;
const file = args.find(a => a.endsWith('.json'));
const bankPath = path.join(__dirname, '..', '_site', 'data', 'questoes-publicas.json');
const candidates = [bankPath, path.join(__dirname, '..', 'dist', 'data', 'questoes-publicas.json'), path.join(__dirname, '..', 'docs', 'data', 'questoes-publicas.json')];
const bp = candidates.find(p => fs.existsSync(p));
if (!file || !bp) { console.error('Uso: check-lote-similarity.js lote.json (rode build-site.js antes). Banco não achado.'); process.exit(2); }
const stop = new Set('a ao as o os um uma uns umas e ou de do da dos das em no na nos nas que por para com se sua seu suas seus como pelo pela ser foi era'.split(' '));
const toks = t => new Set((t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[a-z0-9]{2,}/g) || []).filter(w => !stop.has(w)));
const prop = q => (q.statement || '').split(/julgue o item a seguir\.?/i).pop();
const jac = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1); };
const bank = JSON.parse(fs.readFileSync(bp, 'utf8')).questions.map(q => ({ id: q.id, ans: q.correctAnswer, c: q.conceptId, t: toks(prop(q)), s: q.statement }));
const lote = JSON.parse(fs.readFileSync(file, 'utf8'));
const ids = new Set(lote.map(q => q.id));
let bad = 0;
for (const q of lote) {
  const t = toks(prop(q));
  for (const b of bank) {
    if (ids.has(b.id)) continue;
    const j = jac(t, b.t);
    if (j >= lim) { bad++; const contra = b.ans !== q.correctAnswer ? ' GABARITO DIVERGENTE' : ''; console.log(`${q.id} ~ ${b.id} jaccard=${j.toFixed(2)}${contra}\n  novo : ${prop(q).trim().slice(0, 160)}\n  banco: ${prop({statement: b.s}).trim().slice(0, 160)}`); }
  }
}
console.log(bad ? `${bad} par(es) com similaridade >= ${lim}.` : `Sem pares com similaridade >= ${lim} (${lote.length} itens contra ${bank.length}).`);
process.exit(bad ? 1 : 0);
