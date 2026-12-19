import { createHash } from 'node:crypto';
import { articleMetadata, validateArticleRedirects, validateIdentities, resolveCatalog } from './article-identity.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { validarCatalogoMaterias } from './contest-catalog.js';
import { buildGlossary } from './glossary-data.js';
import { buildGlossaryFlashcards, mergeGlossaryFlashcards } from './glossary-flashcards.js';
import { buildCamaraFlashcardChapterTracks } from './flashcard-chapters.js';
import { writePublicQuestionShards } from './public-question-shards.js';
import { validateCguFinanceLot } from './cgu-finance-lots.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, '_site');

const STOPWORDS_INDICE = new Set([
  'a', 'ao', 'aos', 'as', 'com', 'da', 'das', 'de', 'do', 'dos', 'e', 'em', 'entre',
  'essa', 'esse', 'esta', 'este', 'foi', 'na', 'nas', 'no', 'nos', 'o', 'os', 'ou',
  'para', 'pela', 'pelas', 'pelo', 'pelos', 'por', 'que', 'se', 'ser', 'sua', 'suas',
  'seu', 'seus', 'um', 'uma', 'uns', 'umas', 'como', 'tambem', 'mais', 'menos', 'muito',
  'muita', 'muitos', 'muitas', 'pode', 'podem', 'deve', 'devem', 'quando', 'onde'
]);

// --------------------------------------------------------------------------
// 1. REGRAS CANÔNICAS DE VISIBILIDADE PÚBLICA (SSoT)
// --------------------------------------------------------------------------

function isRascunhoParcialSimulado(relPath) {
  const normPath = relPath.replace(/\\/g, '/');
  if (!normPath.startsWith('00 - Desempenho/Simulados/') || !normPath.endsWith('.md')) return false;

  const fullPath = path.join(rootDir, normPath);
  if (!fs.existsSync(fullPath)) return false;

  const conteudo = fs.readFileSync(fullPath, 'utf8');
  return (
    extrairCampoFrontmatter(conteudo, 'status').toLowerCase() === 'rascunho' &&
    extrairCampoFrontmatter(conteudo, 'parcial').toLowerCase() === 'true'
  );
}

function isArquivoPublico(relPath) {
  const normPath = relPath.replace(/\\/g, '/');
  const fileName = path.basename(normPath).toLowerCase();

  if (!normPath.endsWith('.md')) return false;
  // Relatórios individuais e avanços de matéria nunca integram o Pages público.
  if (normPath.startsWith('00 - Desempenho/') || /\/Avancos\.md$/i.test(normPath)) return false;
  if (isRascunhoParcialSimulado(normPath)) return false;

  if (
    fileName === 'me.md' ||
    fileName === 'agents.md' ||
    fileName === 'index.md' ||
    fileName === 'log.md' ||
    fileName === 'gemini.md' ||
    fileName === 'readme.md' ||
    fileName === 'todo.md'
  ) {
    return false;
  }

  if (
    normPath.startsWith('.obsidian/') ||
    normPath.startsWith('.git/') ||
    normPath.startsWith('.agent/') ||
    normPath.startsWith('.gemini/') ||
    normPath.startsWith('.github/')
  ) {
    return false;
  }

  if (fileName.includes(' 2.md') || normPath.includes(' 2/')) return false;

  // Projetos privados por padrão; só entram no site com consentimento por nota.
  if (normPath.startsWith('4 - Projetos/')) {
    const conteudo = fs.readFileSync(path.join(rootDir, normPath), 'utf8');
    return extrairCampoFrontmatter(conteudo, 'public').toLowerCase() === 'true';
  }

  if (
    normPath.startsWith('00 inbox/') ||
    normPath.startsWith('1 - Planejamento/') ||
    normPath.startsWith('2 - Editais/') ||
    normPath.startsWith('materias/') ||
    normPath.startsWith('wiki/') ||
    normPath.startsWith('scripts/') ||
    normPath.startsWith('_site/')
  ) {
    return false;
  }

  if (normPath.startsWith('3 - Materias/')) {
    return true;
  }

  return false;
}

// --------------------------------------------------------------------------
// 2. DESCOBERTA, METADADOS E ÍNDICE DE BUSCA
// --------------------------------------------------------------------------

function varrerDiretorio(dir, lista = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');

    if (entry.isDirectory()) {
      if (
        entry.name.startsWith('.') ||
        entry.name === 'node_modules' ||
        entry.name === '_site'
      ) {
        continue;
      }
      varrerDiretorio(fullPath, lista);
    } else if (entry.isFile() && isArquivoPublico(relPath)) {
      lista.push(relPath);
    }
  }
  return lista;
}

function extrairCampoFrontmatter(conteudo, campo) {
  const frontmatter = conteudo.match(/^---\s*[\r\n]+([\s\S]*?)^---\s*$/m);
  if (!frontmatter) return '';
  const regex = new RegExp(`^${campo}:\\s*["']?([^"'\\r\\n]+)["']?\\s*$`, 'm');
  const match = frontmatter[1].match(regex);
  return match && match[1] ? match[1].trim() : '';
}

function limparTextoParaIndice(texto) {
  return String(texto || '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizarIndice(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[“”"'`´’]/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extrairTermosUnicos(texto) {
  const unicos = new Set();
  normalizarIndice(texto).split(' ').forEach((token) => {
    if (!token || token.length < 2 || STOPWORDS_INDICE.has(token)) return;
    unicos.add(token);
  });
  return Array.from(unicos).join(' ');
}

function criarAnchorSecao(titulo, ocorrencias) {
  const base = normalizarIndice(titulo)
    .replace(/\s+/g, '-')
    .replace(/^-+|-+$/g, '') || 'secao';
  const numero = (ocorrencias.get(base) || 0) + 1;
  ocorrencias.set(base, numero);
  return numero === 1 ? base : `${base}-${numero}`;
}

function criarSecoesIndice(conteudo) {
  const semFrontmatter = conteudo
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/%%[\s\S]*?%%/g, ' ');
  const linhas = semFrontmatter.split(/\r?\n/);
  const secoes = [];
  const ocorrenciasAnchors = new Map();
  let titulo = '';
  let nivel = 0;
  let anchor = '';
  let buffer = [];

  const salvar = () => {
    const texto = limparTextoParaIndice(buffer.join(' '));
    if (texto || titulo) {
      secoes.push({
        titulo,
        nivel,
        anchor,
        trecho: texto.slice(0, 220),
        termos: extrairTermosUnicos(`${titulo} ${texto}`)
      });
    }
    buffer = [];
  };

  linhas.forEach((linha) => {
    const cabecalho = linha.match(/^(#{2,3})\s+(.+)$/);
    if (cabecalho) {
      salvar();
      nivel = cabecalho[1].length;
      titulo = cabecalho[2].trim();
      anchor = criarAnchorSecao(titulo, ocorrenciasAnchors);
      return;
    }

    if (/^#\s+/.test(linha) || /^```/.test(linha.trim())) return;
    buffer.push(linha);
  });

  salvar();
  return secoes;
}

