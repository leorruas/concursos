// Pré-validação da biblioteca estática da ANPD (biblioteca-anpd/), sem rede.
// Confere: só HTML/CSS estático; nenhuma chamada a API, login, Worker ou armazenamento local; nenhum
// gabarito, item, caderno de prova ou padrão de resposta; blocos de outros concursos fora; links internos e
// âncoras resolvidos; fontes só do acervo oficial; artigos da Câmara e arquivos ativos do site intocados.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'biblioteca-anpd');
const falhas = [];
const ok = (cond, msg) => { if (!cond) falhas.push(msg); };
const listar = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? listar(path.join(d, e.name)) : [path.join(d, e.name)]);
const arquivos = listar(OUT).map(f => path.relative(OUT, f));
const html = arquivos.filter(f => f.endsWith('.html'));
const rel = JSON.parse(fs.readFileSync(path.join(OUT, 'relatorio.json'), 'utf8'));

// 1. Só tipos estáticos esperados.
for (const f of arquivos) ok(/\.(html|css|json|md|pdf|txt|woff2)$/i.test(f), 'tipo inesperado: ' + f);
ok(!arquivos.some(f => /\.m?js$/.test(f)), 'a biblioteca não leva JavaScript próprio');

// 2. Nada de API, login, Worker, armazenamento ou dados de estudo.
const PROIBIDO = [/\/v1\//, /workers\.dev/, /fetch\(/, /XMLHttpRequest/, /localStorage|sessionStorage|indexedDB/, /document\.cookie/,
  /__Host-fc-session/, /anpd3-/, /correctAnswer/, /simulado-anpd/, /(?:^|["'\/])(?:resultados|questoes|flashcards)\.html/];
const ITEM = [/Gabarito\s*[:.]/i, /\*\*\s*(?:Certo|Errado)\s*\.?\s*\*\*/, /Item autoral/i, /padr[ãa]o\s+(?:definitivo|de\s+resposta)/i,
  /\bcaderno\s+[0-9A-Za-z]{2,}_[0-9A-Za-z_]+/, /[”"]\s*\.?\s*(?:CERTO|ERRADO)\b/, /\bitem\s+(?:CERTO|ERRADO)\b/i];
const scripts = [];
for (const f of html) {
  const t = fs.readFileSync(path.join(OUT, f), 'utf8');
  for (const r of PROIBIDO) ok(!r.test(t.replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/mermaid@[^'"]+/g, '')), f + ' contém ' + r);
  const texto = t.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/Sem questões, gabaritos, simulados/g, '');
  for (const r of ITEM) ok(!r.test(texto), f + ' ainda tem marca de item ' + r);
  ok(!/<!--\s*concurso:/.test(t) && !/\[\[/.test(t), f + ' tem bloco de concurso ou wikilink cru');
  for (const s of t.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) scripts.push(s[1]);
  // Links do cdn da Cebraspe: só editais (HTML ou PDF de edital), nunca caderno.
  for (const m of t.matchAll(/href="(https:\/\/cdn\.cebraspe\.org\.br\/[^"]+)"/g)) ok(!/_\d{2}\.pdf/i.test(m[1]), f + ' aponta caderno: ' + m[1]);
}
ok(scripts.every(s => /mermaid/.test(s) && !/fetch|cookie|Storage/.test(s)), 'único script permitido é o do Mermaid');

// 3. Links internos e âncoras.
const ids = new Map(html.map(f => [f, new Set([...fs.readFileSync(path.join(OUT, f), 'utf8').matchAll(/id="([^"]+)"/g)].map(m => m[1]))]));
let internos = 0;
for (const f of html) {
  const t = fs.readFileSync(path.join(OUT, f), 'utf8');
  for (const m of t.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const h = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:)/.test(h)) { ok(/^https:/.test(h) || /^mailto:/.test(h) || /^http:\/\/(www\.)?planalto\.gov\.br/.test(h), f + ' link sem https: ' + h); continue; }
    internos++;
    const [p, a] = h.split('#');
    const alvo = p ? path.normalize(path.join(path.dirname(f), decodeURIComponent(p))) : f;
    ok(fs.existsSync(path.join(OUT, alvo)), f + ' link quebrado: ' + h);
    if (a && alvo.endsWith('.html')) ok(ids.get(alvo)?.has(a), f + ' âncora sem alvo: ' + h);
  }
}

// 4. Fontes: cópia byte a byte do acervo oficial, nada além dele.
const acervo = path.join(ROOT, 'assets/fontes-normativas/anpd');
for (const f of arquivos.filter(f => f.startsWith('fontes/') && f !== 'fontes/index.html')) {
  if (f.startsWith('katex/')) continue;
  const orig = path.join(acervo, f.slice('fontes/'.length));
  ok(fs.existsSync(orig) && fs.readFileSync(orig).equals(fs.readFileSync(path.join(OUT, f))), 'fonte fora do acervo ou alterada: ' + f);
}

// 5. Cobertura do recorte e gerador.
const cat = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalogo-materias-por-concurso.json'), 'utf8'));
const rec = cat.contests.find(c => c.concursoId === 'anpd-2026');
const esperados = new Set(rec.subjects.flatMap(s => [s.hubArticleId, ...s.articleIds]).filter(Boolean));
ok(rel.artigos.length === esperados.size && rel.artigos.every(a => esperados.has(a.articleId)), 'artigos diferentes do recorte anpd-2026');
for (const a of rel.artigos) {
  const sha = (await import('node:crypto')).createHash('sha256').update(fs.readFileSync(path.join(ROOT, a.origem))).digest('hex');
  ok(sha === a.sha256Origem, 'artigo mudou depois da geração: ' + a.origem);
}

// 6. Isolamento: em relação à branch de artigos, só entram a pasta e os dois scripts.
const base = process.env.BIBLIOTECA_BASE || 'anpd-2026/artigos';
try {
  const mudou = execFileSync('git', ['-C', ROOT, 'diff', '--name-only', base], {encoding: 'utf8'}).split('\n').filter(Boolean);
  const fora = mudou.filter(f => !f.startsWith('biblioteca-anpd/') && !['scripts/build-biblioteca-anpd.mjs', 'scripts/test-biblioteca-anpd.mjs'].includes(f));
  ok(!fora.length, 'arquivos fora da biblioteca mudaram em relação a ' + base + ': ' + fora.slice(0, 5));
} catch (e) { falhas.push('não consegui comparar com ' + base + ': ' + e.message); }

if (falhas.length) { console.error('FALHA (' + falhas.length + ')\n' + falhas.slice(0, 30).join('\n')); process.exit(1); }
console.log('biblioteca-anpd ok:', html.length, 'páginas,', internos, 'links internos resolvidos,', rel.fontes.length, 'fontes oficiais,',
  rel.geradoDe.secoesDePraticaRetiradas, 'seções de prática e', rel.geradoDe.linhasDeVereditoRetiradas + rel.geradoDe.blocosDeItemRetirados, 'trechos de item retirados');
