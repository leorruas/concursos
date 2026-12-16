/* Fixture: não usa a sessão do navegador nem grava respostas. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const root = path.resolve(__dirname, '..');
const origin = 'https://concurso-estudo.leoruas.workers.dev';
const contest = 'camara-2026', budget = 'orcamento-publico';
const learningChapters = Array.from({length:8}, (_,i) => ({articleId:'a'+(i+1)}));
const questions = learningChapters.flatMap(({articleId},integer) => Array.from({length:12}, (_,i) => ({
 id:'orc-'+integer+'-'+i, articleId, concursoId:contest, format:'CE', questionType:'aplicacao',
 subjectId:budget, subjectName:'Processo Legislativo Orçamentário', learningTrack:'aprendizagem-orcamento-camara-2026',
 statement:'Enunciado de teste '+integer+'-'+i, correctAnswer:'C'
})));
const engine = process.env.BROWSER_ENGINE === 'webkit' ? webkit : chromium;
(async()=>{
 const browser=await engine.launch(engine===chromium ? {headless:true, executablePath:process.env.CHROME_TEST_PATH} : {headless:true});
 try {
  for(const width of [320,390,768,900,1280]){
   const p=await browser.newPage({viewport:{width,height:950},colorScheme:'light'});
   p.setDefaultTimeout(8000);
   let writes=0;
   await p.route('**/*',async route=>{
    const u=new URL(route.request().url()),j=json=>route.fulfill({json});
    if(u.origin!==origin)return route.abort();
    if(route.request().method()==='POST')writes++;
    if(u.pathname==='/v1/session')return j({authenticated:true});
    if(u.pathname.startsWith('/v1/'))return j({version:1,concursoId:contest,questions:[]});
    if(u.pathname==='/manifest.json')return j(learningChapters.map(x=>({...x,titulo:'Classificações da receita e da despesa orçamentária'})));
    if(u.pathname==='/data/questoes-publicas.json')return j({version:1,contests:[{id:contest,nome:'Câmara dos Deputados'}],questions,learningChapters});
    if(u.pathname==='/data/avaliacao-reservada-camara-2026.json')return j({schemaVersion:1,contestId:contest,reservedQuestionIds:[]});
    if(u.pathname==='/data/catalogo-materias-por-concurso.json')return j({contests:[{concursoId:contest,subjects:[]}]});
    const f=path.resolve(root,u.pathname.slice(1));
    if(f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile())return route.fulfill({path:f});
    return route.fulfill({status:404});
   });
   await p.goto(origin+'/questoes.html');
   await p.locator('#qs-pool').selectOption('aprendizagem');
   await p.locator('#qs-capitulo').waitFor();
   assert.equal(await p.locator('#qs-capitulo-value').innerText(),'8');
   await p.getByRole('button',{name:'Diminuir capítulo'}).click();
   assert.equal(await p.locator('#qs-capitulo-value').innerText(),'7');
   await p.getByRole('button',{name:'Aumentar capítulo'}).click();
   await p.getByRole('button',{name:'20',exact:true}).click();
   assert.equal(await p.locator('#qs-count').inputValue(),'20');
   assert.equal(await p.locator('#qs-start').isEnabled(),true);
   const geometry=await p.evaluate(()=>{
    const panel=document.querySelector('#qs-config').getBoundingClientRect();
    const elements=[...document.querySelectorAll('#qs-config fieldset,#qs-config select,#qs-config .qs-options label,#qs-config .qs-count-row,#qs-config .qs-chapter-picker')];
    const spill=elements.filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden').flatMap(x=>{
     const b=x.getBoundingClientRect();return b.width>0&&(b.left<panel.left-1||b.right>Math.min(panel.right,innerWidth)+1)?[x.id||x.textContent.trim().slice(0,65)]:[];
    });
    return {spill, footerHeight:document.querySelector('.qs-builder-footer').offsetHeight, modalGap:getComputedStyle(document.querySelector('.qs-mode-options')).columnGap,controls:[...document.querySelectorAll('#qs-config select:not([hidden])')].filter(x=>x.offsetHeight).map(x=>x.offsetHeight)};
   });
   assert.deepEqual(geometry.spill,[],width+'px: elementos ultrapassaram o contêiner');
   assert.ok(geometry.controls.every(h=>h>=44),width+'px: controles muito baixos');
   assert.equal(geometry.modalGap,'8px');
   assert(geometry.footerHeight<145,width+'px: espaço vertical excessivo antes do botão');
   assert.equal(writes,0);
   if(process.env.SCREENSHOT_DIR&&[390,900].includes(width))await p.locator('#qs-config').screenshot({path:path.join(process.env.SCREENSHOT_DIR,engine.name()+'-'+width+'.png')});
   await p.close();
   console.log(engine.name()+' '+width+'px: grade contida, seletor, avanço de capítulo e quantidade funcionando.');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