function criarRegistroIndice(relPath, conteudo) {
  const fileName = path.basename(relPath).toLowerCase();
  const tipo = extrairCampoFrontmatter(conteudo, 'type');

  // Avanços são publicados para navegação/desempenho, mas a busca teórica já os
  // exclui. Não carregar seu corpo no índice evita bytes que nunca pontuariam.
  if (fileName === 'avancos.md' || tipo === 'article-redirect') {
    return { sourcePath: relPath, tipo, secoes: [] };
  }

  return {
    ...articleMetadata(conteudo),
    sourcePath: relPath,
    tipo,
    secoes: criarSecoesIndice(conteudo)
  };
}

console.log('--- ETAPA 1: VARREDURA E GERAÇÃO DO MANIFESTO PÚBLICO ---');

const arquivosPublicos = varrerDiretorio(rootDir);
const conteudosPorPath = new Map();
console.log(`Encontrados ${arquivosPublicos.length} arquivos Markdown públicos.`);

const manifesto = arquivosPublicos.map((relPath) => {
  const fileName = path.basename(relPath, '.md');
  const partes = relPath.split('/');
  let categoria = 'Geral';

  if (relPath.startsWith('3 - Materias/')) {
    categoria = partes[1] || 'Matérias';
  } else if (relPath.startsWith('4 - Projetos/')) {
    const projeto = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
    categoria = extrairCampoFrontmatter(projeto, 'publicCategoria') || '14. Projetos';
  } else if (relPath.startsWith('00 - Desempenho/Simulados/')) {
    categoria = '00. Simulados';
  } else if (relPath.startsWith('00 - Desempenho/')) {
    categoria = '00. Desempenho';
  }

  const conteudo = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  conteudosPorPath.set(relPath, conteudo);

  let tituloExibicao = fileName.replace(/^\d+\s*-\s*/, '').replace(/^\d+\.\s*/, '').trim();
  const tituloFrontmatter = extrairCampoFrontmatter(conteudo, 'title');

  if (tituloFrontmatter) {
    tituloExibicao = tituloFrontmatter;
  } else {
    const matchH1 = conteudo.match(/^#\s+([^\r\n]+)/m);
    if (matchH1 && matchH1[1]) tituloExibicao = matchH1[1].trim();
  }

  return {
    ...articleMetadata(conteudo),
    titulo: fileName,
    tituloExibicao,
    sourcePath: relPath,
    path: relPath.split('/').map(encodeURIComponent).join('/'),
    categoria
  };
});

validateIdentities(manifesto);
validateArticleRedirects(manifesto, source=>conteudosPorPath.get(source));
for(const item of manifesto)if(item.sourcePath.startsWith('3 - Materias/')&&!item.sourcePath.endsWith('/Avancos.md')&&(!item.articleId||!item.articleSlug))throw Error('Nota canônica sem identidade ou slug: '+item.sourcePath);
manifesto.sort((a, b) => a.sourcePath.localeCompare(b.sourcePath, 'pt-BR', { numeric: true }));

const indiceBusca = manifesto.map((item) =>
  criarRegistroIndice(item.sourcePath, conteudosPorPath.get(item.sourcePath) || '')
);

const pathsManifesto = new Set(manifesto.map(item => item.sourcePath));
const pathsIndice = new Set(indiceBusca.map(item => item.sourcePath));
if (
  pathsManifesto.size !== manifesto.length ||
  pathsIndice.size !== indiceBusca.length ||
  manifesto.length !== indiceBusca.length ||
  manifesto.some(item => !pathsIndice.has(item.sourcePath))
) {
  throw new Error('Falha de integridade: manifest.json e search-index.json não representam o mesmo conjunto de artigos.');
}

// Um edital com painel declarado não pode produzir deploy verde sem o painel.
const concursosRegistrados = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/concursos.json'), 'utf8'));
const catalogoMaterias = resolveCatalog(JSON.parse(fs.readFileSync(path.join(rootDir, 'data/catalogo-materias-por-concurso.json'), 'utf8')), manifesto);
const auditoriaCatalogo = validarCatalogoMaterias(catalogoMaterias, manifesto, concursosRegistrados);
console.log('✓ Catálogo por concurso validado: ' + auditoriaCatalogo.materias + ' matérias em ' + auditoriaCatalogo.concursos + ' concursos.');
const glossarioPublico = buildGlossary(rootDir, manifesto, catalogoMaterias, concursosRegistrados);
const equivalenciasGlossario = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/glossario/flashcard-equivalencias.json'), 'utf8'));
const colecaoFlashcards = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/flashcards.json'), 'utf8'));
const flashcardsGlossario = buildGlossaryFlashcards(glossarioPublico, colecaoFlashcards, equivalenciasGlossario);
const colecaoFlashcardsPublicada = mergeGlossaryFlashcards(colecaoFlashcards, flashcardsGlossario);
console.log('✓ Glossário validado: ' + glossarioPublico.publishedCount + ' definições revisadas de ' + glossarioPublico.plannedCount + ' planejadas.');

for (const concurso of concursosRegistrados) {
  if (!concurso.dashboardPath) continue;
  if (!pathsManifesto.has(concurso.dashboardPath)) {
    throw new Error(`Concurso ${concurso.id}: dashboardPath ausente no catálogo público (${concurso.dashboardPath}).`);
  }
  const item = manifesto.find(x => x.sourcePath === concurso.dashboardPath);
  if (!item?.categoria || item.categoria === 'Geral') {
    throw new Error(`Concurso ${concurso.id}: falta categoria no painel público.`);
  }
}

const bytesMarkdown = Array.from(conteudosPorPath.values())
  .reduce((total, conteudo) => total + Buffer.byteLength(conteudo, 'utf8'), 0);
const indiceBuscaSerializado = JSON.stringify(indiceBusca);
const bytesIndice = Buffer.byteLength(indiceBuscaSerializado, 'utf8');
const reducao = bytesMarkdown > 0 ? Math.round((1 - (bytesIndice / bytesMarkdown)) * 100) : 0;
console.log(`Índice de busca: ${bytesIndice} bytes (${reducao}% menor que o conjunto Markdown bruto).`);
console.log(`Integridade do índice: ${indiceBusca.length} de ${manifesto.length} artigos mapeados.`);

// --------------------------------------------------------------------------
// 3. MONTAGEM DO DIRETÓRIO DE DISTRIBUIÇÃO _site/
// --------------------------------------------------------------------------

console.log('\n--- ETAPA 2: MONTAGEM DO DIRETÓRIO ISOLADO _site/ ---');

if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}
fs.mkdirSync(outDir, { recursive: true });

const arquivosSPA = ['index.html', 'flashcards.html', 'resultados.html', 'questoes.html', 'style.css', 'script.js'];
for (const f of arquivosSPA) {
  const src = path.join(rootDir, f);
  const dest = path.join(outDir, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`✓ Copiado SPA core: ${f}`);
  }
}

