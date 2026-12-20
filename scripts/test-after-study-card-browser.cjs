/* Teste de recomendações após estudo com catálogo/sessão sintéticos; nenhum acesso a Worker real. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const worker='https://concurso-estudo.leoruas.workers.dev',pages='https://example.invalid';
const root=path.resolve(__dirname,'..'), exam='camara-2026', other='cgu-2026',day='2026-12-19';
const store='concursos-quiz-sessoes-v1';
const question=(id,concursoId)=>({id,concursoId,subjectId:'comunicacao',subjectName:'Comunicação',
 format:'CE',statement:'Item '+id,correctAnswer:'C',explanation:'Explicação sintética.'});
const ids=Array.from({length:50},(_,i)=>'test-pm-'+i);
const questions=[...ids.map(id=>question(id,exam)),question('test-am',exam),
 ...Array.from({length:12},(_,i)=>question('test-other-'+i,other))];
async function scenario(browser,width,origin=worker){
 const page=await browser.newPage({viewport:{width,height:820}});
 await page.clock.install({time:new Date(day+'T21:00:00Z')});
 page.setDefaultTimeout(7000);
 const counters={after:0,history:0,attempts:0};
 let auth=true,payload={studyDay:day,questionIds:[]},responseStatus=200;
 await page.route('**/*',async route=>{
  const req=route.request(), u=new URL(req.url()),json=value=>route.fulfill({json:value});
  if(u.origin!==origin)return route.abort();
  if(u.pathname==='/v1/session')return route.fulfill({status:auth?200:401,json:{authenticated:auth}});
  if(u.pathname==='/v1/study/after-study-batch'){
   assert.equal(req.method(),'GET');assert.equal(u.searchParams.get('concurso'),exam);
   counters.after++;return route.fulfill({status:responseStatus,json:payload});
  }
  if(u.pathname==='/v1/study/unified'){
   counters.history++;assert.equal(u.searchParams.get('view'),'adaptive');
   return json({adaptive:{asOf:day,yesterdayRepeatIds:['test-am']}});
  }
  if(u.pathname==='/v1/study/quiz'){
   const attempts=req.postDataJSON()?.attempts||[];
   counters.attempts+=attempts.length;
   return json({ok:true,attemptIds:attempts.map(a=>a.id)});
  }
  if(u.pathname==='/v1/study/cgu-catalog'||u.pathname==='/v1/study/camara-official')
   return json({version:1,concursoId:u.pathname.endsWith('cgu-catalog')?other:exam,questions:[]});
  if(u.pathname.startsWith('/v1/'))return json({});
  if(u.pathname==='/manifest.json')return json([]);
  if(u.pathname==='/data/questoes-publicas.json')return json({version:1,contests:[{id:exam,nome:'Câmara fictícia'},{id:other,nome:'CGU fictícia'}],questions});
  if(u.pathname==='/data/catalogo-materias-por-concurso.json')
   return json({contests:[{concursoId:exam,subjects:[]},{concursoId:other,subjects:[]}]});
  if(u.pathname==='/data/avaliacao-reservada-camara-2026.json')
   return json({schemaVersion:1,contestId:exam,reservedQuestionIds:[]});
  const file=path.resolve(root,u.pathname.slice(1));return file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile()?
   route.fulfill({path:file}):route.fulfill({status:404});
 });
 const card=page.locator('#qs-after-study-card');
 async function goto(examId=exam){await page.goto(origin+'/questoes.html?concurso='+examId);await page.locator('#qs-start').waitFor();}
 function setPayload(questionIds,date=day){payload={studyDay:date,questionIds};}
 return {page,card,counters,goto,setPayload,setAuth:value=>{auth=value;},setStatus:value=>{responseStatus=value;}};
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try{
  const publicPage=await scenario(browser,320,pages);
  await publicPage.goto();assert.equal(await publicPage.card.isVisible(),false);assert.equal(publicPage.counters.after,0);
  await publicPage.page.close();
  const guest=await scenario(browser,390);
  guest.setAuth(false);await guest.goto();assert.equal(await guest.card.isVisible(),false);assert.equal(guest.counters.after,0);
  await guest.page.close();
  for(const width of [320,1280]){
   const {page,card,counters,goto,setPayload,setStatus}=await scenario(browser,width);
   await goto(other);
   await page.getByRole('button',{name:/^Diagnóstico misto · 10 questões/}).waitFor();
   assert.equal(await card.isVisible(),false);assert.equal(counters.after,0);
   await page.locator('#qs-concurso').selectOption(exam);
   await card.waitFor();assert.equal(await card.isEnabled(),false);
   assert.equal(await page.locator('#qs-after-study-reason').innerText(),'A bateria de hoje ainda não está pronta');
   await page.getByRole('button',{name:/^Antes de estudar ·/}).waitFor();
   assert.equal(await page.getByRole('button',{name:/^Antes de estudar ·/}).isEnabled(),false);
   assert.equal(counters.after,1);assert.equal(counters.attempts,0);
   const bounds=await card.boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=width);
   setPayload(ids);
   await page.clock.fastForward(61000);
   await page.getByRole('button',{name:'Depois de estudar · Começar bateria'}).waitFor();
   assert.equal(counters.after,2);
   assert.match(await card.innerText(),/50 questões/);
   // Duas respostas locais entre atualização do cartão e clique também devem ser excluídas.
   await page.evaluate(({store,exam,ids})=>localStorage.setItem(store,JSON.stringify(
    [{id:'synthetic-saved',concursoId:exam,mode:'reteste',ids:ids.slice(0,2),finishedAt:Date.now(),
    answers:ids.slice(0,2).map((questionId,i)=>({id:'synthetic-answer-'+i,questionId,answeredAt:Date.now(),synced:true}))}]
   )),{store,exam,ids});
   await card.focus();await page.keyboard.press('Enter');
   await page.getByText('Questão 1 / 48',{exact:true}).waitFor();
   assert.equal(new URLSearchParams(new URL(page.url()).hash.slice(1)).get('depois'),day);
   assert.equal(counters.attempts,0);
   await page.locator('#qs-skip').click();
   await page.getByText('Item test-pm-3',{exact:true}).waitFor();
   assert.equal(await page.locator('#qs-number').innerText(),'Questão 1 / 48');
   assert.equal(counters.attempts,0);
   // O link criado pelo cartão usa o fluxo existente de retomada.
   await page.reload();await page.getByText('Questão 1 / 48',{exact:true}).waitFor();
   await page.locator('input[name=qs-answer][value=C]').check();
   await page.locator('#qs-answer-form button[type=submit]').click();
   await page.locator('#qs-pending').waitFor();
   assert.equal(await page.getByText('Explicação sintética.',{exact:true}).isVisible(),false);
   await page.locator('#qs-next').click();
   await page.reload();await page.getByText('Questão 2 / 48',{exact:true}).waitFor();
   page.once('dialog',dialog=>dialog.accept());
   await page.locator('#qs-finish').click();
   await page.locator('#qs-summary').waitFor();
   assert.match(await page.locator('#qs-result-context').innerText(),/Depois de estudar/);
   await page.locator('#qs-restart').click();
   await page.getByRole('button',{name:'Depois de estudar · Rever respostas'}).click();
   await page.locator('#qs-summary').waitFor();
   await page.close();
  }
  const err=await scenario(browser,390);
  err.setStatus(503);await err.goto();
  await err.page.getByText('Não foi possível consultar a bateria de hoje. Tente recarregar a página.',{exact:true}).waitFor();
  assert.equal(await err.card.isEnabled(),false);
  await err.page.getByRole('button',{name:/^Diagnóstico misto · 10 questões/}).waitFor();
  err.setStatus(401);await err.goto();
  await err.page.getByRole('button',{name:/^Diagnóstico misto · 10 questões/}).waitFor();
  assert.equal(await err.card.isVisible(),false);
  console.log('OK: Depois de estudar fixo apenas na Câmara autenticada; pendente, atualização, teclado, 50, filtro, retomada, revisão e ausência de gravação ao abrir; manhã e diagnóstico intactos.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
