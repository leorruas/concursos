/* Regressão da entrada de Questões: casos sintéticos, sem sessão ou dados reais. */
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const origin='https://concurso-estudo.leoruas.workers.dev',exam='camara-2026';
const ids=['P1','P2'].flatMap((part,block)=>Array.from({length:90},(_,i)=>({
 id:'cam26-simp'+(block+1)+'-'+String(i+1).padStart(3,'0'),examPart:part
})));
const question=(q)=>({...q,concursoId:exam,format:'CE',subjectId:'comunicacao',subjectName:'Comunicação',statement:'Questão sintética '+q.id});
const pool=[...ids.map(question),question({id:'variante-sintetica'})];
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try{
  for(const width of [390,1280]){
   const p=await browser.newPage({viewport:{width,height:820}});
   p.setDefaultTimeout(7000);
   let finished=false, writes=0, linkedFetches=0;
   await p.route('**/*',async route=>{
    const u=new URL(route.request().url()),json=v=>route.fulfill({json:v});
    if(u.origin!==origin)return route.abort();
    if(route.request().method()==='POST')writes++;
    if(u.pathname==='/v1/session')return json({authenticated:true});
    if(u.pathname.includes('choice-catalog')||u.pathname.includes('15c-choice-practice'))linkedFetches++;
    if(u.pathname.endsWith('/study/unified'))return json({adaptive:{asOf:'2026-12-16',exposedQuestionIds:finished?ids.map(q=>q.id):[],
     recommendations:finished?[{state:'review-pending',nextReview:'2026-12-16',title:'Tema fictício',questionIds:['variante-sintetica']}]:[]}});
    if(u.pathname.startsWith('/v1/'))return json({version:1,concursoId:exam,questions:[]});
    if(u.pathname==='/manifest.json')return json([]);
    if(u.pathname==='/data/questoes-publicas.json')return json({version:1,contests:[{id:exam,nome:'Câmara sintética'}],questions:pool});
    if(u.pathname==='/data/avaliacao-reservada-camara-2026.json')return json({schemaVersion:1,contestId:exam,reservedQuestionIds:[]});
    if(u.pathname==='/data/catalogo-materias-por-concurso.json')return json({contests:[{concursoId:exam,subjects:[]}]});
    const file=path.resolve(root,u.pathname.slice(1));
    if(file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile())return route.fulfill({path:file});
    return route.fulfill({status:404});
   });
   await p.goto(origin+'/questoes.html');
   const mock=p.getByRole('button',{name:/Simulado Câmara · Divulgação Institucional/});
   await mock.waitFor();
   assert.equal(await p.getByText(/Outras bancas/).count(),0);
   assert.equal(await p.locator('#qs-concurso').isVisible(),true);
   finished=true;
   await p.reload();
   await p.getByRole('button',{name:/Antes de estudar · Retestes vencidos/}).waitFor();
   assert.equal(await mock.count(),0);
   await p.getByRole('button',{name:/Antes de estudar · Retestes vencidos/}).click();
   assert.match(await p.locator('#qs-statement').innerText(),/variante-sintetica/);
   assert.equal(writes,0);
   assert.equal(linkedFetches,0);
   await p.close();
   console.log(width+'px: sem piloto por PDF; simulado fixo sai após exposição completa e reteste abre.');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
