// Biblioteca estática da ANPD 2026/27 (Cargo 3): só teoria e fontes públicas, sem API, login, D1,
// questões, gabaritos, simulados ou histórico. Gera biblioteca-anpd/ a partir dos artigos do recorte
// anpd-2026 em data/catalogo-materias-por-concurso.json. Abre por file:// ou por qualquer servidor estático.
//   node scripts/build-biblioteca-anpd.mjs           gera a pasta
//   node scripts/build-biblioteca-anpd.mjs --check   falha se a pasta não corresponder ao gerador
// O conversor de Markdown é o marked (o mesmo do site): MARKED_PATH=<pasta do pacote> ou `marked` instalado.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'biblioteca-anpd');
const CHECK = process.argv.includes('--check');
const CONCURSO = 'anpd-2026';
const require = createRequire(import.meta.url);
const {marked} = require(process.env.MARKED_PATH || 'marked');

// Funções puras do próprio site (proteção de código e de matemática, wikilinks em tabelas, recorte por concurso).
// KaTeX (opcional, MIT): fórmulas renderizadas na geração; sem ele, ficam como código legível.
let katex = null, KATEX_DIR = null;
try { katex = require(process.env.KATEX_PATH || 'katex'); KATEX_DIR = path.join(path.dirname(require.resolve((process.env.KATEX_PATH || 'katex') + '/package.json')), 'dist'); } catch {}
const ctx = vm.createContext({console, window: {}, document: {}, katex: katex || undefined});
vm.runInContext(fs.readFileSync(path.join(ROOT, 'web/04-markdown.js'), 'utf8'), ctx);
const nav = fs.readFileSync(path.join(ROOT, 'web/03-article-navigation.js'), 'utf8');
for (const nome of ['normalizarTituloArtigo', 'removerH1Duplicado', 'filtrarMarkdownPorConcurso']) {
  const ini = nav.indexOf('function ' + nome + '(');
  let i = nav.indexOf('{', ini), prof = 0;
  for (; i < nav.length; i++) { if (nav[i] === '{') prof++; else if (nav[i] === '}' && --prof === 0) break; }
  vm.runInContext(nav.slice(ini, i + 1), ctx);
}
const F = ctx;

const catalogo = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalogo-materias-por-concurso.json'), 'utf8'));
const recorte = catalogo.contests.find(c => c.concursoId === CONCURSO);
if (!recorte) throw new Error('recorte anpd-2026 ausente do catálogo');
const concursos = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/concursos.json'), 'utf8'));

