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
const repeat={...item,correctAnswer:'C',explanation:'Gabarito sintético.'};
const variant={...repeat,id:'q-new',statement:'Outro item.'};
const more=Array.from({length:49},(_,i)=>({...variant,id:'q-history-'+i}));
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try {
  const posted=[]; let completions=0;
 const page=await browser.newPage({viewport:{width:Number(process.env.BROWSER_TEST_WIDTH||390),height:820}});

  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!==base)return route.abort();
   const json=data=>route.fulfill({json:data});
   if(u.pathname==='/v1/session')return json({authenticated:true});
   if(u.pathname.endsWith('/study/unified'))return json({adaptive:{asOf:'2026-12-16',yesterdayRepeatIds:[repeat.id],exposedQuestionIds:[repeat.id],recommendations:[{title:'Vencida',state:'review-pending',nextReview:'2026-12-16',questionIds:[variant.id,...more.map(q=>q.id)]}]}});
   if(u.pathname.endsWith('/study/camara-official')||u.pathname.endsWith('/study/cgu-catalog'))
    return json({version:1,concursoId:exam,questions:[]});
   if(u.pathname==='/v1/study/quiz'){if(route.request().method()==='POST')posted.push(route.request().postDataJSON());return json({ok:true,attempts:[],received:1});}
   if(u.pathname==='/v1/study/simulation-complete'){completions++;return json({ok:true});}
   if(u.pathname.startsWith('/v1/'))return json({});
   if(u.pathname==='/manifest.json')return json([]);
   if(u.pathname==='/data/questoes-publicas.json')return json({version:1,contests:[config],questions:[repeat,variant,...more]});
   if(u.pathname==='/data/avaliacao-reservada-camara-2026.json')
    return json({schemaVersion:1,contestId:exam,reservedQuestionIds:[]});
   if(u.pathname==='/data/catalogo-materias-por-concurso.json')
    return json({contests:[{concursoId:exam,subjects:[]}]});
   const local=path.resolve(root,u.pathname.slice(1));
   if(!local.startsWith(root+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404});
   return route.fulfill({path:local});
  });
  await page.clock.install({time:new Date('2026-12-16T13:00Z')});
  await page.goto(base+'/questoes.html');
  const button=page.getByRole('button',{name:/^Antes de estudar ·/});
  await button.waitFor();
  assert.equal(await button.count(),1);
  assert.equal(await button.isEnabled(),false);
  assert.match(await button.innerText(),/seleção diária curada/);
  // Histórico de reteste (ontem/variantes pendentes) não habilita o bloco sem curadoria.
  assert.equal(await page.locator('#qs-play').isVisible(),false);
  await page.goto(base+'/questoes.html#concurso='+exam+'&antes=2026-12-16&questoes='+[repeat.id,...more.map(q=>q.id)].join(','));
  const curated=page.getByRole('button',{name:'Começar revisão Antes de estudar (50)'});
  await curated.waitFor();
  const overflow=[repeat.id,variant.id,...more.map(q=>q.id)].join(',');
  await page.goto(base+'/questoes.html#concurso='+exam+'&antes=2026-12-16&questoes='+overflow);
  await page.getByText('A bateria recomendada está indisponível no catálogo atual.',{exact:true}).waitFor();
  assert.equal(await curated.count(),0);
  await page.goto(base+'/questoes.html#concurso='+exam+'&antes=2026-12-16&questoes='+[repeat.id,...more.map(q=>q.id)].join(','));
  await curated.waitFor();
  await button.waitFor({state:'detached'});
  await curated.click();
  await page.locator('input[name=qs-answer][value=C]').check();
  await page.locator('#qs-answer-form button[type=submit]').click();
  await page.locator('#qs-pending').waitFor();
  assert.equal(await page.getByText('Gabarito sintético.').isVisible(),false);
  for(let i=1;i<50;i++){
   await page.locator('#qs-next').click();
   await page.locator('input[name=qs-answer][value=C]').check();
   await page.locator('#qs-answer-form button[type=submit]').click();
  }
  await page.locator('#qs-next').click();
  await page.locator('#qs-summary').waitFor();
  assert.match(await page.locator('#qs-result-context').innerText(),/revisão mista/);
  await page.goto(base+'/questoes.html#concurso='+exam+'&antes=2026-12-16&questoes='+[repeat.id,...more.map(q=>q.id)].join(','));
  await page.getByText('Esta revisão não está mais pendente.',{exact:true}).waitFor();
  assert.equal(await curated.count(),0);
  assert.equal(await button.count(),0);
  assert.ok(posted.some(body=>Array.isArray(body.attempts)&&body.attempts.some(a=>a.mode==='reteste')));
  assert.equal(completions,0);
  console.log('OK: ausência de fallback baseado em tentativas, limite de 50, curadoria autenticada, correção final e conclusão persistida.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
