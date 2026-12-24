import { articleInventory, resolveCatalog } from './article-identity.js';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const catalogo = resolveCatalog(JSON.parse(fs.readFileSync(new URL('../data/catalogo-materias-por-concurso.json', import.meta.url))), articleInventory(fileURLToPath(new URL('..', import.meta.url))));
const concursos = JSON.parse(fs.readFileSync(new URL('../data/concursos.json', import.meta.url)));

class Element {
  constructor(){this.children=[];this._html='';this.dataset={};this.classList={add(){},remove(){}};}
  set innerHTML(v){this._html=v;this.children=[];this.buttons=[...v.matchAll(/data-concurso-id="([^"]+)"/g)].map(x=>({dataset:{concursoId:x[1]},addEventListener(_,fn){this.click=fn;}}));}
  get innerHTML(){return this._html;}
  appendChild(x){this.children.push(x);}
  addEventListener(){}
  setAttribute(){}
  querySelectorAll(){return this.buttons||[];}
}
const nodes=Object.fromEntries(['orientacoes-container','pastas-container','painel-concurso-home','concurso-home-conteudo','disciplinas-titulo'].map(id=>[id,new Element()]));
const todasAsPastas={};
for (const c of catalogo.contests) for (const s of c.subjects) todasAsPastas[s.categoria] ||= [{categoria:s.categoria}];
todasAsPastas['Calculo Mental']=[{categoria:'Calculo Mental'}];
todasAsPastas['Relatorio de Estudos']=[{articleId:'art-e1d0a2026ca8f010',categoria:'Relatorio de Estudos'}];
const saved=[];
const ctx={
  console, document:{getElementById:id=>nodes[id]||null,createElement:()=>new Element()},
  localStorage:{setItem:(k,v)=>saved.push([k,v])},
  dadosConcursosEstrategicos:concursos,dadosCatalogoMaterias:catalogo,
  concursoSelecionadoId:'cgu-2026',todasAsPastas,informacoesDisciplinas:{'Auditoria Governamental':{numero:'14'}},
  todosOsArtigos:[{articleId:'art-e1d0a2026ca8f010',titulo:'Relatório de estudos da Câmara'}],
  limparNomeCategoria:s=>s.toLowerCase(),obterRotaCategoria:s=>'#/disciplina/'+s,abrirDisciplina(){},
  rotaDoArtigo:()=> '#/artigo/art-e1d0a2026ca8f010',abrirArtigo(){}
};
vm.createContext(ctx);
// O painel depende do construtor real de rotas do glossário, carregado antes dele no site.
vm.runInContext(fs.readFileSync(new URL('../web/00-route-utils.js',import.meta.url),'utf8'),ctx);
vm.runInContext(fs.readFileSync(new URL('../web/02-data-home.js',import.meta.url),'utf8'),ctx);
const cards=()=>nodes['pastas-container'].children;
const numeros=()=>cards().map(c=>c.innerHTML.match(/indice-numero">([^<]+)</)?.[1]);
function conferir(id,total){
  assert.equal(cards().length,total,id);
  assert.deepEqual(numeros(),Array.from({length:total},(_,i)=>String(i+1).padStart(2,'0')));
  assert.ok(!cards().some(card=>card.href.includes('Relatorio de Estudos')||card.href.includes('art-e1d0a2026ca8f010')),id);
}
ctx.renderizarPainelConcursoHome();ctx.renderizarPastas();
conferir('cgu-2026',15);
assert.ok(!cards().some(x=>x.innerHTML.includes('língua portuguesa')));
assert.ok(!nodes['concurso-home-conteudo'].innerHTML.includes('data-concurso-id="dataprev-2026"'));
ctx.selecionarConcurso('dataprev-2026');conferir('cgu-2026',15);
assert.equal(ctx.concursoSelecionadoId,'cgu-2026','Escolha arquivada não troca o concurso ativo');
ctx.selecionarConcurso('camara-2026');conferir('camara-2026',11);
const botao=nodes['concurso-home-conteudo'].buttons.find(x=>x.dataset.concursoId==='cgu-2026');
assert.ok(botao);botao.click();conferir('cgu-2026',15);
assert.equal(saved.at(-1)[1],'cgu-2026');
vm.runInContext('modoBibliotecaCompleta = true',ctx);
ctx.renderizarPastas();
assert.ok(cards().some(card=>card.href.includes('Calculo Mental')));
assert.ok(!cards().some(card=>card.href.includes('Relatorio de Estudos')||card.href.includes('art-e1d0a2026ca8f010')));
assert.ok(fs.existsSync(new URL('../3 - Materias/Relatorio de Estudos/relatorio-de-estudos.md',import.meta.url)));
console.log('SUCESSO: grade de CGU e Câmara, Dataprev fora da seleção ativa e biblioteca com legado preservado.');
