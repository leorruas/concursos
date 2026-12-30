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
  console.log('SUCESSO: revisão transversal, mobile/desktop, URL privada, recarga, agenda e preservação de estado.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
