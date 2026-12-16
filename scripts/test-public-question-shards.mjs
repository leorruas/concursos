import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync,mkdtempSync,readFileSync,rmSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {buildPublicQuestionShards,writePublicQuestionShards} from './public-question-shards.js';

const bank={version:1,contests:[{id:'camara-2026',dataProva:'2026-01-01'}],
 editalUnits:[{subjectId:'constitucional',unitId:'processo',examPart:'P1'}],questions:[
  {id:'cam-02',concursoId:'camara-2026',subjectId:'constitucional',unitId:'processo',format:'CE',estimatedDifficulty:'media',statement:'Caso dois',correctAnswer:'E',practiceStatus:'supplemental-post-edital'},
  {id:'cam-01',concursoId:'camara-2026',subjectId:'constitucional',unitId:'processo',format:'CE',estimatedDifficulty:'facil',statement:'Caso um',correctAnswer:'C',officialEditalCode:'1',cognitiveOperation:'aplicação',annulled:true},
  {id:'cgu-01',concursoId:'cgu-2026',subjectId:'auditoria',unitId:'evidencias',format:'CE',statement:'Caso CGU',correctAnswer:'C',origin:'inedita',calibration:{type:'autoral-calibrada'}}]};
const built=buildPublicQuestionShards(bank),index=JSON.parse(built.indexText),analysis=JSON.parse(built.analysisText);
assert.equal(index.version,1);
assert.equal(index.questions.length,bank.questions.length);
assert.equal(index.catalogVersion,built.catalogVersion);
assert.equal(index.catalogVersion,'sha256:'+createHash('sha256').update(JSON.stringify(bank)).digest('hex'));
assert.equal(index.contests[0].dataProva,bank.contests[0].dataProva);
assert.equal(index.editalUnits.length,1);
assert.equal(analysis.catalogVersion,index.catalogVersion);
assert.ok(Array.isArray(analysis.editalRefs)&&Array.isArray(analysis.sections),'analysis tables exist');
assert.equal(analysis.analysisSchema,4);
assert.ok(Array.isArray(analysis.articleIds)&&Array.isArray(analysis.shardIds),'schema 4 tables exist');
assert.equal(analysis.questions.length,bank.questions.length);
assert.equal(analysis.questions[0].statement,undefined,'analysis index excludes question bodies');
assert.match(analysis.questions[0].z,/^[0-9a-f]{64}$/);
assert.equal(analysis.questions[0].i,'cam-02');
assert.equal(analysis.shardIds[analysis.questions[0].h],index.questions[0].shardId);
assert.equal(index.questions[0].practiceStatus,'supplemental-post-edital');
assert.equal(analysis.questions[0].q,'supplemental-post-edital','analysis metadata keeps supplemental practice status');
assert.deepEqual(analysis.questionDefaults,{o:null,g:null,q:null,x:false,k:null});
assert.ok(['o','g','x'].every(k=>!Object.hasOwn(analysis.questions[0],k)),'omit only default-valued optional fields');
assert.ok(!Object.hasOwn(analysis.questions[1],'q'));
assert.equal(analysis.questions[1].o,'1');
assert.equal(analysis.questions[1].g,'aplicação');
assert.equal(analysis.questions[1].x,true);
assert.deepEqual({...analysis.questionDefaults,...analysis.questions[2]}, {...analysis.questions[2],o:null,g:null,q:null,x:false});
assert.equal(analysis.calibrationTypes[analysis.questions[2].k],'autoral-calibrada','calibration type travels in the analysis index');
assert.ok(!Object.hasOwn(analysis.questions[0],'k'),'k omitted when the item has no calibration');
// Teto do índice de análise. O Worker aceita até 6.000.000 caracteres (PUBLIC_ANALYSIS_MAX_CHARS) e
// 20.000 questões (PUBLIC_MAX_QUESTIONS) desde 16/12/2026, quando passou a ler uma cópia no D1 com
// resultados prontos; antes o teto era 2.500.000 e o banco de 7.111 questões ficou a 20 KB dele.
const ANALYSIS_MAX_BYTES=5000000,MAX_QUESTIONS=20000;
assert.ok(Buffer.byteLength(built.analysisText)<ANALYSIS_MAX_BYTES,'analysis index fits Worker response limit');
assert.ok(index.questions.every(q=>q.id&&q.shardId&&q.concursoId&&q.subjectId&&q.unitId));
assert.equal(new Set(index.questions.map(q=>q.id)).size,bank.questions.length);
const found=new Map();
for(const shard of built.shards){
 const body=JSON.parse(shard.text);
 assert.equal(body.version,1);assert.equal(body.catalogVersion,index.catalogVersion);
 assert.equal(body.shardId,shard.shardId);
 for(const q of body.questions){assert.equal(index.questions.find(x=>x.id===q.id)?.shardId,shard.shardId);found.set(q.id,q);}
}
assert.deepEqual([...found.values()].sort((a,b)=>a.id.localeCompare(b.id)),[...bank.questions].sort((a,b)=>a.id.localeCompare(b.id)));
const dir=mkdtempSync(path.join(os.tmpdir(),'public-question-shards-'));
try{
 const written=writePublicQuestionShards(bank,dir);
 assert.equal(written.catalogVersion,index.catalogVersion);
 assert.equal(JSON.parse(readFileSync(path.join(dir,'questoes-publicas-index.json'),'utf8')).questions.length,3);
 const analysisWritten=JSON.parse(readFileSync(path.join(dir,'questoes-publicas-analysis.json'),'utf8'));
 assert.equal(analysisWritten.questions.length,3);
 assert.equal(analysisWritten.analysisSchema,4);
 assert.equal(readFileSync(path.join(dir,'questoes-publicas-shards',index.catalogVersion.slice(7),built.shards[0].shardId+'.json'),'utf8'),built.shards[0].text);
}finally{rmSync(dir,{recursive:true,force:true});}
console.log('OK: índice e fragmentos cobrem o banco sem perder ou trocar itens; versão SHA identifica o catálogo integral.');

