/* Exercita questoes.html com tempos e tentativas sintéticas; não toca no Worker real. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const base='https://concurso-estudo.leoruas.workers.dev';
const root=path.resolve(__dirname,'..');
const exam='camara-2026',day='2026-12-16';
const config={id:exam,nome:'Câmara fictícia'};
const bank=Array.from({length:60},(_,i)=>({id:'q-local-'+i,concursoId:exam,subjectId:'comunicacao',subjectName:'Comunicação',format:'CE',statement:'Questão sintética '+i,correctAnswer:'C',explanation:'Gabarito sintético.'}));
const ids=(from,to)=>bank.slice(from,to).map(q=>q.id).join(',');
const url=(mode,items,date=day)=>base+'/questoes.html#concurso='+exam+(mode?'&'+mode+'='+date:'')+'&questoes='+items;
const store='concursos-quiz-sessoes-v1', active='concursos-quiz-ativa-v1';
async function seed(page,indexes){
 await page.evaluate(({indexes,exam,store})=>{
  const list=JSON.parse(localStorage.getItem(store)||'[]');
  list.push({id:'other-'+indexes.join('-'),concursoId:exam,mode:'reteste',finishedAt:new Date().toISOString(),ids:indexes.map(i=>'q-local-'+i),
   answers:indexes.map(i=>({id:'seed-'+i,questionId:'q-local-'+i,answeredAt:Date.now(),synced:true}))});
  localStorage.setItem(store,JSON.stringify(list));
 },{indexes,exam,store});
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try{
  const page=await browser.newPage({viewport:{width:390,height:820}});
  let authenticated=false,completions=0;
  const postedIds=new Set();
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url()),json=data=>route.fulfill({json:data});
   if(u.origin!==base)return route.abort();
   if(u.pathname==='/v1/session')return authenticated?json({authenticated:true}):route.fulfill({status:401,json:{}});
   if(u.pathname==='/v1/login/github'){
    authenticated=true;return route.fulfill({status:302,headers:{Location:base+'/questoes.html'}});
   }
   if(u.pathname.endsWith('/study/unified'))return json({adaptive:{asOf:day}});
   if(u.pathname.endsWith('/study/camara-official')||u.pathname.endsWith('/study/cgu-catalog'))return json({version:1,concursoId:exam,questions:[]});
   if(u.pathname==='/v1/study/quiz'){
    const attempts=route.request().postDataJSON()?.attempts;
    if(attempts)for(const a of attempts){
     assert.equal(a.mode,'reteste');
     postedIds.add(a.id); // Reenvio idempotente em recarga não é nova tentativa.
    }
    return json({ok:true,attemptIds:attempts?.map(a=>a.id)||[]});
   }
   if(u.pathname==='/v1/study/simulation-complete'){completions++;return json({ok:true});}
   if(u.pathname.startsWith('/v1/'))return json({});
   if(u.pathname==='/manifest.json')return json([]);
   if(u.pathname==='/data/questoes-publicas.json')return json({version:1,contests:[config],questions:bank});
   if(u.pathname==='/data/avaliacao-reservada-camara-2026.json')return json({schemaVersion:1,contestId:exam,reservedQuestionIds:[bank[59].id]});
   if(u.pathname==='/data/catalogo-materias-por-concurso.json')return json({contests:[{concursoId:exam,subjects:[]}]});
   const local=path.resolve(root,u.pathname.slice(1));
   if(!local.startsWith(root+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404});
   return route.fulfill({path:local});
  });
  await page.clock.install({time:new Date(day+'T21:00:00Z')});
  const chosen=url('depois',ids(0,50)),begin=page.getByRole('button',{name:'Começar Depois de estudar (50)'});
  const visibleStatus=msg=>page.getByText(msg,{exact:true}).waitFor();
  await page.goto(chosen);
  await visibleStatus('Entre com GitHub para abrir Depois de estudar.');
  assert.equal(await begin.isVisible(),false);
  await page.locator('#qs-login').click();
  await begin.waitFor();
  assert.equal(page.url(),chosen);
  await page.goto(url('depois',ids(0,51)));
  await visibleStatus('Depois de estudar aceita de 1 a 50 questões.');
  await page.goto(url('depois',bank[59].id));
  await visibleStatus('A bateria Depois de estudar está indisponível no catálogo atual.');
  await page.goto(url('depois',ids(0,10), '2026-12-15'));
  await visibleStatus('Este link de Depois de estudar não é para hoje.');
  await page.goto(url('depois',ids(0,10))+'&antes='+day);
  await visibleStatus('Link inválido para Depois de estudar.');
  await page.goto(url('',ids(0,11)));
  await page.reload();
  await visibleStatus('A bateria recomendada está indisponível no catálogo atual.');
  await page.goto(url('',ids(0,10)));
  await page.reload();
  await page.getByRole('button',{name:'Iniciar bateria recomendada (10)'}).waitFor();
  // Mesmo dia já terminou a manhã; seu marcador não bloqueia a tarde. Outro dispositivo
  // é filtrado na curadoria; aqui simulamos os dados que apareceram neste navegador.
  await page.evaluate(({store,day,exam})=>localStorage.setItem(store,JSON.stringify([{id:'morning-finished',concursoId:exam,
   morningReview:'mixed',morningReviewDay:day,mode:'reteste',finishedAt:new Date().toISOString(),ids:['q-local-50'],
   answers:[{id:'am',questionId:'q-local-50',answeredAt:Date.now(),synced:true}]}])),{store,day,exam});
  await page.goto(url('antes',ids(0,50)));
  await visibleStatus('Esta revisão não está mais pendente.');
  await page.goto(chosen);
  await begin.waitFor();
  await begin.click();
  await page.getByText('Questão 1 / 50',{exact:true}).waitFor();
  await page.locator('input[name=qs-answer][value=C]').check();
  await page.locator('#qs-answer-form button[type=submit]').click();
  await page.locator('#qs-pending').waitFor();
  assert.equal(await page.getByText('Gabarito sintético.',{exact:true}).isVisible(),false);
  await page.reload();
  await page.getByText('Questão 2 / 50',{exact:true}).waitFor();
  for(let i=1;i<50;i++){
   await page.locator('input[name=qs-answer][value=C]').check();
   await page.locator('#qs-answer-form button[type=submit]').click();
   await page.locator('#qs-next').click();
  }
  await page.locator('#qs-summary').waitFor();
  assert.match(await page.locator('#qs-result-context').innerText(),/Depois de estudar/);
  await page.reload();
  await page.getByRole('button',{name:'Rever respostas · Depois de estudar'}).click();
  await page.locator('#qs-summary').waitFor();
  assert.equal(await page.locator('#qs-reviews details').count(),50);
  assert.equal(completions,0);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),active),null);
  assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).find(s=>s.afterStudyDay).answers.length,store),50);
  assert.equal(postedIds.size,50);
  await page.clock.setFixedTime(new Date('2026-12-17T21:00:00Z'));
  await seed(page,[0]);
  await page.goto(url('depois',ids(0,50),'2026-12-17'));
  await page.reload();
  const reduced=page.getByRole('button',{name:'Começar Depois de estudar (49)'});
  await reduced.waitFor();
  await seed(page,[1]);
  await reduced.click();
  await page.getByText('Questão 1 / 48',{exact:true}).waitFor();
  await page.getByText('Questão sintética 2',{exact:true}).waitFor();
  assert.equal(postedIds.size,50);
  console.log('OK: Depois de estudar autenticado, 50 de uma vez, limite e datas, filtro ao abrir/iniciar, retomada, correção reaberta, sem misturar manhã/recomendada/simulado.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