// Mapa articleId -> arquivo.
const andar = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? andar(path.join(d, e.name)) : [path.join(d, e.name)]);
const porId = new Map(), porCaminho = new Map(), porNome = new Map();
for (const dir of ['3 - Materias', '2 - Editais', 'wiki']) {
  if (!fs.existsSync(path.join(ROOT, dir))) continue;
  for (const abs of andar(path.join(ROOT, dir)).filter(f => f.endsWith('.md'))) {
    const t = fs.readFileSync(abs, 'utf8');
    const m = t.match(/^articleId:\s*["']?(art-[0-9a-f]{16})/m);
    if (m) porId.set(m[1], path.relative(ROOT, abs));
  }
}
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const materias = [...recorte.subjects].sort((a, b) => a.ordem - b.ordem);
const paginas = [];
const vistos = new Set();
for (const m of materias) {
  const ids = [m.hubArticleId, ...m.articleIds].filter(Boolean);
  for (const id of ids) {
    if (vistos.has(id)) continue;
    const rel = porId.get(id);
    if (!rel) throw new Error('artigo sem arquivo: ' + id);
    vistos.add(id);
    const arq = 'artigos/' + slug(m.subjectId) + '--' + slug(path.basename(rel, '.md')) + '.html';
    const p = {id, rel, arq, materia: m, hub: id === m.hubArticleId};
    paginas.push(p);
    porCaminho.set(rel.replace(/\.md$/, ''), p);
    const nome = path.basename(rel, '.md').toLowerCase();
    porNome.set(nome, porNome.has(nome) ? null : p);
  }
}

// Seções de prática: qualquer título com questão, exercício, item autoral/inédito, treino, gabarito ou simulado.
const TITULO_PRATICA = /quest(?:ão|ões|ao|oes)\b|exerc[ií]cio|\bitens?\b.*(?:autora|in[ée]dit)|(?:autora|in[ée]dit).*\bitens?\b|treino|gabarit|simulad|pratique|fixa[çc][ãa]o|propostas? autora|autoverifica|certo ou errado|\bC\/E\b|teste-se|teste seus|desafio|responda|itens? comentad|certo\/errado|banca julgou/i;
function semPratica(md, relatorio) {
  const linhas = md.split('\n'), saida = [];
  let cortando = 0, cerca = false;
  for (const l of linhas) {
    if (/^ {0,3}(```|~~~)/.test(l)) cerca = !cerca;
    const h = !cerca && l.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const nivel = h[1].length;
      if (cortando && nivel <= cortando) cortando = 0;
      if (!cortando && TITULO_PRATICA.test(h[2])) { cortando = nivel; relatorio.secoes.push(h[2].trim()); continue; }
    }
    if (!cortando) saida.push(l);
  }
  // Blocos soltos de item ou gabarito fora de seção de prática.
  const blocos = saida.join('\n').split(/\n{2,}/);
  const fica = [];
  for (let i = 0; i < blocos.length; i++) {
    const b = blocos[i];
    if (/\*\*\s*Gabarito|^Gabarito\s*:|\*\*Item autoral|\*\*Item in[ée]dito|^\s*\*\*\(?C\)?\s*\/\s*\(?E\)?/m.test(b)) {
      relatorio.blocos++;
      // O enunciado do item vem no bloco anterior quando ele começa por "**Item".
      if (fica.length && /^\s*\*\*Item/.test(fica[fica.length - 1])) fica.pop();
      continue;
    }
    fica.push(b);
  }
  // Linhas com veredito de item (enunciado seguido de Certo/Errado, "item ERRADO", "→ CERTO", gabaritos).
  const out = [];
  let cercaV = false;
  for (const l of fica.join('\n\n').split('\n')) {
    if (/^ {0,3}(```|~~~)/.test(l)) cercaV = !cercaV;
    if (!cercaV && VEREDITO.test(l)) { relatorio.linhas++; if (process.env.DEBUG_LINHAS) fs.appendFileSync(process.env.DEBUG_LINHAS, l + "\n"); continue; }
    out.push(l);
  }
  // Títulos que ficaram sem conteúdo depois dos cortes.
  let ls = out, mudou = true;
  while (mudou) {
    mudou = false;
    const nova = [];
    for (let i = 0; i < ls.length; i++) {
      const h = ls[i].match(/^(#{1,6})\s/);
      if (h) {
        let j = i + 1; while (j < ls.length && !ls[j].trim()) j++;
        const prox = j < ls.length ? ls[j].match(/^(#{1,6})\s/) : null;
        if (j >= ls.length || (prox && prox[1].length <= h[1].length) || /^\s*(?:---|\*\*\*)\s*$/.test(ls[j] || '') && (j + 1 >= ls.length)) { mudou = true; relatorio.titulosVazios++; continue; }
      }
      nova.push(ls[i]);
    }
    ls = nova;
  }
  return ls.join('\n');
}
const VEREDITO = new RegExp([
  '["”»\'][\\s*.]*(?:Certo|Errado|CERTO|ERRADO)\\b',
  '\\b[Ii]tem(?:\\s+est[áa])?\\s*\\**\\s*(?:CERTO|ERRADO|certo|errado)\\b',
  '(?:\\\\rightarrow|→|⇒|->)\\s*\\**\\s*(?:CERTO|ERRADO|Certo|Errado)\\b',
  '\\((?:Certo|Errado|CERTO|ERRADO|C|E)\\s*[:.)]',
  '\\bgabaritos?\\b',
  '\\best[áa]\\s*\\**\\s*(?:CERTO|ERRADO|certo|errado)\\b',
  '\\b(?:CERTO|ERRADO)\\b',
  '\\*\\*\\s*(?:Certo|Errado)\\s*[.:]?\\s*\\*\\*',
  '\\b(?:banca|Cebraspe|CESPE|examinador)\\b[^.]{0,60}\\b(?:considerou|julgou|deu como|tratou como|manteve|anulou|entendeu)\\b',
  '\\b(?:item|itens|assertiva|afirmativa)\\b[^.]{0,40}\\b(?:anulad|mantid|considerad[oa]s? (?:cert|errad|corret|incorret))',
  'padr[ãa]o\\s+(?:definitivo|de\\s+resposta)|PADR%C3%83O_DE_RESPOSTA|padr[ãa]o de corre[çc][ãa]o',
  '\\bquest[ãa]o\\s+(?:discursiva\\s+)?\\d+',
  '\\bcaderno (?:oficial|da prova)',
  '\\bcadernos?\\s+[0-9A-Za-z]{2,}_[0-9A-Za-z_]+',
  'cdn\\.cebraspe\\.org\\.br\\/\\S*\\/[0-9A-Za-z]+_[0-9A-Za-z_]+\\.[Pp][Dd][Ff]',
  '^\\s*(?:[-*]|\\d+[.)])?\\s*\\(?\\d+\\)?\\s*["“].*["”]\\s*[.(]?\\s*(?:Certo|Errado)'
].join('|'));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ancora = t => slug(t.replace(/<[^>]+>/g, '')) || 'secao';
const tituloDe = (md, rel) => (md.match(/^title:\s*["']?(.+?)["']?\s*$/m) || md.match(/^#\s+(.+)$/m) || [null, path.basename(rel, '.md')])[1].trim();

function wikilink(alvoBruto, de) {
  let [destino, ...rot] = alvoBruto.split(/(?<!\\)\|/);
  destino = destino.replace(/\\$/, '');
  const rotulo = rot.length ? rot.join('|') : destino.split('/').pop().split('#')[0];
  const h = destino.indexOf('#');
  const nota = (h >= 0 ? destino.slice(0, h) : destino).replace(/\.md$/, '').trim();
  const sec = h >= 0 ? destino.slice(h + 1).trim() : '';
  const alvo = porCaminho.get(nota) || porNome.get(nota.split('/').pop().toLowerCase());
  if (!alvo) return {html: '<span class="wikilink-texto">' + rotulo + '</span>', ok: false};
  const href = path.relative(path.dirname(de), alvo.arq) + (sec ? '#' + ancora(sec) : '');
  return {html: '<a class="wikilink" href="' + esc(href) + '">' + rotulo + '</a>', ok: true, href};
}

const FONTES_SRC = 'assets/fontes-normativas/anpd';
const EDITAL = 'https://cdn.cebraspe.org.br/concursos/ANPD_26/arquivos/FADDE4A9EB6170A9F36B0D8CB754C2BDA4DAC115D16022CF436ACE3E681DC242.html';
function renderizar(p) {
  const bruto = fs.readFileSync(path.join(ROOT, p.rel), 'utf8');
  const titulo = tituloDe(bruto, p.rel);
  const rel = {secoes: [], blocos: 0, linhas: 0, titulosVazios: 0, wikilinksOk: 0, wikilinksTexto: 0, fontes: 0};
  let md = bruto.replace(/^---[\s\S]*?---\s*/, '');
  md = F.removerH1Duplicado(md, titulo);
  const cod = F.protegerBlocosCodigoMarkdown(md);
  md = F.filtrarMarkdownPorConcurso(cod.markdown, CONCURSO);
  md = md.replace(/<!--[\s\S]*?-->/g, '');
  md = F.restaurarBlocosCodigoMarkdown(md, cod.blocos);
  md = semPratica(md, rel);
  const cod2 = F.protegerBlocosCodigoMarkdown(md);
  md = cod2.markdown.replace(/==([^=]+)==\s*%%[\s\S]*?%%/g, '<mark>$1</mark>').replace(/==([^=\n]+)==/g, '<mark>$1</mark>').replace(/%%[\s\S]*?%%/g, '');
  // Fontes arquivadas: caminho relativo à página.
  md = md.replace(/https:\/\/github\.com\/leorruas\/concursos\/blob\/[^/)\s]+\/assets\/fontes-normativas\/anpd\//g, 'assets/fontes-normativas/anpd/');
  // Outros links ao repositório (planejamento, notas internas): fica só o texto.
  md = md.replace(/\[([^\]]+)\]\(https:\/\/github\.com\/leorruas\/[^)]+\)/g, '$1');
  md = md.replace(/(?:\.\.\/)*\/?assets\/fontes-normativas\/anpd\//g, () => { rel.fontes++; return '../fontes/'; });
  const mat = F.protegerBlocosMatematicosMarkdown(F.restaurarBlocosCodigoMarkdown(md, cod2.blocos));
  marked.setOptions({gfm: true, breaks: true});
  let html = marked.parse(F.escaparSeparadoresWikilinksEmTabelas(mat.markdown));
  html = F.restaurarBlocosMatematicosHtml(html, mat.blocos);
  html = html.replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g, (_, c) => '<pre class="mermaid">' + c + '</pre>');
  html = html.replace(/<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]([^\n<]*)(?:<br>|\n)?([\s\S]*?)<\/blockquote>/gi, (_, tipo, tit, resto) => {
    const rot = {NOTE: 'nota', TIP: 'dica', IMPORTANT: 'importante', WARNING: 'aviso', CAUTION: 'atenção'}[tipo.toUpperCase()];
    return '<div class="callout callout-' + tipo.toLowerCase() + '"><div class="callout-titulo">' + esc((tit.trim() || rot).toLowerCase()) + '</div><p>' + resto + '</div>';
  });
  html = html.replace(/\[\[(.*?)\]\]/g, (_, alvo) => { const w = wikilink(alvo.replace(/\\\|/g, '|'), p.arq); w.ok ? rel.wikilinksOk++ : rel.wikilinksTexto++; return w.html; });
  const toc = [], usados = new Map();
  html = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, n, t) => {
    let a = ancora(t); const k = usados.get(a) || 0; usados.set(a, k + 1); if (k) a += '-' + k;
    toc.push({n: +n, a, t: t.replace(/<[^>]+>/g, '')});
    return '<h' + n + ' id="' + a + '">' + t + '</h' + n + '>';
  });
  html = html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" rel="noopener noreferrer" target="_blank"');
  return {titulo, html, toc, rel};
}

const CSS = `:root{--bg:#fbfaf7;--fg:#1d1d1f;--mut:#5b5b62;--lin:#e2e0da;--ac:#9a5b00;--cx:#f3f1ec}
@media (prefers-color-scheme:dark){:root{--bg:#111112;--fg:#ececee;--mut:#a4a4ab;--lin:#2c2c30;--ac:#f5a524;--cx:#1b1b1d}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:46rem;margin:0 auto;padding:1.5rem 1.2rem 4rem}a{color:var(--ac)}h1{font-size:1.7rem;line-height:1.25}
h2{margin-top:2.2rem;border-bottom:1px solid var(--lin);padding-bottom:.2rem}nav.migalhas{font-size:.9rem;color:var(--mut)}
.aviso-topo{font-size:.85rem;color:var(--mut);border:1px solid var(--lin);border-radius:8px;padding:.5rem .8rem;margin:1rem 0}
table{border-collapse:collapse;display:block;overflow-x:auto;font-size:.92rem}th,td{border:1px solid var(--lin);padding:.35rem .5rem;vertical-align:top}
blockquote{margin:1rem 0;padding:.2rem 1rem;border-left:3px solid var(--lin);color:var(--mut)}
.callout{border:1px solid var(--lin);border-left:4px solid var(--ac);border-radius:6px;padding:.4rem .9rem;margin:1rem 0;background:var(--cx)}
.callout-titulo{font-weight:600;font-size:.85rem;text-transform:uppercase;letter-spacing:.03em;color:var(--ac)}
pre,code{font-family:ui-monospace,Menlo,monospace;font-size:.88em}pre{background:var(--cx);padding:.8rem;overflow-x:auto;border-radius:6px}
mark{background:color-mix(in srgb,var(--ac) 30%,transparent);color:inherit}.toc{font-size:.9rem;border:1px solid var(--lin);border-radius:8px;padding:.5rem 1rem}
.toc ul{margin:.2rem 0;padding-left:1.1rem}.navpe{display:flex;justify-content:space-between;gap:1rem;margin-top:3rem;font-size:.92rem}
.wikilink-texto{border-bottom:1px dotted var(--mut)}ol.indice li{margin:.15rem 0}.materia{margin-top:1.6rem}`;

const pagina = ({titulo, corpo, raiz, migalhas = '', mermaid = false, mat = false}) => `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(titulo)} · Biblioteca ANPD</title><link rel="stylesheet" href="${raiz}estilo.css">${mat && KATEX_DIR ? `<link rel="stylesheet" href="${raiz}katex/katex.min.css">` : ''}</head>
<body><main>${migalhas}${corpo}</main>${mermaid ? `
<script type="module">try{const m=(await import('https://cdn.jsdelivr.net/npm/mermaid@11.15.0/dist/mermaid.esm.min.mjs')).default;m.initialize({startOnLoad:false,theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'default'});await m.run({querySelector:'pre.mermaid'});}catch(e){}</script>` : ''}
</body></html>
`;
const AVISO = '<p class="aviso-topo">Biblioteca de teoria da ANPD 2026/27 (Cargo 3), em prévia. Sem questões, gabaritos, simulados, histórico nem login: só os artigos e as fontes oficiais.</p>';

const saida = new Map();
const relatorio = {geradoDe: null, artigos: [], fontes: []};
const fontesUsadas = new Set();
paginas.forEach((p, i) => {
  const r = renderizar(p);
  p.titulo = r.titulo;
  for (const m of r.html.matchAll(/href="\.\.\/fontes\/([^"#?]+)/g)) fontesUsadas.add(decodeURIComponent(m[1]));
  const irmaos = paginas.filter(x => x.materia === p.materia);
  const k = irmaos.indexOf(p);
  p._r = r; p._ant = irmaos[k - 1]; p._prox = irmaos[k + 1];
});
for (const p of paginas) {
  const r = p._r;
  const toc = r.toc.length > 2 ? '<nav class="toc"><strong>Nesta página</strong><ul>' + r.toc.map(t => '<li' + (t.n === 3 ? ' style="margin-left:1rem"' : '') + '><a href="#' + t.a + '">' + esc(t.t) + '</a></li>').join('') + '</ul></nav>' : '';
  const ln = (x, rot) => x ? '<a href="' + path.basename(x.arq) + '">' + rot + esc(x.titulo) + '</a>' : '<span></span>';
  const corpo = '<h1>' + esc(r.titulo) + '</h1>' + AVISO + toc + r.html +
    '<div class="navpe">' + ln(p._ant, '← ') + ln(p._prox, '') + (p._prox ? '' : '') + '</div>';
  const mig = '<nav class="migalhas"><a href="../index.html">Biblioteca ANPD</a> / <a href="../index.html#' + slug(p.materia.subjectId) + '">' + esc(p.materia.rotulo) + '</a></nav>';
  saida.set(p.arq, pagina({titulo: r.titulo, corpo, raiz: '../', migalhas: mig, mermaid: /class="mermaid"/.test(r.html), mat: /class="katex/.test(r.html)}));
  relatorio.artigos.push({articleId: p.id, origem: p.rel, pagina: p.arq, sha256Origem: crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, p.rel))).digest('hex'),
    secoesDePraticaRetiradas: r.rel.secoes.length, blocosDeItemRetirados: r.rel.blocos, linhasDeVereditoRetiradas: r.rel.linhas, wikilinksLigados: r.rel.wikilinksOk, wikilinksSemPaginaNaBiblioteca: r.rel.wikilinksTexto});
}

// Fontes: só as normas oficiais do acervo (leis, decretos, resoluções, regulamentos da UE e a tese do STF).
const FONTES_DIR = path.join(ROOT, FONTES_SRC);
const listar = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? listar(path.join(d, e.name)).map(x => e.name + '/' + x) : [e.name]);
const fontes = listar(FONTES_DIR).filter(f => !/(^|\/)\.gitattributes$/.test(f));
const proveniencia = {};
for (const readme of ['README.md', 'br/README.md']) {
  const t = fs.readFileSync(path.join(FONTES_DIR, readme), 'utf8');
  for (const l of t.split('\n')) {
    const m = l.match(/^\|\s*\[([^\]]+)\]\(([^)]+)\)\s*\|\s*([^|]*)\|\s*(?:\[[^\]]*\]\(([^)]+)\))?/);
    if (m) proveniencia[(readme.startsWith('br/') ? 'br/' : '') + m[2]] = {escopo: m[3].trim(), origem: m[4] || ''};
  }
}
for (const f of fontes) {
  const buf = fs.readFileSync(path.join(FONTES_DIR, f));
  saida.set('fontes/' + f, buf);
  relatorio.fontes.push({arquivo: f, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex'), usadaNosArtigos: fontesUsadas.has(f)});
}
const LICENCA = '<p>Reutilização: normas brasileiras (leis, decretos, resoluções) e decisões judiciais não são objeto de direito autoral (Lei nº 9.610/1998, art. 8º, IV). Textos da UE: reutilização autorizada com indicação da fonte (Decisão 2011/833/UE da Comissão e aviso jurídico do EUR-Lex). Cada arquivo traz a origem oficial; rever vigência antes da prova.</p>';
const linhaFonte = f => { const pv = proveniencia[f] || {}; return '<li><a href="' + esc(f) + '">' + esc(f) + '</a>' + (pv.escopo ? ' · ' + esc(pv.escopo.replace(/[*`]/g, '')) : '') + (pv.origem ? ' · <a href="' + esc(pv.origem) + '" rel="noopener noreferrer" target="_blank">origem oficial</a>' : '') + '</li>'; };
saida.set('fontes/index.html', pagina({titulo: 'Fontes oficiais', raiz: '../', migalhas: '<nav class="migalhas"><a href="../index.html">Biblioteca ANPD</a></nav>',
  corpo: '<h1>Fontes oficiais</h1>' + AVISO + LICENCA + '<h2>União Europeia e STF</h2><ul>' + fontes.filter(f => !f.startsWith('br/') && !/README/.test(f)).map(linhaFonte).join('') +
    '</ul><h2>Normas brasileiras</h2><ul>' + fontes.filter(f => f.startsWith('br/') && !/README/.test(f)).map(linhaFonte).join('') + '</ul>'}));

// Índice: edital e matérias na ordem do recorte.
const edital = concursos.concursos?.find?.(c => c.id === CONCURSO) || (Array.isArray(concursos) ? concursos.find(c => c.id === CONCURSO) : null);
let corpo = '<h1>Biblioteca ANPD 2026/27 · Cargo 3</h1>' + AVISO +
  '<p>' + paginas.length + ' artigos em ' + materias.length + ' matérias, na ordem do edital. <a href="fontes/index.html">Fontes oficiais arquivadas</a> · <a href="' + EDITAL + '" rel="noopener noreferrer" target="_blank">edital oficial (Cebraspe)</a>.</p>';
for (const m of materias) {
  const lista = paginas.filter(p => p.materia === m);
  corpo += '<section class="materia" id="' + slug(m.subjectId) + '"><h2>' + esc(m.rotulo) + '</h2>' + (m.itemEdital ? '<p class="aviso-topo">Edital: ' + esc(m.itemEdital) + '</p>' : '') +
    '<ol class="indice">' + lista.map(p => '<li><a href="' + esc(p.arq) + '">' + esc(p.titulo) + '</a>' + (p.hub ? ' (visão geral)' : '') + '</li>').join('') + '</ol></section>';
}
saida.set('index.html', pagina({titulo: 'Biblioteca ANPD', corpo, raiz: ''}));
// Âncoras de wikilink que não existem na página de destino (seção cortada): fica o link para a página.
const idsDe = new Map(paginas.map(p => [p.arq, new Set([...saida.get(p.arq).matchAll(/id="([^"]+)"/g)].map(m => m[1]))]));
for (const p of paginas) {
  saida.set(p.arq, saida.get(p.arq).replace(/href="([^"#:]+\.html)#([^"]+)"/g, (m, h, a) => {
    const alvo = path.normalize(path.join(path.dirname(p.arq), h));
    return idsDe.get(alvo) && !idsDe.get(alvo).has(a) ? 'href="' + h + '"' : m;
  }));
}
saida.set('estilo.css', CSS + '\n');
if (KATEX_DIR) {
  saida.set('katex/katex.min.css', fs.readFileSync(path.join(KATEX_DIR, 'katex.min.css')));
  for (const f of fs.readdirSync(path.join(KATEX_DIR, 'fonts')).filter(f => f.endsWith('.woff2'))) saida.set('katex/fonts/' + f, fs.readFileSync(path.join(KATEX_DIR, 'fonts', f)));
  saida.set('katex/LICENSE.txt', fs.readFileSync(path.join(KATEX_DIR, '..', 'LICENSE')));
}
relatorio.geradoDe = {recorte: CONCURSO, materias: materias.length, artigos: paginas.length, fontes: fontes.length,
  secoesDePraticaRetiradas: relatorio.artigos.reduce((s, a) => s + a.secoesDePraticaRetiradas, 0),
  blocosDeItemRetirados: relatorio.artigos.reduce((s, a) => s + a.blocosDeItemRetirados, 0),
  linhasDeVereditoRetiradas: relatorio.artigos.reduce((s, a) => s + a.linhasDeVereditoRetiradas, 0)};
saida.set('relatorio.json', JSON.stringify(relatorio, null, 1) + '\n');
saida.set('LEIA-ME.txt', `# Biblioteca estática da ANPD (prévia)

Gerada por \`scripts/build-biblioteca-anpd.mjs\` a partir dos artigos do recorte \`anpd-2026\` e do acervo \`${FONTES_SRC}\`.
Só HTML e CSS: não chama o Worker, não usa login, D1, catálogo de questões nem histórico. Questões, gabaritos,
itens autorais, simulados e blocos de outros concursos ficam fora (ver \`relatorio.json\`).

Para abrir: abrir \`index.html\` no navegador (file://) ou servir a pasta com qualquer servidor estático,
por exemplo \`python3 -m http.server -d biblioteca-anpd 8000\`. Diagramas Mermaid usam o jsDelivr quando há rede;
sem rede aparecem como texto.
`);

if (CHECK) {
  const atuais = fs.existsSync(OUT) ? listar(OUT) : [];
  const falta = [...saida.keys()].filter(k => !fs.existsSync(path.join(OUT, k)) || !Buffer.from(saida.get(k)).equals(fs.readFileSync(path.join(OUT, k))));
  const sobra = atuais.filter(k => !saida.has(k));
  if (falta.length || sobra.length) { console.error('biblioteca-anpd desatualizada:', falta.slice(0, 5), sobra.slice(0, 5)); process.exit(1); }
  console.log('biblioteca-anpd confere com o gerador:', saida.size, 'arquivos');
} else {
  fs.rmSync(OUT, {recursive: true, force: true});
  for (const [k, v] of saida) { fs.mkdirSync(path.dirname(path.join(OUT, k)), {recursive: true}); fs.writeFileSync(path.join(OUT, k), v); }
  console.log(JSON.stringify(relatorio.geradoDe));
}
