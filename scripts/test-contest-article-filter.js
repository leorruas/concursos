import { articleInventory, resolveCatalog } from './article-identity.js';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const catalogo = resolveCatalog(JSON.parse(fs.readFileSync(new URL('../data/catalogo-materias-por-concurso.json', import.meta.url))), articleInventory(fileURLToPath(new URL('..', import.meta.url))));
const concursos = JSON.parse(fs.readFileSync(new URL('../data/concursos.json', import.meta.url)));
const hubsPorConcurso = catalogo.contests.flatMap(c => c.subjects.map(s => s.hubSourcePath));
assert.equal(new Set(hubsPorConcurso).size, hubsPorConcurso.length, 'cada matéria/concurso deve abrir um resumo próprio');
const artigos=[];
const paths=new Set();
for (const c of catalogo.contests) for(const s of c.subjects) {
  for(const path of [s.hubSourcePath,...s.articleSourcePaths])paths.add(path);
}
for (const path of paths) artigos.push({sourcePath:path,categoria:path.split('/')[1],titulo:path.split('/').at(-1)});
const porCategoria={};
for(const a of artigos)(porCategoria[a.categoria] ||= []).push(a);
const ctx={
  console, dadosConcursosEstrategicos:concursos,dadosCatalogoMaterias:catalogo,
  concursoSelecionadoId:'cgu-2026',todosOsArtigos:artigos,todasAsPastas:porCategoria
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../web/02-data-home.js',import.meta.url),'utf8'),ctx);
// O índice usa a posição dentro do concurso, com a página de abertura sem número.
ctx.formatarNomeArtigo = titulo => titulo.replace(/^\d+ - /, '');
const sequencias = {};
for (const concurso of ['cgu-2026', 'camara-2026']) {
  ctx.concursoSelecionadoId = concurso;
  sequencias[concurso] = Array.from(ctx.obterSequenciaDaMateria('Direito Administrativo'));
}
const sequenciaCGU = sequencias['cgu-2026'];
const sequenciaCamara = sequencias['camara-2026'];
assert.deepEqual(sequenciaCGU.map(item => item.numero), ['', '01', '02', '03', '04', '05', '06', '07']);
assert.ok(sequenciaCamara.length > sequenciaCGU.length);
assert.ok(sequenciaCGU.slice(1).every(item => item.tituloNumerado.startsWith(item.numero + ' · ')));
assert.ok(sequenciaCGU.slice(1).some(item =>
  sequenciaCamara.some(outro => outro.artigo === item.artigo && outro.numero !== item.numero)));
ctx.concursoSelecionadoId = 'cgu-2026';
const materia='Avaliacao de Politicas Publicas';
let itens=ctx.obterArtigosDaMateria(materia);
const cguPolicySubject=catalogo.contests.find(c=>c.concursoId==='cgu-2026').subjects.find(s=>s.subjectId==='politicas-publicas');
assert.equal(itens.length,1+cguPolicySubject.articleSourcePaths.length,'CGU: hub e todos os artigos vinculados ao catálogo');
assert.ok(itens[0].sourcePath.endsWith('/avaliacao-de-politicas-publicas.md'),'hub primeiro');
assert.ok(!ctx.montarSeletorConcursos('cgu-2026').includes('data-concurso-id="dataprev-2026"'),'Concurso encerrado não entra no seletor');
assert.equal(concursos.find(c=>c.id==='dataprev-2026').status,'arquivado');
assert.ok(ctx.montarSeletorConcursos('cgu-2026').includes('aria-pressed="true"'));
ctx.concursoSelecionadoId='dataprev-2026';
assert.equal(ctx.obterArtigosDaMateria(materia).length,0,'Dataprev sem avaliação como disciplina');
const comunicacao='Comunicacao';
const dp=ctx.obterArtigosDaMateria(comunicacao);
assert.ok(dp.length>20,'Dataprev: comunicação possui artigos especializados');
assert.equal(dp[0].sourcePath,'3 - Materias/Comunicacao/Resumo Dataprev 2026 - comunicacao.md','resumo exclusivo da Dataprev primeiro');
ctx.concursoSelecionadoId='camara-2026';
const cam=ctx.obterArtigosDaMateria(comunicacao);
const camSubject=catalogo.contests.find(c=>c.concursoId==='camara-2026').subjects.find(s=>s.subjectId==='comunicacao');
assert.equal(cam.length,1+camSubject.articleSourcePaths.length,'Câmara: hub e todos os artigos do seu catálogo');
assert.ok(cam.length>10,'Câmara: lista de Comunicação não pode ser reduzida ao hub');
assert.notDeepEqual(cam.map(x=>x.sourcePath),dp.map(x=>x.sourcePath),'Câmara e Dataprev possuem recortes de artigos distintos');
for (const caminho of camSubject.articleSourcePaths) {
  assert.ok(cam.some(x=>x.sourcePath===caminho),'Câmara: artigo vinculado precisa aparecer: '+caminho);
}
for (const arquivo of [
  '31 - modelos lineares circulares e transacionais da comunicacao.md',
  '32 - escola de chicago comunicacao interacao e sociedade.md',
  '33 - pesquisa administrativa e mass communication research.md'
]) {
  assert.ok(cam.some(x=>x.sourcePath.endsWith('/'+arquivo)),'Câmara: trilha conceitual deve incluir '+arquivo);
}
assert.ok(!cam.some(x=>x.sourcePath.endsWith('/21 - teorias do jornalismo e historia da imprensa.md')),'evitar artigos extraedital');
const inglesSubject=catalogo.contests.find(c=>c.concursoId==='camara-2026').subjects.find(s=>s.subjectId==='ingles');
const inglesArtigos=ctx.obterArtigosDaMateria('Ingles');
assert.equal(inglesArtigos.length,1+inglesSubject.articleSourcePaths.length,'Inglês: hub e artigos reais da disciplina');
const originaisIngles=inglesSubject.articleSourcePaths;
inglesSubject.articleSourcePaths=[];
try {
  const unico=ctx.obterArtigosDaMateria('Ingles');
  assert.equal(unico.length,1,'matéria sem artigos próprios conserva o hub');
  assert.ok(unico[0].sourcePath.endsWith('/Resumo Camara 2026 - ingles.md'),'resumo da Câmara isolado preservado');
} finally {
  inglesSubject.articleSourcePaths=originaisIngles;
}
ctx.concursoSelecionadoId='cgu-2026';
assert.equal(ctx.obterArtigosDaMateria('Comunicacao').length,0,'CGU sem Comunicação como frente autônoma');
// Regressão: blueprints de orçamento precisam pertencer à lista da própria matéria,
// sem aparecer na grade principal ou vazar para a trilha do outro concurso.
ctx.concursoSelecionadoId='camara-2026';
const artigosOrcCamara=ctx.obterArtigosDaMateria('Orcamento Publico');
assert.ok(artigosOrcCamara.some(x=>x.sourcePath.endsWith('Camara 2026 - blueprint do processo orcamentario.md')),
    'Blueprint da Câmara precisa aparecer dentro de Orçamento Público');
assert.ok(!artigosOrcCamara.some(x=>x.sourcePath.includes('CGU 2026 - blueprint')),
    'Blueprint CGU não pode aparecer na trilha da Câmara');
ctx.concursoSelecionadoId='cgu-2026';
const artigosOrcCGU=ctx.obterArtigosDaMateria('Orcamento Publico');
assert.ok(artigosOrcCGU.some(x=>x.sourcePath.endsWith('CGU 2026 - blueprint do ciclo orcamentario e auditoria.md')),
    'Blueprint CGU precisa aparecer dentro de Orçamento Público');
assert.ok(!artigosOrcCGU.some(x=>x.sourcePath.includes('Camara 2026 - blueprint')),
    'Blueprint da Câmara não pode aparecer na trilha CGU');
assert.ok(fs.readFileSync(new URL('../web/02-data-home.js',import.meta.url),'utf8')
    .includes('disciplinaAcoes.appendChild(acesso)'),
    'Acesso visual do blueprint precisa estar no índice interno da disciplina');

console.log('SUCESSO: listas de artigos filtradas por edital, hub primeiro, artigos compartilhados e estados vazios.');

// A faixa identifica o concurso inclusive quando o artigo veio da lista da matéria.
class ContextElement {
  constructor(tag='div'){this.tag=tag;this.children=[];this.hidden=false;this.attrs={};this.textContent='';}
  replaceChildren(){this.children=[];this.textContent='';}
  append(...items){this.children.push(...items);}
  appendChild(item){this.append(item);}
  setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(_,fn){this.click=fn;}
}
const indice = new ContextElement();
const cabecalho = new ContextElement();
cabecalho.querySelectorAll = () => [];
const tela = { classList: { add() {}, remove() {} } };
const breadcrumbs = new ContextElement();
Object.assign(ctx, {
  document: {
    getElementById: id => id === 'disciplina-breadcrumbs' ? breadcrumbs : null,
    createElement: tag => new ContextElement(tag)
  },
  campoTexto: null, campoTextoNav: null, leitorDeArtigo: tela, leitorDeDisciplina: tela,
  divResultados: tela, disciplinaAcoes: indice, disciplinaCabecalho: cabecalho,
  atualizarDestinoIndiceTopo() {},
  limparNomeCategoria: categoria => categoria,
  rotaDoArtigo: artigo => '/artigo/' + artigo.sourcePath,
  window: { scrollTo() {} }
});
ctx.abrirDisciplina('Direito Administrativo', false);
assert.match(cabecalho.innerHTML, /7 artigos/);
assert.deepEqual(indice.children.map(link => link.attrs['aria-label'].match(/^\d+/)?.[0]),
  [undefined, '01', '02', '03', '04', '05', '06', '07']);
assert.deepEqual(indice.children.map(link => link.href),
  sequenciaCGU.map(item => '/artigo/' + item.artigo.sourcePath));

const strip=new ContextElement();
ctx.document={getElementById:id=>id==='artigo-contexto'?strip:null,createElement:tag=>new ContextElement(tag)};
vm.runInContext(fs.readFileSync(new URL('../web/03-article-navigation.js',import.meta.url),'utf8'),ctx);
ctx.obterRotaCategoria=category=>'#/disciplina/'+encodeURIComponent(category)+'?concurso='+ctx.concursoSelecionadoId;
const budget=artigos.find(a=>a.sourcePath.endsWith('/CGU 2026 - ciclo orcamentario e evidencias de auditoria.md'));
const legacyBudget=artigos.find(a=>a.sourcePath.endsWith('/01 - orcamento publico e ciclo orcamentario.md'));
assert(legacyBudget,'Artigo histórico permanece no catálogo da Câmara');
assert(budget);
ctx.renderizarContextoConcursoArtigo(budget);
assert.equal(strip.hidden,false);
assert.equal(strip.children[0].children[1].textContent,'CGU 2026');
assert.equal(strip.children[1].children[0].textContent,'Orçamento Público');
assert(strip.children[1].children[0].href.includes('concurso=cgu-2026'));
ctx.concursoSelecionadoId='camara-2026';
ctx.renderizarContextoConcursoArtigo(legacyBudget);
assert.equal(strip.hidden,false);
assert.equal(strip.children[0].children[1].textContent,'Câmara 2026');
assert.equal(strip.children[1].children[0].textContent,'Orçamento Público');
ctx.concursoSelecionadoId='dataprev-2026';ctx.renderizarContextoConcursoArtigo(budget);
assert.equal(strip.children[0].children[1].textContent,'Dataprev 2026');
assert.equal(strip.children[1].textContent,'Artigo da biblioteca geral, fora deste programa.');
ctx.selecionarBibliotecaCompleta=()=>{};
vm.runInContext('modoBibliotecaCompleta = true',ctx);ctx.renderizarContextoConcursoArtigo(budget);
assert.equal(strip.hidden,true);assert.equal(strip.children.length,0,'Troca de escopo não deixa nome antigo na faixa');
console.log('SUCESSO: faixa identifica concurso ativo, vínculo de matéria e artigo fora do programa, sem contexto residual.');

const recorte=(markdown,id)=>vm.runInContext('filtrarMarkdownPorConcurso',ctx)(markdown,id);
const artigosCGU = new Set(catalogo.contests.find(c => c.concursoId === 'cgu-2026').subjects.flatMap(s => [s.hubSourcePath, ...s.articleSourcePaths]));
const artigosCamara = new Set(catalogo.contests.find(c => c.concursoId === 'camara-2026').subjects.flatMap(s => [s.hubSourcePath, ...s.articleSourcePaths]));
const escopos = new Set(catalogo.contests.map(c => c.concursoId));
for (const artigo of new Set(catalogo.contests.flatMap(c => c.subjects.flatMap(s => [s.hubSourcePath, ...s.articleSourcePaths])).filter(Boolean))) {
  const markdown=fs.readFileSync(new URL('../'+artigo,import.meta.url),'utf8');
  let aberto=null;
  for (const linha of markdown.split(/\r?\n/)) {
    const abre=/^<!-- concurso:([a-z0-9-]+) -->$/.exec(linha);
    if(abre) assert.ok(escopos.has(abre[1]),"Concurso inválido no recorte: "+artigo);
    if(abre){assert.equal(aberto,null,'Recorte aninhado: '+artigo);aberto=abre[1];}
    if(linha==='<!-- /concurso -->'){assert.ok(aberto,'Fechamento sem abertura: '+artigo);aberto=null;}
  }
  assert.equal(aberto,null,'Recorte sem fechamento: '+artigo);
  assert.doesNotMatch(recorte(markdown,null),/^<!-- (?:\/concurso|concurso:)/m,'Marcador inválido: '+artigo);
}
const caminhoTransparencia=[...artigosCGU].find(a=>a.endsWith('03 - transparencia acesso a informacao e protecao de dados.md'));
assert(artigosCamara.has(caminhoTransparencia));
const textoTransparencia=fs.readFileSync(new URL('../'+caminhoTransparencia,import.meta.url),'utf8').split(/^---\s*$/m).slice(2).join('');
const cguTransparencia=recorte(textoTransparencia,'cgu-2026');
const camaraTransparencia=recorte(textoTransparencia,'camara-2026');
assert.match(cguTransparencia,/Roteiro para a discursiva/);
assert.doesNotMatch(cguTransparencia,/Ato da Mesa|CAM-AP-009/);
assert.match(camaraTransparencia,/Recursos sobre acesso à informação na Câmara/);
assert.doesNotMatch(camaraTransparencia,/Roteiro para a discursiva/);
assert.match(recorte(textoTransparencia,null),/Roteiro para a discursiva[\s\S]*Recursos sobre acesso à informação na Câmara/);
console.log('SUCESSO: recortes equilibrados em todo o catálogo e leitura distinta de Transparência.');

assert.match(cguTransparencia,/Recursos e reclamação na LAI: atuação da CGU/);
assert.doesNotMatch(camaraTransparencia,/^## Recursos e reclamação na LAI: atuação da CGU$/m);
assert.match(camaraTransparencia, /id="recursos-e-reclamacao-na-lai-atuacao-da-cgu"/);
assert.doesNotMatch(camaraTransparencia,/^## Caso integrado: auditoria com dados pessoais/m);
assert.match(camaraTransparencia,/acesso parcial/i);
const conduta = [...artigosCGU].find(a => a.endsWith('/02 - deveres e conduta profissional.md'));
assert(artigosCamara.has(conduta));
const textoConduta=fs.readFileSync(new URL('../'+conduta,import.meta.url),'utf8').split(/^---\s*$/m).slice(2).join('');
assert.match(recorte(textoConduta,'cgu-2026'),/Portaria nº 2\.425/);
assert.doesNotMatch(recorte(textoConduta,'camara-2026'),/Código da CGU|Portaria nº 2\.425/);
assert.match(recorte(textoConduta,'camara-2026'),/art\. 116/);
console.log('SUCESSO: procedimentos internos por concurso e normas gerais preservadas.');

const familiaAutores=[...artigosCamara].filter(a=>a.includes('/Comunicacao/') && ['22 - ','22.1 - ','22.2 - ','22.3 - '].some(p=>a.split('/').at(-1).startsWith(p)));
assert.equal(familiaAutores.length,4);
for (const caminho of familiaAutores) {
  const fonte=fs.readFileSync(new URL('../'+caminho,import.meta.url),'utf8');
  assert.doesNotMatch(recorte(fonte,'camara-2026'),/FGV|Dataprev|🆕/);
  assert.match(recorte(fonte,'dataprev-2026'),/^## Como a FGV cobra$/m);
  assert.match(recorte(fonte,null),/^## Como a FGV cobra$/m);
  assert.doesNotMatch(recorte(fonte,'dataprev-2026'),/^## Aplicação na Câmara:/m);
}
console.log('SUCESSO: a família de taxonomias conserva teoria comum e prova histórica só na Dataprev e na biblioteca.');
