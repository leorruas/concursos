/* Sincronização de exemplo: estado artificial no navegador, sem tocar no Worker real. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const base='https://concurso-estudo.leoruas.workers.dev';
const root=path.resolve(__dirname,'..');
const exam='camara-2026',day='2026-02-08T16:00:00Z';
const config={id:exam,nome:'Câmara fictícia'},subject='comunicacao';
const item={id:'q-test',concursoId:exam,subjectId:subject,subjectName:'Comunicação',format:'CE',statement:'Item fictício.'};
const partialItem={...item,id:'q-never-answered'};
const attempt={id:'test-attempt',sessionId:'full-one',concursoId:exam,questionId:item.id,
 subjectId:subject,mode:'simulado',result:'incorrect',confidence:'secure',answer:'C',correctAnswer:'E',
 answeredAt:Date.parse(day)};
const full={id:attempt.sessionId,concursoId:exam,mode:'simulado',ids:[item.id],answers:[attempt],finishedAt:day};
const partial={...full,id:'partial-one',ids:[item.id,partialItem.id],
 answers:[{...attempt,id:'partial-attempt',sessionId:'partial-one',synced:true}]};
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try {
  const page=await browser.newPage({viewport:{width:390,height:820}});
  await page.addInitScript(data=>{
   if(!localStorage.getItem('concursos-quiz-sessoes-v1'))
    localStorage.setItem('concursos-quiz-sessoes-v1',JSON.stringify(data));
  },[full,partial]);
  const flow=[];
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url()),method=route.request().method();
   if(u.origin!==base)return route.abort();
   const json=(data,status=200)=>route.fulfill({json:data,status});
   if(u.pathname==='/v1/session')return json({authenticated:true});
   if(u.pathname.endsWith('/study/camara-official'))return json({version:1,concursoId:exam,questions:[]});
   if(u.pathname.endsWith('/study/cgu-catalog'))return json({version:1,concursoId:'cgu-2026',questions:[]});
   if(u.pathname==='/v1/study/quiz'){
    if(method==='GET')return json({version:1,attempts:[]});
    flow.push('tentativas');
    assert.deepEqual(route.request().postDataJSON().attempts.map(a=>a.id),[attempt.id]);
    return json({ok:true,received:1});
   }
   if(u.pathname==='/v1/study/simulation-complete'){
    assert.deepEqual(route.request().postDataJSON(),{sessionId:full.id,concursoId:exam,questionIds:[item.id]});
    const failed=!flow.includes('falha');flow.push(failed?'falha':'conclusão');
    return failed?json({error:'Teste de falha de rede'},503):json({ok:true});
   }
   if(u.pathname.startsWith('/v1/'))return json({});
   if(u.pathname==='/manifest.json')return json([]);
   if(u.pathname==='/data/questoes-publicas.json')return json({version:1,contests:[config],questions:[item,partialItem]});
   if(u.pathname==='/data/avaliacao-reservada-camara-2026.json')
    return json({schemaVersion:1,contestId:exam,reservedQuestionIds:[]});
   if(u.pathname==='/data/catalogo-materias-por-concurso.json')
    return json({contests:[{concursoId:exam,subjects:[]}]});
   const local=path.resolve(root,u.pathname.slice(1));
   if(!local.startsWith(root+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404});
   return route.fulfill({path:local});
  });
  await page.goto(base+'/questoes.html');
  await page.getByText('As respostas continuam guardadas.').waitFor({timeout:10000});
  const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1')));
  let snapshot=await stored();
  assert.equal(snapshot[0].completionSynced,undefined,'falha não pode simular conclusão remota');
  assert.equal(snapshot[0].answers[0].synced,true,'uma falha de conclusão não desfaz o envio da resposta');
  assert.deepEqual(flow,['tentativas','falha']);
  await page.getByRole('button',{name:'Tentar sincronizar novamente'}).click();
  await page.getByText('Simulado sincronizado.').waitFor();
  snapshot=await stored();
  assert.equal(snapshot[0].completionSynced,true);
  assert.equal(snapshot[1].completionSynced,undefined,'encerrar parcialmente não autoriza revisão como simulado completo');
  assert.equal(snapshot[1].answers.length,1);
  assert.deepEqual(flow,['tentativas','falha','conclusão']);
  console.log('OK: preservação da resposta e do simulado parcial; confirmação privada só depois do envio e da tentativa bem-sucedida.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
