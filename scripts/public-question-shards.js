import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const digest=text=>'sha256:'+createHash('sha256').update(text,'utf8').digest('hex');
const statementFingerprint=question=>typeof question.statement==='string'&&question.statement.trim()
 ?createHash('sha256').update(question.statement.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim(),'utf8').digest('hex')
 :null;

// Sparse analysis rows (schema 4): `e` (editalRef), `t` (section), `a` (articleId) and `h` (shardId) are integer
// indexes into the top-level `editalRefs`, `sections`, `articleIds` and `shardIds` tables; null stays null. `m`
// (mechanism) is omitted when it equals `n` (conceptId): readers restore m=n when `m` is absent and `n` is set. Other field names follow schema 2. These optional fields have
// explicit defaults; readers may restore them with {...questionDefaults, ...row}.
// `k` (calibration type, e.g. autoral-calibrada) is an integer index into the top-level `calibrationTypes` table. It
// lets the study Worker classify the origin of authored items without downloading their shards; its presence in
// questionDefaults tells readers the field exists.
const questionDefaults={o:null,g:null,q:null,x:false,k:null};

export function buildPublicQuestionShards(bank){
 if(!bank||bank.version!==1||!Array.isArray(bank.questions))throw Error('Invalid public question bank');
 const catalogText=JSON.stringify(bank),catalogVersion=digest(catalogText),groups=new Map();
 const questions=bank.questions.map(question=>{
  const key=[question.concursoId,question.subjectId,question.unitId].join('/');
  let shardId;
  if(!groups.has(key)){
   shardId=createHash('sha256').update(key,'utf8').digest('hex').slice(0,20);
   groups.set(key,{shardId,questions:[]});
  }
  const group=groups.get(key);shardId=group.shardId;group.questions.push(question);
  const item={id:question.id,concursoId:question.concursoId,subjectId:question.subjectId,
   unitId:question.unitId,format:question.format,estimatedDifficulty:question.estimatedDifficulty??null,shardId};
  if(question.practiceStatus!==undefined)item.practiceStatus=question.practiceStatus;
  return item;
 });
 const analysisKeys={id:'i',concursoId:'c',subjectId:'s',unitId:'u',format:'f',estimatedDifficulty:'d',shardId:'h',
  examPart:'p',editalRef:'e',officialEditalCode:'o',articleId:'a',section:'t',conceptId:'n',mechanism:'m',origin:'r',
  cognitiveOperation:'g',annulled:'x',statementFingerprint:'z',practiceStatus:'q',calibrationType:'k'};
 const tableOf=values=>{const list=[...new Set(values.filter(v=>typeof v==='string'))];return {list,index:new Map(list.map((v,i)=>[v,i]))}};
 const editalRefTable=tableOf(bank.questions.map(q=>q.editalRef)),sectionTable=tableOf(bank.questions.map(q=>q.section));
 const articleTable=tableOf(bank.questions.map(q=>q.articleId)),shardTable=tableOf(questions.map(q=>q.shardId));
 const calibrationTable=tableOf(bank.questions.map(q=>q.calibration?.type));
 const analysisQuestions=bank.questions.map((question,index)=>{
  const item={...questions[index],examPart:question.examPart??null,editalRef:question.editalRef??null,
   officialEditalCode:question.officialEditalCode??null,articleId:question.articleId??null,
   section:question.section??null,conceptId:question.conceptId??null,
   mechanism:question.mechanism??null,origin:question.origin??null,
   cognitiveOperation:question.cognitiveOperation??null,annulled:question.annulled===true,
   statementFingerprint:statementFingerprint(question),
   calibrationType:typeof question.calibration?.type==='string'?question.calibration.type:null};
  item.editalRef=editalRefTable.index.get(item.editalRef)??null;
  item.section=sectionTable.index.get(item.section)??null;
  item.articleId=articleTable.index.get(item.articleId)??null;
  item.shardId=shardTable.index.get(item.shardId)??null;
  item.calibrationType=calibrationTable.index.get(item.calibrationType)??null;
  return Object.fromEntries(Object.entries(analysisKeys).map(([key,short])=>[short,item[key]??null])
   .filter(([short,value])=>!Object.hasOwn(questionDefaults,short)||value!==questionDefaults[short])
   .filter(([short,value])=>!(short==='m'&&value!==null&&value===item.conceptId)));
 });
 // A ordem das chaves importa: o Worker (concurso-dados, services/study-api/catalog-store.mjs) confere o
 // começo de cada fragmento ao copiá-lo para o D1.
 const shards=[...groups.values()].map(({shardId,questions})=>({shardId,
  text:JSON.stringify({version:1,catalogVersion,shardId,questions})}));
 const analysisText=JSON.stringify({version:1,analysisSchema:4,questionDefaults,catalogVersion,contests:bank.contests||[],
  editalUnits:bank.editalUnits||[],editalRefs:editalRefTable.list,sections:sectionTable.list,articleIds:articleTable.list,shardIds:shardTable.list,calibrationTypes:calibrationTable.list,questions:analysisQuestions});
 return {catalogVersion,indexText:JSON.stringify({version:1,catalogVersion,
  contests:bank.contests||[],editalUnits:bank.editalUnits||[],questions}),analysisText,shards};
}

export function writePublicQuestionShards(bank,dataDest){
 const {catalogVersion,indexText,analysisText,shards}=buildPublicQuestionShards(bank);
 const dir=path.join(dataDest,'questoes-publicas-shards');
 const versionDir=path.join(dir,catalogVersion.slice(7));
 fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(versionDir,{recursive:true});
 for(const shard of shards)fs.writeFileSync(path.join(versionDir,shard.shardId+'.json'),shard.text);
 fs.writeFileSync(path.join(dataDest,'questoes-publicas-index.json'),indexText);
 fs.writeFileSync(path.join(dataDest,'questoes-publicas-analysis.json'),analysisText);
 return {catalogVersion,shards:shards.length,indexBytes:Buffer.byteLength(indexText),analysisBytes:Buffer.byteLength(analysisText)};
}