const webSrcDir = path.join(rootDir, 'web');
const webDestDir = path.join(outDir, 'web');
if (fs.existsSync(webSrcDir)) {
  fs.mkdirSync(webDestDir, { recursive: true });
  for (const nome of fs.readdirSync(webSrcDir)) {
    const origem = path.join(webSrcDir, nome);
    const destino = path.join(webDestDir, nome);
    if (fs.statSync(origem).isFile() && nome.endsWith('.js')) {
      fs.copyFileSync(origem, destino);
      console.log(`✓ Copiado módulo web: web/${nome}`);
    }
  }
}

const JSONS_PUBLICOS_AUTORIZADOS = [
  'flashcards.json',
  'concursos.json',
  'edital-itens.json',
  'catalogo-materias-por-concurso.json',
  'avaliacao-reservada-camara-2026.json'
];

const dataDest = path.join(outDir, 'data');
fs.mkdirSync(dataDest, { recursive: true });

for (const nomeJson of JSONS_PUBLICOS_AUTORIZADOS) {
  const src = path.join(rootDir, 'data', nomeJson);
  const dest = path.join(dataDest, nomeJson);
  if (fs.existsSync(src)) {
    if(nomeJson === 'catalogo-materias-por-concurso.json') {
      const programaCamara = JSON.parse(fs.readFileSync(path.join(rootDir,'data/programa-oficial-camara-2026.json'), 'utf8'));
      fs.writeFileSync(dest, JSON.stringify({...catalogoMaterias, programaCamara}, null, 2)+'\n');
    }
    else if(nomeJson === 'concursos.json') {
      const entrada = JSON.parse(fs.readFileSync(src, 'utf8'));
      const publico = entrada.map(c => Object.fromEntries(
        ['id','nome','banca','cargo','dataProva','status','sourcePath','fonteOficial','estruturaProva']
          .filter(k => Object.hasOwn(c,k)).map(k => [k,c[k]])
      ));
      fs.writeFileSync(dest,JSON.stringify(publico,null,2)+'\n');
    } else if(nomeJson === 'edital-itens.json') {
      const entrada = JSON.parse(fs.readFileSync(src,'utf8'));
      const publico = entrada.map(item => Object.fromEntries(
        ['id','concursoId','codigo','disciplina','descricao','sourcePath','notaPath']
          .filter(k => Object.hasOwn(item,k)).map(k => [k,item[k]])
      ));
      fs.writeFileSync(dest,JSON.stringify(publico,null,2)+'\n');
    } else fs.copyFileSync(src, dest);
    console.log(`✓ Copiado JSON autorizado (allowlist): data/${nomeJson}`);
  } else {
    console.warn(`! AVISO: JSON autorizado não encontrado na origem: data/${nomeJson}`);
  }
}

// Catálogo público mínimo para treino. Não publicar evidence editorial interna,
// dados do estudante nem conteúdos que não receberam revisão do banco.
const arquivoQuestoes = JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara.json'),'utf8'));
const concursosQuestoes = concursosRegistrados.map(c => ({id:c.id,nome:c.nome,banca:c.banca,dataProva:c.dataProva??null}));
const materiasQuestoes = Object.fromEntries(Object.entries(arquivoQuestoes.subjects).map(([id,d]) => [id, d.units?.[0]?.[1] || id]));
const nomesUnidades = Object.fromEntries(Object.values(arquivoQuestoes.subjects).flatMap(d => (d.units||[]).map(u => [u[0], u[1]])));
const officialProgram = JSON.parse(fs.readFileSync(path.join(rootDir,'data/programa-oficial-camara-2026.json'), 'utf8'));
const officialLinks = JSON.parse(fs.readFileSync(path.join(rootDir,'data/vinculos-edital-camara-2026.json'), 'utf8'));
const officialCodeByReference = new Map();
const officialCodeByQuestion = new Map();
const referenceKey = (unitId, ref) => JSON.stringify([unitId, ref]);
const reservaAvaliacao = JSON.parse(fs.readFileSync(path.join(rootDir, "data/avaliacao-reservada-camara-2026.json"), "utf8"));
if (!Array.isArray(reservaAvaliacao.reservedQuestionIds) || new Set(reservaAvaliacao.reservedQuestionIds).size !== reservaAvaliacao.reservedQuestionIds.length) throw Error("Lista de IDs de avaliação reservada inválida.");
const reservedQuestionIds = new Set(reservaAvaliacao.reservedQuestionIds);
const reviewed = arquivoQuestoes.expansao.filter(q => q.reviewStatus === 'validada');
const reviewedReferences = new Set(reviewed.map(q => referenceKey(q.unitId, q.editalRef)));
const reviewedQuestions = new Map(reviewed.map(q => [q.id, q]));
for (const links of officialLinks) {
  const block = officialProgram.blocks.find(block => block.section === links.section && block.title === links.block);
  if (!block) throw Error('Bloco oficial inexistente: ' + links.block);
  const codes = new Set(block.codes.split(' '));
  const prefix = block.section + ' / ' + (block.referenceTitle || block.title) + ' / ';
  for (const [ref, code] of Object.entries(links.references)) {
    const key = referenceKey(links.unitId, prefix + ref);
    if (!codes.has(code) || !reviewedReferences.has(key) || officialCodeByReference.has(key)) {
      throw Error('Vínculo inválido ou duplicado com o programa oficial: ' + ref + ' → ' + code);
    }
    officialCodeByReference.set(key, code);
  }
  for (const [id, code] of Object.entries(links.questions || {})) {
    const question = reviewedQuestions.get(id);
    if (!codes.has(code) || question?.unitId !== links.unitId ||
        !question.editalRef?.startsWith(prefix) || officialCodeByQuestion.has(id)) {
      throw Error('Vínculo oficial inválido ou duplicado na questão: ' + id);
    }
    officialCodeByQuestion.set(id, code);
  }
}
// Quarentena editorial: a fonte traz apenas uma remissão sem afirmação
// julgável. Não altere o registro canônico nem snapshots de respostas.
const quarantinedCamaraQuestion = arquivoQuestoes.expansao.find(q =>
  q.id === 'cam-da-l033-008-prazo-recursal-recebimento-autos' && typeof q.statement === 'string' && q.statement.trim() === '59, § 1º'
);
if (quarantinedCamaraQuestion) console.warn('Questão não distribuída (enunciado incompleto): ' + quarantinedCamaraQuestion.id);
const questoesPublicas = arquivoQuestoes.expansao.filter(q =>
  q !== quarantinedCamaraQuestion && !reservedQuestionIds.has(q.id) && q.reviewStatus === 'validada' && typeof q.reviewEvidence === 'string' && q.reviewEvidence.trim() &&
  typeof q.id === 'string' && typeof q.statement === 'string' &&
  typeof q.explanation === 'string' && ['C','E'].includes(q.correctAnswer) && q.format === 'CE'
).map(q => ({id:q.id,concursoId:q.concursoId,subjectId:q.subjectId,subjectName:materiasQuestoes[q.subjectId] || q.subjectId,
  unitId:q.unitId,unitName:nomesUnidades[q.unitId] || q.unitId,examPart:q.examPart,editalRef:q.editalRef||null,
  officialEditalCode:officialCodeByQuestion.get(q.id)??officialCodeByReference.get(referenceKey(q.unitId,q.editalRef))??null,
  articleId:q.articleId || null,section:q.source?.section || null,conceptId:q.conceptId||null,mechanism:q.mechanism||null,
  format:q.format,origin:q.origin,estimatedDifficulty:q.estimatedDifficulty||null,
  ...(typeof q.cognitiveOperation==='string'&&q.cognitiveOperation.trim()?{cognitiveOperation:q.cognitiveOperation}:{}),
  ...(typeof q.questionType==='string'&&q.questionType.trim()?{questionType:q.questionType}:{}),
  ...(q.calibration?.type==='autoral-calibrada'?{calibration:q.calibration}:{}),
  statement:q.statement,correctAnswer:q.correctAnswer,explanation:q.explanation}));
