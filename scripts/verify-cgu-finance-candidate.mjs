// Local release rehearsal only. Never pushes, deploys or approves the editorial draft.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { isDeepStrictEqual } from 'node:util';

const prefix = 'data/rascunhos-questoes/cgu-2026-financas-publicas-20261129-';
const draft = prefix + 'revisado-10.json';
const candidate = 'data/lotes-questoes/cgu-2026-financas-publicas-20261129.json';
function run(command, args, cwd, capture = false) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', stdio: capture ? ['ignore','pipe','inherit'] : 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error(`${command} ${args.join(' ')} falhou (${result.status})`);
  return capture ? result.stdout.trim() : '';
}
const git = (args, cwd, capture = false) => run('git', args, cwd, capture);
const root = git(['rev-parse','--show-toplevel'], process.cwd(), true);
const ref = process.argv[2] || 'HEAD';
const sha = git(['rev-parse','--verify',`${ref}^{commit}`], root, true);
const temp = fs.mkdtempSync(path.join(os.tmpdir(),'cgu-finance-rehearsal-'));
const checkout = path.join(temp,'checkout');
const read = file => JSON.parse(fs.readFileSync(path.join(checkout,file),'utf8'));
const node = (...args) => run(process.execPath,args,checkout);
let attached = false;
try {
  git(['worktree','add','--detach',checkout,sha],root);
  attached = true;
  const original = read(draft);
  assert.equal(original.length,200);
  assert.equal(new Set(original.map(q=>q.id)).size,200);
  assert(original.every(q=>q.reviewStatus==='rascunho' && q.concursoId==='cgu-2026'));
  assert(!fs.existsSync(path.join(checkout,candidate)), 'Candidato já existe; interromper para evitar sobrescrita.');
  console.log('BASE:',sha);
  node('scripts/preflight-vault.js');
  node('scripts/test-public-question-shards.mjs');
  const baseline = read('_site/data/questoes-publicas.json');
  const oldById = new Map(baseline.questions.map(q=>[q.id,q]));
  assert.equal(oldById.size,baseline.questions.length);
  assert(original.every(q=>!oldById.has(q.id)));
  // This status exists only in the disposable worktree for contract testing.
  fs.mkdirSync(path.dirname(path.join(checkout,candidate)),{recursive:true});
  fs.writeFileSync(path.join(checkout,candidate),JSON.stringify(original.map(q=>({...q,reviewStatus:'revisada-ia'})),null,2)+'\n');
  node('scripts/test-lexical-cues.js',candidate);
  node('scripts/preflight-vault.js');
  node('scripts/test-public-question-shards.mjs');
  node('scripts/check-lote-similarity.js',candidate);
  const actual = read('_site/data/questoes-publicas.json');
  const byId = new Map(actual.questions.map(q=>[q.id,q]));
  assert.equal(byId.size,actual.questions.length);
  assert.equal(actual.questions.length,baseline.questions.length+200);
  for(const [id,q] of oldById) assert(isDeepStrictEqual(byId.get(id),q),'Questão histórica alterada: '+id);
  for(const q of original){
    const x=byId.get(q.id);
    assert(x && x.reviewStatus==='revisada-ia');
    for(const key of ['concursoId','subjectId','unitId','examPart','editalRef','articleId','section','theoryRefs','statement','correctAnswer','explanation'])
      assert(isDeepStrictEqual(x[key],q[key]),q.id+': '+key);
    assert(!Object.hasOwn(x,'difficultyRationale') && !Object.hasOwn(x,'reviewEvidence'));
  }
  assert(!fs.existsSync(path.join(checkout,'_site/data/rascunhos-questoes')));
  assert(!fs.existsSync(path.join(checkout,'_site',candidate)));
  const bytes=fs.statSync(path.join(checkout,'_site/data/questoes-publicas-analysis.json')).size;
  assert(bytes<2500000);
  console.log(JSON.stringify({sha,baseline:baseline.questions.length,candidate:200,total:actual.questions.length,analysisBytes:bytes,publication:false},null,2));
  console.log('ENSAIO APROVADO; não substitui auditoria editorial nem scripts/publicar.sh.');
} finally {
  if(attached) git(['worktree','remove','--force',checkout],root);
  fs.rmSync(temp,{recursive:true,force:true});
}
