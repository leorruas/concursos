/* Navegador real, com respostas e justificativas fictícias de dois dias. */
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const {chromium}=require('playwright'), root=path.resolve(__dirname,'..');
const origin='https://concurso-estudo.leoruas.workers.dev', exam='camara-2026';
const day='2026-04-08', prior='2026-04-07', com='comunicacao', pol='estado-democracia';
const at=(id,date,subjectId,hasJustification,options={})=>({id,questionId:'q-'+id,sessionId:'fixture',concursoId:exam,
 subjectId,hasJustification,mode:'aprendizagem',answer:'C',correctAnswer:'E',result:'incorrect',confidence:'secure',
 answeredAt:Date.parse(date+'T15:00:00Z'),...options});
const entries=[
 at('hoje-pendente',day,com,false),at('hoje-salva',day,com,true),
 at('hoje-acerto',day,pol,false,{correctAnswer:'C',result:'correct',confidence:'insecure'}),
 at('ontem-pendente',prior,com,false),at('simulado',day,com,null,{mode:'simulado'}),
 at('real-com-pdf',day,com,false,{mode:'simulado',classificationSource:'assessment-pool:camara-divulgacao-real'}),
];
const manifest=[{articleId:'art-test',articleSlug:'teste'}];
const mock={version:2,concursoId:exam,summary:{valid:6,correct:1,incorrect:5,blank:0},sources:{chat:{total:1},site:{total:5}},
 bySubject:[{id:com,subjectId:com,total:5,incorrect:5,correct:0,blank:0},{id:pol,subjectId:pol,total:1,incorrect:0,correct:1,blank:0}],
 articles:[{articleId:'art-test',subjectId:com,mistakes:[{id:'chat-fixture',date:day,subjectId:com,statement:'Questão antiga do chat',userAnswer:'C',correctAnswer:'E'}]}],concepts:[]};