// Apenas localizadores de caderno são públicos. O treino oficial usa o catálogo autenticado.
const referenciasOficiais = JSON.parse(fs.readFileSync(
  path.join(rootDir, 'data/questoes-camara-referencias-oficiais.json'), 'utf8'
));
const programaCamara = catalogoMaterias.contests.find(c => c.concursoId === 'camara-2026');
const arquivosPublicosPorId = new Map(manifesto.map(item => [item.articleId, item.sourcePath]));
function pdfDaBanca(value) {
  const url = new URL(value);
  const cadernoCebraspe = url.host === 'cdn.cebraspe.org.br' && /\.pdf$/i.test(url.pathname);
  const cadernoCamara = url.host === 'www2.camara.leg.br' &&
    url.pathname === '/transparencia/recursos-humanos/concursos/arquivos-2025/1-prova-objetiva-de-conhecimentos-gerais-analista-e-tecnico';
  return url.protocol === 'https:' && !url.username && !url.password && !url.search && !url.hash &&
    (cadernoCebraspe || cadernoCamara);
}
for (const item of referenciasOficiais.itens) {
  const caderno = referenciasOficiais.cadernos[item.caderno];
  const id = `cam-oficial-${item.caderno}-${item.numero}`;
  const unit = arquivoQuestoes.subjects[item.subjectId]?.units.find(([id]) => id === item.unitId);
  const materia = programaCamara.subjects.find(subject => subject.subjectId === item.subjectId);
  const editalRef = unit && unit[3] + ' / ' + item.referenciaEdital;
  const bloco = officialLinks.find(link => link.unitId === item.unitId);
  const codigos = officialProgram.blocks.find(programa => programa.section === bloco?.section &&
    programa.title === bloco?.block)?.codes.split(' ') || [];
  const officialEditalCode = officialCodeByReference.get(referenceKey(item.unitId, editalRef)) ||
    (codigos.includes(item.referenciaEdital) ? item.referenciaEdital : null);
  const sourcePath = arquivosPublicosPorId.get(item.articleId);
  const sectionExists = conteudosPorPath.get(sourcePath)?.split(/\r?\n/).some(
    linha => linha.replace(/^#{1,6} /, '') === item.section
  );
  if (!caderno || !pdfDaBanca(caderno.prova) || !pdfDaBanca(caderno.gabarito) ||
      !['alta', 'média'].includes(item.prioridade) || !['C', 'E'].includes(item.gabaritoDefinitivo) ||
      !Number.isInteger(item.numero) || item.numero < 1 || !Number.isInteger(item.pagina) || item.pagina < 1 ||
      !officialEditalCode || !materia?.articleIds.includes(item.articleId) || !sectionExists ||
      ![item.explanation, item.fundamento, item.conceptId, item.mechanism, item.cognitiveOperation,
        item.estimatedDifficulty, caderno.banca, caderno.orgao, caderno.cargo,
        caderno.aplicacao, caderno.codigo].every(v => typeof v === 'string' && v.trim())) {
    throw Error('Referência oficial inválida: ' + id);
  }
  const url = caderno.prova + '#page=' + item.pagina;
  questoesPublicas.push({
    id, concursoId: 'camara-2026', format: 'reference', origin: 'real',
    subjectId: item.subjectId, subjectName: materiasQuestoes[item.subjectId],
    unitId: item.unitId, unitName: unit[1], examPart: unit[2], editalRef, officialEditalCode,
    articleId: item.articleId, section: item.section, conceptId: item.conceptId,
    mechanism: item.mechanism, cognitiveOperation: item.cognitiveOperation,
    estimatedDifficulty: item.estimatedDifficulty,
    statement: `Julgue o item ${item.numero} do caderno ${caderno.codigo}: ${url}`,
    correctAnswer: item.gabaritoDefinitivo, explanation: item.explanation + ' Fundamento: ' + item.fundamento + '.',
    officialSource: { ...caderno, url, numero: item.numero, pagina: item.pagina }
  });
}

// Lote adicional independente para não reescrever o banco principal.
const novasAdmin=JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara-administrativo-extra.json'),'utf8'));
const capitulosAdmin=catalogoMaterias.contests.find(c=>c.concursoId==='camara-2026')
 ?.subjects.find(x=>x.subjectId==='direito-administrativo')?.articleIds||[];
const codigosAdmin=new Set(officialProgram.blocks.find(b=>b.section==='14.2.3'&&b.title==='Direito Administrativo e Administração Pública')?.codes.split(' ')||[]);
const distribuicaoAdmin=new Map(capitulosAdmin.map(id=>[id,0]));
if(!Array.isArray(novasAdmin)||novasAdmin.length<54)throw Error('Expansão administrativa incompleta.');
for(const q of novasAdmin){
 const required=['id','subjectId','subjectName','unitId','unitName','editalRef','officialEditalCode','articleId','section','conceptId','mechanism','statement','correctAnswer','explanation','origin','estimatedDifficulty','sourceNote'];
 if(q.concursoId!=='camara-2026'||q.subjectId!=='direito-administrativo'||
    q.unitId!=='direito-administrativo'||q.examPart!=='P1'||q.format!=='CE'||
    !['C','E'].includes(q.correctAnswer)||q.origin!=='inedita'||
    !['media','dificil','facil','muito-facil','muito-dificil'].includes(q.estimatedDifficulty)||
    !required.every(k=>typeof q[k]==='string'&&q[k].trim())||
    !distribuicaoAdmin.has(q.articleId)||!codigosAdmin.has(q.officialEditalCode)||
    q.editalRef!=='14.2.3 / Direito Administrativo e Administração Pública / '+q.officialEditalCode||
    q.statement.length<60||q.explanation.length<45)throw Error('Questão administrativa inválida: '+q.id);
 distribuicaoAdmin.set(q.articleId,distribuicaoAdmin.get(q.articleId)+1);
 questoesPublicas.push(Object.fromEntries([
  'id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','officialEditalCode',
  'articleId','section','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation'
 ].map(k=>[k,q[k]])));
}
if([...distribuicaoAdmin.values()].some(n=>n<2))throw Error('Capítulo sem duas questões adicionais.');
// Variantes de reteste: validam transferência para outro enunciado do mesmo assunto.
// A identidade da questão permanece distinta; o histórico usa questionId literal.
const variantesAdmin=JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara-administrativo-variantes.json'),'utf8'));
const mapaVariantes=new Map(capitulosAdmin.map(id=>[id,0]));
if(!Array.isArray(variantesAdmin)||variantesAdmin.length!==54)throw Error('Lote de variantes de Administrativo incompleto.');
for(const q of variantesAdmin){
 const required=['id','subjectId','subjectName','unitId','unitName','editalRef','officialEditalCode','articleId','section','conceptId','mechanism','statement','correctAnswer','explanation','origin','estimatedDifficulty','sourceNote'];
 if(q.concursoId!=='camara-2026'||q.subjectId!=='direito-administrativo'||
    q.unitId!=='direito-administrativo'||q.examPart!=='P1'||q.format!=='CE'||
    !['C','E'].includes(q.correctAnswer)||q.origin!=='inedita'||
    !['media','dificil','facil','muito-facil','muito-dificil'].includes(q.estimatedDifficulty)||
    !required.every(k=>typeof q[k]==='string'&&q[k].trim())||
    !mapaVariantes.has(q.articleId)||!codigosAdmin.has(q.officialEditalCode)||
    q.editalRef!=='14.2.3 / Direito Administrativo e Administração Pública / '+q.officialEditalCode||
    q.statement.length<60||q.explanation.length<45)throw Error('Variante administrativa inválida: '+q.id);
 mapaVariantes.set(q.articleId,mapaVariantes.get(q.articleId)+1);
 questoesPublicas.push(Object.fromEntries([
  'id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','officialEditalCode',
  'articleId','section','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation'
 ].map(k=>[k,q[k]])));
}
if([...mapaVariantes.values()].some(n=>n!==2))throw Error('Cada capítulo precisa de duas variantes de reteste.');
// Terceiro lote: aplicações com mudança de contexto e contraste de institutos.
const aplicacoesAdmin=JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara-administrativo-aplicacao.json'),'utf8'));
const distribuicaoAplicacoes=new Map(capitulosAdmin.map(id=>[id,0]));
if(!Array.isArray(aplicacoesAdmin)||aplicacoesAdmin.length!==64)throw Error('Lote de aplicações administrativas incompleto.');
for(const q of aplicacoesAdmin){
 const required=['id','subjectId','subjectName','unitId','unitName','editalRef','officialEditalCode','articleId','section','conceptId','mechanism','statement','correctAnswer','explanation','origin','estimatedDifficulty','sourceNote'];
 if(q.concursoId!=='camara-2026'||q.subjectId!=='direito-administrativo'||
    q.unitId!=='direito-administrativo'||q.examPart!=='P1'||q.format!=='CE'||
    !['C','E'].includes(q.correctAnswer)||q.origin!=='inedita'||
    !['media','dificil','facil','muito-facil','muito-dificil'].includes(q.estimatedDifficulty)||
    !required.every(k=>typeof q[k]==='string'&&q[k].trim())||
    !distribuicaoAplicacoes.has(q.articleId)||!codigosAdmin.has(q.officialEditalCode)||
    q.editalRef!=='14.2.3 / Direito Administrativo e Administração Pública / '+q.officialEditalCode||
    q.statement.length<60||q.explanation.length<45)throw Error('Aplicação administrativa inválida: '+q.id);
 distribuicaoAplicacoes.set(q.articleId,distribuicaoAplicacoes.get(q.articleId)+1);
 questoesPublicas.push(Object.fromEntries([
  'id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','officialEditalCode',
  'articleId','section','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation'
 ].map(k=>[k,q[k]])));
}
if(capitulosAdmin.some((id,i)=>distribuicaoAplicacoes.get(id)!==(i<10?3:2)))throw Error('Distribuição por capítulo do lote aplicado incorreta.');
// Quarto lote: casos concretos e limites de institutos, mantendo identidades próprias.
const casosAdmin=JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara-administrativo-casos.json'),'utf8'));
const distribuicaoCasos=new Map(capitulosAdmin.map(id=>[id,0]));
if(!Array.isArray(casosAdmin)||casosAdmin.length!==64)throw Error('Lote de casos administrativos incompleto.');
for(const q of casosAdmin){
 const required=['id','subjectId','subjectName','unitId','unitName','editalRef','officialEditalCode','articleId','section','conceptId','mechanism','statement','correctAnswer','explanation','origin','estimatedDifficulty','sourceNote'];
 if(q.concursoId!=='camara-2026'||q.subjectId!=='direito-administrativo'||
    q.unitId!=='direito-administrativo'||q.examPart!=='P1'||q.format!=='CE'||
    !['C','E'].includes(q.correctAnswer)||q.origin!=='inedita'||
    !['media','dificil','facil','muito-facil','muito-dificil'].includes(q.estimatedDifficulty)||
    !required.every(k=>typeof q[k]==='string'&&q[k].trim())||
    !distribuicaoCasos.has(q.articleId)||!codigosAdmin.has(q.officialEditalCode)||
    q.editalRef!=='14.2.3 / Direito Administrativo e Administração Pública / '+q.officialEditalCode||
    q.statement.length<60||q.explanation.length<45)throw Error('Caso administrativo inválido: '+q.id);
 distribuicaoCasos.set(q.articleId,distribuicaoCasos.get(q.articleId)+1);
 questoesPublicas.push(Object.fromEntries([
  'id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','officialEditalCode',
  'articleId','section','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation'
 ].map(k=>[k,q[k]])));
}
if(capitulosAdmin.some((id,i)=>distribuicaoCasos.get(id)!==(i<10?3:2)))throw Error('Cobertura por capítulo do lote de casos incorreta.');
// Lote histórico de maior dificuldade. A auditoria pode reclassificar itens no mesmo arquivo.
const dificeisAdmin=JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara-administrativo-dificeis.json'),'utf8'));
const coberturaDificeis=new Map(capitulosAdmin.map(id=>[id,0]));
if(!Array.isArray(dificeisAdmin)||dificeisAdmin.length<47)throw Error('Lote difícil de Administrativo incompleto.');
for(const q of dificeisAdmin){
 const required=['id','subjectId','subjectName','unitId','unitName','editalRef','officialEditalCode','articleId','section','conceptId','mechanism','statement','correctAnswer','explanation','origin','estimatedDifficulty','sourceNote'];
 if(q.concursoId!=='camara-2026'||q.subjectId!=='direito-administrativo'||
    q.unitId!=='direito-administrativo'||q.examPart!=='P1'||q.format!=='CE'||
    !['C','E'].includes(q.correctAnswer)||q.origin!=='inedita'||
    !['media','dificil','facil','muito-facil','muito-dificil'].includes(q.estimatedDifficulty)||
    !required.every(k=>typeof q[k]==='string'&&q[k].trim())||
    !coberturaDificeis.has(q.articleId)||!codigosAdmin.has(q.officialEditalCode)||
    q.editalRef!=='14.2.3 / Direito Administrativo e Administração Pública / '+q.officialEditalCode||
    q.statement.length<90||q.explanation.length<100)throw Error('Questão difícil inválida: '+q.id);
 if(q.estimatedDifficulty==='dificil')coberturaDificeis.set(q.articleId,coberturaDificeis.get(q.articleId)+1);
 questoesPublicas.push(Object.fromEntries([
  'id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','officialEditalCode',
  'articleId','section','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation'
 ].map(k=>[k,q[k]])));
}
if(capitulosAdmin.some((id,i)=>coberturaDificeis.get(id)<(i<10?3:1)))throw Error('Distribuição difícil por capítulo inconsistente.');
const adminAindaDificeis=dificeisAdmin.filter(q=>q.estimatedDifficulty==='dificil');
if(Math.abs(adminAindaDificeis.filter(q=>q.correctAnswer==='C').length-adminAindaDificeis.filter(q=>q.correctAnswer==='E').length)>3)throw Error('Gabarito difícil desequilibrado.');



 // Expansão independente de decoro parlamentar, com validação do vínculo e do equilíbrio.
const decoroDificeis=JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara-decoro-dificeis.json'),'utf8'));
const idsDecoroExistentes=new Set(questoesPublicas.map(q=>q.id));
if(!Array.isArray(decoroDificeis)||decoroDificeis.length<30)throw Error('Lote de decoro incompleto.');
const artigoDecoro='art-5b41764164052519';
const respostasDecoro={C:0,E:0};
for(const q of decoroDificeis){
 const required=['id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','articleId','section','conceptId','mechanism','format','origin','estimatedDifficulty','statement','correctAnswer','explanation','sourceNote'];
 const officialEditalCode=officialCodeByReference.get(referenceKey(q.unitId,q.editalRef));
 if(!required.every(k=>typeof q[k]==='string'&&q[k].trim())||
   q.concursoId!=='camara-2026'||q.subjectId!=='etica-publica'||
   q.unitId!=='decoro-parlamentar'||q.examPart!=='P2'||q.format!=='CE'||
   q.articleId!==artigoDecoro||q.estimatedDifficulty!=='dificil'||
   q.origin!=='inedita'||!['C','E'].includes(q.correctAnswer)||
   !Array.isArray(q.theoryRefs)||!q.theoryRefs.includes('article:'+q.articleId+'#'+q.section)||
   !q.editalRef.includes('Código de Ética e Decoro Parlamentar')||
   q.statement.length<100||q.explanation.length<90||officialEditalCode!=='7'||idsDecoroExistentes.has(q.id))
   throw Error('Questão difícil de decoro inválida: '+q.id);
 idsDecoroExistentes.add(q.id);
 respostasDecoro[q.correctAnswer]++;
 questoesPublicas.push({...Object.fromEntries(['id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','articleId','section','theoryRefs','conceptId','mechanism','format','origin','estimatedDifficulty','statement','correctAnswer','explanation'].map(k=>[k,q[k]])),officialEditalCode});
}
if(Math.abs(respostasDecoro.C-respostasDecoro.E)>1)throw Error('Gabarito do lote de decoro desequilibrado.');
console.log(`✓ ${decoroDificeis.length} questões difíceis de decoro parlamentar integradas ao treino.`);



const questoesCgu = JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-cgu.json'),'utf8'));
for (const item of questoesCgu) {
  const {id,concursoId,subjectId,subjectName,unitId,unitName,examPart,editalRef,articleId,section,
    conceptId,mechanism,format,origin,estimatedDifficulty,statement,correctAnswer,explanation} = item;
  if (concursoId !== 'cgu-2026' || format !== 'CE' || !['C','E'].includes(correctAnswer) ||
    ![id,subjectId,subjectName,unitId,unitName,examPart,editalRef,articleId,section,conceptId,
      mechanism,origin,estimatedDifficulty,statement,explanation].every(v => typeof v === 'string' && v.trim())) {
    throw Error('Questão pública da CGU inválida: ' + id);
  }
  questoesPublicas.push({id,concursoId,subjectId,subjectName,unitId,unitName,examPart,editalRef,articleId,section,
    conceptId,mechanism,format,origin,estimatedDifficulty,statement,correctAnswer,explanation,
    ...(typeof item.cognitiveOperation === 'string' && item.cognitiveOperation.trim()
      ? {cognitiveOperation: item.cognitiveOperation} : {}),
    ...(typeof item.questionType === 'string' && item.questionType.trim()
      ? {questionType: item.questionType} : {}),
    ...(item.calibration?.type === 'autoral-calibrada' ? {calibration: item.calibration} : {})});
}
if(questoesPublicas.some(q=>reservedQuestionIds.has(q.id))) throw Error("Conteúdo reservado apareceu no catálogo público.");
const aprendizagemOrcamento = JSON.parse(fs.readFileSync(
  path.join(rootDir, 'data/questoes-aprendizagem-orcamento-camara-2026.json'), 'utf8'
));
const artigosOrcamentoCamara = catalogoMaterias.contests.find(c => c.concursoId === 'camara-2026')
  ?.subjects.find(s => s.subjectId === 'orcamento-publico')?.articleIds || [];
const percursoOrcamentoCamara = fs.readFileSync(
  path.join(rootDir, '1 - Planejamento/Camara 2026 - Percurso editorial Orcamento.md'), 'utf8'
);
const secaoPercursoOrcamento = percursoOrcamentoCamara.split(/^## Ordem de estudo Câmara: do planejamento ao controle parlamentar\s*$/m)[1]
  ?.split(/^## /m)[0] || '';
const capitulosNoPercurso = [...secaoPercursoOrcamento.matchAll(/\[\[(3 - Materias\/Orcamento Publico\/[^|\]]+)\|/g)]
  .map(match => {
    const sourcePath = match[1].endsWith('.md') ? match[1] : match[1] + '.md';
    return {sourcePath, articleId: articleMetadata(fs.readFileSync(path.join(rootDir, sourcePath), 'utf8')).articleId};
  });
const artigosPorIdOrcamento = new Map(manifesto.map(item => [item.articleId, item]));
if (!capitulosNoPercurso.length || new Set(capitulosNoPercurso.map(x => x.articleId)).size !== capitulosNoPercurso.length ||
    capitulosNoPercurso.some(ch => !artigosOrcamentoCamara.includes(ch.articleId) || !artigosPorIdOrcamento.has(ch.articleId))) {
  throw Error('O percurso de Orçamento da Câmara contém artigos sem identidade pública no catálogo.');
}


// Questões difíceis autorais de Orçamento da Câmara: treino competitivo com correção.
// Ficam fora do banco básico de Aprendizagem e dos IDs reservados à avaliação independente.
const orcamentoDificeis=JSON.parse(fs.readFileSync(path.join(rootDir,'data/questoes-camara-orcamento-dificeis.json'),'utf8'));
const artigosOrcamentoSet=new Set(artigosOrcamentoCamara);
const idsBancoAntesOrcamento=new Set(questoesPublicas.map(q=>q.id));
const idsOrcamento=new Set();
const gabaritoOrcamentoLote={C:0,E:0};
if(!Array.isArray(orcamentoDificeis)||orcamentoDificeis.length<15||orcamentoDificeis.length>60)
  throw Error('Lote difícil de Orçamento fora do intervalo aprovado.');
for(const q of orcamentoDificeis){
 const required=['id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','articleId','section','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation','sourceNote'];
 const officialEditalCode=officialCodeByReference.get(referenceKey(q.unitId,q.editalRef));
 const sourcePath=arquivosPublicosPorId.get(q.articleId);
 const sectionExists=conteudosPorPath.get(sourcePath)?.split(/\r?\n/).some(linha=>linha.replace(/^#{1,6} /,'')===q.section);
 if(!required.every(k=>typeof q[k]==='string'&&q[k].trim())||
   q.concursoId!=='camara-2026'||q.subjectId!=='orcamento-publico'||q.unitId!=='processo-orcamentario'||q.examPart!=='P2'||
   q.format!=='CE'||q.origin!=='inedita'||q.estimatedDifficulty!=='dificil'||!['C','E'].includes(q.correctAnswer)||
   !artigosOrcamentoSet.has(q.articleId)||!officialEditalCode||!sectionExists||
   !Array.isArray(q.theoryRefs)||!q.theoryRefs.includes('article:'+q.articleId+'#'+q.section)||
   q.statement.length<180||q.explanation.length<180||idsBancoAntesOrcamento.has(q.id)||idsOrcamento.has(q.id)||reservedQuestionIds.has(q.id))
   throw Error('Questão difícil de Orçamento inválida: '+q.id);
 idsOrcamento.add(q.id);gabaritoOrcamentoLote[q.correctAnswer]++;
 questoesPublicas.push({...Object.fromEntries(['id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','articleId','section','theoryRefs','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation'].map(k=>[k,q[k]])),officialEditalCode});
}
if(Math.abs(gabaritoOrcamentoLote.C-gabaritoOrcamentoLote.E)>2)throw Error('Gabarito do lote difícil de Orçamento desequilibrado.');
console.log(`✓ ${orcamentoDificeis.length} questões difíceis de Orçamento integradas ao treino competitivo.`);

// Lotes autorais genéricos: todo arquivo data/lotes-questoes/*.json entra no banco de treino após validação.
// Regra: pedido de questões => lote nesta pasta (ver "Regras que nunca mudam.md").
const nomesMateriasLotes={'direito-constitucional':'Direito Constitucional','orcamento-publico':'Orçamento Público','etica-publica':'Ética Pública','direito-administrativo':'Direito Administrativo','comunicacao':'Comunicação Social','informatica':'Tecnologia da Informação e Dados'};
const dirLotes=path.join(rootDir,'data/lotes-questoes');
let totalLotes=0;
for(const arq of (fs.existsSync(dirLotes)?fs.readdirSync(dirLotes).filter(f=>f.endsWith('.json')).sort():[])){
 const lote=JSON.parse(fs.readFileSync(path.join(dirLotes,arq),'utf8'));
 if(!Array.isArray(lote))throw Error('Lote de questões deve ser uma lista: '+arq);
 // Rota segregada: os lotes CGU nunca usam unidades ou referências da Câmara.
 if(lote.some(q=>q?.concursoId==='cgu-2026')){
  const projected=validateCguFinanceLot(lote,{
   catalog:catalogoMaterias,articlePaths:arquivosPublicosPorId,articleContents:conteudosPorPath,
   existingIds:new Set(questoesPublicas.map(q=>q.id)),reservedIds:reservedQuestionIds,
   editalText:fs.readFileSync(path.join(rootDir,'2 - Editais/CGU 2026 - Auditoria.md'),'utf8')
  });
  questoesPublicas.push(...projected);
  totalLotes+=projected.length;
  continue;
 }
 const idsAntes=new Set(questoesPublicas.map(q=>q.id));
 for(const q of lote){
  const required=['id','concursoId','subjectId','unitId','examPart','editalRef','articleId','section','conceptId','mechanism','questionType','cognitiveOperation','estimatedDifficulty','statement','correctAnswer','explanation'];
  const officialEditalCode=officialCodeByReference.get(referenceKey(q.unitId,q.editalRef));
  const sourcePath=arquivosPublicosPorId.get(q.articleId);
  const sectionExists=conteudosPorPath.get(sourcePath)?.split(/\r?\n/).some(linha=>linha.replace(/^#{1,6} /,'')===q.section);
  if(!required.every(k=>typeof q[k]==='string'&&q[k].trim())||q.concursoId!=='camara-2026'||q.format!=='CE'||q.origin!=='inedita'||
    !['C','E'].includes(q.correctAnswer)||!(officialEditalCode||reviewedReferences.has(referenceKey(q.unitId,q.editalRef)))||!sectionExists||!nomesUnidades[q.unitId]||
    !Array.isArray(q.theoryRefs)||!q.theoryRefs.includes('article:'+q.articleId+'#'+q.section)||
    q.statement.length<180||q.explanation.length<180||idsAntes.has(q.id)||reservedQuestionIds.has(q.id))
    throw Error('Questão de lote inválida ('+arq+'): '+q.id);
  const campos=['id','concursoId','subjectId','unitId','examPart','editalRef','articleId','section','theoryRefs','conceptId','mechanism','format','origin','estimatedDifficulty','questionType','cognitiveOperation','statement','correctAnswer','explanation'];
  questoesPublicas.push({...Object.fromEntries(campos.map(k=>[k,q[k]])),subjectName:q.subjectName||nomesMateriasLotes[q.subjectId]||materiasQuestoes[q.subjectId],unitName:nomesUnidades[q.unitId],officialEditalCode:officialEditalCode??null});
  totalLotes++;
 }
}
if(totalLotes)console.log(`✓ ${totalLotes} questões de lotes autorais (data/lotes-questoes) integradas ao banco de treino.`);

const catalogoCamaraFlashcards = catalogoMaterias.contests.find(contest => contest.concursoId === 'camara-2026');
const trilhasCapitulosFlashcards = buildCamaraFlashcardChapterTracks(rootDir, catalogoCamaraFlashcards, manifesto);
const rotulosMateriasCamara = Object.fromEntries(catalogoCamaraFlashcards.subjects.map(subject => [subject.subjectId, subject.rotulo]));
if (aprendizagemOrcamento.version !== 1 || aprendizagemOrcamento.concursoId !== 'camara-2026' ||
    aprendizagemOrcamento.subjectId !== 'orcamento-publico' || aprendizagemOrcamento.pool !== 'aprendizagem' ||
    aprendizagemOrcamento.chapters.length !== 8 ||
    aprendizagemOrcamento.chapters.some((chapter, index) => chapter.sequence !== index + 1 ||
      chapter.articleId !== capitulosNoPercurso[index]?.articleId || chapter.sourcePath !== capitulosNoPercurso[index]?.sourcePath ||
      !artigosOrcamentoCamara.includes(chapter.articleId) || chapter.questions.length !== 50)) {
  throw Error('Coleção de aprendizagem de Orçamento deve cobrir os oito primeiros capítulos do percurso editorial, presentes no catálogo, com 50 itens cada.');
}
const knownArticlePaths = new Map(manifesto.map(item => [item.articleId, item.sourcePath]));
const learningQuestionIds = new Set();
for (const chapter of aprendizagemOrcamento.chapters) {
  const sourcePath = knownArticlePaths.get(chapter.articleId);
  const content = sourcePath ? conteudosPorPath.get(sourcePath) : null;
  if (sourcePath !== chapter.sourcePath || !content) throw Error('Artigo de aprendizagem ausente do catálogo: ' + chapter.articleId);
  const headings = new Set(content.split(/\r?\n/).filter(line => /^#{1,6} /.test(line))
    .map(line => line.replace(/^#{1,6} /, '').trim()));
  for (const item of chapter.questions) {
    const label = item.id || '(sem ID)';
    if (learningQuestionIds.has(item.id) || questoesPublicas.some(question => question.id === item.id)) {
      throw Error('ID repetido na coleção de aprendizagem: ' + label);
    }
    learningQuestionIds.add(item.id);
    if ((item.answer !== 'C' && item.answer !== 'E') || !item.statement?.trim() || !item.explanation?.trim() ||
        !item.conceptId?.trim() || !item.mechanism?.trim() || !headings.has(item.section) ||
        !/(?:CF|Constituição|Lei nº|LC nº|ADCT|LRF|Resolução nº|Portaria [^,;]+|MTO \d{4}|MCASP)/.test(item.explanation)) {
      throw Error('Questão de aprendizagem incompleta ou sem referência teórica/normativa: ' + label);
    }
    const editalRef = aprendizagemOrcamento.editalRef;
    const officialEditalCode = officialCodeByReference.get(referenceKey('processo-orcamentario', editalRef)) || null;
    questoesPublicas.push({
      id: item.id, concursoId: 'camara-2026', subjectId: 'orcamento-publico',
      subjectName: materiasQuestoes['orcamento-publico'], unitId: 'processo-orcamentario',
      unitName: nomesUnidades['processo-orcamentario'], examPart: 'P2', editalRef, officialEditalCode,
      articleId: chapter.articleId, section: item.section, conceptId: item.conceptId, mechanism: item.mechanism,
      format: 'CE', origin: 'inedita', estimatedDifficulty: item.difficulty, questionType: 'aprendizagem',
      cognitiveOperation: item.operation, learningTrack: 'aprendizagem-orcamento-camara-2026',
      learningChapter: chapter.sequence, statement: item.statement, correctAnswer: item.answer, explanation: item.explanation
    });
  }
}
if(new Set(questoesPublicas.map(q=>q.id)).size !== questoesPublicas.length)throw Error('IDs duplicados no catálogo público de questões.');
const editalUnits = Object.entries(arquivoQuestoes.subjects).flatMap(([subjectId, subject]) =>
  subject.units.map(([unitId, title, examPart, editalRef]) => ({subjectId, unitId, title, examPart, editalRef})));
const bancoQuestoesPublicas={
  version:1,contests:concursosQuestoes,questions:questoesPublicas,editalUnits,
  learningChapters: aprendizagemOrcamento.chapters.map(({sequence,articleId,title}) => ({sequence,articleId,title}))
};
fs.writeFileSync(path.join(dataDest,'questoes-publicas.json'),JSON.stringify(bancoQuestoesPublicas));
const shardsPublicos=writePublicQuestionShards(bancoQuestoesPublicas,dataDest);
console.log(`✓ Índice compacto e ${shardsPublicos.shards} fragmentos públicos (${shardsPublicos.indexBytes} bytes; ${shardsPublicos.catalogVersion}).`);
console.log('✓ Banco de treino: '+questoesPublicas.length+' questões públicas da Câmara e da CGU.');

const discursivas = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/propostas-discursivas-camara.json'), 'utf8'));
fs.writeFileSync(path.join(dataDest, 'propostas-discursivas-camara.json'), JSON.stringify({
  concursoId: discursivas.concursoId,
  propostas: discursivas.propostas.map(({id, tipo, topic, command, maxLines, expectedElements}) =>
    ({id, tipo, topic, command, maxLines, expectedElements}))
}));

for (const item of manifesto) {
  const srcFile = path.join(rootDir, item.sourcePath);
  const destFile = path.join(outDir, item.sourcePath);
  const destParent = path.dirname(destFile);

  if (!fs.existsSync(destParent)) {
    fs.mkdirSync(destParent, { recursive: true });
  }
  fs.copyFileSync(srcFile, destFile);
}
console.log(`✓ Copiadas ${manifesto.length} notas Markdown públicas para _site/`);

const manifestPath = path.join(outDir, 'manifest.json');
fs.writeFileSync(manifestPath, JSON.stringify(manifesto, null, 2), 'utf8');
console.log('✓ Gerado _site/manifest.json com sucesso.');

const searchIndexPath = path.join(outDir, 'search-index.json');
fs.writeFileSync(searchIndexPath, indiceBuscaSerializado, 'utf8');
console.log('✓ Gerado _site/search-index.json com sucesso.');
fs.writeFileSync(path.join(outDir, 'glossario-index.json'), JSON.stringify(glossarioPublico));
console.log('✓ Gerado _site/glossario-index.json sem registros pendentes.');
fs.writeFileSync(path.join(outDir, 'data/glossario-flashcards.json'), JSON.stringify(flashcardsGlossario));
// Somente um arquivo precisa ser carregado pelo navegador. Evita versões desencontradas
// entre a coleção principal e os cartões derivados em deploys/cache distintos.
fs.writeFileSync(path.join(outDir, 'data/flashcards.json'), JSON.stringify({
  ...colecaoFlashcardsPublicada, chapterTracks: trilhasCapitulosFlashcards, contestSubjectLabels: { 'camara-2026': rotulosMateriasCamara }
}));
console.log('✓ Glossário nos flashcards: ' + flashcardsGlossario.generatedCount + ' novos, ' + flashcardsGlossario.linkedCount + ' vinculados a cartões existentes. Total publicado: ' + colecaoFlashcardsPublicada.cards.length + '.');

// A URL dos arquivos visuais muda com seu conteúdo, evitando CSS/JS de outra publicação.
for (const pagina of ['index.html', 'flashcards.html', 'resultados.html', 'questoes.html']) {
const htmlPath = path.join(outDir, pagina);
const htmlVersionado = fs.readFileSync(htmlPath, 'utf8').replace(/(src|href)="([^"?#]+\.(?:css|js))(?:\?[^"#]*)?"/g, (original, atributo, recurso) => {
  if (/^(?:https?:|\/\/)/.test(recurso)) return original;
  const destino = path.join(outDir, recurso);
  if (!fs.existsSync(destino)) throw new Error('Recurso local ausente no build: ' + recurso);
  const versao = createHash('sha256').update(fs.readFileSync(destino)).digest('hex').slice(0, 12);
  return `${atributo}="${recurso}?v=${versao}"`;
});
fs.writeFileSync(htmlPath, htmlVersionado);
}
console.log('✓ CSS e JavaScript locais versionados por conteúdo.');

console.log('\nSUCESSO: Build estático concluído em _site/.');
