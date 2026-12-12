/* Fluxo visual isolado com dados fictícios. Requer Playwright ou CHROME_TEST_PATH. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const origin='https://concurso-estudo.leoruas.workers.dev';
const day='2026-02-08';
const admin='direito-administrativo',finance='financas-publicas';
const stat={id:admin,subjectId:admin,total:10,correct:6,incorrect:3,blank:1,retests:0};
const practice={version:2,concursoId:'cgu-2026',summary:{valid:10,correct:6,incorrect:3,blank:1},
 sources:{chat:{total:0},site:{total:10}},articles:[],concepts:[],bySubject:[stat],
 weekly:{version:1,asOf:day,weeks:[{start:'2026-02-02',days:[{date:day,subjects:[stat]}]}]},
 cguSimulations:[
  {sessionId:'sim-fiction',date:day,total:136,P1:20,P2:22,P3:94,correct:120,incorrect:30,blank:20,objectiveMinimumMet:true},
  {sessionId:'sim-earlier',date:'2026-02-01',total:121,P1:21,P2:20,P3:80,correct:115,incorrect:36,blank:19,objectiveMinimumMet:true}
 ]};
const review={review:[
 {questionId:'qsim',part:'P2',subjectId:admin,subjectName:'Direito Administrativo',result:'incorrect',confidence:'secure',
  caseText:'Caso sintético.\n\nO segundo parágrafo traz o fato decisivo.',statement:'Questão fictícia de Direito Administrativo.',userAnswer:'C',correctAnswer:'E',
  explanation:'Explicação de Administrativo.',articleId:'art-test',section:'Convalidação'},
 {questionId:'qfinance',part:'P3',subjectId:finance,subjectName:'Finanças Públicas',result:'blank',
  statement:'Questão fictícia de Finanças.',userAnswer:null,correctAnswer:'C',explanation:'Explicação de Finanças.'}
]};
const attempts=[
 {id:'sim-error',sessionId:'sim-fiction',questionId:'qsim',concursoId:'cgu-2026',subjectId:admin,answer:'C',correctAnswer:'E',
  result:'incorrect',confidence:'secure',answeredAt:Date.parse(day+'T15:00:00Z')},
 {id:'train-error',sessionId:'train-fiction',questionId:'qtrain',concursoId:'cgu-2026',subjectId:admin,answer:'C',correctAnswer:'E',
  result:'incorrect',confidence:'secure',answeredAt:Date.parse(day+'T15:00:00Z')}
];
async function test(){
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try{
 for(const width of [1280,390]){
  const page=await browser.newPage({viewport:{width,height:820}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  let reviewCalls=0,importCalls=0;
  const database=new Map();
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!==origin)return route.abort();
   const json=data=>route.fulfill({json:data});
   if(u.pathname==='/v1/study/unified')return json(practice);
   if(u.pathname==='/v1/session')return json({authenticated:true});
   if(u.pathname==='/v1/study/simulation-review'){
    reviewCalls++;assert.deepEqual(route.request().postDataJSON(),{sessionId:'sim-fiction'});return json({notesAvailable:true,review:review.review.map(q=>({...q,note:database.get(q.questionId)??null}))});
   }
   if(u.pathname==='/v1/study/simulation-notes'){
    const body=route.request().postDataJSON();assert.equal(body.sessionId,'sim-fiction');
    if(body.action==='import')importCalls++;
    for(const n of body.notes)if(body.action!=='import'||!database.has(n.questionId))database.set(n.questionId,n.note);
    return json({notes:body.notes.map(({questionId})=>({questionId,note:database.get(questionId)}))});
   }
   if(u.pathname==='/v1/study/quiz')return json({version:1,attempts});
   if(u.pathname==='/manifest.json')return json([{articleId:'art-test',articleSlug:'teste'}]);
   if(u.pathname==='/data/questoes-publicas.json')return json({questions:[
    {id:'qsim',statement:'Erro de simulado fictício.',caseText:'Contexto fictício no filtro diário.'},{id:'qtrain',statement:'Erro de treino fictício.'}
   ]});
   if(u.pathname.startsWith('/data/'))return json({});
   const file=u.pathname.startsWith('/resultados')?'resultados.html':u.pathname.slice(1);
   const local=path.resolve(root,file);
   if(!local.startsWith(root+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404});
   return route.fulfill({path:local});
  });
  await page.clock.install({time:new Date(day+'T16:00:00Z')});
  await page.goto(origin+'/resultados-materias.html?concurso=cgu-2026&visao=simulados');
  await page.locator('#results-view-simulados').getByRole('heading',{name:'Simulados',exact:true}).waitFor();
  assert.match(await page.locator('.results-simulation-card').first().innerText(),/121 → 136/);
  assert.equal(reviewCalls,0);
  await page.evaluate(q=>{
   let hash=2166136261;
   for(const char of [q.part,q.subjectId,q.statement,q.correctAnswer].join('|'))hash=Math.imul(hash^char.codePointAt(0),16777619);
   localStorage.setItem('concursos:simulation-note:v1:sim-fiction:'+(hash>>>0).toString(36),'Uma justificativa da versão anterior.');
  },review.review[0]);

  await page.getByText('Revisar este simulado',{exact:true}).first().click();
  const matter=page.getByRole('button',{name:/Direito Administrativo ·|Direito Administrativo 1 erro/}).first();
  await matter.waitFor();
  assert.equal(reviewCalls,1);
  assert.equal(importCalls,1);
  assert.equal(database.get('qsim'),'Uma justificativa da versão anterior.');
  const first=page.locator('.results-simulation-question').first();
  await first.getByText('Questão 1 · Erro com segurança',{exact:true}).click();
  await first.getByText('Por que marquei isso?',{exact:true}).click();
  assert.equal(await first.getByRole('textbox').inputValue(),'Uma justificativa da versão anterior.');
  const context=first.locator('.results-simulation-case-text'),statement=first.locator('.results-simulation-statement');
  assert.equal(await context.innerText(),review.review[0].caseText);
  assert.equal(await statement.innerText(),review.review[0].statement);
  assert.ok((await context.boundingBox()).y<(await statement.boundingBox()).y);
  await first.getByRole('textbox').fill('Eu confundi a hipótese.');
  await first.getByRole('button',{name:'Salvar anotação'}).click();
  await first.getByText('Salva na sua conta.',{exact:true}).waitFor();
  assert.equal(database.get('qsim'),'Eu confundi a hipótese.');
  assert.equal(await first.getByText('Explicação de Administrativo.').isVisible(),false);
  await first.getByText('Ver gabarito e explicação',{exact:true}).click();
  assert.equal(await first.getByText('Explicação de Administrativo.').isVisible(),true);
  assert.match(await first.getByRole('link',{name:'Ir à teoria: Convalidação'}).getAttribute('href'),/secao=Convalida/);
  const rail=await page.locator('.results-simulation-subject-area').boundingBox();
  const questions=await page.locator('.results-simulation-questions').boundingBox();
  assert.ok(width>680?questions.x>rail.x+rail.width:questions.y>rail.y+rail.height);
  if(process.env.RESULTS_TEST_SCREENSHOTS)
   await page.screenshot({path:path.join(process.env.RESULTS_TEST_SCREENSHOTS,'simulado-'+width+'.png')});
  await page.getByRole('button',{name:/Finanças Públicas/}).click();
  assert.equal(await page.getByText('Questão 1 · Em branco',{exact:true}).isVisible(),true);
  await page.getByText('Questão 1 · Em branco',{exact:true}).click();
  assert.equal(await page.locator('.results-simulation-case-text').count(),0);
  assert.equal(await page.locator('.results-simulation-statement').innerText(),review.review[1].statement);
  assert.equal(await page.getByText('Questão 1 · Erro com segurança',{exact:true}).count(),0);
  await matter.click();
  await first.getByText('Questão 1 · Erro com segurança',{exact:true}).click();
  await first.getByText('Por que marquei isso?',{exact:true}).click();
  assert.equal(await first.getByRole('textbox').inputValue(),'Eu confundi a hipótese.');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  await page.getByRole('link',{name:'Matérias',exact:true}).click();
  await page.locator('.results-subject-chart').first().waitFor();
  assert.equal(await page.locator('#results-subject-period').inputValue(),'30');
  await page.selectOption('#results-subject-period','60');
  assert.match(await page.locator('#results-subjects').innerText(),/3 erros/);
  await page.selectOption('#results-subject-period','total');
  assert.match(await page.locator('#results-subjects').innerText(),/1 em branco/);
  assert.equal(await page.locator('#results-study-modes').isVisible(),false);
  await page.getByRole('link',{name:'Erros por dia',exact:true}).click();
  await page.getByText('Erro de treino fictício.',{exact:true}).waitFor();
  assert.equal(await page.getByText('Erro de simulado fictício.',{exact:true}).count(),0);
  await page.getByRole('button',{name:'Incluir simulados',exact:true}).click();
  await page.getByText('Erro de simulado fictício.',{exact:true}).waitFor();
  await page.getByText('Contexto fictício no filtro diário.',{exact:true}).waitFor();
  assert.deepEqual(errors,[]);
  await page.close();
  const other=await browser.newPage({viewport:{width,height:820}});
  const camaraReview={questionId:'synthetic-camara',part:'P2',subjectId:'comunicacao',subjectName:'Comunicação Social',
   statement:'Afirmação de demonstração.',caseText:'Caso completo de demonstração.',result:'correct',
   confidence:'insecure',userAnswer:'C',correctAnswer:'C',explanation:'Comentário fictício da Câmara.'};
  const sample={sessionId:'synthetic-camara-session',date:day,kind:'camara-divulgacao',items:180,
   P1:55,P2:41,total:96,correct:138,incorrect:42,blank:0,objectiveMinimumMet:true};
  let note='',requests=0;
  await other.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!==origin)return route.abort();
   if(u.pathname==='/v1/study/unified'){
    assert.equal(u.searchParams.get('concurso'),'camara-2026');
    return route.fulfill({json:{...practice,concursoId:'camara-2026',cguSimulations:[],siteSimulations:[sample]}});
   }
   if(u.pathname==='/v1/session')return route.fulfill({json:{authenticated:true}});
   if(u.pathname==='/v1/study/simulation-review'){
    requests++;
    assert.deepEqual(route.request().postDataJSON(),{sessionId:sample.sessionId,concursoId:'camara-2026'});
    return route.fulfill({json:{notesAvailable:true,review:[{...camaraReview,note}]}});
   }
   if(u.pathname==='/v1/study/simulation-notes'){
    const input=route.request().postDataJSON();
    assert.equal(input.concursoId,'camara-2026');assert.equal(input.sessionId,sample.sessionId);
    note=input.notes[0].note;
    return route.fulfill({json:{notes:input.notes}});
   }
   if(u.pathname==='/v1/study/quiz')return route.fulfill({json:{version:1,attempts:[]}});
   if(u.pathname==='/manifest.json')return route.fulfill({json:[]});
   if(u.pathname.startsWith('/data/'))return route.fulfill({json:{}});
   const file=u.pathname.startsWith('/resultados')?'resultados.html':u.pathname.slice(1);
   const local=path.resolve(root,file);
   if(!local.startsWith(root+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404});
   return route.fulfill({path:local});
  });
  const reviewUrl=origin+'/resultados-materias.html?concurso=camara-2026&visao=simulados&simulado='+sample.sessionId;
  await other.goto(reviewUrl);
  const uncertain=other.getByText('Questão 1 · Acerto com dúvida',{exact:true});
  await uncertain.waitFor();
  assert.equal(await other.getByText('96/180 pontos líquidos',{exact:true}).isVisible(),true);
  assert.equal(requests,1,'o link de resumo abre apenas a revisão pedida');
  await uncertain.click();
  assert.equal(await other.getByText('Caso completo de demonstração.',{exact:true}).isVisible(),true);
  assert.equal(await other.getByText('Comentário fictício da Câmara.',{exact:true}).isVisible(),false);
  await other.getByText('Por que marquei isso?',{exact:true}).click();
  await other.getByRole('textbox').fill('Dúvida sintética sobre o raciocínio.');
  await other.getByRole('button',{name:'Salvar anotação'}).click();
  await other.getByText('Salva na sua conta.',{exact:true}).waitFor();
  assert.equal(note,'Dúvida sintética sobre o raciocínio.');
  await other.reload();
  await uncertain.click();
  await other.getByText('Por que marquei isso?',{exact:true}).click();
  assert.equal(await other.getByRole('textbox').inputValue(),note);
  assert.equal(await other.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  await other.close();
 }
 }finally{await browser.close();}
 console.log('OK: desktop e celular; simulado por matéria, gabarito sob demanda, migração da justificativa, nota sincronizada, gráfico e filtro de treino.');
}
test().catch(error=>{console.error(error);process.exitCode=1;});