const qs=entries.map(a=>({id:a.questionId,subjectId:a.subjectId,statement:'Questão sintética: '+a.id,explanation:'Explicação de teste.',articleId:'art-test'}));
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
try{
 for(const width of [1280,390]){
  const page=await browser.newPage({viewport:{width,height:850}});
  page.setDefaultTimeout(12000);
  const errors=[],calls=[];
  const notes=new Map([['hoje-salva',{note:'Já anotada',revision:1}]]);
  let statusAvailable=true,failSaveFor='',catalogReads=0;
  const officialPage='https://cdn.cebraspe.org.br/fixture/prova.pdf#page=7';
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!==origin)return route.abort();
   const json=data=>route.fulfill({json:data});
   if(u.pathname==='/v1/session')return json({authenticated:true});
   if(u.pathname==='/v1/study/unified')return json(mock);
   if(u.pathname==='/v1/study/quiz'){
    assert.equal(u.searchParams.get('reviewStatus'),'1');
    return json({version:1,...(statusAvailable?{reviewStatusAvailable:true}:{}),attempts:entries.map(row=>{
     const {hasJustification,...other}=row;
     return statusAvailable?{...other,hasJustification:hasJustification===null?null:Boolean(notes.get(row.id)?.note)}:other;
    })});
   }
   if(u.pathname==='/v1/study/camara-official'){
    catalogReads++;
    return json({concursoId:exam,questions:[{id:'q-hoje-pendente',format:'CE',officialSource:{presentation:'source-pdf',numero:18,url:officialPage,gabarito:'https://cdn.cebraspe.org.br/fixture/key.pdf'}},{id:'q-hoje-acerto',format:'CE',officialSource:{presentation:'source-pdf',numero:2,url:'https://maliciosa.example/prova.pdf#page=5'}}]});
   }
   if(u.pathname==='/v1/study/quiz-review-note'){
    const b=route.request().postDataJSON();calls.push(b.action+':'+b.attemptId);
    const cur=notes.get(b.attemptId)||{note:'',revision:0};
    if(b.action==='read')return json(b.attemptId==='real-com-pdf'?{...cur,officialSource:{url:officialPage,numero:45,presentation:'source-pdf'}}:cur);
    if(b.attemptId===failSaveFor)return route.fulfill({status:503});
    assert.equal(b.revision,cur.revision);const next={note:b.note.trim(),revision:cur.revision+1};
    notes.set(b.attemptId,next);return json(next);
   }
   if(u.pathname==='/manifest.json')return json(manifest);
   if(u.pathname==='/data/questoes-publicas.json')return json({questions:qs});
   if(u.pathname==='/data/catalogo-materias-por-concurso.json')return route.fulfill({path:path.join(root,'data/catalogo-materias-por-concurso.json')});
   if(u.pathname.startsWith('/data/'))return json({});
   const local=path.resolve(root,u.pathname.startsWith('/resultados')?'resultados.html':u.pathname.slice(1));
   if(!local.startsWith(root+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404});
   return route.fulfill({path:local});
  });
  await page.clock.install({time:new Date(day+'T16:00:00Z')});
  await page.goto(origin+'/resultados-historico.html?concurso='+exam+'&visao=erros');
  const area=page.locator('#results-errors'), filter=page.getByRole('button',{name:'Sem justificativa',exact:true});
  const row=(name)=>area.locator('.results-daily-card').filter({hasText:'Questão sintética: '+name});
  const status=area.locator('#results-justification-count');
  await area.getByText('3 justificativas pendentes',{exact:true}).waitFor();
  assert.deepEqual(calls,[],'não abre notas para descobrir o estado');
  assert.equal(catalogReads,0,'não carrega o acervo antes de abrir uma justificativa');
  assert.equal(await row('hoje-salva').count(),1);
  const group=area.locator('.results-daily-group').first();
  const mobile=width<960;
  const layout=await group.evaluate((section)=>{
   const heading=section.querySelector('.results-daily-rail'),list=section.querySelector('.results-daily-items');
   const h=heading.getBoundingClientRect(),l=list.getBoundingClientRect();
   return {position:getComputedStyle(heading).position,title:heading.textContent,right:h.left>=l.right,above:h.bottom<=l.top};
  });
  assert.match(layout.title,/Hoje · 08\/04\/2026/);
  assert.equal(layout.position,mobile?'static':'sticky');
  assert.equal(mobile?layout.above:layout.right,true,'a data fica acima no celular e à direita no desktop');
  if(!mobile){
   await page.setViewportSize({width,height:450});
   const scroll=await group.evaluate((section)=>{
    const heading=section.querySelector('.results-daily-rail');
    const start=section.getBoundingClientRect().top+scrollY;
    const read=()=>({top:heading.getBoundingClientRect().top,bottom:heading.getBoundingClientRect().bottom,
     sectionBottom:section.getBoundingClientRect().bottom});
    window.scrollTo({top:start+80,behavior:'instant'});
    const during=read();
    window.scrollTo({top:start+180,behavior:'instant'});
    const later=read();
    window.scrollTo({top:0,behavior:'instant'});
    return {during,later};
   });
   assert.ok(Math.abs(scroll.during.top-24)<2 && Math.abs(scroll.later.top-24)<2,'data acompanha a rolagem');
   assert.ok(scroll.later.bottom<=scroll.later.sectionBottom,'a data pertence ao próprio grupo');
   await page.setViewportSize({width,height:850});
  }
  await filter.click();
  assert.equal(await filter.getAttribute('aria-pressed'),'true');
  assert.equal(await row('hoje-salva').count(),0);
  assert.equal(await area.getByText('Questão antiga do chat').count(),0);
  assert.equal(await row('simulado').count(),0);
  await page.selectOption('#results-daily-date',prior);
  assert.equal(await status.textContent(),'1 justificativa pendente');
  assert.equal(await row('ontem-pendente').count(),1);
  await page.selectOption('#results-daily-date',day);
  await page.selectOption('#results-subject-filter',com);
  assert.equal(await row('hoje-acerto').count(),0);
  assert.equal(await status.textContent(),'1 justificativa pendente');
  await row('hoje-pendente').getByText('Justificar resposta (opcional)').click();
  const paper=row('hoje-pendente').getByRole('link',{name:'Abrir caderno no item 18 (PDF)'});
  await paper.waitFor();
  assert.equal(await paper.getAttribute('href'),officialPage);
  assert.equal(await paper.getAttribute('target'),'_blank');
  assert.equal(await paper.getAttribute('rel'),'noopener noreferrer');
  assert.equal(await row('hoje-pendente').locator('form a[href*=key]').count(),0);
  await row('hoje-pendente').getByRole('textbox').fill('Raciocínio fictício teste');
  await row('hoje-pendente').getByRole('button',{name:'Salvar justificativa'}).click();
  await area.getByText('0 justificativas pendentes',{exact:true}).waitFor();
  assert.equal(await row('hoje-pendente').count(),0);
  assert.equal(await filter.evaluate(el=>el===document.activeElement),true);
  assert.match(await area.innerText(),/saiu da lista de pendências/);
  assert.deepEqual(calls,['read:hoje-pendente','save:hoje-pendente']);
  await filter.click();
  await row('hoje-pendente').getByText('Justificativa salva',{exact:true}).waitFor();
  await row('hoje-pendente').getByText('Justificar resposta (opcional)').click();
  await row('hoje-pendente').getByRole('textbox').fill('');
  await row('hoje-pendente').getByRole('button',{name:'Salvar justificativa'}).click();
  await area.getByText('1 justificativa pendente',{exact:true}).waitFor();
  await filter.click();
  await row('hoje-pendente').waitFor();
  await filter.click();
  await page.selectOption('#results-subject-filter','');
  const chooseDate=day=>page.selectOption('#results-daily-date',day);
  const openRow=async name=>{
   const field=row(name).getByRole('textbox');
   if(!await field.isVisible())await row(name).getByText('Justificar resposta (opcional)').click();
   return field;
  };
  await chooseDate(prior);
  await (await openRow('ontem-pendente')).fill('Rascunho de outro dia');
  await chooseDate(day);
  const rail=area.locator('.results-daily-rail').first();
  const saveAll=rail.getByRole('button',{name:/Salvar todas as justificativas/});
  assert.equal(await saveAll.isDisabled(),true);
  await (await openRow('hoje-pendente')).fill('Primeiro rascunho');
  await (await openRow('hoje-acerto')).fill('Rascunho que vai falhar uma vez');
  assert.equal(catalogReads,1,'reutiliza o índice no mesmo carregamento');
  assert.equal(await row('hoje-acerto').locator('form a').count(),0,'host fora das fontes oficiais não vira link');
  await rail.getByText('2 edições não salvas').waitFor();
  failSaveFor='hoje-acerto';
  const offset=calls.length;
  await saveAll.click();
  await rail.getByText('1 alteração salva. 1 rascunho mantido.',{exact:true}).waitFor();
  assert.deepEqual(calls.slice(offset),['save:hoje-pendente','save:hoje-acerto']);
  assert.equal(notes.get('hoje-pendente').note,'Primeiro rascunho');
  assert.equal(notes.has('ontem-pendente'),false,'nunca salva o rascunho de outro dia');
  assert.equal(await row('hoje-acerto').getByRole('textbox').inputValue(),'Rascunho que vai falhar uma vez');
  failSaveFor='';
  await saveAll.click();
  await rail.getByText('1 alteração salva.',{exact:true}).waitFor();
  assert.deepEqual(calls.slice(offset),['save:hoje-pendente','save:hoje-acerto','save:hoje-acerto']);
  assert.equal(notes.get('hoje-acerto').note,'Rascunho que vai falhar uma vez');
  assert.equal(await saveAll.isDisabled(),true);
  await chooseDate(prior);
  assert.equal(await row('ontem-pendente').getByRole('textbox').inputValue(),'Rascunho de outro dia');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  if(process.env.RESULTS_TEST_SCREENSHOTS)await page.screenshot({path:path.join(process.env.RESULTS_TEST_SCREENSHOTS,'justificativas-'+width+'.png')});
  await filter.click();
  await chooseDate(day);
  await area.getByRole('button',{name:'Incluir simulados'}).click();
  const real=row('real-com-pdf');
  await real.getByText('Justificar resposta (opcional)').click();
  const previousPdf=real.getByRole('link',{name:'Abrir caderno no item 45 (PDF)'});
  await previousPdf.waitFor();
  assert.equal(await previousPdf.getAttribute('href'),officialPage);
  assert.equal(await row('simulado').getByText('Justificar resposta (opcional)').count(),0,'não altera a revisão de simulados comuns');
  statusAvailable=false;
  await page.reload();
  await area.getByText('Não foi possível consultar as pendências.',{exact:true}).waitFor();
  assert.equal(await filter.isDisabled(),true);
  await row('hoje-pendente').waitFor();
  assert.deepEqual(errors,[]);
  console.log('OK: '+width+' px, filtro, data, matéria, salvar/remover, foco, privacidade e API anterior.');
  await page.close();
 }
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
