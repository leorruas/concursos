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
const makeItem=(id,n,opts={})=>({id,format:'MCQ',annulled:false,locator:id,statement:'Questão '+id,
 choices:Array.from({length:n},(_,i)=>({label:String.fromCharCode(65+i),text:'Opção '+(i+1)})),
 correctChoice:'B',...opts});
const questions=[makeItem('quatro',4,{context:'Texto-base sintético.'}),makeItem('cinco',5,{correctChoice:'E'}),
 makeItem('anulada',4,{annulled:true,correctChoice:null}),makeItem('desconhecida',4,{format:'OTHER'})];
const linked={id:'linked',format:'LINKED_MCQ',annulled:false,locator:'Item 1, página 1',
 cadernoUrl:'https://conhecimento.fgv.br/teste-sintetico.pdf#page=1',choices:['A','B','C','D'].map(label=>({label}))};
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST_PATH});
 try {
  const page=await browser.newPage({viewport:{width:390,height:820}});page.setDefaultTimeout(5000);

  let historyWrites=0;
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!==base)return route.abort();
   const json=data=>route.fulfill({json:data});
   if(u.pathname==='/v1/session')return json({authenticated:true});
   if(u.pathname.endsWith('/study/choice-catalog')){
    if(route.request().method()==='POST'){
     assert.deepEqual(route.request().postDataJSON(),{id:linked.id,answer:'A'});
     return json({correct:false,correctChoice:'B',topic:'Tema sintético',answerKeyUrl:'https://conhecimento.fgv.br/gabarito-teste.pdf#page=2'});
    }
    if(u.searchParams.has('prova'))return json({questions:u.searchParams.get('prova')==='vinculada'?[linked]:questions});
    return json({version:'a'.repeat(64),sources:[{id:'teste',title:'Prova fictícia'},{id:'vinculada',title:'Caderno externo'}]});
   }
   if(u.pathname.endsWith('/study/camara-official')||u.pathname.endsWith('/study/cgu-catalog'))return json({version:1,concursoId:exam,questions:[]});
   if(u.pathname.startsWith('/v1/')){
    if(route.request().method()==='POST')historyWrites++;
    return json({});
   }
   if(u.pathname==='/manifest.json')return json([]);
   if(u.pathname==='/data/questoes-publicas.json')return json({version:1,contests:[config],questions:[item]});
   if(u.pathname==='/data/avaliacao-reservada-camara-2026.json')return json({schemaVersion:1,contestId:exam,reservedQuestionIds:[]});
   if(u.pathname==='/data/catalogo-materias-por-concurso.json')return json({contests:[{concursoId:exam,subjects:[]}]});
   const local=path.resolve(root,u.pathname.slice(1));
   if(!local.startsWith(root+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404});
   return route.fulfill({path:local});
  });
  await page.goto(base+'/questoes.html');
  await page.getByText('Outras bancas · FGV e FCC').click();
  await page.getByRole('button',{name:'Listar provas para praticar'}).click();
  await page.getByRole('button',{name:'Abrir prova'}).click();
  const labels=page.locator('#choice-options input');
  const feedback=page.locator('#choice-feedback');
  await page.getByText('Texto-base sintético.').waitFor();
  assert.equal(await labels.count(),4);
  assert.equal(await feedback.innerText(),'');
  await labels.nth(1).check();
  await page.getByRole('button',{name:'Conferir resposta'}).click();
  assert.match(await feedback.innerText(),/Acertou.*B/);
  await page.locator('#choice-next').click();
  assert.equal(await labels.count(),5);
  await labels.nth(0).check();
  await page.getByRole('button',{name:'Conferir resposta'}).click();
  assert.match(await feedback.innerText(),/Errou.*E/);
  await page.locator('#choice-next').click();
  assert.match(await feedback.innerText(),/anulada/);
  assert.equal(await page.locator('#choice-options input:enabled').count(),0);
  await page.locator('#choice-next').click();
  await page.getByText(/Formato de questão não suportado/).waitFor();
  await page.locator('#choice-source').selectOption('vinculada');
  await page.getByRole('button',{name:'Abrir prova'}).click();
  await page.getByRole('link',{name:/caderno oficial/}).waitFor();
  assert.equal(await page.locator('#choice-key').isVisible(),false);
  assert.equal(await page.locator('#choice-feedback').innerText(),'');
  await labels.nth(0).check();
  await page.getByRole('button',{name:'Conferir resposta'}).click();
  await page.getByRole('link',{name:'Consultar gabarito oficial'}).waitFor();
  assert.match(await feedback.innerText(),/Errou.*B.*Tema sintético/);
  assert.equal(historyWrites,0);
  assert.equal(await page.locator('#qs-answer-form input[name=qs-answer][value=C]').count(),1);
  console.log('OK: tela estreita, A–D, A–E, contexto, gabarito, anulação, rejeição desconhecida e sem modificar C/E.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
