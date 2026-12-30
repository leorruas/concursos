/* Fixture em navegador isolado; nenhuma conta autenticada ou tentativa real. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium,webkit}=require('playwright');
const root=path.resolve(__dirname,'..'),origin='https://fixture.invalid';
const catalog=JSON.parse(fs.readFileSync(path.join(root,'data/flashcards.json')));
const a=catalog.cards.find(c=>c.examIds.includes('camara-2026')&&c.subjectIds.includes('orcamento-publico')&&!c.caseOnly);
const b=catalog.cards.find(c=>c.examIds.includes('camara-2026')&&c.subjectIds.includes('direito-constitucional')&&!c.caseOnly);
const ids=[a.id,b.id];
const engine=process.env.BROWSER_ENGINE==='webkit'?webkit:chromium;
(async()=>{
 const browser=await engine.launch(engine===chromium?{headless:true,executablePath:process.env.CHROME_TEST_PATH}:{headless:true});
 try{
  for(const width of [390,1280]){
   const p=await browser.newPage({viewport:{width,height:900}});
   await p.route('**/*',async r=>{
    const u=new URL(r.request().url());
    if(u.origin!==origin)return r.abort();
    if(u.pathname==='/data/flashcards.json')return r.fulfill({json:catalog});
    const f=path.resolve(root,u.pathname.slice(1));
    return f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404});
   });
   await p.goto(origin+'/flashcards.html?concurso=camara-2026#revisao='+ids.join(','));
   await p.locator('#fc-recall-start').waitFor({state:'visible'});
   assert.equal(await p.locator('#fc-recall-panel').evaluate(el=>getComputedStyle(el).borderBottomWidth),'1px');
   assert.match(await p.locator('#fc-recall-detail').innerText(),/2 cartões selecionados · 2 disponíveis/);
   assert.equal(new URL(p.url()).hash,'');
   await p.locator('#fc-recall-start').click();
   await p.locator('#fc-prompt').waitFor({state:'visible'});
   assert.match(await p.locator('#fc-kind').innerText(),/TERMO → DEFINIÇÃO/);
   assert.equal(await p.locator('#fc-answer').isVisible(),false);
   await p.locator('#fc-reveal').click();
   await p.locator('[data-grade="good"]').click();
   const before=await p.evaluate(()=>JSON.parse(localStorage.getItem('concursos-flashcards-v1')));
   assert.equal(before.session.graded,1);
   assert.equal(Object.keys(before.reviews).length,1);
   assert.deepEqual(before.session.cardIds,ids);
   await p.reload();
   await p.locator('#fc-recall-start').waitFor({state:'visible'});
   await p.locator('#fc-recall-start').click();
   assert.equal(await p.locator('#fc-answer').isVisible(),false);
   await p.locator('#fc-reveal').click();
   await p.locator('[data-grade="hard"]').click();
   await p.locator('#fc-summary-end').click();
   await p.locator('#fc-another').click();
   assert.match(await p.locator('#fc-recall-detail').innerText(),/2 cartões selecionados · 0 disponíveis/);
   const after=await p.evaluate(()=>JSON.parse(localStorage.getItem('concursos-flashcards-v1')));
   assert.equal(Object.keys(after.reviews).length,2);
   assert.equal(after.session,null);
   await p.goto(origin+'/flashcards.html?concurso=camara-2026#revisao=invalid-id');
   await p.locator('#fc-recall-start').waitFor({state:'visible'});
   assert.match(await p.locator('#fc-recall-detail').innerText(),/2 cartões selecionados/);
   const last=await p.evaluate(()=>JSON.parse(localStorage.getItem('concursos-flashcards-v1')));
   assert.deepEqual(last.reviews,after.reviews);
   await p.close();
  }
  // Dois contextos independentes, como Mac e celular: mesmo conjunto por login,
  // sem fragmento ou localStorage compartilhado; mesmas avaliações remotas.
  let selected=ids.slice(),reviews=[],authorized=true;
  const makePage=async width=>{
   const ctx=await browser.newContext({viewport:{width,height:900}});const p=await ctx.newPage();
   await p.route('**/*',async r=>{
    const u=new URL(r.request().url());if(u.origin!==origin)return r.abort();
    if(u.pathname==='/v1/study/recall-deck')return authorized?r.fulfill({json:{version:1,exam:'camara-2026',cardIds:selected,updatedAt:Date.now()}}):r.fulfill({status:401,json:{error:'login'}});
    if(u.pathname==='/v1/study/priorities')return r.fulfill({status:401,json:{error:'login'}});
    if(u.pathname==='/v1/study/progress'){
     if(!authorized)return r.fulfill({status:401,json:{error:'login'}});
     if(r.request().method()==='POST'){
      for(const item of r.request().postDataJSON().reviews)reviews=[...reviews.filter(x=>x.id!==item.id||x.direction!==item.direction),item];
      return r.fulfill({json:{ok:true}});
     }
     return r.fulfill({json:{version:1,reviews}});
    }
    if(u.pathname==='/flashcards.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path.join(root,'flashcards.html'),'utf8').replace('name="concursos-priority-endpoint" content=""','name="concursos-priority-endpoint" content="/v1/study/priorities"')});
    if(u.pathname==='/data/flashcards.json')return r.fulfill({json:catalog});
    const f=path.resolve(root,u.pathname.slice(1));return f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404});
   });
   return {ctx,p};
  };
  const desktop=await makePage(1280),mobile=await makePage(390);
  try{
   for(const {p} of [desktop,mobile]){
    await p.goto(origin+'/flashcards.html?concurso=camara-2026');
    await p.locator('#fc-recall-detail').filter({hasText:'Seleção sincronizada com sua conta'}).waitFor();
    assert.match(await p.locator('#fc-recall-detail').innerText(),/2 cartões selecionados · 2 disponíveis/);
    assert.equal(await p.evaluate(()=>localStorage.getItem('concursos-flashcards-recall-v1')),null);
   }
   await desktop.p.locator('#fc-recall-start').click();
   await desktop.p.locator('#fc-reveal').click();await desktop.p.locator('[data-grade="good"]').click();
   for(let i=0;i<50&&!reviews.length;i++)await new Promise(r=>setTimeout(r,50));assert.equal(reviews.length,1);
   await mobile.p.reload();await mobile.p.locator('#fc-recall-detail').filter({hasText:'1 disponíveis agora'}).waitFor();
   assert.match(await mobile.p.locator('#fc-recall-detail').innerText(),/2 cartões selecionados · 1 disponíveis/);
   // Rotação no servidor não substitui a rodada em andamento no desktop.
   selected=[ids.find(id=>id!==reviews[0].id)];
   await desktop.p.reload();await desktop.p.locator('#fc-recall-detail').filter({hasText:'1 cartões selecionados'}).waitFor();
   await desktop.p.locator('#fc-recall-start').click();
   assert.equal(await desktop.p.locator('#fc-answer').isVisible(),false);
   const state=await desktop.p.evaluate(()=>JSON.parse(localStorage.getItem('concursos-flashcards-v1')));
   assert.deepEqual(state.session.cardIds,ids);assert.equal(state.session.graded,1);
   // A nova sessão do celular recebe a rotação sem perder avaliações.
   await mobile.p.reload();await mobile.p.locator('#fc-recall-detail').filter({hasText:'1 cartões selecionados'}).waitFor();
   assert.equal(Object.keys(await mobile.p.evaluate(()=>JSON.parse(localStorage.getItem('concursos-flashcards-v1')).reviews)).length,1);
   authorized=false;
   const guest=await makePage(390);try{await Promise.all([guest.p.waitForResponse(r=>r.url().includes('/recall-deck')),guest.p.goto(origin+'/flashcards.html?concurso=camara-2026')]);assert.equal(await guest.p.locator('#fc-recall-panel').isVisible(),false);}finally{await guest.ctx.close();}
  }finally{await desktop.ctx.close();await mobile.ctx.close();}
  console.log('SUCESSO: revisão transversal, dois dispositivos, login, rotação, versão local e histórico preservado.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
