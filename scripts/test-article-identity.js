import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {articleInventory, articleMetadata, resolveCatalog, validateIdentities, resolveArticleRef} from './article-identity.js';
import {validarCatalogoMaterias} from './contest-catalog.js';
import {checkRef} from './study-context.js';
import {buildCamaraFlashcardChapterTracks} from './flashcard-chapters.js';
import '../web/00-route-utils.js';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'article-identity-'));
try{
  const old='3 - Materias/Antiga/01 - nota.md',current='3 - Materias/Biblioteca/Titulo novo.md';
  fs.mkdirSync(path.join(root,path.dirname(current)),{recursive:true});
  fs.writeFileSync(path.join(root,current),'---\narticleId: art-identidade\narticleAliases: '+JSON.stringify([old])+'\n---\n# Novo título\n## Seção preservada\nTeoria única.\n');
  const inventory=articleInventory(root);assert.equal(inventory.length,1);
  const catalog={schemaVersion:2,contests:[{concursoId:'cgu',subjects:[{subjectId:'materia-a',categoria:'Virtual A',rotulo:'A',ordem:1,itemEdital:'1',hubArticleId:'art-identidade',articleIds:[]},{subjectId:'materia-b',categoria:'Virtual B',rotulo:'B',ordem:2,itemEdital:'2',hubArticleId:'art-identidade',articleIds:[]}]}]};
  assert.equal(validarCatalogoMaterias(catalog,inventory,[{id:'cgu'}]).materias,2,'Uma nota em duas matérias, sem depender de sua pasta');
  const compiled=resolveCatalog(catalog,inventory);assert.equal(compiled.contests[0].subjects[1].hubSourcePath,current);
  for(const ref of ['article:art-identidade#Seção preservada',old+'#Seção preservada']){assert.equal(resolveArticleRef(root,ref),current+'#Seção preservada');checkRef(root,ref);}
  assert.throws(()=>checkRef(root,'article:art-identidade#Ausente'),/Seção/);
  assert.throws(()=>resolveArticleRef(root,'article:art-ausente'),/não encontrado/);
  assert.throws(()=>validateIdentities([...inventory,{...inventory[0],sourcePath:old}]),/duplicado/);
  assert.throws(()=>validateIdentities([...inventory,{articleId:'art-outro',sourcePath:old}]),/ambíguo/);
  assert.throws(()=>resolveCatalog(catalog,[]),/não público/);
  const route=construirRotaArtigoId('art-identidade','secao-preservada','cgu',false,'Virtual B');
  const parsed=parsearHashVault(route);assert.equal(parsed.articleId,'art-identidade');assert.equal(parsed.origem,'Virtual B');assert.equal(parsed.secao,'secao-preservada');
  const articles=[{...inventory[0],titulo:'Titulo novo',categoria:'Biblioteca'}];
  assert.equal(resolverArtigoRota(articles,parsed),articles[0]);
  assert.equal(inventory[0].articleSlug,'nota','Slug deriva do caminho original, sem depender do título ou pasta atuais');
  const friendly=construirRotaArtigoId(inventory[0].articleSlug,'secao-preservada','cgu',false,'Virtual B');
  assert(friendly.startsWith('#/artigo/nota?'));
  assert.equal(resolverArtigoRota(articles,parsearHashVault(friendly)),articles[0]);
  assert.equal(parsearHashVault(friendly).origem,'Virtual B');
  assert.throws(()=>validateIdentities([...inventory,{articleId:'art-outra-nota',sourcePath:'3 - Materias/Outra/nota.md',articleSlug:'nota'}]),/Slug duplicado/);
  const updated=articleMetadata('---\narticleId: art-identidade\narticleAliases: '+JSON.stringify([old])+'\narticleSlug: nota-legivel\narticleSlugAliases: ["primeiro-link"]\n---\n');
  assert.equal(updated.articleSlug,'nota-legivel');assert(updated.articleSlugAliases.includes('nota'));
  const renamed=[{...articles[0],...updated}];
  for(const key of ['nota','nota-legivel','primeiro-link','art-identidade'])assert.equal(resolverArtigoRota(renamed,parsearHashVault(construirRotaArtigoId(key))),renamed[0]);
  assert.throws(()=>validateIdentities([...inventory,{articleId:'art-outra-nota',sourcePath:'3 - Materias/Outra/outro.md',articleSlug:'outro',articleSlugAliases:['nota']}]),/Slug duplicado/);
  assert.equal(resolverArtigoRota(articles,parsearHashVault('#/Antiga/01%20-%20nota?secao=secao-preservada')),articles[0],'URL anterior continua resolvendo depois da mudança física');
  assert.equal(parsearHashVault(construirRotaArtigoId('art-identidade','','cgu',true)).biblioteca,true);
  const folder='3 - Materias/Biblioteca/';
  const paths=[folder+'gestao.md',folder+'prevencao.md',folder+'resposta.md',folder+'hub.md'];
  const ids=['art-gestao','art-prevencao','art-resposta','art-hub'];
  const write=(idx,body,fm='')=>fs.writeFileSync(path.join(root,paths[idx]),'---\narticleId: '+ids[idx]+'\narticleSlug: '+path.basename(paths[idx],'.md')+'\n'+fm+'---\n'+body+'\n');
  const redirect=(destination,to=ids[0],other='')=>'type: article-redirect\narticleRedirectTo: '+to+'\narticleRedirectSections: '+JSON.stringify({'':destination,...(other?{}:{'Núcleo do conceito':destination})})+'\n';
  const stub='# Link antigo\n## Núcleo do conceito';
  write(0,'# Gestão\n## Como prevenir\n## Como responder\n\x60\x60\x60md\n## Falso\n\x60\x60\x60');
  write(1,stub,redirect('Como prevenir'));write(2,stub,redirect('Como responder'));
  write(3,'# Hub\n[[gestao]]\n[[prevencao]]\n[[resposta]]');
  const fixture=articleInventory(root).filter(a=>ids.includes(a.articleId)).map(a=>({...a,titulo:path.basename(a.sourcePath,'.md'),categoria:'Biblioteca'}));
  const [canonical]=fixture.filter(a=>a.articleId===ids[0]);
  for(const [index,slug,heading] of [[1,'prevencao','Como prevenir'],[2,'resposta','Como responder']]){
    const old=fixture.find(a=>a.articleId===ids[index]);
    for(const key of [old.articleId,slug])for(const section of ['', 'Núcleo do conceito','nucleo-do-conceito']){
      const parsed=parsearHashVault(construirRotaArtigoId(key,section,'camara-2026',false,'Comunicação'));
      const state=resolverArtigoRota(fixture,parsed);
      assert.equal(state,old);
      assert.deepEqual(resolverRedirecionamentoArtigo(fixture,state,parsed.secao),{artigo:canonical,secao:heading});
      assert.equal(parsed.origem,'Comunicação');
    }
    assert.deepEqual(resolverRedirecionamentoArtigo(fixture,resolverArtigoRota(fixture,parsearHashVault('#/Biblioteca/'+slug+'?secao=nucleo-do-conceito')),'Núcleo do conceito'),{artigo:canonical,secao:heading});
    assert.equal(resolverRedirecionamentoArtigo(fixture,old,'não existe'),null);
    assert.equal(resolveArticleRef(root,'article:'+old.articleId+'#Núcleo do conceito'),old.sourcePath+'#Núcleo do conceito');
    checkRef(root,'article:'+old.articleId+'#Núcleo do conceito');
  }
  fs.mkdirSync(path.join(root,'1 - Planejamento'));
  fs.writeFileSync(path.join(root,'1 - Planejamento/Camara 2026 - Percurso editorial Orcamento.md'),'');
  const [track]=buildCamaraFlashcardChapterTracks(root,{concursoId:'camara-2026',subjects:[{subjectId:'comunicacao',rotulo:'Comunicação',articleIds:ids.slice(0,3),hubArticleId:ids[3]}]},fixture);
  assert.deepEqual(track.chapters,[{sequence:1,articleId:ids[0],title:'Gestão',legacyArticleIds:ids.slice(1,3)}]);
  write(1,stub,redirect('Como prevenir',ids[2]));assert.throws(()=>articleInventory(root),/cadeia/);
  write(1,stub,redirect('Falso'));assert.throws(()=>articleInventory(root),/canônica inexistente/);
  write(1,stub,redirect('Como prevenir',ids[0],'incompleto'));assert.throws(()=>articleInventory(root),/exatamente as seções/);
  console.log('SUCESSO: identidade estável, mudança de título/pasta, alias e referência histórica, vínculo virtual múltiplo, seção e privacidade.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
