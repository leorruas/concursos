/* Cenário visual sintético: sem respostas ou histórico real do estudante. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const baseUrl=process.env.QUIZ_TEST_BASE_URL||'http://127.0.0.1:8765';
const {questions,editalUnits}=JSON.parse(fs.readFileSync(path.join(__dirname,'../_site/data/questoes-publicas.json'),'utf8'));
const manifest=new Map(JSON.parse(fs.readFileSync(path.join(__dirname,'../_site/manifest.json'),'utf8'))
 .map(article=>[article.articleId,article]));
const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../_site/data/catalogo-materias-por-concurso.json'),'utf8'));
const reservedQuestionIds=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'../_site/data/avaliacao-reservada-camara-2026.json'),'utf8')).reservedQuestionIds);
const chapters=(exam,subject)=>catalog.contests.find(c=>c.concursoId===exam)?.subjects.find(x=>x.subjectId===subject)?.articleIds||[];
const evidence=path.join(__dirname,'../quiz-visual-evidence');
fs.mkdirSync(evidence,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try{
  for(const preset of [{name:'desktop',width:1280,height:780},{name:'mobile',width:390,height:844}]){
   const context=await browser.newContext({viewport:{width:preset.width,height:preset.height}});
   // A home usa a cor do texto para titulos editoriais, mesmo em links visitados.
   const home=await context.newPage();
   await home.goto(baseUrl+'/index.html',{waitUntil:'domcontentloaded',timeout:45000});
   await home.locator('.disciplina-card').first().waitFor({state:'visible',timeout:25000});
   // A transicao de cor dos cards nao deve interferir na assercao semantica.
   await home.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important}'});
   for(const theme of ['dark','light']){
    await home.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);
    const colors=await home.evaluate(()=>{
     const text=getComputedStyle(document.documentElement).getPropertyValue('--text').trim();
     const links=[...document.querySelectorAll('.home-flashcards-entry,.disciplina-card')];
     return {text,colors:links.map(link=>({
      link:getComputedStyle(link).color,
      heading:getComputedStyle(link.querySelector('strong')).color
     }))};
    });
    assert.ok(colors.colors.length>=5,'home deve ter ferramentas e materias');
    const expected=await home.evaluate(()=>{
     const probe=document.createElement('span');
     probe.style.color='var(--text)';
     document.body.append(probe);
     const color=getComputedStyle(probe).color;
     probe.remove();
     return color;
    });
    for(const sample of colors.colors){
     assert.equal(sample.link,expected,'link editorial acompanha cor do texto em '+theme);
     assert.equal(sample.heading,expected,'titulo editorial acompanha cor do texto em '+theme);
    }
    await home.screenshot({path:path.join(evidence,preset.name+'-home-'+theme+'-links.png'),fullPage:true});
   }
   await home.locator('.disciplina-card').first().click();
   await home.locator('.disciplina-acao').first().waitFor({state:'visible',timeout:15000});
   await home.mouse.move(0,0);
   await home.evaluate(()=>document.activeElement?.blur());
   for(const theme of ['dark','light']){
    await home.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);
    const expected=await home.evaluate(()=>{
     const probe=document.createElement('span');probe.style.color='var(--text)';
     document.body.append(probe);const value=getComputedStyle(probe).color;probe.remove();return value;
    });
    const rows=await home.locator('.disciplina-acao').evaluateAll(items=>items.map(a=>({
     link:getComputedStyle(a).color,
     title:getComputedStyle(a.querySelector('strong')).color,
     index:getComputedStyle(a.querySelector('.disciplina-acao-numero')).color
    })));
    assert.ok(rows.length>3,'índice de matéria precisa ter artigos');
    for(const item of rows){
     assert.equal(item.link,expected,'link de artigo deve acompanhar tema '+theme);
     assert.equal(item.title,expected,'título de artigo deve acompanhar tema '+theme);
     assert.equal(item.index,expected,'número do artigo deve acompanhar tema '+theme);
    }
    await home.screenshot({path:path.join(evidence,preset.name+'-indice-'+theme+'-links.png'),fullPage:true});
   }
   await home.close();
   const page=await context.newPage();
   const errors=[];
   page.on('pageerror',err=>errors.push(err.message));
   await page.goto(baseUrl+'/questoes.html',{waitUntil:'networkidle',timeout:45000});
   await page.locator('#qs-config').waitFor({state:'attached',timeout:10000});
   await page.locator('#qs-config').evaluate(el=>el.hidden=false);
   await page.locator('#qs-config').waitFor({state:'visible',timeout:10000});
   assert.equal(await page.locator('.qs-archive').count(),0,'arquivo da Dataprev não aparece na interface de questões');
   assert.equal(await page.locator('#qs-concurso option[value="dataprev-2026"]').count(),0,'Dataprev não aparece entre os concursos disponíveis na interface de questões');
   assert.equal(await page.locator('#qs-login').isVisible(),true,'atalho de login aparece sem rolar a página');
   assert.equal(await page.locator('#qs-login').evaluate(el=>el.closest('.study-topbar__links')!==null),true,'login fica no topo, fora dos paineis de estudo');
   const publicLoginUrl=new URL(await page.locator('#qs-login').getAttribute('href'));
   assert.equal(publicLoginUrl.origin,'https://concurso-estudo.leoruas.workers.dev','a biblioteca pública encaminha ao ambiente autenticado');
   assert.equal(publicLoginUrl.searchParams.get('return'),'/questoes.html','o login retorna a uma rota autorizada pelo Worker');
   assert.equal(await page.locator('#qs-start').isEnabled(),true,'questões precisam carregar');
   await page.screenshot({path:path.join(evidence,preset.name+'-setup.png'),fullPage:true});
   assert.ok(await page.locator('#qs-concurso option[value="cgu-2026"]').count());
   assert.equal(await page.locator('#qs-concurso option[value="dataprev-2026"]').count(),0);
   await page.selectOption('#qs-concurso','cgu-2026');
   await page.locator('#qs-custom input').first().waitFor({state:'attached',timeout:10000});
   await page.evaluate(()=>{
    document.querySelector('input[name="qs-scope"][value="custom"]').checked=true;
    document.querySelector('#qs-custom-wrap').hidden=false;
    document.querySelector('#qs-custom input').checked=true;
    document.querySelector('#qs-custom').dispatchEvent(new Event('change',{bubbles:true}));
   });
   const subjects=['auditoria-governamental','orcamento-publico','politicas-publicas'];
   for(const subject of subjects)await page.locator('#qs-custom input[value="'+subject+'"]').check();
   const available=questions.filter(q=>q.concursoId==='cgu-2026'&&subjects.includes(q.subjectId)).length;
   assert.ok(available<100,'o cenário de teste precisa pedir mais itens do que o banco oferece');
   await page.locator('#qs-count').fill('100');
   const shortage=page.waitForEvent('dialog').then(async dialog=>{
    assert.match(dialog.message(),new RegExp('Há '+available+' questões'));
    await dialog.accept();
   });
   await Promise.all([shortage,page.locator('#qs-start').click()]);
   await page.locator('#qs-play').waitFor({state:'visible'});
   await page.evaluate(()=>{
    const sessions=JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1')||'[]');
    localStorage.setItem('concursos-quiz-sessoes-v1',JSON.stringify(sessions.slice(0,-1)));
    localStorage.removeItem('concursos-quiz-ativa-v1');
    document.querySelector('#qs-config').hidden=false;
    document.querySelector('input[name="qs-scope"][value="mixed"]').checked=true;
    document.querySelector('#qs-custom-wrap').hidden=true;
    document.querySelector('#qs-custom input').checked=false;
    document.querySelector('#qs-count').value='3';
    document.querySelector('#qs-start').disabled=false;
   });
   await page.locator('#qs-start').click();
   await page.locator('#qs-play').waitFor({state:'visible'});
   await page.evaluate(({subjects,reservedIds,questionRows})=>{
    const stored=JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1'));
    const session=stored.at(-1);
    const pool=questionRows.filter(q=>q.concursoId==='cgu-2026'&&subjects.includes(q.subjectId)&&!reservedIds.includes(q.id));
    session.ids=subjects.map(subject=>pool.find(q=>q.subjectId===subject)?.id).filter(Boolean);
    localStorage.setItem('concursos-quiz-sessoes-v1',JSON.stringify(stored));
   },{subjects,questionRows:questions.map(({id,concursoId,subjectId})=>({id,concursoId,subjectId})),
    reservedIds:JSON.parse(fs.readFileSync(path.join(__dirname,'../_site/data/avaliacao-reservada-camara-2026.json'),'utf8')).reservedQuestionIds});
   const mixed=await page.evaluate(()=>JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1')).at(-1));
   assert.equal(mixed.concursoId,'cgu-2026');
   assert.equal(mixed.scope,'mixed');
   assert.deepEqual(mixed.ids.map(id=>questions.find(q=>q.id===id)?.subjectId).sort(),subjects.sort());
   for(const id of mixed.ids){
    const q=questions.find(item=>item.id===id);
    await page.locator('input[name="qs-answer"][value="'+q.correctAnswer+'"]').check();
    await page.locator('#qs-submit').click();
    await page.locator('#qs-next').click();
   }
   await page.locator('#qs-summary').waitFor({state:'visible'});
   const completed=await page.evaluate(()=>JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1')).at(-1));
   assert.ok(completed.finishedAt);
   assert.equal(completed.answers.length,mixed.ids.length);
   await page.evaluate(()=>{
    localStorage.removeItem('concursos-quiz-sessoes-v1');
    localStorage.removeItem('concursos-quiz-ativa-v1');
    document.querySelector('#qs-config').hidden=true;
    document.querySelector('#qs-restart').click();
   });
   await page.locator('#qs-config').waitFor({state:'visible'});
   await page.waitForFunction(()=>document.querySelectorAll('#qs-materia option').length>0);
   await page.selectOption('#qs-concurso','camara-2026');
   await page.waitForFunction(()=>[...document.querySelectorAll('#qs-materia option')].some(o=>o.value==='direito-constitucional'));
   await page.locator('#qs-materia-wrap').evaluate(el=>el.hidden=false);
   await page.locator('input[name="qs-scope"][value="single"]').check();
   await page.selectOption('#qs-materia','direito-constitucional');
   await page.locator('#qs-unidade-wrap').evaluate(el=>el.hidden=false);
   await page.locator('#qs-unidade-wrap').waitFor({state:'visible'});
   // O capítulo 10 de Administrativo é a 10ª entrada do catálogo,
   // mesmo quando o arquivo foi originalmente nomeado '16 - ...'.
   await page.selectOption('#qs-materia','direito-administrativo');
   const adminIds=chapters('camara-2026','direito-administrativo');
   assert.equal(adminIds.length,27);
   assert.equal(adminIds[9],'art-10a91f6bf9b53f1a');
   assert.equal(await page.locator('#qs-capitulo').getAttribute('max'),'27');
   await page.locator('#qs-capitulo').evaluate(el=>{el.value='10';el.dispatchEvent(new Event('input',{bubbles:true}));});
   const administrativeQuestions=questions.filter(q=>q.concursoId==='camara-2026'&&q.subjectId==='direito-administrativo');
   const reservedIds=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'../_site/data/avaliacao-reservada-camara-2026.json'),'utf8')).reservedQuestionIds);
   const adminEligible=administrativeQuestions.filter(q=>adminIds.slice(0,10).includes(q.articleId)&&!reservedIds.has(q.id));
   await page.locator('#qs-availability').evaluate(el=>el.hidden=false);
   await page.locator('#qs-capitulo-description').evaluate(el=>el.hidden=false);
   assert.match(await page.locator('#qs-capitulo-description').innerText(),/Classificações e espécies de atos administrativos/i);
   // O filtro de Constitucional deve seguir sua própria ordem, não o número dos arquivos.
   await page.selectOption('#qs-materia','direito-constitucional');
   const subjectQuestions=questions.filter(q=>q.concursoId==='camara-2026'&&q.subjectId==='direito-constitucional');
   const chapterIds=chapters('camara-2026','direito-constitucional');
   assert.ok(chapterIds.length>2);
   assert.equal(await page.locator('#qs-capitulo-label').innerText(),'Estudar até o capítulo');
   assert.equal(await page.locator('#qs-unidade').isVisible(),false,'dropdown antigo deve permanecer oculto');
   assert.equal(Number(await page.locator('#qs-capitulo').getAttribute('max')),chapterIds.length);
   const cutoff=chapterIds.findIndex((id,index)=>subjectQuestions.filter(q=>chapterIds.slice(0,index+1).includes(q.articleId)).length>=2)+1;
   assert.ok(cutoff>0&&cutoff<chapterIds.length,'é preciso ter ao menos duas questões antes do último capítulo');
   await page.locator('#qs-capitulo').evaluate((el,n)=>{el.value=String(n);el.dispatchEvent(new Event('input',{bubbles:true}));},cutoff);
   const reservedIdsForChapterTest=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'../_site/data/avaliacao-reservada-camara-2026.json'),'utf8')).reservedQuestionIds);
   const expected=subjectQuestions.filter(q=>chapterIds.slice(0,cutoff).includes(q.articleId)&&!reservedIdsForChapterTest.has(q.id)).length;
   await page.locator('#qs-availability').evaluate(el=>el.hidden=false);
   assert.equal(await page.locator('#qs-capitulo-value').innerText(),String(cutoff));
   await page.locator('#qs-capitulo-next').click();
   assert.equal(Number(await page.locator('#qs-capitulo').inputValue()),cutoff+1,'incrementar um capítulo');
   await page.locator('#qs-capitulo-prev').click();
   assert.equal(Number(await page.locator('#qs-capitulo').inputValue()),cutoff,'decrementar um capítulo');
   await page.selectOption('#qs-materia','portugues');
   assert.equal(await page.locator('#qs-capitulo').inputValue(),await page.locator('#qs-capitulo').getAttribute('max'),'trocar matéria reinicia o limite');
   await page.selectOption('#qs-materia','direito-constitucional');
   await page.locator('#qs-capitulo').evaluate((el,n)=>{el.value=String(n);el.dispatchEvent(new Event('input',{bubbles:true}));},cutoff);
   await page.locator('#qs-count').fill('2');
   await page.locator('#qs-start').click();
   assert.equal(await page.locator('#qs-finish').count(),1,'botão de encerramento na barra superior');
   const stop=await page.locator('#qs-finish').boundingBox();
   const submit=await page.locator('#qs-submit').boundingBox();
   assert.ok(stop&&submit&&submit.y-stop.y>120,'encerrar separado da ação principal de responder');
   assert.equal(await page.locator('#qs-finish').isVisible(),true);
   const metadataAlignment=await page.evaluate(()=>{
    const legend=document.querySelector('#qs-answer-metadata legend').getBoundingClientRect();
    const insecure=document.querySelector('.qs-uncertain').getBoundingClientRect();
    const consulted=document.querySelector('.qs-context-toggle').getBoundingClientRect();
    const area=document.querySelector('#qs-answer-metadata').getBoundingClientRect();
    return {legend:{bottom:legend.bottom},insecure:{x:insecure.x,right:insecure.right,y:insecure.y},consulted:{x:consulted.x},area:{x:area.x,right:area.right}};
   });
   assert.ok(Math.abs(metadataAlignment.insecure.x-metadataAlignment.consulted.x)<10,
    'campo Não estou seguro alinhado com os demais controles');
   assert.ok(metadataAlignment.insecure.x>=metadataAlignment.area.x-2 &&
    metadataAlignment.insecure.right<=metadataAlignment.area.right+2,
    'campo de confiança permanece dentro da área de contexto');
   assert.ok(metadataAlignment.insecure.y>=metadataAlignment.legend.bottom-2,
    'campo de confiança fica abaixo do título Sobre sua resposta');

   for(let i=0;i<2;i++){
    const statement=(await page.locator('#qs-statement').innerText()).trim();
    const q=questions.find(x=>x.statement===statement);
    assert.ok(q,'enunciado deve existir no banco publicado');
    assert.ok(chapterIds.slice(0,cutoff).includes(q.articleId),'questão deve respeitar a ordem dos capítulos do catálogo');
   await page.locator('input[name="qs-mode"][value="aprendizagem"]').check();
    await page.locator('input[name="qs-answer"][value="'+(q.correctAnswer==='C'?'E':'C')+'"]').check();
    if(i===0){
     await page.locator('#qs-insecure').check();
     await page.locator('#qs-consulted').check();
     await page.locator('#qs-feedback-before').check();
    }
    await page.locator('#qs-submit').click();
    await page.locator('#qs-feedback').waitFor({state:'visible'});
    assert.equal(await page.locator('#qs-answer-form').isVisible(),true,'alternativa escolhida permanece visível na correção');
    assert.equal(await page.locator('input[name="qs-answer"]:checked').count(),1,'resposta selecionada permanece marcada');
    assert.equal(await page.locator('#qs-answer-metadata').isVisible(),false,'condições da tentativa recolhidas após responder');
    assert.equal(await page.locator('#qs-submit-row').isVisible(),false,'botão de registro recolhido após responder');
    if(i===0){
     const attempt=await page.evaluate(()=>JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1')||'[]').at(-1)?.answers[0]);
     assert.equal(attempt?.confidence,'insecure','confiança persistida');
     assert.equal(attempt?.consulted,true,'consulta persistida');
     assert.equal(attempt?.feedbackBefore,true,'correção prévia persistida');
    }
    assert.equal(await page.locator('#qs-after').isVisible(),true,'correção no contexto da questão');
    const statementBox=await page.locator('#qs-statement').boundingBox();
    const correction=await page.locator('#qs-feedback').boundingBox();
    assert.ok(correction.y>=statementBox.y+statementBox.height,'gabarito imediatamente após enunciado');

    await page.locator('#qs-next').click();
    if(i===0){
     const top=await page.locator('#qs-reading-start').evaluate(el=>el.getBoundingClientRect().top);
     assert.ok(top>=0&&top<96,'próxima questão deve começar próxima ao topo, abaixo da navegação: '+top);
     assert.equal(await page.evaluate(()=>document.activeElement?.id),'qs-reading-start','foco acompanha a nova questão');
     assert.equal(await page.locator('#qs-answer-metadata').isVisible(),true,'contexto volta a aparecer na nova questão');
    }
   }
   await page.locator('#qs-summary').waitFor({state:'visible',timeout:10000});
   assert.equal(await page.locator('#qs-result-percent').innerText(),'0%');
   assert.ok(await page.locator('#qs-priorities .qs-recommendation').count()>0,'artigos devem ser recomendados');
   const a=await page.locator('#qs-priorities a').first().getAttribute('href');
   assert.ok(a.includes('#/artigo/')&&a.includes('secao='),'link deve apontar a uma seção do artigo');
   const horizontal=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
   assert.equal(horizontal,false,'sem overflow horizontal na largura '+preset.width);
   assert.deepEqual(errors,[],'sem erros JavaScript na interface');
   await page.screenshot({path:path.join(evidence,preset.name+'-result.png'),fullPage:true});
   // História sintética de chat + site para validar o painel unificado, sem dados privados.
   const meta=questions.find(q=>q.concursoId==='camara-2026'&&q.articleId&&q.section&&q.estimatedDifficulty);
   assert.ok(meta,'necessário um artigo com trecho e dificuldade');
   const proposed=questions.find(q=>q.subjectId==='direito-constitucional'&&!reservedQuestionIds.has(q.id));
   const fake={
    version:2,concursoId:'camara-2026',cut:'2026-11-14',
    summary:{valid:3,correct:2,incorrect:1,blank:0,accuracy:66.7},
    sources:{chat:{total:1},site:{total:2},siteDuplicatesSkipped:0,unmatchedCatalog:0},
    competitiveSimulations:[{date:'2026-11-14',P1:18,P2:36,total:54,objectiveMinimumMet:true}],
    independentAssessments:{sessions:[{sessionId:'sintetica',date:'2026-11-17',total:100,correct:50,incorrect:10,
     blank:40,accuracy:83.3,net:40,netPercent:40,secureErrors:0,insecureCorrect:0,bySubject:[]}],
     milestones:[{date:'2026-11-18',targetAccuracy:77},{date:'2026-11-20',targetAccuracy:83}],targetNet:171,targetTotal:180},
    adaptive:{version:1,secureErrors:1,insecureCorrect:1,byMode:{
     aprendizagem:{correct:1,incorrect:1,blank:0},revisao:{correct:1,incorrect:0,blank:0},
     simulado:{correct:0,incorrect:0,blank:1}},
     recommendations:[...Array.from({length:4}, (_,index)=>({
      concursoId:'camara-2026',subjectId:proposed.subjectId,principleId:'faltam-itens-'+index,
      title:'Revisão prioritária '+index,rationale:index===0
        ?['Erro com segurança declarada em 2026-11-11. Reteste independente previsto para 2026-11-13. Vínculo com o edital registrado.']
        :['Reteste vencido.'],action:'test-retention',
      priority:'high',quantity:0,questionIds:[],articles:[],nextReview:'2026-11-15'
     })),{concursoId:'camara-2026',subjectId:proposed.subjectId,principleId:'teste',title:'Regra em revisão',
      rationale:['Reteste vencido.'],action:'test-retention',priority:'high',quantity:1,questionIds:[proposed.id],
      articles:[],nextReview:'2026-11-15'},
      {concursoId:'camara-2026',subjectId:meta.subjectId,principleId:'primeira-exposicao',title:'Conteúdo inicial',
       rationale:['Unidade declarada como ainda não estudada.'],action:'study',priority:'low',
       state:'confirmed-not-studied',quantity:0,questionIds:[],articles:['article:'+meta.articleId],
       nextReview:null,selection:'Ler o recorte e praticar.'}],
     principles:[{state:'review-pending',title:'Regra em revisão',subjectId:proposed.subjectId,principleId:'teste',
      attempts:1,cycleAttemptId:'test-event',recentEvents:[{id:'test-event',date:'2026-11-11',
       result:'incorrect',confidence:'secure',origin:'ledger',daysSincePrevious:null,
       answer:'C',correctAnswer:'E',responseMs:1800}],
      signals:[{kind:'consultation-unknown',elapsed:6,date:'2026-11-18'}]}],
     coverage:{units:[{title:'Constitucional',subjectId:proposed.subjectId,studyStatus:'studied-unassessed',exposition:'2026-11-13',
      items:[{editalRef:'Referência de teste',attempts:0}]},
      {title:'Divulgação Institucional',subjectId:'comunicacao',items:[
       {editalRef:'14.2.4 / Divulgação Institucional / 1 / mídia',officialCodeAttempts:{'1.5':2,'1.6':0},attempts:2},
       {editalRef:'14.2.4 / Divulgação Institucional / 1 / cronograma',officialEditalCode:'1.2',attempts:0}
      ]}],unmapped:1}},
    difficulty:{byLevel:[{id:meta.estimatedDifficulty,total:3,correct:2,incorrect:1,blank:0,accuracy:66.7,uncertain:1}],
      bySubject:[{id:'direito-constitucional',uncertain:1}]},
    bySubject:[{id:'direito-constitucional',total:3,correct:2,incorrect:1}],
    articles:[{articleId:meta.articleId,priority:62,reason:'1 erro, 1 acerto inseguro',concepts:[{title:'Conceito do teste'}],
      dueOn:null,mistakes:[{id:'example',date:'2026-11-14',result:'incorrect',statement:meta.statement,
        explanation:meta.explanation,section:meta.section,userAnswer:'E',correctAnswer:meta.correctAnswer}],
      uncertainCorrect:[]}],
   concepts:[{title:'Conceito do teste',subjectId:'direito-constitucional',conceptId:'teste',errors:1,uncertain:1,
      attempts:3,priority:62,articles:[meta.articleId],dueOn:null}]
   };
   // Fixture extensa para validar densidade, busca e carregamento incremental.
   for(let i=1;i<=12;i++)fake.concepts.push({
    title:'Conceito de teste '+i,subjectId:'direito-constitucional',
    errors:1,uncertain:0,attempts:2,priority:50,articles:[],dueOn:null
   });
   for(let i=0;i<3;i++)fake.adaptive.recommendations.push({
    concursoId:'camara-2026',subjectId:'direito-constitucional',
    principleId:'extra-'+i,title:'Revisão adicional '+i,rationale:['Revisar ponto pendente.'],
    action:'review',priority:'medium',quantity:0,questionIds:[],articles:[],nextReview:null
   });
   const requestedExams=[];
   await page.route('**/v1/study/unified?*',route=>{
    const exam=new URL(route.request().url()).searchParams.get('concurso');
    requestedExams.push(exam);
    if(exam!=='camara-2026')return route.fulfill({
     status:401,contentType:'application/json',body:'{}'
    });
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(fake)});
   });
   await page.clock.install({time:new Date('2026-11-19T02:59:30Z')});
   await page.goto(baseUrl+'/resultados.html?concurso=camara-2026',{waitUntil:'networkidle'});
   await page.locator('#results-content').waitFor({state:'visible',timeout:15000});
   assert.equal(await page.locator('#results-nav-login').isVisible(),true,'login fica sempre visivel no topo dos resultados públicos');
   assert.match(await page.locator('#results-nav-login').textContent(),/Entrar com GitHub/);
   const publicResultsLogin=new URL(await page.locator('#results-nav-login').getAttribute('href'));
   assert.equal(publicResultsLogin.origin,'https://concurso-estudo.leoruas.workers.dev');
   assert.equal(publicResultsLogin.searchParams.get('return'),'/resultados.html?concurso=camara-2026');
   const summary=page.locator('#results-unified-method');
   assert.match(await summary.innerText(), /3 tentativas válidas/);
   fake.summary.valid=4;
   await page.evaluate(()=>dispatchEvent(new StorageEvent('storage',{key:'concursos-quiz-sincronizado'})));
   await page.waitForFunction(()=>document.getElementById('results-unified-method').textContent.includes('4 tentativas válidas'));
   fake.summary.valid=5;
   await page.evaluate(()=>dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
   await page.waitForFunction(()=>document.getElementById('results-unified-method').textContent.includes('5 tentativas válidas'));

   fake.summary.valid=6;
   await page.clock.fastForward(60000);
   await page.waitForFunction(()=>document.getElementById('results-unified-method').textContent.includes('6 tentativas válidas'));
   // O painel passou a ter visoes navegaveis e a manter detalhes em paginas proprias.
   assert.equal(await page.locator('#results-adaptive-actions li').count(),2,'resumo limitado a duas acoes');
   assert.equal(await page.getByText('Histórico e diagnóstico detalhado',{exact:true}).count(),0,
    'painel sem accordion estrutural legado');
   assert.ok(await page.getByRole('navigation',{name:'Páginas dos resultados'}).isVisible(),
    'navegacao de paginas visivel');
   assert.ok(await page.locator('#results-adaptive-actions a').filter({hasText:'Ver todas as revisões'}).isVisible());
   assert.ok(await page.getByRole('heading',{name:'Visão geral',exact:true}).isVisible(),
    'cada visao apresenta titulo proprio');
   assert.ok(await page.locator('#results-adaptive-actions').getByText('Bateria disponível',{exact:true}).isVisible());
   const navColors=await page.evaluate(()=>{
    const nav=document.querySelector('.study-topbar__links a[data-study-nav="glossary"]');
    const active=document.querySelector('.study-topbar__links a[aria-current="page"]');
    return {link:getComputedStyle(nav).color,text:getComputedStyle(document.body).color,active:getComputedStyle(active).color};
   });
   assert.equal(navColors.link,navColors.text,'links comuns acompanham cor do texto');
   assert.notEqual(navColors.active,navColors.link,'pagina ativa preserva destaque ambar');
   assert.equal(await page.locator('#results-adaptive-actions .results-study-action-meta').count(),2,
    'materia e prioridade apresentadas de forma estruturada');
   assert.equal(await page.locator('#results-adaptive-actions .results-study-action-unavailable').count(),1,
    'indisponibilidade exibida junto da acao');
   assert.match(await page.locator('#results-adaptive-actions').innerText(),/Erro com segurança declarada em 11\/11\/2026/);
   assert.equal(await page.locator('#results-adaptive-actions').getByText('Reteste independente previsto para',{exact:false}).count(),0,
    'nao repetir a data do reteste como paragrafo');
   assert.match(await page.locator('#results-adaptive-actions').innerText(),/Reteste: 15\/11\/2026/);
   assert.match(await page.locator('#results-retention').innerText(), /6 dia\(s\) depois/);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,'painel sem overflow');
   await page.screenshot({path:path.join(evidence,preset.name+'-unified-results.png'),fullPage:true});

   await page.selectOption('#results-subject-filter','direito-constitucional');
   await page.getByRole('link',{name:'Histórico',exact:true}).click();
   assert.equal(new URL(page.url()).searchParams.get('visao'),'historico');
   assert.ok((await page.locator('#results-quiz-stats').innerText()).includes('ChatGPT'),'origem de estudo precisa aparecer');
   assert.ok((await page.locator('#results-quiz-stats').innerText()).includes('site'),'origem do site precisa aparecer');
   assert.match(await page.locator('#results-principle-history').innerText(), /Início do ciclo atual/);
   assert.match(await page.locator('#results-principle-history').innerText(), /Resposta: C · Gabarito: E/);
   assert.equal(await page.locator('#results-principle-history .results-history-priority-button').count(),1,
    'seletor de conceitos disponíveis no histórico');
   assert.equal(await page.locator('#results-principle-history .results-history-event').count(),1,
    'historico em linha do tempo');
   assert.equal(await page.locator('#results-articles .results-history-article').count(),1,
    'artigos apresentados em lista compacta');
   assert.equal(await page.locator('#results-articles details.results-card').count(),0,
    'sem accordion gigante de artigos');
   await page.screenshot({path:path.join(evidence,preset.name+'-historico-redesign.png'),fullPage:true});
   assert.equal(await page.locator('#results-adaptive').isVisible(),false,'historico nao repete resumo');

   await page.selectOption('#results-subject-filter','');
   await page.getByRole('link',{name:'Matérias',exact:true}).click();
   assert.equal(await page.locator('#results-stats .results-stat').count(),6,
    'resumo inclui acertos observados, revisões pendentes e acertos inseguros');
   assert.equal(await page.locator('#results-subjects .results-subject-row').count(),1,
    'desempenho apresentado em linhas');
   assert.equal(await page.locator('#results-subjects table').count(),0,
    'não reutilizar tabela de oito colunas no celular');
   assert.match(await page.locator('#results-subjects').innerText(),/66.7% de acerto/);
   assert.match(await page.locator('#results-subjects').innerText(),/13 conceitos para revisar/);
   assert.equal(await page.locator('#results-study-modes .results-mode-row').count(),3);
   assert.match(await page.locator('#results-study-modes').innerText(), /Aprendizagem/);
   assert.match(await page.locator('#results-study-modes').innerText(), /2 tentativas/);
   assert.match(await page.locator('#results-study-modes').innerText(), /Revisão/);
   assert.match(await page.locator('#results-study-modes').innerText(), /1 tentativa/);
   assert.match(await page.locator('#results-study-modes').innerText(), /Bateria histórica com correção ao final/);
   assert.match(await page.locator('#results-competitive-simulations').innerText(), /54 pontos líquidos/);
   assert.equal(await page.locator('.results-assessment-milestones .results-mode-row').count(),2,
    'metas intermediárias exibidas sem misturar taxa de acerto e nota líquida');
   assert.match(await page.locator('.results-assessment-milestones').innerText(),/83.3% na avaliação de 17\/11\/2026/);
   assert.match(await page.locator('.results-assessment-milestones').innerText(),/Meta atingida antes do prazo/);
   assert.ok((await page.locator('#results-difficulty').innerText()).includes('Acerto observado')||
     (await page.locator('#results-difficulty').innerText()).includes('Amostra pequena'),'faixas de dificuldade');
   assert.equal(await page.locator('#results-edital-coverage .results-edital-unit summary').count(),0,
    'cobertura do edital apresentada diretamente em lista sem accordion');
   assert.ok(await page.getByText('Estudo registrado em 13/11/2026. Sem respostas vinculadas a esta unidade.').isVisible());
   assert.ok(await page.locator('#results-edital-coverage .results-edital-ref').getByText('Referência de teste').isVisible());
   assert.ok(await page.locator('#results-edital-coverage .results-edital-state').getByText('Sem respostas vinculadas a esta referência').first().isVisible());
   assert.ok(await page.getByText('1 de 3 referências com respostas vinculadas').isVisible());
   const official = page.getByText('Programa oficial · 228 itens e subitens numerados',{exact:true});
   await official.focus();
   await page.keyboard.press('Enter');
   const officialPage = page.getByRole('link',{name:'P2 · Ciência Política',exact:true});
   assert.ok(await officialPage.isVisible());
   assert.match(await officialPage.getAttribute('href'), /\.pdf#page=54$/);
   const officialDivulgacao = page.getByRole('link',{name:'P2 · Divulgação Institucional',exact:true}).locator('..');
   assert.ok(await officialDivulgacao.getByText('1.5 · 2 respostas registradas',{exact:true}).isVisible());
   assert.ok(await officialDivulgacao.getByText('1.6 · Sem respostas registradas',{exact:true}).isVisible());
   assert.ok(await officialDivulgacao.getByText('1.2 · Sem respostas registradas',{exact:true}).isVisible());
   assert.ok(await officialDivulgacao.getByText('1.1 · Vínculo ainda não conferido',{exact:true}).isVisible());


   const align=await page.evaluate(()=>{
    const nav=document.querySelector('.results-layout>.study-topbar').getBoundingClientRect();
    const views=document.querySelector('.results-views-nav').getBoundingClientRect();
    return Math.abs(nav.left-views.left);
   });
   assert.ok(align<2,'navbar e painel devem ter a mesma margem esquerda');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,
    'sem rolagem horizontal na pagina Matérias');
   await page.screenshot({path:path.join(evidence,preset.name+'-materias-redesign.png'),fullPage:true});

   await page.getByRole('link',{name:'Revisões',exact:true}).click();
   assert.ok(await page.locator('#results-quiz-priorities a').count()>0,'link para leitura prioritaria');
   assert.match(await page.locator('#results-review-contest-name').innerText(),/Câmara dos Deputados/);
   assert.equal(await page.locator('#results-review-activity-count').innerText(),'9');
   assert.equal(await page.locator('#results-review-article-count').innerText(),'1');
   assert.equal(await page.locator('#results-review-concept-count').innerText(),'13');
   assert.equal(await page.locator('#results-adaptive-queue-items li').count(),9,'fila completa acessivel em Revisoes');
   assert.equal(await page.locator('#results-adaptive-queue-items li:visible').count(),6,'somente seis atividades iniciais');
   await page.locator('#results-adaptive-queue-items').getByRole('button',{name:'Mostrar mais 3 atividades'}).click();
   assert.equal(await page.locator('#results-adaptive-queue-items li:visible').count(),9);
   assert.match(await page.locator('#results-concepts .results-concept-count').innerText(),/13 conceitos em 1 matéria · mostrando 8 de 13/);
   assert.equal(await page.locator('#results-concepts .results-concept-compact:visible').count(),8);
   await page.getByRole('searchbox',{name:'Buscar conceitos para revisão'}).fill('teste 12');
   assert.equal(await page.locator('#results-concepts .results-concept-compact:visible').count(),1);
   await page.getByRole('searchbox',{name:'Buscar conceitos para revisão'}).fill('');
   await page.locator('#results-concepts').getByRole('button',{name:'Mostrar mais 5 conceitos'}).click();
   assert.equal(await page.locator('#results-concepts .results-concept-compact:visible').count(),13);
   const defaultLinkColor=await page.locator('#results-concepts .results-link').first().evaluate(link=>getComputedStyle(link).color);
   assert.notEqual(defaultLinkColor,'rgb(0, 0, 238)','links nao podem usar azul nativo');
   assert.notEqual(defaultLinkColor,'rgb(85, 26, 139)','links visitados nao podem usar roxo nativo');
   await page.locator('#results-theme').evaluate(button=>button.click());
   const alternateColor=await page.locator('#results-concepts .results-link').first().evaluate(link=>getComputedStyle(link).color);
   assert.notEqual(alternateColor,'rgb(0, 0, 238)','tema alternativo sem azul nativo');
   assert.notEqual(alternateColor,'rgb(85, 26, 139)','tema alternativo sem roxo nativo');
   await page.waitForFunction(()=>{
    const nav=document.querySelector('.study-topbar__links a[data-study-nav="glossary"]');
    return getComputedStyle(nav).color===getComputedStyle(document.body).color;
   },null,{timeout:2000});
   const navColorsLight=await page.evaluate(()=>{
    const nav=document.querySelector('.study-topbar__links a[data-study-nav="glossary"]');
    return {link:getComputedStyle(nav).color,text:getComputedStyle(document.body).color};
   });
   assert.equal(navColorsLight.link,navColorsLight.text,'nav deve acompanhar tema alternativo');
   await page.locator('#results-theme').evaluate(button=>button.click());
   assert.ok(await page.locator('#results-adaptive-queue-items .results-study-action-kind').filter({hasText:'Estudar'}).isVisible());
   assert.ok(await page.locator('#results-adaptive-queue-items h3').getByText('Conteúdo inicial',{exact:true}).isVisible());
   const discursive=page.getByText('Treinar discursiva',{exact:true});
   assert.ok(await discursive.isVisible(),'propostas discursivas acessiveis em Revisoes');
   await discursive.click();
   assert.ok(await page.locator('#results-discursive > details').first().evaluate(node=>node.open),
    'secao de discursivas abre sob demanda');

   await page.getByRole('link',{name:'Resumo',exact:true}).click();
   assert.equal(new URL(page.url()).searchParams.get('visao'),'resumo');
   // O seletor de concurso limpa o painel anterior e consulta somente o concurso escolhido.
   await page.selectOption('#results-contest','cgu-2026');
   await page.locator('#results-login').waitFor({state:'visible'});
   assert.equal(await page.locator('#results-content').isVisible(),false,
    'dados da Câmara nao aparecem sob CGU ao trocar o concurso');
   assert.equal(requestedExams.at(-1),'cgu-2026');
   await page.selectOption('#results-contest','camara-2026');
   await page.locator('#results-content').waitFor({state:'visible'});
   assert.equal(requestedExams.at(-1),'camara-2026');
   assert.deepEqual(errors,[],'painel e quiz sem erros JS');
   const launch=page.locator('#results-adaptive-actions').getByRole('link',{name:'Praticar este tema · 1 questão(ões)'});
   await launch.focus();
   await page.keyboard.press('Enter');
   const start=page.getByRole('button',{name:'Iniciar bateria recomendada (1)'});
   await start.focus();
   await page.keyboard.press('Enter');
   assert.equal((await page.locator('#qs-statement').innerText()).trim(),proposed.statement.trim());
   assert.ok(await page.getByRole('checkbox',{name:'Consultei material'}).isVisible());
   assert.equal(await page.getByRole('checkbox',{name:'Consultei material'}).isChecked(),false);
   assert.equal(await page.getByRole('checkbox',{name:'Já vi a correção'}).isChecked(),false);
   await page.locator('input[name="qs-answer"][value="C"]').check();
   await page.locator('#qs-submit').click();
   const last=await page.evaluate(()=>{
    const active=localStorage.getItem('concursos-quiz-ativa-v1');
    return JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1')).find(s=>s.id===active).answers[0];
   });
   assert.ok(Number.isSafeInteger(last.responseMs) && last.responseMs >= 0);
   assert.equal(last.consulted,false);
   assert.equal(last.feedbackBefore,false);
   assert.deepEqual(errors,[],'fluxo adaptativo sem erros de JS');

   // Exercitar a navegacao da origem autenticada sem acessar qualquer dado real.
   // O servidor local substitui somente os arquivos publicos, e a API recebe fixture sintética.
   const workerPage=await context.newPage();
   const workerErrors=[];
   workerPage.on('pageerror',error=>workerErrors.push(error.message));
   await workerPage.route('https://concurso-estudo.leoruas.workers.dev/**',async route=>{
    const requested=new URL(route.request().url());
    if(requested.pathname==='/v1/study/unified')
     return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(fake)});
    if(requested.pathname.startsWith('/v1/'))
     return route.fulfill({status:401,contentType:'application/json',body:'{}'});
    const pathname=new RegExp('^/resultados-(?:resumo|revisoes|materias|historico)[.]html$').test(requested.pathname)
     ? '/resultados.html':requested.pathname;
    const upstream=await fetch(baseUrl+pathname);
    return route.fulfill({status:upstream.status,
     contentType:upstream.headers.get('content-type')||'text/plain',
     body:Buffer.from(await upstream.arrayBuffer())});
   });
   await workerPage.goto('https://concurso-estudo.leoruas.workers.dev/resultados-resumo.html?concurso=camara-2026',
    {waitUntil:'networkidle'});
   await workerPage.locator('#results-content').waitFor({state:'visible',timeout:15000});
   assert.equal(await workerPage.locator('#results-nav-login').isVisible(),true,'login permanece acessivel no topo mesmo com sessao válida');
   assert.equal(await workerPage.locator('#results-nav-login').count(),0,
    'Meus Resultados tem um único botão de login, abaixo da barra superior');
   assert.match(await workerPage.locator('#results-login').textContent(),/Entrar ou renovar sessão GitHub/,
    'o botão principal permite iniciar ou renovar a sessão');
   const workerResultsLogin=new URL(await workerPage.locator('#results-nav-login').getAttribute('href'));
   assert.equal(workerResultsLogin.searchParams.get('return'),'/resultados-resumo.html?concurso=camara-2026');
   assert.ok(await workerPage.getByRole('heading',{name:'Visão geral',exact:true}).isVisible());
   assert.equal(new URL(workerPage.url()).pathname,'/resultados-resumo.html');
   await workerPage.selectOption('#results-subject-filter','direito-constitucional');
   const revisionUrl=workerPage.getByRole('navigation',{name:'Páginas dos resultados'})
    .getByRole('link',{name:'Revisões',exact:true});
   await revisionUrl.click();
   assert.equal(new URL(workerPage.url()).pathname,'/resultados-revisoes.html',
    'Worker deve abrir documento independente de Revisoes');
   assert.equal(new URL(workerPage.url()).searchParams.get('materia'),'direito-constitucional',
    'Materia deve sobreviver a navegacao');
   assert.equal(new URL(workerPage.url()).searchParams.get('concurso'),'camara-2026');
   await workerPage.locator('#results-content').waitFor({state:'visible',timeout:15000});
   assert.ok(await workerPage.getByRole('heading',{name:'Revisões',exact:true}).first().isVisible());
   await workerPage.goBack({waitUntil:'networkidle'});
   assert.equal(new URL(workerPage.url()).pathname,'/resultados-resumo.html','Voltar recupera o resumo');
   await workerPage.locator('#results-content').waitFor({state:'visible',timeout:15000});
   assert.deepEqual(workerErrors,[],'rotas autenticadas simuladas sem erros JavaScript');

   // Testar a escolha de destino de login ao faltar sessao.
   await workerPage.route('**/v1/study/unified?*',route=>
    route.fulfill({status:401,contentType:'application/json',body:'{}'}));
   await workerPage.goto('https://concurso-estudo.leoruas.workers.dev/resultados-historico.html?concurso=camara-2026&materia=direito-constitucional',
    {waitUntil:'networkidle'});
   await workerPage.locator('#results-login').waitFor({state:'visible',timeout:15000});
   assert.match(await workerPage.locator('#results-login').textContent(),/Entrar novamente/,
    'HTTP 401 identifica explicitamente a necessidade de entrar novamente');
   assert.match(await workerPage.locator('#results-nav-login').textContent(),/Entrar novamente/,
    'HTTP 401 também atualiza o botão persistente da navegação superior');
   const authLink=new URL(await workerPage.locator('#results-login').getAttribute('href'));
   assert.equal(authLink.searchParams.get('return'),
    '/resultados-historico.html?concurso=camara-2026&materia=direito-constitucional',
    'Login deve manter pagina, concurso e materia');
   await workerPage.close();

   // HTTP 503 deve expor caminhos distintos de login e nova tentativa em Resultados.
   const recoveryPage=await context.newPage();
   let unified503Calls=0;
   await recoveryPage.route('https://concurso-estudo.leoruas.workers.dev/**',async route=>{
    const requested=new URL(route.request().url());
    if(requested.pathname==='/v1/study/unified'){
     unified503Calls++;
     return route.fulfill({status:503,contentType:'application/json',body:'{}'});
    }
    if(requested.pathname.startsWith('/v1/'))
     return route.fulfill({status:401,contentType:'application/json',body:'{}'});
    const upstream=await fetch(baseUrl+requested.pathname+requested.search);
    return route.fulfill({status:upstream.status,
     contentType:upstream.headers.get('content-type')||'text/plain',
     body:Buffer.from(await upstream.arrayBuffer())});
   });
   await recoveryPage.goto('https://concurso-estudo.leoruas.workers.dev/resultados.html?concurso=camara-2026',
    {waitUntil:'networkidle'});
   await recoveryPage.locator('#results-login').waitFor({state:'visible',timeout:15000});
   assert.equal(await recoveryPage.locator('#results-retry').isVisible(),true,
    'HTTP 503 em Resultados oferece nova tentativa');
   assert.match(await recoveryPage.locator('#results-login').textContent(),/Tentar login/,
    'HTTP 503 em Resultados mantém caminho de login sem presumir sessão expirada');
   await recoveryPage.locator('#results-retry').click();
   await recoveryPage.waitForFunction(()=>document.getElementById('results-retry')?.hidden===false&&
    document.getElementById('results-status')?.textContent.includes('HTTP 503'));
   assert.equal(unified503Calls,2,'nova tentativa consulta novamente o histórico');
   await recoveryPage.close();

   // A ação de renovar login permanece acessível mesmo com sessão ainda válida.
   const persistentLoginPage=await context.newPage();
   await persistentLoginPage.route('https://concurso-estudo.leoruas.workers.dev/**',async route=>{
    const requested=new URL(route.request().url());
    if(requested.pathname==='/v1/session')
     return route.fulfill({status:200,contentType:'application/json',body:'{}'});
    if(requested.pathname.startsWith('/v1/'))
     return route.fulfill({status:404,contentType:'application/json',body:'{}'});
    const upstream=await fetch(baseUrl+requested.pathname+requested.search);
    return route.fulfill({status:upstream.status,
     contentType:upstream.headers.get('content-type')||'text/plain',
     body:Buffer.from(await upstream.arrayBuffer())});
   });
   await persistentLoginPage.goto('https://concurso-estudo.leoruas.workers.dev/questoes.html',{waitUntil:'networkidle'});
   await persistentLoginPage.locator('#qs-login').waitFor({state:'visible',timeout:15000});
   assert.equal(await persistentLoginPage.locator('#qs-login').evaluate(el=>el.closest('.study-topbar__links')!==null),true,
    'renovação de sessão aparece no topo do ambiente autenticado');
   assert.match(await persistentLoginPage.locator('#qs-login').textContent(),/Entrar ou renovar sessão GitHub/,
    'a sessão válida mantém uma ação explícita para entrar ou renová-la');
   await persistentLoginPage.close();

   // Simular sessão autenticada e fila local pendente; 503 não pode apagá-la.
   const syncPage=await context.newPage();
   await syncPage.addInitScript(()=>localStorage.setItem('concursos-quiz-sessoes-v1',JSON.stringify([{
    id:'fixture-session',mode:'aprendizagem',concursoId:'camara-2026',ids:[],finishedAt:Date.now(),answers:[{
     id:'fixture-attempt',mode:'aprendizagem',concursoId:'camara-2026',questionId:'fixture-question',synced:false
    }]
   }])));
   let quiz503Calls=0,quizResponseStatus=503;
   await syncPage.route('https://concurso-estudo.leoruas.workers.dev/**',async route=>{
    const requested=new URL(route.request().url());
    if(requested.pathname==='/v1/session')
     return route.fulfill({status:200,contentType:'application/json',body:'{}'});
    if(requested.pathname==='/v1/study/quiz'&&route.request().method()==='POST'){
     quiz503Calls++;
     return route.fulfill({status:quizResponseStatus,contentType:'application/json',body:'{}'});
    }
    if(requested.pathname.startsWith('/v1/'))
     return route.fulfill({status:401,contentType:'application/json',body:'{}'});
    const upstream=await fetch(baseUrl+requested.pathname+requested.search);
    return route.fulfill({status:upstream.status,
     contentType:upstream.headers.get('content-type')||'text/plain',
     body:Buffer.from(await upstream.arrayBuffer())});
   });
   await syncPage.goto('https://concurso-estudo.leoruas.workers.dev/questoes.html',{waitUntil:'networkidle'});
   assert.equal(await syncPage.locator('#qs-login').isVisible(),true,
    'ambiente autenticado mantém ação de renovar login mesmo com sessão válida');
   assert.match(await syncPage.locator('#qs-login').textContent(),/Tentar login GitHub/,
    'a falha temporária mantém disponível uma tentativa de login independente do retry');
   await syncPage.locator('#qs-sync-retry').waitFor({state:'visible',timeout:15000});
   assert.equal(await syncPage.locator('#qs-login').isVisible(),true,
    'HTTP 503 em Questões oferece caminho para login');
   assert.equal(await syncPage.locator('#qs-sync-retry').isVisible(),true,
    'HTTP 503 em Questões oferece nova tentativa');
   assert.match(await syncPage.locator('#qs-sync').textContent(),/HTTP 503/,
    'a interface informa o erro transitório sem chamá-lo de sessão expirada');
   assert.equal(await syncPage.evaluate(()=>JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1'))[0].answers[0].synced),false,
    'resposta não confirmada pelo servidor permanece pendente no navegador');
   assert.equal(quiz503Calls,1,'a fila pendente foi enviada uma vez no carregamento');
   quizResponseStatus=401;
   await syncPage.locator('#qs-sync-retry').click();
   await syncPage.waitForFunction(()=>document.getElementById('qs-sync')?.textContent.includes('A sessão GitHub expirou'),null,{timeout:15000});
   assert.match(await syncPage.locator('#qs-login').textContent(),/Entrar novamente/,
    'HTTP 401 oferece novo login');
   assert.equal(await syncPage.locator('#qs-sync-retry').isVisible(),false,
    'a nova tentativa fica oculta até a sessão ser renovada');
   assert.equal(await syncPage.evaluate(()=>JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1'))[0].answers[0].synced),false,
    'HTTP 401 também preserva a resposta pendente');
   assert.equal(quiz503Calls,2,'a segunda tentativa chega à API e recebe a resposta de sessão expirada');
   await syncPage.close();
   await context.close();
  }
  console.log('OK: configuração, recuperação de sincronização 503, login e layout mobile/desktop.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
