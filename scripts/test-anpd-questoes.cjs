/* ANPD na tela Questões: link para os simulados reservados e fila de retestes. Dados sintéticos, sem respostas reais. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const quizSource=fs.readFileSync(path.join(root,'web/15-questoes-ui.js'),'utf8');
const quizHtml=fs.readFileSync(path.join(root,'questoes.html'),'utf8');
const QuestionVariety=require(path.join(root,'web/15a-question-variety.js'));

const blockStart=quizSource.indexOf('// Fila de retestes: item reservado a simulado');
const blockEnd=quizSource.indexOf('const MORNING_MAX=50');
assert(blockStart>=0&&blockEnd>blockStart,'bloco de auxiliares da ANPD presente');
const block=quizSource.slice(blockStart,blockEnd).replace(/^const /gm,'var ').replace(/^let /gm,'var ');

function fakeElement(){return {hidden:true,textContent:''};}
function context({privateOrigin=true,loggedIn=true,contestId='anpd-2026',respond}={}){
 const elements={'qs-anpd-simulado-entry':fakeElement(),'qs-anpd-simulado-status':fakeElement()};
 const calls=[];
 const ctx={Map,Set,Promise,JSON,Number,Date,
  privateOrigin,loggedIn,data:{map:new Map()},
  $:id=>elements[id],contest:()=>({id:contestId}),
  fetch:(url,init)=>{calls.push({url,init});return Promise.resolve(respond(JSON.parse(init.body)));}};
 vm.runInNewContext(block,ctx);
 return {ctx,elements,calls};
}
const plain=value=>JSON.parse(JSON.stringify(value));
const ok=payload=>({ok:true,status:200,json:async()=>payload});
const flush=()=>new Promise(resolve=>setTimeout(resolve,0));

(async()=>{
 // 1. HTML: entrada própria, oculta por padrão, apontando para a página logada do Worker.
 const entry=quizHtml.match(/<p id="qs-anpd-simulado-entry"[^>]*>[\s\S]*?<\/p>/)?.[0]||'';
 assert(entry.includes(' hidden'),'entrada dos simulados da ANPD começa oculta');
 assert(entry.includes('href="/simulado-anpd.html"'),'link para /simulado-anpd.html');
 assert(!/simulado-camara|camara-2026/.test(entry),'a entrada da ANPD não fala da Câmara');
 assert(/A, B, C1 e C2/.test(entry),'nomeia as quatro baterias');
 assert(!quizHtml.includes('href="/simulado-camara.html"'),'a Câmara continua sem link novo na tela Questões');

 // 2. Só com login, só na versão autenticada e só com a ANPD escolhida.
 const payloads={
  A:{battery:'A',available:true,itemCount:50,total:50,reason:'ready'},
  B:{battery:'B',available:false,itemCount:68,total:70,reason:'previously-exposed'},
  C1:{battery:'C1',available:true,itemCount:120,total:120,reason:'in-progress'},
  C2:{battery:'C2',available:false,itemCount:0,reason:'not-reserved'}
 };
 for(const variant of [{loggedIn:false},{privateOrigin:false},{contestId:'camara-2026'},{contestId:'cgu-2026'}]){
  const {ctx,elements,calls}=context({...variant,respond:body=>ok(payloads[body.battery])});
  ctx.renderAnpdSimuladoEntry();await flush();
  assert.equal(elements['qs-anpd-simulado-entry'].hidden,true,'sem link: '+JSON.stringify(variant));
  assert.equal(calls.length,0,'sem consulta de disponibilidade: '+JSON.stringify(variant));
 }
 {
  const {ctx,elements,calls}=context({respond:body=>ok({...payloads[body.battery],questionIds:['anpd3-segredo'],correctAnswer:'C'})});
  ctx.renderAnpdSimuladoEntry();
  assert.equal(elements['qs-anpd-simulado-entry'].hidden,false,'ANPD logada mostra o link');
  assert.match(elements['qs-anpd-simulado-status'].textContent,/Verificando/);
  await flush();await flush();
  assert.equal(calls.length,4,'uma consulta por bateria');
  assert.deepEqual(calls.map(c=>JSON.parse(c.init.body).battery),['A','B','C1','C2']);
  for(const c of calls){
   assert.equal(c.url,'/v1/study/anpd-assessment/availability','rota da ANPD, não a da Câmara');
   assert.equal(c.init.method,'POST');assert.equal(c.init.credentials,'same-origin');
   assert.equal(c.init.headers['X-Quiz-Sync'],'1');
   assert.deepEqual(JSON.parse(c.init.body).localExposureIds,[],'nenhum id enviado');
  }
  const text=elements['qs-anpd-simulado-status'].textContent;
  assert.equal(text,'A pronta (50 itens) · B já exposta · C1 em andamento · C2 sem reserva.');
  assert(!/anpd3-|segredo|correctAnswer|gabarito/i.test(text),'texto sem ids nem gabarito');
  const stored=JSON.stringify([...ctx.anpdSimuladoAvailability.values()]);
  assert(!stored.includes('anpd3-segredo')&&!stored.includes('correctAnswer'),'a tela guarda só estado e contagens');
  // Dentro de 30 s, não consulta de novo.
  ctx.renderAnpdSimuladoEntry();await flush();
  assert.equal(calls.length,4,'disponibilidade reaproveitada por 30 s');
 }
 {
  const {ctx,elements}=context({respond:()=>({ok:false,status:503,json:async()=>({error:'x'})})});
  ctx.renderAnpdSimuladoEntry();await flush();await flush();
  assert.equal(elements['qs-anpd-simulado-status'].textContent,'A sem verificação · B sem verificação · C1 sem verificação · C2 sem verificação.');
  assert.equal(elements['qs-anpd-simulado-entry'].hidden,false,'falha do servidor mantém o link (a página verifica de novo)');
 }
 {
  const {ctx,elements}=context({respond:()=>({ok:false,status:401,json:async()=>({})})});
  ctx.renderAnpdSimuladoEntry();await flush();await flush();
  assert.equal(elements['qs-anpd-simulado-entry'].hidden,true,'sessão expirada esconde o link');
 }
 // Resposta adulterada (bateria trocada ou sem available booleano) vira "sem verificação".
 {
  const {ctx}=context({respond:()=>ok({})});
  assert.deepEqual(plain(ctx.anpdSimuladoBatteryState('A',{battery:'B',available:true})),{battery:'A',state:'unknown'});
  assert.deepEqual(plain(ctx.anpdSimuladoBatteryState('A',{battery:'A',available:'sim'})),{battery:'A',state:'unknown'});
 }
 // O link é renderizado a cada troca de concurso (updateSuggestions) e a Câmara continua com o fluxo dela.
 const suggestions=quizSource.slice(quizSource.indexOf('async function updateSuggestions('),quizSource.indexOf('// Fila de retestes: item reservado'));
 assert(suggestions.includes('renderAnpdSimuladoEntry();'),'link atualizado com a troca de concurso');
 assert(quizSource.includes("fetch('/v1/study/assessment/availability'"),'avaliação da Câmara intacta');
 assert(quizSource.includes("contest()?.id!=='camara-2026'?'Selecione Câmara dos Deputados para esta bateria reservada.'"),'avaliação reservada continua só da Câmara');
 console.log('link dos simulados reservados da ANPD: só ANPD, só logado, sem ids nem gabarito: ok');

 // 3. Fila de retestes habilitada para a ANPD (Dataprev arquivada continua fora).
 assert(/if\(!loggedIn\|\|!exam\|\|exam==='dataprev-2026'\)return;/.test(suggestions),'ANPD consulta a fila de retestes; Dataprev não');
 assert(!/exam==='anpd-2026'\)return/.test(suggestions),'a ANPD não sai mais antes da fila');
 assert(suggestions.includes('retestEligibleQuestion(question)'),'a fila filtra cada item pela regra de elegibilidade');
 assert(suggestions.includes('QuestionVariety.siblingBlockedIds('),'a fila respeita os irmãos respondidos neste navegador');
 assert(suggestions.includes('dedupeSiblingTopics('),'cada grupo de irmãos entra uma vez na fila');
 assert(suggestions.includes('!siblingBlocked.has(item.repeatQuestionId)'),'repetição também respeita irmãos');
 {
  const {ctx}=context({respond:()=>ok({})});
  assert.equal(ctx.retestEligibleQuestion({id:'r',origin:'real'}),true,'item real normal volta como reteste');
  assert.equal(ctx.retestEligibleQuestion({id:'a',origin:'autoral'}),true,'autoral de aprendizagem volta como reteste');
  assert.equal(ctx.retestEligibleQuestion({id:'res',origin:'real',reserved:'A'}),false,'item reservado não volta');
  assert.equal(ctx.retestEligibleQuestion({id:'ined',origin:'autoral-inedito'}),false,'autoral inédito não volta');
  assert.equal(ctx.retestEligibleQuestion({id:'nc',origin:'real',diagnosticoCompetitivo:false}),false,'item fora do diagnóstico não volta');
  assert.equal(ctx.retestEligibleQuestion(undefined),false);
  ctx.data.map=new Map([
   ['s1',{id:'s1',siblingGroup:'g1'}],['s2',{id:'s2',siblingGroup:'g1'}],['s3',{id:'s3',siblingGroup:'g2'}],['x',{id:'x'}]]);
  const deduped=ctx.dedupeSiblingTopics([{title:'t1',ids:['s1','x']},{title:'t2',ids:['s2','s3']}]);
  assert.deepEqual(plain(deduped.map(t=>t.ids)),[['s1','x'],['s3']],'o segundo irmão do grupo sai da fila');
 }
 // Irmão respondido há menos de 7 dias bloqueia o outro; depois de 7 dias, ele volta como reteste espaçado.
 {
  const now=Date.parse('2027-01-20T12:00:00Z'),day=86400000;
  const catalog=new Map([['s1',{id:'s1',siblingGroup:'g1'}],['s2',{id:'s2',siblingGroup:'g1'}]]);
  const pool=[catalog.get('s2')];
  assert.deepEqual([...QuestionVariety.siblingBlockedIds(pool,[{questionId:'s1',answeredAt:now-6*day}],catalog,now)],['s2']);
  assert.deepEqual([...QuestionVariety.siblingBlockedIds(pool,[{questionId:'s1',answeredAt:now-7*day}],catalog,now)],[]);
 }
 console.log('fila de retestes da ANPD: sem reservados, sem inéditos, sem item fora do diagnóstico, irmãos espaçados: ok');
})().catch(error=>{console.error(error);process.exit(1);});