const generatedRoot=path.resolve('_site');
const generatedBankPath=path.join(generatedRoot,'data/questoes-publicas.json');
if(existsSync(generatedBankPath)){
 const fullText=readFileSync(generatedBankPath,'utf8'),fullBank=JSON.parse(fullText);
 const generatedIndex=JSON.parse(readFileSync(path.join(generatedRoot,'data/questoes-publicas-index.json'),'utf8'));
 const generatedAnalysisText=readFileSync(path.join(generatedRoot,'data/questoes-publicas-analysis.json'),'utf8');
 const generatedAnalysis=JSON.parse(generatedAnalysisText);
 assert.equal(generatedAnalysis.analysisSchema,4);
 assert.ok(Buffer.byteLength(generatedAnalysisText)<ANALYSIS_MAX_BYTES,'generated Worker analysis index fits safe limit');
 assert.ok(generatedAnalysis.questions.length<=MAX_QUESTIONS,'public bank fits the Worker question limit');
 assert.equal(generatedIndex.catalogVersion,'sha256:'+createHash('sha256').update(fullText,'utf8').digest('hex'));
 assert.equal(generatedAnalysis.catalogVersion,generatedIndex.catalogVersion);
 assert.equal(generatedAnalysis.questions.length,fullBank.questions.length);
 const analysisById=new Map(generatedAnalysis.questions.map(q=>[q.i,q]));
 const indexById=new Map(generatedIndex.questions.map(q=>[q.id,q]));
 for(const question of fullBank.questions){
  const item=analysisById.get(question.id);
  assert.ok(item,`Analysis metadata exists for ${question.id}`);
  assert.equal(item.statement,undefined,'analysis index contains no question body');
  assert.equal(generatedAnalysis.shardIds[item.h],indexById.get(question.id).shardId);
  assert.equal(item.a==null?null:generatedAnalysis.articleIds[item.a],question.articleId??null,'articleId round-trips through the table');
  assert.equal(item.m===undefined?(item.n??null):item.m,question.mechanism??null,'mechanism restores from conceptId when omitted');
  const hydrated={...generatedAnalysis.questionDefaults,...item};
  assert.equal(hydrated.e===null?null:generatedAnalysis.editalRefs[hydrated.e],question.editalRef??null,'editalRef round-trips through the table');
  assert.equal(hydrated.t===null?null:generatedAnalysis.sections[hydrated.t],question.section??null,'section round-trips through the table');
  assert.equal(hydrated.o,question.officialEditalCode??null);
  assert.equal(hydrated.g,question.cognitiveOperation??null);
  assert.equal(hydrated.q,question.practiceStatus??null);
  assert.equal(hydrated.x,question.annulled===true);
  if(question.practiceStatus)assert.equal(indexById.get(question.id).practiceStatus,question.practiceStatus);
  const fingerprint=createHash('sha256').update(question.statement.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim(),'utf8').digest('hex');
  assert.equal(item.z,fingerprint,`Statement fingerprint matches ${question.id}`);
 }
 const generatedItems=new Map();
 for(const meta of generatedIndex.questions){
  const file=path.join(generatedRoot,'data/questoes-publicas-shards',generatedIndex.catalogVersion.slice(7),meta.shardId+'.json');
  const shard=JSON.parse(readFileSync(file,'utf8'));
  assert.equal(shard.catalogVersion,generatedIndex.catalogVersion);
  const item=shard.questions.find(q=>q.id===meta.id);
  assert.ok(item,`Item ${meta.id} is present in its shard`);
  generatedItems.set(item.id,item);
 }
 assert.deepEqual([...generatedItems.values()].sort((a,b)=>a.id.localeCompare(b.id)),
  [...fullBank.questions].sort((a,b)=>a.id.localeCompare(b.id)));
 console.log(`OK: build publicado localmente: ${generatedItems.size} questões reconstruídas e SHA integral conferido.`);
}
