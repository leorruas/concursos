/* Baterias de concurso; a fonte pública contém apenas enunciados revisados. */
(function(){
'use strict';
const $=id=>document.getElementById(id),WORKER='https://concurso-estudo.leoruas.workers.dev';
const STORE='concursos-quiz-sessoes-v1',ACTIVE='concursos-quiz-ativa-v1';
const LOGIN_BATCH='concursos-quiz-retorno-login';
const privateOrigin=location.origin===WORKER;
const publicOriginNotice=$('qs-public-origin');
if(publicOriginNotice&&!privateOrigin){
 const account=$('qs-open-account');
 const target=new URL('/questoes.html',WORKER);
 const selectedContest=new URLSearchParams(location.search).get('concurso');
 if(selectedContest && selectedContest!=='dataprev-2026')target.searchParams.set('concurso',selectedContest);
 target.hash=location.hash;
 if(account)account.href=target.href;
 publicOriginNotice.hidden=false;
}
let cguCatalogLoaded=false;
// Questões oficiais C/E da área logada chegam sem gabarito; o servidor corrige cada uma depois da resposta.
// O gabarito e o comentário recebidos ficam só na memória desta aba.
const serverGraded=new Map();
const keyOf=q=>['C','E'].includes(q?.correctAnswer)?q.correctAnswer:serverGraded.get(q?.id)?.correctAnswer;
const explanationOf=q=>typeof q?.explanation==='string'&&q.explanation?q.explanation:serverGraded.get(q?.id)?.explanation||'';
const needsServerGrade=q=>Boolean(q)&&q.format==='CE'&&!['C','E'].includes(q.correctAnswer);
// Cada acervo logado tem a própria rota de correção; a da Câmara continua a padrão.
const OFFICIAL_GRADE_ROUTES={'anpd-2026':'/v1/study/anpd-official'};
const AUTORAL_LABEL='Item autoral, não oficial';
// Concursos sem Meus Resultados no servidor: as respostas são registradas, mas não há revisão de simulado.
// A ANPD saiu desta lista quando o Worker passou a aceitar anpd-2026 nos resultados (lote 5).
const WITHOUT_PRIVATE_RESULTS=new Set([]);
const isAutoral=q=>q?.origin==='autoral';
const officialGradeRoute=q=>OFFICIAL_GRADE_ROUTES[q?.concursoId]||'/v1/study/camara-official';
async function gradeOnServer(q,answer){
 const r=await fetch(officialGradeRoute(q),{method:'POST',credentials:'same-origin',cache:'no-store',
  headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},body:JSON.stringify({id:q.id,answer})});
 if(r.status===401){loggedIn=false;throw Error('Sessão GitHub expirada. Entre de novo para corrigir esta questão.');}
 if(!r.ok)throw Error('Não foi possível corrigir agora. A resposta não foi registrada; tente de novo.');
 const g=await r.json();
 if(g?.id!==q.id||!['C','E'].includes(g.correctAnswer))throw Error('Correção inválida do servidor.');
 serverGraded.set(q.id,{correctAnswer:g.correctAnswer,explanation:typeof g.explanation==='string'?g.explanation:''});
 return g.correctAnswer;
}
let data=null,session=null,loggedIn=false,manifest=new Map(),chapterCatalog=null,shownAt=null;
let seenByContest=new Map(), retestsByContest=new Map(), reviewQueueLoaded=new Set(), suggestionRequest=0;
let reservedQuestionIds=new Set();
let afterStudyCardBatch=null,afterStudyCardRequest=null;
// practiceStatus 'retirada-escopo-cgu': item segue no banco (ID, enunciado e histórico intactos), mas sai do treino, reteste, bateria e simulado.
const assessmentAvailabilityCache=new Map(),assessmentAvailabilityRequests=new Map();
const singleSubjectRanges=new Map();
const contentOrder=new Intl.Collator('pt-BR',{numeric:true});
const elem=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=String(text);return e;};
const toggle=(id,show)=>{$(id).hidden=!show;};
function appendInlineMarkdown(parent,text){
 const source=String(text||''),pattern=/(\*\*|__)(.+?)\1|`([^`]+)`/g;
 let cursor=0,match;
 while((match=pattern.exec(source))){
  if(match.index>cursor)parent.append(document.createTextNode(source.slice(cursor,match.index)));
  if(match[2]!==undefined){const strong=elem('strong');appendInlineMarkdown(strong,match[2]);parent.append(strong);}
  else parent.append(elem('code',match[3]));
  cursor=pattern.lastIndex;
 }
 if(cursor<source.length)parent.append(document.createTextNode(source.slice(cursor)));
}
function explanationContent(markdown){
 const fragment=document.createDocumentFragment();
 const blocks=String(markdown||'').trim().split(/\n[\t ]*\n/).filter(Boolean);
 for(const block of blocks){
  const paragraph=elem('p');
  block.split(/\r?\n/).forEach((line,index)=>{if(index)paragraph.append(document.createElement('br'));appendInlineMarkdown(paragraph,line);});
  fragment.append(paragraph);
 }
 return fragment;
}
function readingStart(){
 const target=$('qs-reading-start');
 // Volta ao início da questão inclusive depois de uma correção longa.
 const top=target.getBoundingClientRect().top+window.scrollY-18;
 window.scrollTo({top:Math.max(0,top),behavior:'instant'});
 target.focus({preventScroll:true});
}
function playing(on){document.body.classList.toggle('qs-is-playing',on);}

const status=t=>{$('qs-status').textContent=t;};
const selected=name=>document.querySelector('input[name="'+name+'"]:checked')?.value||$(name)?.value||'';
function storeRead(){try{const x=JSON.parse(localStorage.getItem(STORE)||'[]');return Array.isArray(x)?x:[];}catch{return [];}}
// Mantém as 50 sessões mais recentes, mas nunca descarta uma sessão que ainda tenha resposta sem
// confirmação do servidor ou conclusão de simulado a enviar: cortar ali apagava a fila pendente.
function keepRecentSessions(all){
 const recent=new Set(all.slice(-50));
 return all.filter(s=>recent.has(s)||
  (s.mode!=='avaliacao'&&(s.answers||[]).some(a=>a.mode!=='avaliacao'&&!a.synced))||
  (s.mode==='simulado'&&s.finishedAt&&!s.completionSynced&&!WITHOUT_PRIVATE_RESULTS.has(s.concursoId)));
}
function storeWrite(){
 if(!session)return;
 const all=storeRead(),previous=all.find(x=>x.id===session.id);
 const saved=new Map((previous?.answers||[]).filter(a=>a.synced).map(a=>[a.id,a]));
 for(const answer of session.answers||[]){
  const stored=saved.get(answer.id);if(!stored)continue;
  answer.synced=true;if(stored.serverConfirmedAt)answer.serverConfirmedAt=stored.serverConfirmedAt;
 }
 const next=all.filter(x=>x.id!==session.id);next.push(session);
 localStorage.setItem(STORE,JSON.stringify(keepRecentSessions(next)));localStorage.setItem(ACTIVE,session.id);
}
function id(){
 if(globalThis.crypto?.randomUUID)return crypto.randomUUID();
 const b=new Uint8Array(16);(globalThis.crypto?.getRandomValues?crypto.getRandomValues(b):b.forEach((_,i)=>b[i]=Math.floor(Math.random()*256)));
 b[6]=b[6]&15|64;b[8]=b[8]&63|128;
 const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
 return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}

/* Ordenação editorial de leituras: não é índice de retenção. */
function quizPriorityGroups(attempts,questionsById,contestId,cutoff=0){
 const groups=new Map();
 for(const a of attempts){
  if(a.concursoId!==contestId||(cutoff&&Number(a.answeredAt)<cutoff))continue;
  const q=questionsById.get(a.questionId);
  if(!q?.articleId||q.concursoId!==contestId)continue;
  const error=a.result==='incorrect',unsure=a.result==='correct'&&a.confidence==='insecure',blank=a.result==='blank';
  const assisted=a.result==='correct'&&(a.consulted===true||a.feedbackBefore===true);
  if(!error&&!unsure&&!blank&&!assisted)continue;
  // Acerto com apoio é uma oportunidade de reteste independente, sem equivaler a erro.
  const weight=error?(a.confidence==='secure'?8:6):blank?1:Math.max(unsure?2:0,assisted?3:0);
  const g=groups.get(q.articleId)||{articleId:q.articleId,score:0,errors:0,secureErrors:0,uncertainCorrect:0,blanks:0,sections:new Map()};
  g.score+=weight;
  if(error){g.errors++;if(a.confidence==='secure')g.secureErrors++;}
  if(unsure)g.uncertainCorrect++;
  if(blank)g.blanks++;
  if(assisted)g.assistedCorrect=(g.assistedCorrect||0)+1;
  const sec=q.section||'';
  g.sections.set(sec,(g.sections.get(sec)||0)+weight);
  groups.set(q.articleId,g);
 }
 return [...groups.values()].map(g=>({...g,section:[...g.sections].sort((a,b)=>b[1]-a[1])[0]?.[0]||''})).sort((a,b)=>b.score-a.score||b.secureErrors-a.secureErrors||b.errors-a.errors||a.articleId.localeCompare(b.articleId));
}
function quizPriorityReason(g){
 const parts=[];
 if(g.errors)parts.push(g.errors+' erro'+(g.errors===1?'':'s')+(g.secureErrors?' ('+g.secureErrors+' com segurança declarada)':''));
 if(g.uncertainCorrect)parts.push(g.uncertainCorrect+' acerto'+(g.uncertainCorrect===1?'':'s')+' inseguro'+(g.uncertainCorrect===1?'':'s'));
 if(g.blanks)parts.push(g.blanks+' em branco');
 if(g.assistedCorrect)parts.push(g.assistedCorrect+' acerto'+(g.assistedCorrect===1?'':'s')+' com consulta ou correção prévia');
 return parts.join(' · ');
}
function quizArticleLink(articleId,section,contestId){
 const m=manifest.get(articleId);
 return (privateOrigin?WORKER+'/estudo/':'index.html')+'#/artigo/'+encodeURIComponent(m?.articleSlug||articleId)+'?concurso='+encodeURIComponent(contestId)+(section?'&secao='+encodeURIComponent(section):'');
}
function quizArticleName(articleId){
 const m=manifest.get(articleId);return m?.tituloExibicao||m?.titulo||'Artigo de estudo';
}
// Recebe só IDs que o servidor confirmou no corpo da resposta (ver confirmedQuizAttemptIds).
function markSynced(attemptIds){
 const ids=new Set(attemptIds),all=storeRead(),at=Date.now();let matched=false;
 for(const row of all)for(const a of row.answers||[])if(ids.has(a.id)){a.synced=true;a.serverConfirmedAt=at;matched=true;}
 if(matched)localStorage.setItem(STORE,JSON.stringify(keepRecentSessions(all)));
 if(session)for(const a of session.answers||[])if(ids.has(a.id)){a.synced=true;a.serverConfirmedAt=at;}
 renderSyncLedger();
}

function shuffle(a){let x=a.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function contest(){return data?.contests.find(c=>c.id===$('qs-concurso').value);}
function available(){const learning=selected('qs-pool')==='aprendizagem';return data?.questions.filter(q=>q.concursoId===contest()?.id&&q.format==='CE'&&!['supplemental-post-edital','retirada-escopo-cgu','reservada-simulado-cgu'].includes(q.practiceStatus)&&!reservedQuestionIds.has(q.id)&&(!q.officialSource||loggedIn)&&(learning?q.learningTrack==='aprendizagem-orcamento-camara-2026':!q.learningTrack))||[];}
function answeredQuestionIds(contestId){
 return new Set(storeRead().filter(s=>s.concursoId===contestId).flatMap(s=>(s.answers||[]).map(a=>a.questionId)));
}
function retestQuestionIds(contestId){
 const ids=new Set();
 for(const bySubject of retestsByContest.get(contestId)?.values()||[])for(const id of bySubject)ids.add(id);
 return ids;
}
// Ligações secundárias (ANPD, secondaryLinks): o item entra também no filtro da matéria e do capítulo de cada
// subitem secundário, uma vez só por seleção. Sem secondaryLinks (Câmara), vale só a matéria principal.
function inSubject(q,subjectId){
 return q.subjectId===subjectId||(Array.isArray(q.secondaryLinks)&&q.secondaryLinks.some(l=>l?.subjectId===subjectId));
}
function inSubjectRange(q,subjectId,range){
 if(!range)return false;
 if(q.subjectId===subjectId&&range.ids.has(q[range.field]))return true;
 return range.field==='articleId'&&Array.isArray(q.secondaryLinks)&&
  q.secondaryLinks.some(l=>l?.subjectId===subjectId&&range.ids.has(l.articleId));
}
function customSubjects(){
 return new Set([...$("qs-custom").querySelectorAll("input:checked")].map(input=>input.value));
}
function eligible(){
 let a=available();
 const mode=selected('qs-mode'),examId=contest()?.id;
 if(mode==='reteste'){
  const retests=retestQuestionIds(examId);
  const seen=new Set([...answeredQuestionIds(examId),...(seenByContest.get(examId)||[])]);
  a=a.filter(q=>retests.has(q.id)&&!seen.has(q.id));
 }
 const scope=selected('qs-scope'),subjectScope=scope==='single'||scope==='custom';
 if(scope==='custom'){
  const subjects=customSubjects();
  a=a.filter(q=>[...subjects].some(subject=>inSubject(q,subject)));
 }
 if(scope==='single'){
  const range=singleSubjectRanges.get($('qs-unidade').value),subject=$('qs-materia').value;
  a=a.filter(q=>inSubjectRange(q,subject,range));
 }
 if(subjectScope){
  const filter=selected('qs-content-filter')||'algorithm';
  if(filter==='unanswered'){
   const seen=new Set([...answeredQuestionIds(examId),...(seenByContest.get(examId)||[])]);
   a=a.filter(q=>!seen.has(q.id));
  }else if(filter==='retests'){
   const retests=retestQuestionIds(examId);
   const seen=new Set([...answeredQuestionIds(examId),...(seenByContest.get(examId)||[])]);
   a=a.filter(q=>retests.has(q.id)&&!seen.has(q.id));
  }
 }
 const level=$('qs-difficulty-filter').value;
 return level?a.filter(q=>q.estimatedDifficulty===level):a;
}
function updateSubjects(){
 const select=$('qs-materia'),count=new Map(),items=available();items.forEach(q=>{const val=count.get(q.subjectId)||{label:q.subjectName||q.subjectId,n:0};val.n++;count.set(q.subjectId,val);});
 // Item com ligação secundária a outra matéria conta também nela (uma vez por matéria).
 items.forEach(q=>{for(const sid of new Set((Array.isArray(q.secondaryLinks)?q.secondaryLinks:[]).map(l=>l?.subjectId).filter(sid=>sid&&sid!==q.subjectId))){
  const val=count.get(sid)||{label:sid,n:0};val.n++;count.set(sid,val);}});
 select.replaceChildren(...[...count.entries()].sort((a,b)=>a[1].label.localeCompare(b[1].label,'pt-BR')).map(([key,v])=>{const o=elem('option',v.label+' ('+v.n+')');o.value=key;return o;}));
 const choices=[...select.options].map(option=>{
  const label=elem('label'), checkbox=elem('input');
  checkbox.type='checkbox';
  checkbox.value=option.value;
  label.append(checkbox, document.createTextNode(' '+option.textContent));
  return label;
 });
 $('qs-custom').replaceChildren(...choices);
 updateUnits();
}
let chapterIds=[],unmappedChapterQuestions=0;
// A ordem dos capítulos é a ordem editorial de articleIds no catálogo,
// usada pelos índices de matéria e pelo EPUB. Números do nome do arquivo
// são identificadores legados e não correspondem ao capítulo de leitura.
function quizChapterIds(catalog,contestId,subjectId){
 if(typeof document!=='undefined'&&selected('qs-pool')==='aprendizagem'&&contestId==='camara-2026'&&subjectId==='orcamento-publico')
  return (data?.learningChapters||[]).map(chapter=>chapter.articleId);
 const exam=catalog?.contests?.find(c=>c.concursoId===contestId);
 const subject=exam?.subjects?.find(s=>s.subjectId===subjectId);
 return Array.isArray(subject?.articleIds)
  ?[...new Set(subject.articleIds.filter(id=>typeof id==='string'&&id.trim())
   .map(id=>typeof manifest==='undefined'?id:manifest.get(id)?.articleRedirectTo||id))]:[];
}
function updateChapterDisplay(){
 const chapter=$('qs-capitulo'),value=Number(chapter.value);
 const control=$('qs-unidade'),selection='capitulo:'+value;
 if([...control.options].some(option=>option.value===selection))control.value=selection;
 $('qs-capitulo-value').textContent=String(value);
 $('qs-capitulo-prev').disabled=value<=Number(chapter.min);
 $('qs-capitulo-next').disabled=value>=Number(chapter.max);
 const range=singleSubjectRanges.get(control.value);
 const questionCount=available().filter(q=>inSubjectRange(q,$('qs-materia').value,range)).length;
 const articleId=chapterIds[value-1],article=articleId?manifest.get(articleId):null;
 const chapterName=article?.tituloExibicao||article?.titulo||'';
 const title=chapterName?' '+chapterName+'.':'';
 const omitted=unmappedChapterQuestions
  ?' '+unmappedChapterQuestions+' sem capítulo definido, fora da seleção.':'';
 const rangeLabel=value===1?'Capítulo 1':'Capítulos 1 a '+value;
 const countLabel=questionCount===1?'1 questão disponível':questionCount+' questões disponíveis';
 $('qs-capitulo-description').textContent=rangeLabel+' · '+countLabel+'.'+title+omitted;
}
function updateUnits(){
 const subjectId=$('qs-materia').value,examId=contest()?.id;
 const related=available().filter(q=>q.subjectId===subjectId);
 chapterIds=quizChapterIds(chapterCatalog,examId,subjectId);
 const legacy=[...manifest.values()].filter(a=>a.articleRedirectTo);
 const known=new Set(chapterIds);
 for(const a of legacy)if(known.has(a.articleRedirectTo))known.add(a.articleId);
 unmappedChapterQuestions=related.filter(q=>!known.has(q.articleId)).length;
 const max=chapterIds.length;
 const select=$('qs-unidade');
 select.replaceChildren();
 singleSubjectRanges.clear();
 for(let n=1;n<=max;n++){
  const ids=new Set(chapterIds.slice(0,n));
  for(const a of legacy)if(ids.has(a.articleRedirectTo))ids.add(a.articleId);
  const option=elem('option',String(n));option.value='capitulo:'+n;select.append(option);
  singleSubjectRanges.set(option.value,{field:'articleId',ids,unitId:null});
 }
 const slider=$('qs-capitulo');slider.min='1';slider.max=String(Math.max(1,max));slider.value=String(Math.max(1,max));
 $('qs-capitulo-label').textContent='Estudar até o capítulo';
 slider.setAttribute('aria-label','Até o capítulo, na ordem de leitura');
 if(max)updateChapterDisplay();
 else $('qs-capitulo-description').textContent='Não há sequência de capítulos para esta matéria no catálogo.';
 availability();
}
function localAssessmentExposureIds(){
 return [...new Set(storeRead().flatMap(saved=>saved.ids||[]))].filter(questionId=>reservedQuestionIds.has(questionId));
}
function requestAssessmentAvailability(poolId){
 if(assessmentAvailabilityRequests.has(poolId))return assessmentAvailabilityRequests.get(poolId);
 const request=fetch('/v1/study/assessment/availability',{method:'POST',credentials:'same-origin',cache:'no-store',
  headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},body:JSON.stringify({poolId,localExposureIds:localAssessmentExposureIds()})})
  .then(async response=>{
   const payload=await response.json();
   if(!response.ok||payload.poolId!==poolId||typeof payload.available!=='boolean')throw Error('Estado da bateria indisponível.');
   assessmentAvailabilityCache.set(poolId,{available:payload.available,itemCount:payload.itemCount,reason:payload.reason,checkedAt:Date.now()});
  }).catch(()=>assessmentAvailabilityCache.set(poolId,{available:false,itemCount:0,reason:'pool-unavailable',checkedAt:Date.now()}))
  .finally(()=>{
   assessmentAvailabilityRequests.delete(poolId);
   if(selected('qs-mode')==='avaliacao'&&$('qs-assessment-pool').value===poolId)availability();
  });
 assessmentAvailabilityRequests.set(poolId,request);return request;
}
function availability(){
 const focused=selected('qs-scope')==='single', custom=selected('qs-scope')==='custom', scopedSelection=focused||custom;
 const mode=selected('qs-mode'),assessmentMode=mode==='avaliacao',retestMode=mode==='reteste';
 toggle('qs-assessment-options',assessmentMode);
 toggle('qs-scope-field',!assessmentMode);toggle('qs-custom-wrap',!assessmentMode&&custom);
 toggle('qs-specific-range',!assessmentMode&&focused);
 toggle('qs-content-filter-wrap',!assessmentMode&&scopedSelection);
 $('qs-content-filter-title').textContent=custom?'Questões das matérias selecionadas':'Questões desta matéria';
 toggle('qs-count-field',!assessmentMode);toggle('qs-difficulty-field',!assessmentMode);
 $('qs-count').disabled=assessmentMode;$('qs-difficulty-filter').disabled=assessmentMode;
 const assessmentRadio=document.querySelector('input[name="qs-mode"][value="avaliacao"]');
 assessmentRadio.disabled=!privateOrigin||!loggedIn;
 $('qs-mode-description').textContent=assessmentMode
  ?'Bateria fixa de 100 questões reservadas. Sem consulta e sem correção antes do envio final.'
  :retestMode?'Questões inéditas do mesmo conceito, liberadas quando o ciclo de revisão vence.'
  :'Resolva e veja a explicação após cada resposta.';
 if(assessmentMode){
  const canCheck=privateOrigin&&loggedIn&&contest()?.id==='camara-2026';
  $('qs-availability').textContent=!privateOrigin?'Avaliação independente disponível somente na versão autenticada do estudo.'
   :!loggedIn?'Entre com GitHub para iniciar uma avaliação independente.'
   :contest()?.id!=='camara-2026'?'Selecione Câmara dos Deputados para esta bateria reservada.'
   :'Verificando a elegibilidade e a exposição anterior da bateria…';
  $('qs-start').disabled=true;
  if(canCheck){
   const poolId=$('qs-assessment-pool').value;
   const state=assessmentAvailabilityCache.get(poolId);
   if(state&&Date.now()-state.checkedAt<30000){
    $('qs-availability').textContent=state.available
     ?state.itemCount+' questões inéditas elegíveis para esta bateria.'
     :state.reason==='previously-exposed'?'A bateria já teve exposição anterior e não pode medir desempenho independente.':'A bateria está indisponível enquanto sua elegibilidade não for confirmada.';
    $('qs-start').disabled=!state.available;
   }else void requestAssessmentAvailability(poolId);
  }
  return;
 }
 toggle('qs-custom-wrap',custom);
 toggle('qs-materia-wrap',focused);
 toggle('qs-unidade-wrap',focused&&$('qs-unidade').options.length>0);
 const n=eligible().length;
 const total=available().length;
 const amounts=new Map();
 $('qs-availability').textContent=n
  ?(n===total?total+' questões disponíveis':n+' de '+total+' questões nesta seleção')+'.'
  :'Ainda não há questões disponíveis para esta seleção.';
 if(focused&&!chapterIds.length)$('qs-availability').textContent='Esta matéria ainda não tem capítulos registrados no catálogo editorial.';
 const contentFilter=scopedSelection?(selected('qs-content-filter')||'algorithm'):'algorithm';
 if(scopedSelection&&contentFilter==='unanswered')$('qs-content-filter-description').textContent='Questões que ainda não aparecem no seu histórico.';
 else if(scopedSelection&&contentFilter==='retests'){
  $('qs-content-filter-description').textContent='Filtra itens ainda não expostos de conceitos liberados pela fila de revisão sincronizada.';
  if(!n){
   if(loggedIn&&!reviewQueueLoaded.has(contest()?.id))$('qs-availability').textContent='Consultando a fila privada para localizar retestes vencidos neste recorte.';
   else if(!loggedIn&&!retestQuestionIds(contest()?.id).size)$('qs-availability').textContent='Entre na versão autenticada para consultar a fila privada de retestes vencidos.';
   else $('qs-availability').textContent=focused?'Não há retestes neste recorte. Amplie os capítulos ou consulte outra matéria.':'Não há retestes nas matérias selecionadas. Ajuste as matérias ou amplie a seleção.';
  }
 }else if(scopedSelection)$('qs-content-filter-description').textContent='O algoritmo continua escolhendo a bateria como de costume.';
 if(custom) for(const q of eligible()) amounts.set(q.subjectId,(amounts.get(q.subjectId)||0)+1);
 const subjects=custom?customSubjects():new Set();
 const retestQueuePending=contentFilter==='retests'&&(!loggedIn||!reviewQueueLoaded.has(contest()?.id));
 if(custom && subjects.size<2) $('qs-availability').textContent='Selecione pelo menos duas matérias.';
 else if(custom && amounts.size<subjects.size&&!retestQueuePending) $('qs-availability').textContent='Uma das matérias selecionadas ficou sem itens. Ajuste a dificuldade ou a seleção.';
 if(retestMode&&!n)$('qs-availability').textContent=!loggedIn
  ?'Entre na versão autenticada para consultar a fila privada de retestes vencidos.'
  :!reviewQueueLoaded.has(contest()?.id)
   ?'Consultando a fila sincronizada para verificar se há retestes vencidos.'
   :'Não há retestes vencidos com questão diferente neste recorte.';
 $('qs-start').disabled=n<1||(custom&&(subjects.size<2||amounts.size<subjects.size));
}
function choose(n, pool=eligible()){
 const examId=contest().id;
 const seenIds=new Set([...answeredQuestionIds(examId),...(seenByContest.get(examId)||[])]);
 // Irmãos (siblingGroup): um por bateria e, depois da resposta a um deles, o outro só volta 7 dias depois.
 const blocked=QuestionVariety.siblingBlockedIds(pool,storeRead().filter(s=>s.concursoId===examId).flatMap(s=>s.answers||[]),data.map);
 return QuestionVariety.pickVaried(blocked.size?pool.filter(q=>!blocked.has(q.id)):pool,n,{seenIds,catalog:available()});
}
function caseKey(question){return question?.caseId||question?.calibration?.caseId||null;}
function sharedCasePracticeIds(pool,seen){
 const cases=new Map();
 for(const q of pool){
  const caseId=caseKey(q);
  if(!caseId)continue;
  if(!cases.has(caseId))cases.set(caseId,[]);
  cases.get(caseId).push(q.id);
 }
 return [...cases.values()].find(ids=>ids.length>=2&&ids.every(id=>!seen.has(id)))||[];
}
function canShowAfterStudyCard(){
 return privateOrigin&&loggedIn&&contest()?.id==='camara-2026'&&!afterStudyCardBatch?.unauthorized;
}
function afterStudySession(exam,day){
 return storeRead().find(s=>s.concursoId===exam&&s.afterStudyDay===day);
}
function validAfterStudyQuestion(exam,id){
 const q=data?.map.get(id);
 return q?.concursoId===exam&&q.format==='CE'&&!q.annulled&&!reservedQuestionIds.has(id)&&
  !['supplemental-post-edital','retirada-escopo-cgu','reservada-simulado-cgu'].includes(q.practiceStatus);
}
function hasSuggestions(){
 return Array.from($('qs-suggestion-list').children).some(child=>!child.hidden);
}
function renderAfterStudyCard(){
 const card=$('qs-after-study-card');
 if(!canShowAfterStudyCard()){card.hidden=true;card.disabled=true;card.onclick=null;return;}
 const exam='camara-2026',day=studyDay(Date.now()),existing=afterStudySession(exam,day),
  state=afterStudyCardBatch?.day===day?afterStudyCardBatch:null;
 const ids=existing?.ids??state?.ids??[];
 const localAnswered=questionsAnsweredOn(exam,day);
 const count=existing?(existing.finishedAt?existing.answers.length:existing.ids.length-existing.answers.length)
  :ids.filter(id=>!localAnswered.has(id)).length;
 const availableIds=Boolean(ids.length)&&ids.every(id=>validAfterStudyQuestion(exam,id));
 const canOpen=Boolean(existing)||(availableIds&&count>0);
 const description=existing?.finishedAt?'Bateria concluída. Consulte suas respostas.'
  :existing?'Continue de onde parou. Correção ao final.'
  :canOpen?'Revisão de conteúdos já estudados há mais tempo sem treino. Correção ao final.'
  :availableIds?'As questões desta bateria já foram respondidas hoje.'
  :ids.length?'A bateria de hoje está indisponível no catálogo atual.'
  :state?.failed?'Não foi possível consultar a bateria de hoje. Tente recarregar a página.'
  :'A bateria de hoje ainda não está pronta';
 const action=existing?.finishedAt?'Rever respostas':existing?'Continuar bateria':canOpen?'Começar bateria':'';
 card.hidden=false;card.disabled=!canOpen;
 card.setAttribute('aria-label','Depois de estudar'+(action?' · '+action:''));
 for(const [id,value] of [
  ['qs-after-study-count',canOpen?(count+' '+(count===1?'questão':'questões')):''],
  ['qs-after-study-reason',description],
  ['qs-after-study-action',action]
 ]){
  const element=$(id);
  if(element.textContent!==value)element.textContent=value;
  element.hidden=!value;
 }
 card.onclick=canOpen?()=>{
  if(!canShowAfterStudyCard()||day!==studyDay(Date.now()))return;
  const params=new URLSearchParams({concurso:exam,depois:day,questoes:ids.join(',')});
  // Change the address only after the shared flow actually opens/continues the session.
  offerAfterStudyBatch(params,false,true);
  if(session?.concursoId===exam&&session.afterStudyDay===day)
   history.replaceState(null,'',location.pathname+location.search+'#'+params.toString().replace(/%2C/gi,','));
 }:null;
}
async function refreshAfterStudyCard(){
 if(!canShowAfterStudyCard()||afterStudyCardRequest||document.hidden)return;
 const day=studyDay(Date.now()),now=Date.now();
 if(afterStudyCardBatch?.day===day&&now-afterStudyCardBatch.checkedAt<60000)return;
 const request={day};afterStudyCardRequest=request;
 try{
  const response=await fetch('/v1/study/after-study-batch?concurso=camara-2026',{
   cache:'no-store',credentials:'same-origin'
  });
  if(response.status===401||response.status===403){
   afterStudyCardBatch={day,checkedAt:Date.now(),unauthorized:true};return;
  }
  if(!response.ok)throw Error('Bateria não disponível');
  const payload=await response.json();
  const ids=payload?.questionIds;
  if(payload?.studyDay!==day||!Array.isArray(ids)||ids.length>AFTER_STUDY_MAX||
   new Set(ids).size!==ids.length||ids.some(id=>typeof id!=='string'||!id.trim()))
   throw Error('Bateria inválida');
  afterStudyCardBatch={day,ids,checkedAt:Date.now()};
 }catch{
  afterStudyCardBatch={day,checkedAt:Date.now(),failed:true};
 }finally{
  if(afterStudyCardRequest===request)afterStudyCardRequest=null;
  renderAfterStudyCard();
  toggle('qs-suggestions',hasSuggestions());
 }
}
function renderSuggestions(review,repeat,weekly){
 const list=$('qs-suggestion-list'), exam=contest();
 for(const node of Array.from(list.children))if(node.id!=='qs-after-study-card')node.remove();
 if(!exam || exam.id==='dataprev-2026'){renderAfterStudyCard();toggle('qs-suggestions',false);return;}
 const pool=available().filter(q=>!q.annulled);
 function offer(title, reason, ids, mode='aprendizagem',sessionMeta={}){
  if(!ids.length)return;
  const quantity=ids.length+' '+(ids.length===1?'questão':'questões');
  const button=elem('button'), count=elem('span',quantity), description=elem('span',reason);
  button.type='button';button.className='qs-suggestion';
  button.setAttribute('aria-label',title+' · '+quantity);
  description.id='qs-suggestion-reason-'+list.childElementCount;
  button.setAttribute('aria-describedby',description.id);
  count.className='qs-meta';description.className='qs-suggestion-reason';
  button.append(elem('strong',title),count,description);
  button.addEventListener('click',()=>{
   if(sessionMeta.morningReview&&session&&!session.finishedAt&&!window.confirm('Começar esta revisão e sair da bateria anterior?'))return;
   start(ids,mode,sessionMeta);
  });
  if(sessionMeta.morningReview)list.insertBefore(button,$('qs-after-study-card'));
  else list.append(button);
 }
 // A tentativa anterior comprova exposição, não estudo confirmado. A seleção
 // matinal vem exclusivamente do link datado de curadoria; não há fallback
 // por histórico, mesmo se existirem recomendações de retestes vencidos.
 if(exam.id==='camara-2026'&&privateOrigin&&loggedIn&&!coachReviewLink&&
    !morningDone(exam.id,studyDay(Date.now()))){
  const button=elem('button'),reason=elem('span','Abra o link da seleção diária curada no chat. Não há sorteio automático de temas não estudados.');
  button.type='button';button.className='qs-suggestion';button.disabled=true;
  button.setAttribute('aria-label','Antes de estudar · aguardando seleção curada');
  reason.className='qs-suggestion-reason';
  button.append(elem('strong','Antes de estudar'),reason);
  list.insertBefore(button,$('qs-after-study-card'));
 }
 offerCguDiagnostic(list,offer,exam);
 offerCamaraDivulgacao(list,offer,exam);
 if(exam.id!=='camara-2026'){
  if(review)offer('Reteste de conceitos vencidos',review.title,review.questionIds,'reteste');
  else if(repeat)offer('Refazer questão anterior',repeat.title,[repeat.repeatQuestionId]);
 }
 if(weekly)offer('Simulado cumulativo da semana',
  weekly.ids.length+' questões inéditas entre '+weekly.subjectCount+' matéria(s) e '+weekly.unitCount+
  ' unidade(s) já estudadas; correção somente ao final.',weekly.ids,'simulado',
  {weeklyCumulative:true,weekStart:weekly.weekStart});
 offer('Diagnóstico misto','Questões distribuídas entre matérias de '+exam.nome+'.',choose(10,pool));
 renderAfterStudyCard();
 toggle('qs-suggestions',hasSuggestions());
}
// Itens de Finanças cujo cálculo é o centro e o método é periférico ao programa (edital 15.2.4, Cargo 1): tarifa em duas partes,
// custo de abatimento, perda de bem-estar, divisão do ônus por elasticidades, equalização e projetos. Ficam no treino, fora do sorteio do simulado geral.
function cguDiagnosticPlan(questions,seen,mix){
 // Roteiro reservado: itens com practiceStatus 'reservada-simulado-cgu' ainda não vistos. Se completam 40/40/90, são o simulado.
 const reserved=questions.filter(q=>q.practiceStatus==='reservada-simulado-cgu'&&!seen.has(q.id)&&['P1','P2','P3'].includes(q.examPart));
 const byPart=p=>reserved.filter(q=>q.examPart===p);
 if(byPart('P1').length===40&&byPart('P2').length===40&&byPart('P3').length===90){
  const ids=[],partById={};
  for(const p of ['P1','P2','P3'])for(const q of byPart(p)){ids.push(q.id);partById[q.id]=p;}
  return {ids,partById,missing:[]};
 }
 const CGU_GENERAL_HEAVY_CALC=new Set(["cgu26-fin-dez02-054", "cgu26-fin-dez02-070", "cgu26-fin-dez02-091", "cgu26-fin-dez02-115", "cgu26-fin-dez02-116", "cgu26-fin-dez06-021", "cgu26-fin-dez06-022", "cgu26-fin-dez06-045", "cgu26-fin-dez06-115", "cgu26-fin-nov29-005", "cgu26-fin-nov29-044r2", "cgu26-fin-nov29-083", "cgu26-fin-nov29-084", "cgu26-fin-nov29-091r2", "cgu26-fin-nov29-092", "cgu26-fin-nov29-093", "cgu26-fin-nov29-094r2", "cgu26-fin-nov29-097", "cgu26-fin-nov29-098", "cgu26-fin-nov29-103r2", "cgu26-fin-nov29-177r2", "cgu26-fin-nov29-180", "cgu26-fin-nov29-183", "cgu26-fin-nov29-189r2", "cgu26-fin-nov29-194", "cgu26-fin-nov29-195r2"]);
 const parts={
  P1:{n:40,subjects:['estado-democracia','sociedade-brasileira','etica-publica','administracao-publica']},
  P2:{n:40,subjects:['governanca-riscos-integridade','transparencia-ouvidoria','direito-administrativo','evidencias-dados-ia','auditoria-governamental']},
  P3:{n:90,subjects:['auditoria-governamental','financas-publicas','orcamento-publico','contabilidade-publica','politicas-publicas','contratacoes-transferencias','integridade-responsabilizacao']}
 };
 const ids=[],partById={},missing=[],used=new Set();
 for(const [part,{n,subjects}] of Object.entries(parts)){
  const groups=subjects.map(subject=>mix(questions.filter(q=>{
   if(q.subjectId!==subject||seen.has(q.id)||used.has(q.id)||CGU_GENERAL_HEAVY_CALC.has(q.id))return false;
   const candidates=Object.keys(parts).filter(p=>parts[p].subjects.includes(subject));
   const inferred=candidates.length===1?candidates[0]:null;
   return (q.examPart||inferred)===part;
  })));
  subjects.forEach((subject,i)=>{if(!groups[i].length)missing.push(part+' / '+subject);});
  let count=0;
  while(count<n){
   let progress=false;
   for(const group of groups){
    while(group.length&&used.has(group[0].id))group.shift();
    if(!group.length)continue;
    const q=group.shift();ids.push(q.id);partById[q.id]=part;used.add(q.id);count++;progress=true;
    if(count===n)break;
   }
   if(!progress)break;
  }
  if(count<n)missing.push(part+': '+count+'/'+n+' itens');
 }
 return {ids,partById,missing};
}
function cguDiagnosticScore(ids,partById,answers){
 const totals={P1:{max:40,min:8,weight:1,net:0,answered:0},P2:{max:40,min:12,weight:1,net:0,answered:0},P3:{max:180,min:54,weight:2,net:0,answered:0}};
 const byId=new Map(answers.map(a=>[a.questionId,a]));
 for(const id of ids){
  const t=totals[partById[id]],a=byId.get(id);
  if(!t||!a)continue;
  t.answered++;
  t.net+=a.result==='correct'?t.weight:a.result==='incorrect'?-t.weight:0;
 }
 const net=Object.values(totals).reduce((sum,t)=>sum+t.net,0);
 const complete=ids.length===170&&Object.values(totals).reduce((sum,t)=>sum+t.answered,0)===170;
 return {totals,net,complete,meetsMinima:complete&&net>=78&&Object.values(totals).every(t=>t.net>=t.min)};
}
function offerCguDiagnostic(list,offer,exam){
 if(exam.id!=='cgu-2026')return;
 if(!privateOrigin||!loggedIn||!cguCatalogLoaded||!seenByContest.has(exam.id)){
  list.append(elem('p','Simulado geral CGU: acesse o ambiente autenticado para consultar acervo e histórico.'));
  return;
 }
 const seen=new Set([...answeredQuestionIds(exam.id),...(seenByContest.get(exam.id)||[]),...storeRead().filter(s=>s.concursoId===exam.id).flatMap(s=>s.ids||[])]);
 const pool=data.questions.filter(q=>q.concursoId===exam.id&&q.format==='CE'&&!q.annulled&&!q.learningTrack&&!['supplemental-post-edital','retirada-escopo-cgu'].includes(q.practiceStatus)&&!reservedQuestionIds.has(q.id));
 const plan=cguDiagnosticPlan(pool,seen,shuffle);
 if(plan.missing.length){
  list.append(elem('p','Simulado geral CGU indisponível: faltam questões sem exposição identificada em '+plan.missing.join('; ')+'.'));
  return;
 }
 offer('Simulado geral CGU · diagnóstico','170 itens: P1 40, P2 40, P3 90. Todas as 15 matérias, correção ao final e referência de 5 horas. Itens agrupados por matéria, dentro de cada parte; dificuldade não calibrada integralmente.',plan.ids,'simulado',{cguGeneralDiagnostic:true,cguPartById:plan.partById});
}
// Simulado fixo da Câmara 2026 (Analista Legislativo, Divulgação Institucional), montado em 11/12/2026:
// lotes cam26-simp1 (P1, 90 itens) e cam26-simp2 (P2, 90 itens). Edital: 180 itens C/E, 5 horas, +1/-1;
// eliminação com P1 abaixo de 18, P2 abaixo de 27 ou soma abaixo de 54.
function camaraDivulgacaoPlan(questions){
 const items=questions.filter(q=>/^cam26-simp[12]-\d{3}$/.test(q.id)&&(q.examPart==='P1'||q.examPart==='P2')).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 const p1=items.filter(q=>q.examPart==='P1'),p2=items.filter(q=>q.examPart==='P2');
 if(p1.length!==90||p2.length!==90)return null;
 const ids=[],partById={};
 for(const q of p1.concat(p2)){ids.push(q.id);partById[q.id]=q.examPart;}
 return {ids,partById};
}
function camaraDivulgacaoScore(ids,partById,answers){
 const totals={P1:{max:90,min:18,net:0,answered:0},P2:{max:90,min:27,net:0,answered:0}};
 const byId=new Map(answers.map(a=>[a.questionId,a]));
 for(const id of ids){
  const t=totals[partById[id]],a=byId.get(id);
  if(!t||!a)continue;
  t.answered++;
  t.net+=a.result==='correct'?1:a.result==='incorrect'?-1:0;
 }
 const net=totals.P1.net+totals.P2.net;
 const complete=ids.length===180&&totals.P1.answered+totals.P2.answered===180;
 return {totals,net,complete,meetsMinima:complete&&net>=54&&totals.P1.net>=18&&totals.P2.net>=27};
}
function offerCamaraDivulgacao(list,offer,exam){
 if(exam.id!=='camara-2026')return;
 const plan=camaraDivulgacaoPlan(data.questions.filter(q=>q.concursoId===exam.id&&q.format==='CE'&&!q.annulled));
 if(!plan||(loggedIn&&!seenByContest.has(exam.id)))return;
 if(camaraDivulgacaoAlreadySeen(plan.ids,storeRead(),seenByContest.get(exam.id)))return;
 offer('Simulado Câmara · Divulgação Institucional','180 itens inéditos no padrão Cebraspe: P1 90 (conhecimentos básicos) e P2 90 (conhecimentos específicos), agrupados por matéria dentro de cada prova. Correção ao final e referência de 5 horas.',plan.ids,'simulado',{camaraDivulgacaoSimulado:true,partById:plan.partById});
}
// O caderno fixo não é inédito depois que todos os seus itens foram vistos.
function camaraDivulgacaoAlreadySeen(ids,saved,exposed){
 const required=new Set(ids);
 if(saved.some(s=>{
  if(s.concursoId!=='camara-2026'||s.mode!=='simulado'||!s.finishedAt||!Array.isArray(s.answers))return false;
  const answered=new Set(s.answers.map(a=>a.questionId).filter(id=>required.has(id)));
  return answered.size===required.size;
 }))return true;
 return Boolean(exposed&&ids.every(id=>exposed.has(id)));
}
async function updateSuggestions(){
 const request=++suggestionRequest, exam=contest()?.id;
 renderSuggestions();
 renderAnpdSimuladoEntry();
 void refreshAfterStudyCard();
 // A ANPD recebe só a fila de retestes da visão adaptive (sem reservados, inéditos nem item fora do diagnóstico).
 if(!loggedIn||!exam||exam==='dataprev-2026')return;
 try{
  // view=adaptive pede só as recomendações; o histórico completo fica para Meus resultados.
  const response=await fetch('/v1/study/unified?concurso='+encodeURIComponent(exam)+'&view=adaptive',{
   cache:'no-store',credentials:'same-origin'
  });
  if(!response.ok)return;
  const {adaptive}=await response.json();
  if(request!==suggestionRequest)return;
  if(Array.isArray(adaptive?.exposedQuestionIds))
   seenByContest.set(exam,new Set(adaptive.exposedQuestionIds));
  const local=new Set(storeRead().filter(s=>s.concursoId===exam).flatMap(s=>s.answers.map(a=>a.questionId)));
  const pending=(adaptive?.recommendations||[]).filter(item=>item.state==='review-pending'&&
   typeof item.nextReview==='string'&&item.nextReview<=adaptive.asOf);
  const valid=id=>{
   const question=data.map.get(id);
   return question?.concursoId===exam&&question.format==='CE'&&!question.annulled&&!['supplemental-post-edital','retirada-escopo-cgu','reservada-simulado-cgu'].includes(question.practiceStatus)&&!reservedQuestionIds.has(id)&&
    retestEligibleQuestion(question);
  };
  // Irmãos (siblingGroup): o irmão de um item respondido neste navegador há menos de 7 dias fica de fora,
  // e cada grupo entra uma vez só na fila (o servidor aplica a mesma regra às tentativas sincronizadas).
  const siblingBlocked=QuestionVariety.siblingBlockedIds([...new Set(pending.flatMap(item=>item.questionIds||[]))].map(id=>data.map.get(id)).filter(Boolean),
   storeRead().filter(s=>s.concursoId===exam).flatMap(s=>s.answers||[]),data.map);
  const topics=dedupeSiblingTopics(pending.map(item=>({
   title:item.title,
   ids:(item.questionIds||[]).filter(id=>valid(id)&&!local.has(id)&&!siblingBlocked.has(id))
  }))).filter(topic=>topic.ids.length);
  const questionIds=new Set(), includedTopics=new Set();
  // Keep the priority order and give each theme a turn before taking a second item.
  for(let round=0;questionIds.size<10 && topics.some(topic=>round<topic.ids.length);round++){
   for(const topic of topics){
    const id=topic.ids[round];
    if(!id||questionIds.has(id))continue;
    questionIds.add(id);
    includedTopics.add(topic);
    if(questionIds.size===10)break;
   }
  }
  const review=questionIds.size?{
   questionIds:[...questionIds],
   title:includedTopics.size===1?[...includedTopics][0].title:
    'Questões inéditas de '+includedTopics.size+' temas da sua fila de revisão.'
  }:null;
  const weekly=cumulativeWeeklySelection(adaptive,exam);
  const retests=new Map();
  // O botão sugerido leva no máximo 10 itens, mas o modo Reteste enxerga todos os conceitos vencidos.
  for(const id of new Set(topics.flatMap(topic=>topic.ids))){
   const q=data.map.get(id);if(!q)continue;
   if(!retests.has(q.subjectId))retests.set(q.subjectId,new Set());
   retests.get(q.subjectId).add(q.id);
  }
  retestsByContest.set(exam,retests);
  reviewQueueLoaded.add(exam);
  const repeat=(adaptive?.recommendations||[]).find(item=>item.state==='review-pending'&&valid(item.repeatQuestionId)&&!siblingBlocked.has(item.repeatQuestionId));
  renderSuggestions(review,repeat,weekly);
  availability();
 }catch{
  if(request===suggestionRequest){renderSuggestions();availability();}
 }
}
// Fila de retestes: item reservado a simulado, autoral inédito (escrito só para as baterias da ANPD) e item fora
// do diagnóstico competitivo (diagnosticoCompetitivo:false) nunca voltam como reteste.
function retestEligibleQuestion(q){
 return Boolean(q)&&q.reserved===undefined&&q.origin!=='autoral-inedito'&&q.diagnosticoCompetitivo!==false;
}
// Mantém a ordem de prioridade e a primeira ocorrência de cada siblingGroup em toda a fila.
function dedupeSiblingTopics(topics){
 const used=new Set();
 return topics.map(topic=>({...topic,ids:topic.ids.filter(id=>{
  const group=data?.map.get(id)?.siblingGroup;
  if(!group)return true;
  if(used.has(group))return false;
  used.add(group);return true;
 })}));
}
// Simulados reservados da ANPD (A, B, C1, C2): link para a página logada do Worker, só com login e só na ANPD.
// A disponibilidade vem de /v1/study/anpd-assessment/availability; a tela guarda só bateria, estado e contagens
// (nunca ids de itens nem gabarito). A Câmara não tem este link e mantém o seu simulado como está.
const ANPD_SIMULADO_BATTERIES=['A','B','C1','C2'];
const anpdSimuladoAvailability=new Map();let anpdSimuladoRequest=null;
function anpdSimuladoBatteryState(battery,payload){
 if(!payload||payload.battery!==battery||typeof payload.available!=='boolean')return {battery,state:'unknown'};
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:null;
 if(payload.reason==='not-reserved')return {battery,state:'not-reserved'};
 if(!payload.available)return {battery,state:'exposed',remaining:count(payload.itemCount),total:count(payload.total)};
 return {battery,state:payload.reason==='in-progress'?'in-progress':'ready',total:count(payload.total)};
}
function anpdSimuladoSummary(states){
 const label=s=>s.state==='ready'?s.battery+' pronta'+(s.total?' ('+s.total+' itens)':'')
  :s.state==='in-progress'?s.battery+' em andamento'
  :s.state==='exposed'?s.battery+' já exposta'
  :s.state==='not-reserved'?s.battery+' sem reserva':s.battery+' sem verificação';
 return ANPD_SIMULADO_BATTERIES.map(b=>label(states.find(s=>s.battery===b)||{battery:b,state:'unknown'})).join(' · ')+'.';
}
function renderAnpdSimuladoEntry(){
 const entry=$('qs-anpd-simulado-entry');
 if(!entry)return;
 const show=privateOrigin&&loggedIn&&contest()?.id==='anpd-2026';
 entry.hidden=!show;
 if(!show)return;
 const states=ANPD_SIMULADO_BATTERIES.map(b=>anpdSimuladoAvailability.get(b)).filter(Boolean);
 const fresh=states.length===ANPD_SIMULADO_BATTERIES.length&&states.every(s=>Date.now()-s.checkedAt<30000);
 $('qs-anpd-simulado-status').textContent=states.length?anpdSimuladoSummary(states):'Verificando a disponibilidade das baterias…';
 if(!fresh&&!anpdSimuladoRequest)anpdSimuladoRequest=Promise.all(ANPD_SIMULADO_BATTERIES.map(battery=>
  fetch('/v1/study/anpd-assessment/availability',{method:'POST',credentials:'same-origin',cache:'no-store',
   headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},body:JSON.stringify({battery,localExposureIds:[]})})
   .then(async response=>{
    if(response.status===401)loggedIn=false;
    return anpdSimuladoBatteryState(battery,response.ok?await response.json():null);
   }).catch(()=>({battery,state:'unknown'}))
   .then(state=>anpdSimuladoAvailability.set(battery,{...state,checkedAt:Date.now()}))))
  .finally(()=>{anpdSimuladoRequest=null;if(contest()?.id==='anpd-2026'){
   const entryNow=$('qs-anpd-simulado-entry');
   if(!loggedIn){entryNow.hidden=true;return;}
   $('qs-anpd-simulado-status').textContent=anpdSimuladoSummary(ANPD_SIMULADO_BATTERIES.map(b=>anpdSimuladoAvailability.get(b)).filter(Boolean));
  }});
}
const MORNING_MAX=50, AFTER_STUDY_MAX=50;
let coachReviewLink=false;
function morningSession(day){return {morningReview:'mixed',morningReviewDay:day,reviewLimitMs:60*60*1000};}
function deferredQuizCorrection(s){return Boolean(s?.morningReview||s?.afterStudyDay)||s?.mode==='simulado'||s?.mode==='avaliacao';}
function questionsAnsweredOn(exam,day){
 return new Set(storeRead().filter(s=>s.concursoId===exam)
  .flatMap(s=>(s.answers||[]).filter(a=>studyDay(a.answeredAt)===day).map(a=>a.questionId)));
}
function morningDone(exam,day){
 return storeRead().some(s=>s.concursoId===exam&&s.morningReview==='mixed'&&
  s.morningReviewDay===day&&s.finishedAt&&s.ids.length>0&&s.answers.length>=s.ids.length);
}
function studyDay(ms){
 if(!Number.isFinite(Number(ms))||Number(ms)<=0)return null;
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(Number(ms));
}
function weekStartInStudyZone(date){
 if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date))return null;
 const value=new Date(date+'T12:00:00Z');
 if(!Number.isFinite(value.getTime()))return null;
 value.setUTCDate(value.getUTCDate()-((value.getUTCDay()+6)%7));
 return value.toISOString().slice(0,10);
}
function cumulativeWeeklySelection(adaptive,examId){
 if(examId!=='camara-2026'||!Array.isArray(adaptive?.coverage?.units))return null;
 const weekStart=weekStartInStudyZone(adaptive.asOf);
 if(!weekStart)return null;
 const completedThisWeek=(adaptive.completedWeeklySimulationWeeks||[]).includes(weekStart)||
  storeRead().some(saved=>saved.concursoId===examId&&saved.weeklyCumulative===true&&
   saved.weekStart===weekStart&&Boolean(saved.finishedAt));
 if(completedThisWeek)return null;
 const studied=new Set(adaptive.coverage.units
  .filter(unit=>['evaluated','studied-unassessed'].includes(unit.studyStatus)&&unit.subjectId&&unit.unitId)
  .map(unit=>unit.subjectId+'::'+unit.unitId));
 if(!studied.size)return null;
 const seen=new Set([...(seenByContest.get(examId)||[]),...answeredQuestionIds(examId)]);
 const questions=(data?.questions||[]).filter(q=>q.concursoId===examId&&q.format==='CE'&&q.unitId&&
  studied.has(q.subjectId+'::'+q.unitId)&&!reservedQuestionIds.has(q.id)&&!seen.has(q.id)&&
  (!q.officialSource||loggedIn)&&!q.annulled&&!['supplemental-post-edital','retirada-escopo-cgu','reservada-simulado-cgu'].includes(q.practiceStatus));
 const groups=new Map();
 for(const q of shuffle(questions)){
  const key=q.subjectId+'::'+q.unitId;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(q);
 }
 const order=shuffle([...groups.keys()]),ids=[],subjects=new Set(),units=new Set();
 for(let round=0;ids.length<20;round++){
  let added=false;
  for(const key of order){
   const group=groups.get(key);
   if(!group?.length)continue;
   const picked=QuestionVariety.pickVaried(group,1,{seenIds:new Set([...seen,...ids]),catalog:questions});
   const id=picked[0];
   if(!id)continue;
   const index=group.findIndex(item=>item.id===id);
   if(index>=0)group.splice(index,1);
   const q=questions.find(item=>item.id===id);
   ids.push(id);subjects.add(q.subjectId);units.add(q.unitId);added=true;
   if(ids.length===20)break;
  }
  if(!added)break;
 }
 if(ids.length<10)return null;
 return {ids,weekStart,subjectCount:subjects.size,unitCount:units.size};
}
async function startAssessment(){
 if(!privateOrigin||!loggedIn||contest()?.id!=='camara-2026'){status('Entre na versão autenticada e selecione Câmara dos Deputados.');return;}
 const poolId=$('qs-assessment-pool').value;
 const localExposureIds=localAssessmentExposureIds();
 status('Reservando a bateria inédita…');$('qs-start').disabled=true;
 try{
  const response=await fetch('/v1/study/assessment',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},
   body:JSON.stringify({action:'start',poolId,localExposureIds})});
  const payload=await response.json();
  if(!response.ok)throw Error(payload.error||'HTTP '+response.status);
  const c=contest();session={version:1,id:id(),assessmentSessionId:payload.sessionId,assessmentPoolId:payload.poolId,
   questions:payload.questions,concursoId:c.id,concursoName:c.nome,directed:true,mode:'avaliacao',scope:'reserved',
   startedAt:new Date().toISOString(),finishedAt:null,ids:payload.questions.map(q=>q.id),answers:[]};
  storeWrite();toggle('qs-config',false);toggle('qs-play',true);toggle('qs-summary',false);playing(true);render();readingStart();
  status('Avaliação independente iniciada. A correção e o gabarito ficam indisponíveis até o envio final.');
 }catch(error){
  status('Não foi possível iniciar a avaliação: '+error.message);
  assessmentAvailabilityCache.delete(poolId);
  availability();
 }
}
function start(recommended, directedMode='aprendizagem',sessionMeta={}){
 const directed=Array.isArray(recommended);
 if(!directed&&selected('qs-mode')==='avaliacao'){void startAssessment();return;}
 const n=directed?recommended.length:Number($('qs-count').value);if(!Number.isInteger(n)||n<1||(n>100&&!(directed&&sessionMeta.cguGeneralDiagnostic===true&&n===170&&contest()?.id==='cgu-2026')&&!(directed&&sessionMeta.camaraDivulgacaoSimulado===true&&n===180&&contest()?.id==='camara-2026'))){status('Escolha entre 1 e 100 questões.');return;}
 const scope=selected('qs-scope'), custom=!directed&&scope==='custom';
 const pool=directed?null:eligible();
 const availableCount=directed?n:pool.length;
 if(!availableCount)return;
 if(!directed&&custom&&n<customSubjects().size){status('Escolha ao menos uma questão por matéria selecionada.');return;}
 if(!directed&&availableCount<n&&!window.confirm('Há '+availableCount+' questões para esta seleção. Iniciar com essa quantidade?'))return;
 const selection=$('qs-unidade').value;
 const unitId=scope==='single'&&!directed?(singleSubjectRanges.get(selection)?.unitId??null):null;
 let ids=directed?recommended:choose(Math.min(n,availableCount),pool);
 if(!directed&&selected('qs-mode')==='aprendizagem'){
  const seen=new Set([...answeredQuestionIds(contest().id),...(seenByContest.get(contest().id)||[])]);
  ids=includeSharedCase(ids,pool,seen);
 }
 const c=contest(),sessionId=sessionMeta.weeklyCumulative
  ?'simulado-cumulativo-'+sessionMeta.weekStart+'-'+recommended.length+'-'+id():id();
 session={version:1,id:sessionId,concursoId:c.id,concursoName:c.nome,directed,mode:directed?directedMode:selected('qs-mode'),scope:directed||custom?'mixed':scope,subjectId:!directed&&selected('qs-scope')==='single'?$('qs-materia').value:null,unitId,questionSelection:!directed&&scope==='single'?(selected('qs-content-filter')||'algorithm'):'algorithm',...sessionMeta,startedAt:new Date().toISOString(),finishedAt:null,ids:keepCasesTogether(groupSimuladoBySubject(ids,(directed?directedMode:selected('qs-mode'))==='simulado',sessionMeta.cguPartById||sessionMeta.partById)),answers:[]};
 storeWrite();toggle('qs-config',false);toggle('qs-play',true);toggle('qs-summary',false);playing(true);render();readingStart();scheduleMorningReview();status(session.afterStudyDay?'Depois de estudar: correção ao final.':session.morningReview?'Revisão iniciada. Correção ao final.':session.cguGeneralDiagnostic||session.camaraDivulgacaoSimulado?'Simulado iniciado. Correção ao final; tempo de referência: 5 horas.':'Bateria iniciada. Respostas registradas após cada envio.');
}
// Simulado: agrupa os itens por matéria (e por parte, no simulado geral da CGU), na ordem em que cada grupo aparece,
// para evitar trocar de registro a cada item. Fora do simulado, mantém a ordem recebida.
function groupSimuladoBySubject(ids,isSimulado,partById){
 if(!isSimulado)return ids;
 const keyOf=id=>(partById?.[id]||'')+'|'+(data.map.get(id)?.subjectId||''),order=[],groups=new Map();
 for(const id of ids){const k=keyOf(id);if(!groups.has(k)){groups.set(k,[]);order.push(k);}groups.get(k).push(id);}
 return order.flatMap(k=>groups.get(k));
}
// Promove um caso elegível sem ampliar a bateria ou trocar a distribuição por matéria.
function includeSharedCase(ids,pool,seen){
 const group=sharedCasePracticeIds(pool,seen);
 if(!group.length||group.length>ids.length)return ids;
 const byId=new Map(pool.map(q=>[q.id,q]));
 const subject=byId.get(group[0]).subjectId,groupIds=new Set(group);
 if(group.some(id=>byId.get(id).subjectId!==subject))return ids;
 const missing=group.filter(id=>!ids.includes(id));
 const replacements=ids.filter(id=>!groupIds.has(id)&&byId.get(id)?.subjectId===subject&&!caseKey(byId.get(id))).slice(-missing.length);
 if(!missing.length||replacements.length!==missing.length)return ids;
 const replacementById=new Map(replacements.map((id,index)=>[id,missing[index]]));
 return ids.map(id=>replacementById.get(id)||id);
}
function keepCasesTogether(ids){
 const caseOf=id=>caseKey(data.map.get(id)),orderOf=id=>{const n=data.map.get(id)?.caseOrder;return Number.isInteger(n)?n:0;};
 const byCase=new Map(),placed=new Set(),out=[];
 for(const id of ids){const c=caseOf(id);if(!c)continue;if(!byCase.has(c))byCase.set(c,[]);byCase.get(c).push(id);}
 for(const id of ids){
  if(placed.has(id))continue;
  const c=caseOf(id);
  if(!c){out.push(id);placed.add(id);continue;}
  for(const sibling of byCase.get(c).slice().sort((a,b)=>orderOf(a)-orderOf(b))){if(!placed.has(sibling)){out.push(sibling);placed.add(sibling);}}
 }
 return out;
}
function caseProgress(q){
 const key=caseKey(q);if(!key)return '';
 const siblings=session.ids.filter(id=>caseKey(data.map.get(id))===key);
 return siblings.length>1?' · caso compartilhado: item '+(siblings.indexOf(q.id)+1)+' de '+siblings.length:'';
}
function question(){return session?.mode==='avaliacao'?session.questions?.[session.answers.length]:data.map.get(session.ids[session.answers.length]);}
function theory(q){
 if(!q.articleId||!manifest.has(q.articleId))return null;const m=manifest.get(q.articleId),a=elem('a','Revisar artigo: '+(m.tituloExibicao||m.titulo||'ver conteúdo'));a.href=quizArticleLink(q.articleId,q.section||'',session.concursoId);a.target='_blank';a.rel='noopener noreferrer';return a;
}
function questionStatement(el,q){
 const caseText=typeof q.caseText==='string'?q.caseText.trim():'';
 if(caseText){
  const box=elem('div'),context=elem('p',caseText),lead=elem('p','Com base nessa situação, julgue o item a seguir.'),statement=elem('p',q.statement);
  box.className='qs-case';context.className='qs-case-text';lead.className='qs-case-lead';statement.className='qs-case-statement';
  box.append(context,lead,statement);el.replaceChildren(box);
 }else el.textContent=q.statement;
 const link=officialQuestionPdfLink(q);
 if(link)el.replaceChildren(link,document.createTextNode(' e julgar o enunciado. O PDF abre em outra aba.'));
}
function officialQuestionPdfLink(q){
 const source=q?.officialSource;
 if(!source||(q.format!=='reference'&&!(q.format==='CE'&&source.presentation==='source-pdf'&&loggedIn)))return null;
 if(!Number.isSafeInteger(source.numero)||source.numero<1)return null;
 let pdf;
 try{pdf=new URL(source.url);}catch{return null;}
 const banca=['cdn.cebraspe.org.br','www.cebraspe.org.br','www.cespe.unb.br','cdn.cespe.unb.br'].includes(pdf.hostname)&&/\.pdf$/i.test(pdf.pathname);
 const camara=pdf.hostname==='www2.camara.leg.br'&&pdf.pathname.startsWith('/transparencia/recursos-humanos/concursos/');
 if(pdf.protocol!=='https:'||pdf.username||pdf.password||pdf.port||(!banca&&!camara))return null;
 const link=elem('a','Abrir caderno no item '+source.numero+' (PDF)');
 link.href=pdf.href;link.target='_blank';link.rel='noopener noreferrer';
 return link;
}
function render(){
 if(!session)return;if(session.answers.length>=session.ids.length){void finish();return;}
 const q=question();if(!q){status('Questão indisponível. Encerre esta bateria.');return;}
 $('qs-number').textContent='Questão '+(session.answers.length+1)+' / '+session.ids.length;
 $('qs-context').textContent=(session.cguPartById?.[q.id]||q.examPart||'')+' · '+(q.unitName||q.subjectName||q.subjectId)+(session.cguGeneralDiagnostic||session.camaraDivulgacaoSimulado?' · '+Math.floor((Date.now()-Date.parse(session.startedAt))/60000)+' / 300 min':'')+caseProgress(q)+(q.origin==='real'?' · Oficial':q.origin==='inedita'?' · Autoral':isAutoral(q)?' · '+AUTORAL_LABEL:'');
 const levels={'muito-facil':'muito fácil',facil:'fácil',media:'média',dificil:'difícil','muito-dificil':'muito difícil'};
 $('qs-question-difficulty').textContent=q.estimatedDifficulty?'Dificuldade estimada: '+(levels[q.estimatedDifficulty]||q.estimatedDifficulty):'Dificuldade não classificada';
 $('qs-progress-bar').style.width=(100*session.answers.length/session.ids.length)+'%';questionStatement($('qs-statement'),q);
 document.querySelectorAll('input[name="qs-answer"]').forEach(e=>{e.checked=false;e.disabled=false;});
 shownAt=performance.now();
 $('qs-consulted').checked=false;
 $('qs-feedback-before').checked=false;
 $('qs-insecure').checked=false;$('qs-insecure').disabled=false;
 toggle('qs-blank-wrap',deferredQuizCorrection(session));toggle('qs-after',false);toggle('qs-feedback',false);toggle('qs-pending',false);toggle('qs-answer-form',true);toggle('qs-answer-metadata',true);toggle('qs-submit-row',true);
 toggle('qs-response-context',session.mode!=='avaliacao');
 // Adiar não cria resposta nem muda o progresso; requer outra questão na fila.
 toggle('qs-skip',canSkipQuestion());
 $('qs-consulted').checked=false;$('qs-feedback-before').checked=false;
 $('qs-consulted').disabled=session.mode==='avaliacao';$('qs-feedback-before').disabled=session.mode==='avaliacao';
}
function canSkipQuestion(){
 return Boolean(session&&!session.finishedAt&&['aprendizagem','reteste','simulado'].includes(session.mode)&&session.ids.length-session.answers.length>1);
}
function skipQuestion(){
 if(!canSkipQuestion())return;
 const pos=session.answers.length;
 session.ids.push(session.ids.splice(pos,1)[0]);
 storeWrite();render();readingStart();
 status('Questão adiada para o fim da bateria. Nenhuma resposta foi registrada.');
}
function questionProvenance(q){
 if(isAutoral(q))return elem('small',AUTORAL_LABEL+' (elaborado e revisado por IA para treinar o edital; não é questão de prova)');
 const label=q.origin==='real'?'Questão oficial':q.calibration?.type==='autoral-calibrada'?
  'Questão autoral calibrada (elaborada e revisada por IA; gabarito sem conferência de especialista)':
  'Questão autoral de aprendizagem (elaborada e revisada por IA; gabarito sem conferência de especialista)';
 const origin=elem('small',label);
 if(!q.officialSource)return origin;
 const source=q.officialSource;
 origin.textContent=label+' · '+source.banca+' · '+source.orgao+' '+source.aplicacao.slice(0,4)+' · item '+source.numero+' · ';
 const answerKey=elem('a','Gabarito definitivo');
 answerKey.href=source.gabarito;
 answerKey.target='_blank';
 answerKey.rel='noopener noreferrer';
 const paper=elem('a','Caderno original');
 paper.href=source.url;
 paper.target='_blank';
 paper.rel='noopener noreferrer';
 origin.append(paper,document.createTextNode(' · '),answerKey);
 return origin;
}
function feedback(q,a){
 const el=$('qs-feedback');
 const chosen=a.answer==='C'?'Certo':a.answer==='E'?'Errado':'Em branco';
 const solution=(a.correctAnswer??keyOf(q))==='C'?'Certo':'Errado';
 const status=elem('strong',a.result==='correct'?'Acertou':a.result==='blank'?'Em branco':'Errou');
 status.className='qs-feedback-status';
 const answers=elem('div');
 answers.className='qs-feedback-answers';
 for(const [label,value] of [['Sua resposta',chosen],['Gabarito',solution]]){
  const item=elem('div');
  item.className='qs-feedback-answer';
  item.append(elem('span',label),elem('strong',value));
  answers.append(item);
 }
 el.replaceChildren(status,answers,explanationContent(explanationOf(q)));
 el.append(questionProvenance(q));
 const link=theory(q);if(link)el.append(link);toggle('qs-feedback',true);
}
function quizSyncAttempt(attempt){
 const mechanism=typeof attempt.mechanism==='string'
  ?attempt.mechanism.normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  :null;
 return {...attempt,mechanism:/^[A-Za-z0-9][A-Za-z0-9_-]{0,179}$/.test(mechanism||'')?mechanism:null};
}
async function sync(a){
 if(!privateOrigin||!loggedIn)return;
 try{
  await postQuizAttempts([a]);
  $('qs-sync').textContent='Resposta confirmada pelo servidor no histórico privado.';
  // Se uma resposta anterior ficou para trás, o servidor voltou a responder: envia as pendentes sem esperar um clique.
  if(pendingQuizAnswers().length>0)void syncPending();
  else toggle('qs-sync-retry',false);
 }catch(error){showSyncFailure(error,Math.max(1,pendingQuizAnswers().length));}
}
let grading=false;
async function answer(ev){
 ev.preventDefault();if(!session||session.finishedAt||grading)return;
 if(session.morningReview&&Date.now()>=Date.parse(session.startedAt)+session.reviewLimitMs){
  finish();status('Tempo da revisão encerrado.');return;
 }
 const c=document.querySelector('input[name="qs-answer"]:checked');if(!c){status('Marque Certo, Errado ou Em branco para registrar.');return;}
 const q=question();if(!q)return;const v=c.value,blank=v==='blank';
 const elapsed=shownAt===null?null:Math.round(performance.now()-shownAt);
 const responseMs=elapsed!==null&&elapsed>=0&&elapsed<=86400000?elapsed:null;
 if(session.mode!=='avaliacao'&&needsServerGrade(q)&&!keyOf(q)){
  // Sem gabarito local: a correção vem do servidor só agora, depois da resposta marcada.
  const button=$('qs-answer-form').querySelector('[type="submit"]');
  grading=true;if(button)button.disabled=true;status('Corrigindo no servidor…');
  try{await gradeOnServer(q,blank?null:v);}
  catch(error){status(error.message);return;}
  finally{grading=false;if(button)button.disabled=false;}
  if(question()!==q||!session||session.finishedAt)return;
 }
 shownAt=null;
 const key=keyOf(q);
 const a=session.mode==='avaliacao'
  ?{responseMs,id:id(),sessionId:session.assessmentSessionId,concursoId:session.concursoId,questionId:q.id,answer:blank?null:v,
    confidence:blank?'unknown':$('qs-insecure').checked?'insecure':'secure',mode:'avaliacao',answeredAt:Date.now(),synced:false}
  :{responseMs,consulted:$('qs-consulted').checked,feedbackBefore:$('qs-feedback-before').checked,id:id(),sessionId:session.id,concursoId:session.concursoId,questionId:q.id,subjectId:q.subjectId,conceptId:q.conceptId||null,mechanism:q.mechanism||null,mode:session.mode,answer:blank?null:v,correctAnswer:key,result:blank?'blank':v===key?'correct':'incorrect',confidence:blank?'unknown':$('qs-insecure').checked?'insecure':'secure',answeredAt:Date.now(),synced:false};
 session.answers.push(a);storeWrite();
 if(session.mode!=='avaliacao'){if(privateOrigin)sync(a);else describePublicStorage();}
 renderSyncLedger();
 document.querySelectorAll('input[name="qs-answer"]').forEach(e=>e.disabled=true);
 $('qs-insecure').disabled=true;$('qs-consulted').disabled=true;$('qs-feedback-before').disabled=true;
 // Preserva a alternativa escolhida para o leitor comparar com o gabarito.
 toggle('qs-answer-metadata',false);toggle('qs-submit-row',false);
 toggle('qs-after',true);
 if(!deferredQuizCorrection(session)&&(session.mode==='aprendizagem'||session.mode==='reteste'))feedback(q,a);
 else toggle('qs-pending',true);
 $('qs-next').textContent=session.answers.length===session.ids.length?'Ver resultado':'Próxima questão';
 // Não deslocar a leitura automaticamente para longe do enunciado.
 $('qs-next').focus({preventScroll:true});
 status('Resposta registrada. '+(deferredQuizCorrection(session)?'Correção disponível ao final.':'Confira o comentário junto ao enunciado.'));
}
function canReviewQuizAnswer(s,a){
 return privateOrigin&&loggedIn&&s.concursoId==='camara-2026'&&
  ['aprendizagem','reteste'].includes(s.mode)&&
  (a.result==='incorrect'||(a.result==='correct'&&a.confidence==='insecure'));
}
async function quizReviewNoteRequest(body){
 const r=await fetch('/v1/study/quiz-review-note',{method:'POST',credentials:'same-origin',cache:'no-store',
  headers:{'Content-Type':'application/json','X-Quiz-Review':'1'},body:JSON.stringify(body)});
 if(r.status===409){const e=Error('A justificativa mudou em outra aba. Seu texto foi mantido.');e.conflict=true;throw e;}
 if(r.status===401)throw Error('A sessão expirou. Não feche esta aba se ainda há texto por salvar.');
 if(!r.ok)throw Error('Não foi possível acessar a justificativa. Tente de novo.');
 const x=await r.json();
 if(typeof x.note!=='string'||!Number.isSafeInteger(x.revision)||x.revision<0)throw Error('Não foi possível confirmar o salvamento.');
 return x;
}
function quizReviewNoteField(a,q){
 const box=elem('details');box.className='qs-review-note';
 const form=elem('form'),label=elem('label','Qual detalhe do enunciado decidiu sua resposta?');
 const field=elem('textarea');field.maxLength=2500;field.rows=3;
 const save=elem('button','Salvar justificativa');save.type='submit';save.className='qs-button';
 const reload=elem('button','Carregar de novo');reload.type='button';reload.className='qs-button secondary';
 const notice=elem('p');notice.setAttribute('role','status');
 const previous=elem('p');previous.hidden=true;
 const source=officialQuestionPdfLink(q);
 if(source)form.append(source);
 label.append(field);form.append(label,previous,save,reload,notice);
 box.append(elem('summary','Justificar resposta (opcional)'),form);
 let revision=null,original='',busy=false,loaded=false;
 // Rascunho só em memória. Não guardar justificativas no armazenamento público, no URL ou no ledger local.
 const paint=()=>{
  field.disabled=busy||!loaded;
  save.disabled=busy||revision===null||field.value.trim()===original;
  reload.hidden=busy||revision!==null;
 };
 async function load(){
  if(busy||revision!==null)return;
  if(!a.synced){notice.textContent='Sua resposta ainda está sincronizando. Depois da confirmação, carregue o campo de novo.';paint();return;}
  busy=true;notice.textContent='Carregando…';paint();
  try{
   const draft=loaded&&field.value.trim()!==original;
   const x=await quizReviewNoteRequest({action:'read',attemptId:a.id});
   revision=x.revision;original=x.note;loaded=true;
   if(!draft)field.value=x.note;
   previous.hidden=!draft;previous.textContent=draft?'Versão salva: '+(x.note||'(vazia)'):'';
   notice.textContent=draft?'Seu rascunho foi mantido. Confira a versão salva antes de substituir.':'';
  }catch(e){notice.textContent=e.message;}
  finally{busy=false;paint();}
 }
 box.addEventListener('toggle',()=>{if(box.open&&box.isConnected)void load();});
 reload.addEventListener('click',()=>void load());
 field.addEventListener('input',paint);
 form.addEventListener('submit',async ev=>{
  ev.preventDefault();if(busy||revision===null||field.value.trim()===original)return;
  busy=true;notice.textContent='Salvando…';paint();
  try{
   const x=await quizReviewNoteRequest({action:'save',attemptId:a.id,note:field.value,revision});
   revision=x.revision;field.value=original=x.note;previous.hidden=true;
   notice.textContent=x.note?'Justificativa salva.':'Justificativa removida.';
  }catch(e){
   if(e.conflict)revision=null;
   notice.textContent=e.message;
  }finally{busy=false;paint();}
 });
 paint();return box;
}
function renderBatchReview(s){
 const review=$('qs-reviews'),filters=$('qs-review-filters'),notice=$('qs-review-filter-status');
 const panel=review.closest('details');
 panel.open=false;
 const label={correct:'Acerto',insecure:'Acerto inseguro',incorrect:'Erro',blank:'Em branco'};
 const rows=[];
 for(const [i,a] of s.answers.entries()){
  const q=data.map.get(a.questionId);if(!q)continue;
  const state=a.result==='correct'&&a.confidence==='insecure'?'insecure':a.result;
  const d=elem('details');d.className='qs-review';d.dataset.state=state;
  const summary=elem('summary'),index=elem('span',String(i+1).padStart(2,'0')),subject=elem('span',q.subjectName||q.subjectId),badge=elem('span',label[state]);
  index.className='qs-review-index';subject.className='qs-review-subject';badge.className='qs-review-badge';
  summary.append(index,subject,badge);
  const body=elem('div');body.className='qs-review-content';
  const statement=elem('div');questionStatement(statement,q);
  const answers=elem('div');answers.className='qs-feedback-answers';
  const answerLabel=v=>v==='C'?'Certo':v==='E'?'Errado':'Em branco';
  for(const [caption,value] of [['Sua resposta',a.answer],['Gabarito',a.correctAnswer??keyOf(q)]]){
   const card=elem('div');card.className='qs-feedback-answer';card.append(elem('span',caption),elem('strong',answerLabel(value)));answers.append(card);
  }
  const comment=elem('div');comment.append(explanationContent(explanationOf(q)));
  // Depois de recarregar a página o comentário oficial não fica guardado; pede de novo, já respondida.
  if(!explanationOf(q)&&needsServerGrade(q)&&privateOrigin&&loggedIn)
   d.addEventListener('toggle',()=>{if(d.open&&!explanationOf(q))gradeOnServer(q,a.answer).then(()=>comment.replaceChildren(explanationContent(explanationOf(q)))).catch(()=>{});});
  body.append(statement,answers,comment,questionProvenance(q));
  const link=theory(q);if(link)body.append(link);
  if(canReviewQuizAnswer(s,a))body.append(quizReviewNoteField(a,q));
  d.append(summary,body);rows.push({d,state});
 }
 review.replaceChildren(...rows.map(x=>x.d));
 const unsure=rows.filter(x=>x.state==='insecure').length;
 $('qs-review-count').textContent=String(rows.length);
 $('qs-review-description').textContent=unsure
  ?unsure+(unsure===1?' acerto inseguro nesta bateria.':' acertos inseguros nesta bateria.')
  :'Abra uma questão para ver a correção.';
 const options=[['all','Todas'],['incorrect','Erros'],['insecure','Acertos inseguros'],['blank','Em branco']];
 const buttons=options.map(([key,caption])=>{
  const count=key==='all'?rows.length:rows.filter(x=>x.state===key).length;
  const b=elem('button',caption+' ('+count+')');b.type='button';b.className='qs-review-filter';
  b.addEventListener('click',()=>apply(key));return {key,b};
 });
 function apply(key){
  let visible=0;
  for(const {d,state} of rows){d.hidden=key!=='all'&&key!==state;if(!d.hidden)visible++;}
  for(const item of buttons)item.b.setAttribute('aria-pressed',String(item.key===key));
  notice.textContent=visible?visible+' de '+rows.length+' '+(rows.length===1?'questão':'questões'):'Nenhuma questão neste filtro.';
 }
 filters.replaceChildren(...buttons.map(x=>x.b));
 apply('all');
}
async function finish(){
 if(!session||session.finishedAt||session.finishing)return;
 if(session.mode==='avaliacao'){
  session.finishing=true;status('Enviando respostas e corrigindo a bateria…');
  const saved=new Map(session.answers.map(a=>[a.questionId,a]));
  const answers=session.ids.map(questionId=>{const a=saved.get(questionId);return {
   questionId,answer:a?.answer??null,confidence:a?.confidence??'unknown',responseMs:a?.responseMs??null
  };});
  try{
   const response=await fetch('/v1/study/assessment',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},
    body:JSON.stringify({action:'submit',sessionId:session.assessmentSessionId,answers})});
   const payload=await response.json();if(!response.ok)throw Error(payload.error||'HTTP '+response.status);
   session.questions=payload.questions;
   session.assessmentTotals=payload.totals;
   session.answers=payload.questions.map(q=>{
    const previous=saved.get(q.id)||{};data.map.set(q.id,q);data.questions.push(q);
    return {...previous,id:previous.id||id(),sessionId:session.assessmentSessionId,concursoId:session.concursoId,
     questionId:q.id,subjectId:q.subjectId,conceptId:q.conceptId||null,mechanism:q.mechanism||null,mode:'avaliacao',
     answer:q.userAnswer,correctAnswer:q.correctAnswer,result:q.result,confidence:previous.confidence||'unknown',
     responseMs:previous.responseMs??null,consulted:false,feedbackBefore:false,answeredAt:previous.answeredAt||Date.now(),synced:true};
   });
   session.finishing=false;
  }catch(error){
   session.finishing=false;storeWrite();status('A correção ainda não foi confirmada: '+error.message+'. Tente enviar novamente.');return;
  }
 }
 if(!session.finishedAt){session.finishedAt=new Date().toISOString();storeWrite();}
 localStorage.removeItem(ACTIVE);renderCompletedQuiz();
}
function renderCompletedQuiz(){
 toggle('qs-play',false);toggle('qs-config',false);toggle('qs-summary',true);playing(false);
 window.scrollTo({top:0,behavior:'instant'});
 $('qs-result-context').textContent=session.concursoName+' / '+(session.cguGeneralDiagnostic?'simulado geral CGU (diagnóstico)':session.camaraDivulgacaoSimulado?'simulado Câmara, Divulgação Institucional':session.weeklyCumulative?'simulado cumulativo semanal':session.afterStudyDay?'Depois de estudar':session.morningReview==='mixed'?'revisão mista antes de estudar':session.morningReview==='repeat'?'repetição literal':session.morningReview==='variant'?'reteste com questão diferente':({aprendizagem:'aprendizagem',reteste:'reteste espaçado',avaliacao:'avaliação independente',simulado:'bateria histórica'}[session.mode]||session.mode));
 const correct=session.answers.filter(a=>a.result==='correct').length;
 const wrong=session.answers.filter(a=>a.result==='incorrect').length;
 const blank=session.answers.filter(a=>a.result==='blank').length;
 const unsure=session.answers.filter(a=>a.result==='correct'&&a.confidence==='insecure').length;
 const percent=session.answers.length?Math.round(100*(session.mode==='avaliacao'?correct-wrong:correct)/session.answers.length):0;
 $('qs-result-percent').textContent=percent+'%';
 $('qs-stats').replaceChildren(...[['Acertos',correct],['Erros',wrong],['Acertos inseguros',unsure],['Em branco',blank]].map(([label,value])=>{
  const box=elem('div');box.append(elem('strong',value),elem('span',label));return box;
 }));
 $('qs-score').textContent=session.mode==='avaliacao'
  ?'Pontuação líquida: '+(session.assessmentTotals?.net??(correct-wrong))+' / '+session.answers.length+
   '. A meta de 95% corresponde a 171/180 na prova completa; esta bateria mede apenas o pool reservado.'
  :correct+' de '+session.answers.length+' questões. '+(session.concursoId==='camara-2026'?'Saldo C/E: '+(correct-wrong)+'. ':'')+'Desempenho de aprendizagem, não equivale à nota oficial.';
 if(session.cguGeneralDiagnostic){
  const result=cguDiagnosticScore(session.ids,session.cguPartById,session.answers);
  $('qs-result-percent').textContent=Math.round(100*result.net/260)+'% líquidos';
  $('qs-score').textContent='Nota líquida: '+result.net+'/260. '+Object.entries(result.totals).map(([part,t])=>part+': '+t.net+'/'+t.max+' (mínimo '+t.min+')').join(' · ')+'. '+(result.complete?(result.meetsMinima?'Atingiu os mínimos objetivos.':'Abaixo de pelo menos um mínimo objetivo.'):'Diagnóstico parcial: '+session.answers.length+'/170 itens registrados.')+' Tempo: '+Math.round((Date.parse(session.finishedAt)-Date.parse(session.startedAt))/60000)+' min. Dificuldade não calibrada integralmente; resultado não estima classificação.';
  const bySubject=new Map();
  for(const id of session.ids){
   const q=data.map.get(id);if(!q)continue;
   const key=q.subjectId,stat=bySubject.get(key)||{name:q.subjectName||key,total:0,correct:0,wrong:0,blank:0,net:0};
   stat.total++;const a=session.answers.find(a=>a.questionId===id);
   if(a?.result==='correct'){stat.correct++;stat.net+=session.cguPartById[id]==='P3'?2:1;}
   else if(a?.result==='incorrect'){stat.wrong++;stat.net-=session.cguPartById[id]==='P3'?2:1;}
   else if(a?.result==='blank')stat.blank++;
   bySubject.set(key,stat);
  }
  const root=$('qs-score'),details=elem('span');
  details.style.display='block';
  details.append(elem('strong','Resultado por matéria'));
  for(const stat of bySubject.values()){
   const line=elem('span',stat.name+': '+stat.correct+' acertos, '+stat.wrong+' erros, '+stat.blank+' brancos, '+(stat.total-stat.correct-stat.wrong-stat.blank)+' pendentes; saldo '+stat.net+'.');
   line.style.display='block';details.append(line);
  }
  root.append(details);
 }
 if(session.camaraDivulgacaoSimulado&&session.partById){
  const result=camaraDivulgacaoScore(session.ids,session.partById,session.answers);
  $('qs-result-percent').textContent=Math.round(100*result.net/180)+'% líquidos';
  $('qs-score').textContent='Nota líquida: '+result.net+'/180. '+Object.entries(result.totals).map(([part,t])=>part+': '+t.net+'/'+t.max+' (mínimo '+t.min+')').join(' · ')+' · soma mínima 54. '+(result.complete?(result.meetsMinima?'Atingiu os mínimos do edital.':'Abaixo de pelo menos um mínimo do edital.'):'Simulado incompleto: mínimos não avaliados.')+' Itens autorais; não equivale à nota oficial.';
  const bySubject=new Map();
  for(const id of session.ids){
   const q=data.map.get(id);if(!q)continue;
   const key=session.partById[id]+'|'+q.subjectId,stat=bySubject.get(key)||{name:session.partById[id]+' · '+(q.subjectName||q.subjectId),total:0,correct:0,wrong:0,blank:0};
   stat.total++;const a=session.answers.find(a=>a.questionId===id);
   if(a?.result==='correct')stat.correct++;else if(a?.result==='incorrect')stat.wrong++;else if(a?.result==='blank')stat.blank++;
   bySubject.set(key,stat);
  }
  const details=elem('span');details.style.display='block';
  details.append(elem('strong','Resultado por matéria'));
  for(const stat of bySubject.values()){
   const line=elem('span',stat.name+': '+stat.correct+' acertos, '+stat.wrong+' erros, '+stat.blank+' brancos; saldo '+(stat.correct-stat.wrong)+'.');
   line.style.display='block';details.append(line);
  }
  $('qs-score').append(details);
 }
 const difficultyGroups=new Map();
 for(const a of session.answers){
  const q=data.map.get(a.questionId),k=q?.estimatedDifficulty||'sem-classificacao';
  if(!difficultyGroups.has(k))difficultyGroups.set(k,{total:0,correct:0,incorrect:0});
  const d=difficultyGroups.get(k);d.total++;
  if(a.result==='correct')d.correct++;
  if(a.result==='incorrect')d.incorrect++;
 }
 const difficultyLabels={'muito-facil':'Muito fácil',facil:'Fácil',media:'Média',dificil:'Difícil','muito-dificil':'Muito difícil','sem-classificacao':'Sem classificação'};
 const difficultyRoot=$('qs-battery-difficulty');
 difficultyRoot.replaceChildren(...['muito-facil','facil','media','dificil','muito-dificil','sem-classificacao'].filter(k=>difficultyGroups.has(k)).map(k=>{
  const d=difficultyGroups.get(k),row=elem('div');row.className='qs-difficulty-item';
  const judged=d.correct+d.incorrect,rate=judged?Math.round(100*d.correct/judged)+'%':'sem amostra';
  row.append(elem('strong',difficultyLabels[k]),elem('span',d.total+' tentativa(s) · acerto: '+rate));return row;
 }));

 const resultsLink=$('qs-results-link');
 resultsLink.href='resultados.html?concurso='+encodeURIComponent(session.concursoId);
 resultsLink.textContent='Ver meus resultados';
 if(privateOrigin&&loggedIn&&session.mode==='simulado'&&session.ids.length===session.answers.length){
  if(session.completionSynced)setCompleteReviewLink(session);
  else void syncPending();
 }
 const priorities=quizPriorityGroups(session.answers,data.map,session.concursoId).slice(0,5);
 const container=$('qs-priorities');container.replaceChildren();
 $('qs-priorities-note').textContent=priorities.length?
  'Baseadas nos erros, acertos inseguros e acertos com apoio nesta bateria. Erros com segurança merecem atenção especial.':
  (wrong||unsure
   ?'Nenhum trecho foi vinculado às respostas que merecem revisão. Confira os itens acima.'
   :'Sem erros ou acertos inseguros nesta bateria. Uma revisão em outro dia ajudará a testar a retenção.');
 for(const [i,g] of priorities.entries()){
  const card=elem('article');card.className='qs-recommendation';
  const left=elem('div'),rank=elem('span',String(i+1).padStart(2,'0')+' / '+(g.errors?'prioridade':'reforço'));rank.className='qs-meta';
  const title=elem('h4',quizArticleName(g.articleId));
  const reason=elem('p',quizPriorityReason(g));left.append(rank,title,reason);
  if(g.section)left.append(elem('p','Trecho: '+g.section));
  const link=elem('a','Ler o trecho');link.href=quizArticleLink(g.articleId,g.section,session.concursoId);link.rel='noreferrer';card.append(left,link);
  container.append(card);
 }
 renderBatchReview(session);
 status('Bateria concluída. Prioridades de leitura calculadas a partir desta sessão.');
}
let morningTimer;
function scheduleMorningReview(){
 clearTimeout(morningTimer);
 if(!session?.morningReview||session.finishedAt)return;
 const s=session,remaining=Date.parse(s.startedAt)+s.reviewLimitMs-Date.now();
 morningTimer=setTimeout(()=>{
  if(session===s&&!s.finishedAt){finish();status('Tempo da revisão encerrado. Suas respostas já registradas foram preservadas.');}
 },Math.max(0,remaining));
}
function resume(saved){
 const key=localStorage.getItem(ACTIVE),s=saved||storeRead().find(x=>x.id===key&&!x.finishedAt);
 if(!s||(s.afterStudyDay&&(!privateOrigin||!loggedIn)))return;
 const retiredId='cam-da-l033-008-prazo-recursal-recebimento-autos';
 const canRetire=s.concursoId==='camara-2026'&&['aprendizagem','reteste'].includes(s.mode)&&!data.map.has(retiredId);
 if(s.mode==='avaliacao'?(!Array.isArray(s.questions)||!s.assessmentSessionId):!s.ids.every(x=>data.map.has(x)||(canRetire&&x===retiredId)))return;
 const ids=canRetire?s.ids.filter((x,i)=>x!==retiredId||i<s.answers.length):s.ids;
 const removed=ids.length!==s.ids.length;
 if(removed&&!ids.length){status('A questão incompleta foi retirada. Você pode montar outra bateria.');return;}
 session=removed?{...s,ids}:s;
 if(removed)storeWrite();
 if([...$('qs-concurso').options].some(o=>o.value===s.concursoId)) $('qs-concurso').value=s.concursoId;
 updateSubjects();toggle('qs-config',false);toggle('qs-play',true);playing(true);render();readingStart();scheduleMorningReview();
 status(removed?'Bateria retomada sem a questão incompleta. Suas respostas foram preservadas.':'Bateria anterior retomada.');
}
function exportJson(){
 if(!session)return;const obj={...session,answers:session.answers.map(({synced,...a})=>a)},u=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'})),a=elem('a');a.href=u;a.download='bateria-'+session.concursoId+'-'+session.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);
}
function showSyncLogin(message,label='Entrar com GitHub para sincronizar'){
 const link=$('qs-login');
 link.href=WORKER+'/v1/login/github?return=%2Fquestoes.html';link.textContent=label;
 toggle('qs-login',true);toggle('qs-sync-retry',false);$('qs-sync').textContent=message;
}
function pendingQuizAnswers(){
 return storeRead().flatMap(saved=>saved.mode==='avaliacao'?[]:(saved.answers||[]))
  .filter(answer=>!answer.synced&&answer.mode!=='avaliacao');
}
function showSyncFailure(error,count){
 renderSyncLedger();
 if(error.message==='Sessão GitHub expirada.'){
  showSyncLogin('A sessão GitHub expirou. '+count+' resposta(s) continuam salvas neste navegador e aguardam envio.','Entrar novamente para sincronizar');
  return;
 }
 $('qs-sync').textContent=count+' resposta(s) continuam salvas neste navegador. Sincronização pendente: '+error.message+'.';
 const link=$('qs-login');
 link.href=WORKER+'/v1/login/github?return=%2Fquestoes.html';
 link.textContent='Tentar login GitHub';
 toggle('qs-login',true);
 toggle('qs-sync-retry',true);
}
// Falhas passageiras do servidor (5xx) ou da rede são repetidas antes de aparecerem como erro.
// O envio é idempotente: o D1 usa a chave usuário + tentativa, então repetir não duplica respostas.
const QUIZ_SYNC_RETRY_MS=[1500,4000];
// HTTP 2xx não basta: só conta como gravada a tentativa que o servidor confirma no corpo.
// Aceito: {ok:true, attemptIds:[...]} (IDs presentes no D1 depois da gravação, inclusive as que já
// estavam lá) ou, no formato anterior, {ok:true, received:N} com N igual ao número enviado e sem recusas.
function confirmedQuizAttemptIds(payload,sentIds){
 if(!payload||typeof payload!=='object'||payload.ok!==true)return [];
 const sent=new Set(sentIds);
 if(Array.isArray(payload.attemptIds))return [...new Set(payload.attemptIds.filter(x=>typeof x==='string'&&sent.has(x)))];
 const rejected=Array.isArray(payload.rejected)?payload.rejected.length:0;
 if(Number.isInteger(payload.received)&&payload.received===sentIds.length&&rejected===0)return sentIds.slice();
 return [];
}
async function postQuizAttempts(attempts){
 const sentIds=attempts.map(a=>a.id);
 const body=JSON.stringify({version:1,attempts:attempts.map(quizSyncAttempt)});
 let r;
 for(let attempt=0;;attempt++){
  let failure;
  try{
   r=await fetch('/v1/study/quiz',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},body});
   if(r.status<500)break;
   failure=Error('HTTP '+r.status);
  }catch(error){failure=error instanceof TypeError?Error('sem conexão com o servidor'):error;}
  if(attempt>=QUIZ_SYNC_RETRY_MS.length)throw failure;
  await new Promise(resolve=>setTimeout(resolve,QUIZ_SYNC_RETRY_MS[attempt]));
 }
 if(r.status===401){loggedIn=false;throw Error('Sessão GitHub expirada.');}
 if(!r.ok)throw Error('HTTP '+r.status);
 let payload=null;try{payload=await r.json();}catch{}
 const confirmed=confirmedQuizAttemptIds(payload,sentIds);
 if(confirmed.length)markSynced(confirmed);
 if(confirmed.length)try{localStorage.setItem('concursos-quiz-sincronizado',String(Date.now()));}catch{}
 if(confirmed.length<sentIds.length){
  const error=Error('o servidor respondeu sem confirmar '+(sentIds.length-confirmed.length)+' resposta(s)');
  error.unconfirmed=sentIds.length-confirmed.length;throw error;
 }
 return confirmed.length;
}
// No GitHub Pages o localStorage pertence a outro endereço: o login no Worker não enxerga estas respostas.
function describePublicStorage(){
 const pending=pendingQuizAnswers().length;
 $('qs-sync').textContent=pending
  ?'Endereço público (GitHub Pages): '+pending+' resposta(s) estão salvas só neste endereço. Entrar no ambiente autenticado não as leva junto: exporte as respostas pendentes e importe o arquivo depois do login.'
  :'Endereço público (GitHub Pages): as respostas ficam só neste endereço e não vão para o histórico privado. Para registrar no histórico, treine no ambiente autenticado.';
 renderSyncLedger();
}
async function auth(){
 const link=$('qs-login');
 link.href=WORKER+'/v1/login/github?return=%2Fquestoes.html';
 link.textContent=privateOrigin?'Entrar ou renovar sessão GitHub':'Abrir ambiente autenticado';
 toggle('qs-login',true);
 if(!privateOrigin){describePublicStorage();return;}
 try{const r=await fetch('/v1/session',{credentials:'same-origin',cache:'no-store'});loggedIn=r.ok;}catch{loggedIn=false;}
 if(!loggedIn){
  const pending=pendingQuizAnswers().length;
  showSyncLogin(pending?'Sessão GitHub necessária. '+pending+' resposta(s) continuam salvas neste navegador e aguardam envio.':'Sem login, respostas ficam apenas neste navegador.');renderSyncLedger();return;
 }
 toggle('qs-login',true);toggle('qs-sync-retry',false);
 toggle('qs-choice-entry',true);
 const waiting=pendingQuizAnswers().length;
 $('qs-sync').textContent=waiting
  ?'GitHub conectado. '+waiting+' resposta(s) deste navegador ainda aguardam confirmação do servidor.'
  :'GitHub conectado. Novas respostas só contam como gravadas quando o servidor confirma.';
 renderSyncLedger();
 await Promise.all([
  loadAuthenticatedCatalog('/v1/study/cgu-catalog','cgu-2026').then(()=>{cguCatalogLoaded=true;})
   .catch(()=>{$('qs-sync').textContent='GitHub conectado. O acervo privado de questões da CGU está indisponível.';}),
  loadAuthenticatedCatalog('/v1/study/camara-official','camara-2026').catch(()=>{}),
  loadAuthenticatedCatalog('/v1/study/anpd-official','anpd-2026').catch(()=>{})
 ]);
}
async function loadAuthenticatedCatalog(path,concursoId){
 const response=await fetch(path,{credentials:'same-origin',cache:'no-store'});
 if(!response.ok)throw Error('Acervo indisponível');
 const catalog=await response.json();
 if(![1,2].includes(catalog.version)||catalog.concursoId!==concursoId||!Array.isArray(catalog.questions))
  throw Error('Formato inválido');
 for(const question of catalog.questions){
  const previous=data.map.get(question.id);
  if(previous){
   if(previous.format==='reference'){
    data.questions[data.questions.indexOf(previous)]=question;
    data.map.set(question.id,question);
   }
  }else{
   data.questions.push(question);
   data.map.set(question.id,question);
  }
 }
}
function pendingSimulationCompletions(){
 return storeRead().filter(s=>s.mode==='simulado'&&s.finishedAt&&!s.completionSynced&&!WITHOUT_PRIVATE_RESULTS.has(s.concursoId)&&
  Array.isArray(s.ids)&&s.ids.length>0&&s.ids.length<=250&&
  s.answers?.length===s.ids.length&&new Set(s.ids).size===s.ids.length&&
  s.answers.every(a=>s.ids.includes(a.questionId))&&new Set(s.answers.map(a=>a.questionId)).size===s.ids.length);
}
function setCompleteReviewLink(s){
 const link=$('qs-results-link');
 link.href='resultados-materias.html?concurso='+encodeURIComponent(s.concursoId)+
  '&visao=simulados&simulado='+encodeURIComponent(s.id);
 link.textContent='Revisar e justificar neste simulado';
}
async function syncSimulationCompletion(s){
 const response=await fetch('/v1/study/simulation-complete',{method:'POST',credentials:'same-origin',
  headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},
  body:JSON.stringify({sessionId:s.id,concursoId:s.concursoId,questionIds:s.ids})});
 if(response.status===401){loggedIn=false;throw Error('Sessão GitHub expirada.');}
 if(!response.ok||!(await response.json()).ok)throw Error('Não foi possível confirmar a conclusão.');
 const all=storeRead(),saved=all.find(x=>x.id===s.id);
 if(saved){saved.completionSynced=true;localStorage.setItem(STORE,JSON.stringify(all));}
 if(session?.id===s.id){session.completionSynced=true;if(session.finishedAt)setCompleteReviewLink(session);}
}
let syncPendingRunning=false,syncPendingAgain=false;
async function syncPending(){
 if(!privateOrigin||!loggedIn)return;
 if(syncPendingRunning){syncPendingAgain=true;return;}
 const pending=pendingQuizAnswers(),completions=pendingSimulationCompletions();
 if(!pending.length&&!completions.length){toggle('qs-sync-retry',false);return;}
 syncPendingRunning=true;const retry=$('qs-sync-retry');retry.disabled=true;retry.textContent='Sincronizando…';
 try{
  for(let i=0;i<pending.length;i+=50)await postQuizAttempts(pending.slice(i,i+50));
  let incomplete=false;
  for(const s of completions){
   try{await syncSimulationCompletion(s);}catch(e){if(!loggedIn)throw e;incomplete=true;}
  }
  $('qs-sync').textContent=incomplete?'As respostas continuam guardadas. Tente sincronizar de novo para abrir a revisão privada.':
   completions.length?'Simulado sincronizado. A revisão privada está disponível em Meus resultados.':
   pending.length+' resposta(s) pendentes enviadas e confirmadas pelo servidor.';
  toggle('qs-sync-retry',incomplete);
 }catch(error){
  if(!loggedIn&&pendingQuizAnswers().length===0)showSyncLogin(
   'Entre com o GitHub para sincronizar a conclusão e abrir a revisão privada.');
  else showSyncFailure(error,pendingQuizAnswers().length||pending.length);
 }finally{syncPendingRunning=false;retry.disabled=false;retry.textContent='Tentar sincronizar novamente';renderSyncLedger();
  if(syncPendingAgain){syncPendingAgain=false;void syncPending();}}
}
$('qs-sync-retry').addEventListener('click',()=>void syncPending());
// O que existe neste navegador, separado do que o servidor confirmou.
// Versões anteriores marcavam "synced" só com HTTP 2xx; o Worker só devolve 2xx depois de gravar
// todas as tentativas do lote (qualquer tentativa inválida rejeita o lote com 400), então elas contam como confirmadas.
function localQuizLedger(){
 const answers=storeRead().flatMap(s=>s.mode==='avaliacao'?[]:(s.answers||[])).filter(a=>a.mode!=='avaliacao');
 const confirmed=answers.filter(a=>a.synced).length;
 return {saved:answers.length,confirmed,pending:answers.length-confirmed};
}
function renderSyncLedger(){
 const box=$('qs-sync-ledger');if(!box)return;
 const l=localQuizLedger();
 box.hidden=!l.saved;
 box.textContent=l.saved?'Neste navegador ('+location.host+'): '+l.saved+' resposta(s) salvas · '+l.confirmed+' confirmadas pelo servidor · '+l.pending+' pendentes.':'';
 toggle('qs-export-pending',!privateOrigin&&l.pending>0);
 toggle('qs-import-pending-wrap',privateOrigin&&loggedIn);
}
const PENDING_EXPORT_FORMAT='concursos-quiz-respostas-pendentes';
function exportPendingAnswers(){
 const attempts=pendingQuizAnswers().map(({synced,serverConfirmedAt,...a})=>a);
 if(!attempts.length){status('Não há respostas pendentes neste endereço.');return;}
 const file={format:PENDING_EXPORT_FORMAT,version:1,exportedAt:new Date().toISOString(),sourceOrigin:location.origin,attempts};
 const u=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'})),a=elem('a');
 a.href=u;a.download='respostas-pendentes-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);
 status('Arquivo com '+attempts.length+' resposta(s) baixado neste aparelho. Nada foi apagado daqui. Depois do login, use “Importar respostas” no ambiente autenticado.');
}
$('qs-export-pending').addEventListener('click',exportPendingAnswers);
const IMPORTABLE_MODES=new Set(['aprendizagem','reteste','simulado']);
// Valida cada tentativa contra o catálogo carregado. Não completa campos ausentes, não troca gabarito
// e não substitui tentativa que já existe neste navegador.
function validateImportedAttempts(file,knownIds,now=Date.now()){
 const accepted=[],rejected=[];
 if(!file||file.format!==PENDING_EXPORT_FORMAT||file.version!==1||!Array.isArray(file.attempts))
  return {accepted,rejected,invalidFile:'arquivo em formato desconhecido'};
 if(file.attempts.length>2000)return {accepted,rejected,invalidFile:'arquivo com mais de 2000 respostas'};
 const seen=new Set();
 for(const raw of file.attempts){
  const a=raw&&typeof raw==='object'?raw:{};
  const fail=reason=>rejected.push({id:typeof a.id==='string'?a.id:null,reason});
  if(typeof a.id!=='string'||!/^[A-Za-z0-9-]{8,80}$/.test(a.id)){fail('identificador inválido');continue;}
  if(seen.has(a.id)){fail('repetida no arquivo');continue;}
  seen.add(a.id);
  if(knownIds.has(a.id)){fail('já está neste navegador');continue;}
  if(!IMPORTABLE_MODES.has(a.mode)){fail('modalidade que não se importa');continue;}
  const q=data?.map.get(a.questionId);
  if(!q||q.concursoId!==a.concursoId||q.format!=='CE'){fail('questão fora do catálogo atual');continue;}
  const catalogKey=keyOf(q);
  if(!['C','E'].includes(a.correctAnswer)||(catalogKey&&a.correctAnswer!==catalogKey)){fail('gabarito diferente do catálogo atual');continue;}
  if(!(a.answer===null||a.answer==='C'||a.answer==='E')){fail('resposta inválida');continue;}
  const expected=a.answer===null?'blank':a.answer===a.correctAnswer?'correct':'incorrect';
  if(a.result!==expected){fail('resultado não confere com a resposta');continue;}
  if(!Number.isFinite(a.answeredAt)||a.answeredAt>now+300000||a.answeredAt<Date.parse('2025-01-01T00:00:00Z')){fail('data inválida');continue;}
  if(typeof a.sessionId!=='string'||!a.sessionId||a.sessionId.length>120){fail('sessão ausente');continue;}
  if(!['secure','insecure','unknown'].includes(a.confidence)){fail('confiança inválida');continue;}
  if(typeof a.consulted!=='boolean'||typeof a.feedbackBefore!=='boolean'){fail('falta o registro de consulta');continue;}
  if(!(a.responseMs===null||a.responseMs===undefined||(Number.isFinite(a.responseMs)&&a.responseMs>=0&&a.responseMs<=86400000))){fail('tempo de resposta inválido');continue;}
  accepted.push({responseMs:a.responseMs??null,consulted:a.consulted,feedbackBefore:a.feedbackBefore,id:a.id,sessionId:a.sessionId,
   concursoId:a.concursoId,questionId:a.questionId,subjectId:typeof a.subjectId==='string'?a.subjectId:q.subjectId,
   conceptId:typeof a.conceptId==='string'?a.conceptId:null,mechanism:typeof a.mechanism==='string'?a.mechanism:null,
   mode:a.mode,answer:a.answer,correctAnswer:a.correctAnswer,result:a.result,confidence:a.confidence,answeredAt:a.answeredAt,synced:false});
 }
 return {accepted,rejected};
}
async function importPendingAnswers(event){
 const input=event.target,fileRef=input.files?.[0];input.value='';
 if(!fileRef)return;
 if(!privateOrigin||!loggedIn){status('Entre com GitHub antes de importar respostas.');return;}
 let file;
 try{file=JSON.parse(await fileRef.text());}catch{status('Não foi possível ler o arquivo: JSON inválido. Nada foi importado.');return;}
 const all=storeRead(),known=new Set(all.flatMap(s=>(s.answers||[]).map(a=>a.id)));
 const {accepted,rejected,invalidFile}=validateImportedAttempts(file,known);
 if(invalidFile){status('Nada foi importado: '+invalidFile+'.');return;}
 const reasons=[...rejected.reduce((m,r)=>m.set(r.reason,(m.get(r.reason)||0)+1),new Map())].map(([r,n])=>n+' '+r).join(', ');
 if(!accepted.length){status('Nenhuma resposta importada'+(reasons?': '+reasons:'')+'.');return;}
 const origin=typeof file.sourceOrigin==='string'&&/^https:\/\/[a-z0-9.-]+$/i.test(file.sourceOrigin)?file.sourceOrigin:null;
 const byContest=new Map();
 for(const a of accepted){if(!byContest.has(a.concursoId))byContest.set(a.concursoId,[]);byContest.get(a.concursoId).push(a);}
 for(const [concursoId,answers] of byContest)all.push({id:'importacao-'+id(),mode:'importacao',concursoId,importedFrom:origin,
  importedAt:new Date().toISOString(),ids:answers.map(a=>a.questionId),answers,finishedAt:new Date().toISOString()});
 localStorage.setItem(STORE,JSON.stringify(keepRecentSessions(all)));
 status(accepted.length+' resposta(s) importadas como pendentes'+(rejected.length?'; '+rejected.length+' recusadas ('+reasons+')':'')+'. Enviando ao servidor…');
 renderSyncLedger();
 await syncPending();
 status(accepted.length+' resposta(s) importadas'+(rejected.length?'; '+rejected.length+' recusadas ('+reasons+')':'')+'. '+$('qs-sync').textContent);
}
$('qs-import-pending').addEventListener('change',event=>void importPendingAnswers(event));
window.addEventListener('online',()=>{if(loggedIn)void syncPending();});
function theme(){const t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;localStorage.setItem('tema-concursos',t);$('qs-theme').textContent=t==='light'?'modo escuro':'modo claro';}
function saveBatchForLogin(){
 const hashParams=new URLSearchParams(location.hash.slice(1));
 if(!privateOrigin||!(hashParams.has('questoes')||hashParams.has('capitulo')))return;
 try{sessionStorage.setItem(LOGIN_BATCH,JSON.stringify({hash:location.hash,expiresAt:Date.now()+600000}));}
 catch{}
}
function restoreBatchAfterLogin(){
 if(!loggedIn)return;
 try{
  const pending=JSON.parse(sessionStorage.getItem(LOGIN_BATCH)||'null');
  sessionStorage.removeItem(LOGIN_BATCH);
  if(!location.hash&&typeof pending?.hash==='string'&&pending.hash.startsWith('#')&&pending.expiresAt>Date.now())
   history.replaceState(null,'',location.pathname+location.search+pending.hash);
 }catch{}
}
function offerAfterStudyBatch(params,resumeActive,openImmediately=false){
 const exam=params.get('concurso'), day=params.get('depois');
 if(!privateOrigin||!loggedIn){status('Entre com GitHub para abrir Depois de estudar.');return;}
 if(exam!=='camara-2026'||params.has('antes')||params.has('capitulo')||!/^\d{4}-\d{2}-\d{2}$/.test(day)){
  status('Link inválido para Depois de estudar.');return;
 }
 const ids=[...new Set((params.get('questoes')||'').split(',').filter(Boolean))];
 const contestInfo=data.contests.find(c=>c.id===exam);
 if(!contestInfo||!ids.length||ids.length>AFTER_STUDY_MAX){
  status('Depois de estudar aceita de 1 a 50 questões.');return;
 }
 const stored=()=>afterStudySession(exam,day);
 const currentItems=()=>{const answered=questionsAnsweredOn(exam,day);return ids.filter(id=>!answered.has(id));};
 const valid=id=>validAfterStudyQuestion(exam,id);
 const existing=stored();
 if(!existing&&day!==studyDay(Date.now())){status('Este link de Depois de estudar não é para hoje.');return;}
 if(!existing&&!ids.every(valid)){status('A bateria Depois de estudar está indisponível no catálogo atual.');return;}
 const pending=currentItems();
 if(!existing&&!pending.length){status('As questões deste link já foram respondidas hoje.');return;}
 const button=$('qs-recommended-start');
 if(session?.concursoId===exam&&session.afterStudyDay===day)return;
 if(resumeActive&&existing&&!existing.finishedAt&&existing.id===localStorage.getItem(ACTIVE)&&existing.ids.every(id=>data.map.has(id))){
  resume(existing);
  return;
 }
 const count=existing?existing.ids.length-existing.answers.length:pending.length;
 $('qs-recommended-title').textContent='Depois de estudar';
 $('qs-recommended-details').textContent=contestInfo.nome+' · '+(existing?.finishedAt
  ?existing.answers.length+' resposta(s) registrada(s)'
  :count+(count===1?' questão':' questões')+' · correção ao final');
 button.textContent=existing?.finishedAt?'Rever respostas':existing?'Continuar bateria':'Começar Depois de estudar';
 button.setAttribute('aria-label',existing?button.textContent+' · Depois de estudar':
  'Começar Depois de estudar ('+count+')');
 button.onclick=()=>{
  if(!loggedIn){status('Entre com GitHub para abrir Depois de estudar.');return;}
  const latest=stored();
  const active=storeRead().find(s=>s.id===localStorage.getItem(ACTIVE)&&!s.finishedAt);
  if(active&&active.id!==latest?.id&&!window.confirm('Abrir Depois de estudar e pausar a bateria anterior?'))return;
  if(latest){
   toggle('qs-recommended',false);
   if(latest.finishedAt){session=latest;renderCompletedQuiz();}
   else if(latest.ids.every(id=>data.map.has(id))){localStorage.setItem(ACTIVE,latest.id);resume(latest);}
   else status('Não foi possível retomar: há questões indisponíveis. Suas respostas foram preservadas.');
   return;
  }
  if(day!==studyDay(Date.now())){toggle('qs-recommended',false);status('Este link de Depois de estudar não é para hoje.');return;}
  const fresh=currentItems();
  if(!fresh.length){toggle('qs-recommended',false);status('As questões deste link já foram respondidas hoje.');return;}
  $('qs-concurso').value=exam;updateSubjects();toggle('qs-recommended',false);
  start(fresh,'reteste',{afterStudyDay:day});
 };
 if(openImmediately)button.onclick();
 else toggle('qs-recommended',true);
}
function offerRecommendedBatch(resumeActive=false) {
 const params = new URLSearchParams(location.hash.slice(1));
 coachReviewLink=false;
 toggle('qs-recommended',false);
 if(params.has('depois')){offerAfterStudyBatch(params,resumeActive);return;}
 if (!params.has('questoes')) return;
 const exam = params.get('concurso');
 const morningDay=params.get('antes');
 const morning=morningDay!==null;
 if(morning){
  if(!privateOrigin||!loggedIn){status('Entre com GitHub para abrir a revisão privada.');return;}
  if(exam!=='camara-2026'||morningDay!==studyDay(Date.now())||morningDone(exam,morningDay)){
   status('Esta revisão não está mais pendente.');return;
  }
 }
 const ids = [...new Set(params.get('questoes').split(','))];
 if (exam==='dataprev-2026' || ids.length > (morning?MORNING_MAX:10) || !ids.every(id => {
  const q = data.map.get(id);
  return q?.concursoId === exam && q.format === 'CE' && !q.annulled && !reservedQuestionIds.has(id) && (!q.officialSource||loggedIn) && !['supplemental-post-edital','retirada-escopo-cgu','reservada-simulado-cgu'].includes(q.practiceStatus);
 })) {
  status(privateOrigin&&!loggedIn&&exam==='cgu-2026'
   ?'Entre com GitHub para abrir esta bateria da CGU.'
   :'A bateria recomendada está indisponível no catálogo atual.');
  return;
 }
 const answered=morning?questionsAnsweredOn(exam,morningDay):new Set();
 const pending=ids.filter(id=>!answered.has(id));
 if(!pending.length){status('As questões deste link já foram respondidas hoje.');return;}
 const repeat=params.get('repetir')==='1';
 const button=$('qs-recommended-start');
 if(morning)coachReviewLink=true;
 $('qs-recommended-title').textContent=morning?'Antes de estudar':repeat?'Questão para refazer':'Bateria recomendada';
 $('qs-recommended-details').textContent=data.contests.find(c=>c.id===exam).nome+
  ' · '+pending.length+(pending.length===1?' questão':' questões')+(morning?' · correção ao final':'');
 button.textContent=morning?'Começar revisão':repeat?'Refazer questão anterior':'Iniciar bateria';
 if(morning)button.setAttribute('aria-label','Começar revisão Antes de estudar ('+pending.length+')');
 else if(!repeat)button.setAttribute('aria-label','Iniciar bateria recomendada ('+pending.length+')');
 button.onclick=() => {
  if (session && !session.finishedAt && !window.confirm('Começar a bateria recomendada e sair da bateria anterior?')) return;
  if(morning&&(morningDay!==studyDay(Date.now())||morningDone(exam,morningDay))){
   toggle('qs-recommended',false);status('Esta revisão não está mais pendente.');return;
  }
  $('qs-concurso').value = exam;
  updateSubjects();
  toggle('qs-recommended',false);
  history.replaceState(null, '', location.pathname + location.search);
  if(morning)start(pending,'reteste',morningSession(morningDay));
  else start(pending,'aprendizagem');
 };
 toggle('qs-recommended',true);
}
function offerChapterBatch() {
 const params = new URLSearchParams(location.hash.slice(1));
 const articleId = params.get('capitulo');
 if (params.has('depois')||!articleId) return;
 const exam = params.get('concurso');
 if (!data.contests.some(c => c.id === exam) || exam === 'dataprev-2026') { status('Concurso do capítulo indisponível.'); return; }
 const canonicalId=manifest.get(articleId)?.articleRedirectTo||articleId;
 const compatibleIds=new Set([canonicalId,...[...manifest.values()].filter(a=>a.articleRedirectTo===canonicalId).map(a=>a.articleId)]);
 $('qs-concurso').value = exam;
 let ids = [];
 for (const pool of ['geral', 'aprendizagem']) {
  const poolSelect = $('qs-pool');
  if ([...poolSelect.options].some(o => o.value === pool && !o.disabled)) poolSelect.value = pool;
  ids = available().filter(q => compatibleIds.has(q.articleId) && !q.annulled).map(q => q.id);
  if (ids.length) break;
 }
 updateSubjects();
 const m = manifest.get(canonicalId), name = m?.tituloExibicao || m?.titulo || 'este capítulo';
 if (!ids.length) {
  status(privateOrigin && !loggedIn && exam === 'cgu-2026'
   ? 'Entre com GitHub para abrir as questões deste capítulo da CGU.'
   : 'Ainda não há questões revisadas para "' + name + '".');
  return;
 }
 ids = shuffle(ids).slice(0, 20);
 $('qs-recommended-title').textContent = 'Treino do capítulo';
 $('qs-recommended-details').textContent = name + ' · ' + ids.length + (ids.length === 1 ? ' questão' : ' questões') + ' só deste capítulo';
 const button = $('qs-recommended-start');
 button.textContent = 'Iniciar treino do capítulo';
 button.setAttribute('aria-label', 'Iniciar treino do capítulo ' + name + ' (' + ids.length + ')');
 button.addEventListener('click', () => {
  if (session && !session.finishedAt && !window.confirm('Começar o treino do capítulo e sair da bateria anterior?')) return;
  toggle('qs-recommended', false);
  history.replaceState(null, '', location.pathname + location.search);
  start(ids, 'aprendizagem');
 });
 toggle('qs-recommended', true);
}
async function init(){
 $('qs-theme').textContent=document.documentElement.dataset.theme==='light'?'modo escuro':'modo claro';$('qs-theme').addEventListener('click',theme);
 $('qs-login').addEventListener('click',saveBatchForLogin);
 $('qs-custom').addEventListener('change',availability);
 $('qs-pool').addEventListener('change',()=>{if(selected('qs-pool')==='aprendizagem'){$('qs-concurso').value='camara-2026';document.querySelector('input[name="qs-scope"][value="single"]').checked=true;}updateSubjects();updateSuggestions();});
 $('qs-concurso').addEventListener('change',()=>{updateSubjects();updateSuggestions();});$('qs-materia').addEventListener('change',updateUnits);
 document.querySelectorAll('input[name="qs-mode"]').forEach(input=>input.addEventListener('change',availability));
 $('qs-assessment-pool').addEventListener('change',availability);
 $('qs-capitulo').addEventListener('input',()=>{updateChapterDisplay();availability();});
 $('qs-capitulo-prev').addEventListener('click',()=>{$('qs-capitulo').value=String(Math.max(Number($('qs-capitulo').min),Number($('qs-capitulo').value)-1));updateChapterDisplay();availability();});
 $('qs-capitulo-next').addEventListener('click',()=>{$('qs-capitulo').value=String(Math.min(Number($('qs-capitulo').max),Number($('qs-capitulo').value)+1));updateChapterDisplay();availability();});
 $('qs-difficulty-filter').addEventListener('change',availability);
 const count=$('qs-count');
 const refreshPresets=()=>document.querySelectorAll('#qs-presets button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.count)===Number(count.value))));
 count.addEventListener('input',refreshPresets);
 document.querySelectorAll('#qs-presets button').forEach(b=>b.addEventListener('click',()=>{count.value=b.dataset.count;refreshPresets();}));
 document.querySelectorAll('input[name="qs-scope"]').forEach(e=>e.addEventListener('change',availability));
 document.querySelectorAll('input[name="qs-content-filter"]').forEach(e=>e.addEventListener('change',availability));
 $('qs-start').addEventListener('click',()=>{try{start();}catch(error){console.error(error);status('Não foi possível iniciar a bateria: '+(error?.message||error));}});$('qs-answer-form').addEventListener('submit',answer);
 $('qs-skip').addEventListener('click',skipQuestion);
 $('qs-next').addEventListener('click',()=>{const previous=session?.answers.length||0;render();if(session&&!session.finishedAt&&session.answers.length===previous)readingStart();});
 $('qs-finish').addEventListener('click',()=>{
  if(!session||session.finishedAt)return;
  const pending=session.ids.length-session.answers.length;
  if(pending>0&&!window.confirm('Encerrar a bateria com '+pending+' questão'+(pending===1?'':'ões')+' ainda não respondida'+(pending===1?'':'s')+'?'))return;
  finish();
 });
 $('qs-restart').addEventListener('click',()=>{if(session?.afterStudyDay&&new URLSearchParams(location.hash.slice(1)).has('depois'))history.replaceState(null,'',location.pathname+location.search);session=null;playing(false);toggle('qs-summary',false);toggle('qs-config',true);window.scrollTo({top:0,behavior:'instant'});status('Escolha a próxima bateria.');updateSuggestions();});
 $('qs-export').addEventListener('click',exportJson);
 try{
  const r=await fetch('data/questoes-publicas.json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);data=await r.json();
  if(data.version!==1||!Array.isArray(data.questions)||!Array.isArray(data.contests))throw Error('Formato do banco inválido.');
  const reserveResponse=await fetch('data/avaliacao-reservada-camara-2026.json',{cache:'no-store'});
  if(!reserveResponse.ok)throw Error('Lista de reserva da avaliação indisponível.');
  const reserve=await reserveResponse.json();
  if(reserve.schemaVersion!==1||reserve.contestId!=='camara-2026'||!Array.isArray(reserve.reservedQuestionIds)||
   new Set(reserve.reservedQuestionIds).size!==reserve.reservedQuestionIds.length)throw Error('Lista de reserva inválida.');
  reservedQuestionIds=new Set(reserve.reservedQuestionIds);
  const locallyKnown=new Set(storeRead().flatMap(saved=>saved.ids||[]));
  const reservedFromActiveSessions=data.questions.filter(q=>reservedQuestionIds.has(q.id)&&locallyKnown.has(q.id));
  data.questions=data.questions.filter(q=>!reservedQuestionIds.has(q.id));
  data.map=new Map(data.questions.map(q=>[q.id,q]));
  for(const q of reservedFromActiveSessions)data.map.set(q.id,q);
  const generalCount=data.questions.filter(q=>!q.learningTrack&&!['supplemental-post-edital','retirada-escopo-cgu','reservada-simulado-cgu'].includes(q.practiceStatus)).length;
  const learningCount=data.questions.filter(q=>q.learningTrack==='aprendizagem-orcamento-camara-2026').length;
  $('qs-pool').options[0].textContent='Banco geral ('+generalCount+')';
  $('qs-pool').options[1].textContent='Orçamento · capítulos 1–8 ('+learningCount+')';
  $('qs-pool').options[1].disabled=learningCount===0;
  try{const m=await fetch('manifest.json').then(r=>r.ok?r.json():[]);manifest=new Map(m.filter(x=>x.articleId).map(x=>[x.articleId,x]));}catch{}
  const catalogResponse=await fetch('data/catalogo-materias-por-concurso.json',{cache:'no-store'});
  if(!catalogResponse.ok)throw Error('Catálogo editorial indisponível (HTTP '+catalogResponse.status+').');
  chapterCatalog=await catalogResponse.json();
  if(!Array.isArray(chapterCatalog?.contests))throw Error('Formato do catálogo editorial incompatível.');
  await auth();
  const options=data.contests.filter(c=>c.id!=='dataprev-2026').map(c=>{
   const n=data.questions.filter(q=>q.concursoId===c.id&&!['supplemental-post-edital','retirada-escopo-cgu','reservada-simulado-cgu'].includes(q.practiceStatus)).length;
   const count=c.id==='cgu-2026'&&!cguCatalogLoaded?n+' públicas':String(n);
   const option=elem('option',c.nome+' ('+count+')');option.value=c.id;return option;
  });
  $('qs-concurso').replaceChildren(...options);
  const requested=new URLSearchParams(location.search).get('concurso');
  const saved=options.some(o=>o.value===requested)?requested:localStorage.getItem('concurso_ativo_id');
  $('qs-concurso').value=options.some(o=>o.value===saved)?saved:options.find(o=>o.value==='camara-2026')?.value||options[0]?.value||'';
  updateSubjects();toggle('qs-config',true);status('');
  restoreBatchAfterLogin();
  if(!new URLSearchParams(location.hash.slice(1)).has('depois'))resume();
  offerRecommendedBatch(true);offerChapterBatch();
  window.addEventListener('hashchange',()=>{
   const params=new URLSearchParams(location.hash.slice(1));
   if((params.has('antes')||params.has('depois'))&&params.has('questoes')){
    offerRecommendedBatch();
    updateSuggestions();
   }
  });
  // Envia as respostas pendentes antes de pedir as recomendações: os dois pedidos ao mesmo tempo
  // disputavam memória no servidor, e as recomendações já consideram o que acabou de ser enviado.
  if(loggedIn){
   renderSuggestions();void refreshAfterStudyCard();void syncPending().finally(updateSuggestions);
   if(privateOrigin){
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){renderAfterStudyCard();void refreshAfterStudyCard();}});
    window.setInterval(()=>{
     if(document.hidden||$('qs-config').hidden||!canShowAfterStudyCard())return;
     const state=afterStudyCardBatch;
     if(state?.day!==studyDay(Date.now())||!state.ids?.length){renderAfterStudyCard();void refreshAfterStudyCard();}
    },60000);
   }
  }
  else updateSuggestions();
 }catch(e){status('Não foi possível abrir o banco: '+e.message);}
}
init();
})();
