/* Consulta privada de erros por dia. Nenhuma resposta e gravada no repositorio publico. */
(function(root){
 'use strict';
 const target=document.getElementById('results-errors');
 if(!target)return;
 const $=id=>document.getElementById(id);
 const worker='https://concurso-estudo.leoruas.workers.dev';
 let unified=null,records=[],loadedExam='',pending=0,errorMessage='',visibleDays=1,includeSimulations=false,classifying=false;
 let noteStatusAvailable=false,pendingOnly=false,dayFilter='',notice='';
 // Só memória da aba autenticada: não persistir justificativas em navegador, link ou cache compartilhado.
 const noteDrafts=new Map(),daySaves=new Map(),dayNotices=new Map();
 const noteKey=(exam,id)=>exam+':'+id;
 const changed=m=>m.value!==m.original;
 const getDayDrafts=(exam,day)=>[...noteDrafts.values()].filter(m=>m.exam===exam&&m.day===day&&changed(m));

 const dayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'});
 const date=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)?s.split('-').reverse().join('/'):'Data não registrada';
 const text=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=String(value);return n;};
 const validDate=s=>{if(typeof s!=='string')return '';const x=s.slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(x)?x:'';};
 const answer=a=>a===null||a===undefined||a===''?'Não registrada':a==='C'?'Certo':a==='E'?'Errado':String(a);
 function articleUrl(id,section,exam,manifest){
  if(!id)return '';
  const item=manifest.get(id);
  return worker+'/estudo/#/artigo/'+encodeURIComponent(item?.articleSlug||id)+'?concurso='+encodeURIComponent(exam)+(section?'&secao='+encodeURIComponent(section):'');
 }
 function normalizeChat(data){
  const rows=[],seen=new Set();
  for(const a of data?.articles||[]){
   const entries=[...(a.mistakes||[]).map(q=>[q,'incorrect']),
    ...(a.uncertainCorrect||[]).map(q=>[q,'uncertain'])];
   for(const [q,result] of entries){
    const id=q.id||q.questionId||'';
    const key=id?'id:'+id:['legacy',q.date,q.statement,q.userAnswer].join('|');
    if(seen.has(key))continue;seen.add(key);
    // A API unificada já inclui respostas do D1, com IDs iniciados por site:.
    const fromSite=id.startsWith('site:');
    rows.push({result,origin:fromSite?'Site':'ChatGPT',simulation:fromSite?null:false,attemptId:fromSite?id.slice(5):'',day:validDate(q.date),subject:q.subjectId||a.subjectId||a.materiaId||'',
     statement:q.statement||'',caseText:q.caseText||'',mine:q.userAnswer,correct:q.correctAnswer,explanation:q.explanation||'',
     articleId:a.articleId,section:q.section||'',questionId:q.questionId||id,topic:q.topic||q.subtopic||'',format:q.format,officialSource:q.officialSource});
   }
  }
  return rows;
 }
 async function siteReviewRows(exam,simulationIds){
  // Reaproveita o pedido que Meus resultados já fez neste carregamento, quando disponível.
  const response=window.ResultsQuizAttempts?await window.ResultsQuizAttempts(exam):
   await fetch('/v1/study/quiz?concurso='+encodeURIComponent(exam)+(exam==='camara-2026'?'&reviewStatus=1':''),{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}})
    .then(async r=>({ok:r.ok,data:r.ok?await r.json():null}));
  if(!response.ok)throw Error('Não foi possível consultar as respostas do site.');
  const data=response.data;
  if(data?.version!==1||!Array.isArray(data.attempts))throw Error('Formato de respostas do site incompatível.');
  const reviewRows=data.attempts.filter(a=>a?.concursoId===exam&&(a.result==='incorrect'||
   (a.result==='correct'&&['insecure','guess'].includes(a.confidence))||
   (exam==='camara-2026'&&a.result==='blank'&&a.mode==='simulado'&&
    a.classificationSource==='assessment-pool:camara-divulgacao-real'&&typeof a.hasJustification==='boolean')));
  if(!reviewRows.length)return {rows:[],noteStatusAvailable:data.reviewStatusAvailable===true};
  let questions=new Map();
  try{
   const bank=await fetch('/data/questoes-publicas.json',{cache:'no-store'});
   if(bank.ok){const b=await bank.json();if(Array.isArray(b.questions))questions=new Map(b.questions.map(q=>[q.id,q]));}
  }catch{}
  const seen=new Set(),out=[];
  for(const a of reviewRows){
   const key=a.id||[a.questionId,a.answeredAt,a.answer].join('|');
   if(seen.has(key))continue;seen.add(key);
   const q=questions.get(a.questionId)||{};
   const timestamp=Number(a.answeredAt);
   out.push({result:a.result==='correct'?'uncertain':a.result,origin:'Site',mode:a.mode,confidence:a.confidence,hasJustification:typeof a.hasJustification==='boolean'?a.hasJustification:null,simulation:a.mode==='simulado'||simulationIds.has(a.sessionId),sessionId:a.sessionId,referenceSimulation:a.mode==='simulado'&&a.classificationSource==='assessment-pool:camara-divulgacao-real',attemptId:a.id||'',day:Number.isFinite(timestamp)&&timestamp>0?dayFormat.format(new Date(timestamp)):'',
    subject:a.subjectId||q.subjectId||'',statement:q.statement||'',caseText:q.caseText||'',
    mine:a.answer,correct:a.correctAnswer??q.correctAnswer,explanation:q.explanation||'',
    articleId:q.articleId||'',section:q.section||'',questionId:a.questionId||'',topic:q.topic||q.subjectName||'',format:q.format,officialSource:q.officialSource});
  }
  return {rows:out,noteStatusAvailable:data.reviewStatusAvailable===true};
 }
 // O histórico unificado já contém os registros do site: conciliar pelo ID da
 // tentativa, sem eliminar retestes distintos nem atribuir a origem errada.
 function reconcileRows(unifiedRows,siteRows){
  const rows=[...unifiedRows],byAttempt=new Map();
  rows.forEach((r,i)=>{if(r.origin==='Site'&&r.attemptId)byAttempt.set(r.attemptId,i);});
  for(const row of siteRows){
   const index=row.attemptId?byAttempt.get(row.attemptId):undefined;
   if(index!==undefined){
    const previous=rows[index];
    rows[index]={...previous,...row,
     statement:previous.statement||row.statement,
     caseText:previous.caseText||(!previous.statement||previous.statement===row.statement?row.caseText:''),
     explanation:previous.explanation||row.explanation,
     articleId:previous.articleId||row.articleId,
     section:previous.section||row.section,
     format:row.format||previous.format,officialSource:row.officialSource||previous.officialSource,
     subject:row.subject||previous.subject,
     topic:row.topic||previous.topic,
     correct:row.correct??previous.correct,
     mine:row.mine??previous.mine,
     day:row.day||previous.day};
   }else rows.push(row);
  }
  return rows;
 }
 const reviewModes=new Set(['aprendizagem','avaliacao','reteste']);
 async function requestNote(body){
  const response=await fetch('/v1/study/quiz-review-note',{
   method:'POST',credentials:'same-origin',cache:'no-store',
   headers:{'Content-Type':'application/json','X-Quiz-Review':'1'},body:JSON.stringify(body)
  });
  if(response.status===409){
   const conflict=Error('A justificativa mudou em outra aba ou dispositivo. Seu texto foi mantido. Feche e reabra o campo para conferir antes de salvar novamente.');
   conflict.code='conflict';throw conflict;
  }
  if(response.status===401)throw Error('Sua sessão expirou. Entre novamente antes de salvar.');
  if(!response.ok)throw Error('Não foi possível acessar a justificativa. Tente novamente.');
  const result=await response.json();
  if(typeof result.note!=='string'||!Number.isSafeInteger(result.revision)||result.revision<0)
   throw Error('Não foi possível confirmar o salvamento.');
  return result;
 }
 function appendExplanation(parent,value){
  const source=String(value||''),pattern=/(\*\*|__)([^\r\n]+?)\1|`([^`\r\n]+)`/g;
  let cursor=0,match;
  while((match=pattern.exec(source))){
   if(match.index>cursor)parent.append(document.createTextNode(source.slice(cursor,match.index)));
   parent.append(match[2]!==undefined?text('strong','',match[2]):text('code','',match[3]));
   cursor=pattern.lastIndex;
  }
  if(cursor<source.length)parent.append(document.createTextNode(source.slice(cursor)));
 }
 function notifyDay(exam,day){
  const state=daySaves.get(noteKey(exam,day));
  const drafts=getDayDrafts(exam,day);
  for(const rail of target.querySelectorAll('.results-daily-save')){
   if(rail.dataset.key!==noteKey(exam,day))continue;
   rail.querySelector('button').disabled=Boolean(state)||!drafts.some(m=>m.revision!==null&&!m.busy);
   rail.querySelector('.results-daily-drafts').textContent=drafts.length?
    drafts.length+(drafts.length===1?' edição não salva':' edições não salvas'):'';
   rail.querySelector('[role=status]').textContent=dayNotices.get(noteKey(exam,day))||'';
  }
 }
 function syncNoteField(model){
  const view=model.view;if(!view||!view.box.isConnected)return;
  view.field.disabled=model.busy||(!model.loaded&&model.revision===null);
  view.save.disabled=model.busy||model.revision===null||!changed(model)||daySaves.has(noteKey(model.exam,model.day));
  if(view.field.value!==model.value)view.field.value=model.value;
  view.status.textContent=model.message;
 }
 async function saveNote(model){
  if(model.busy||model.revision===null||!changed(model))return false;
  model.busy=true;model.message='Salvando…';syncNoteField(model);notifyDay(model.exam,model.day);
  try{
   const data=await requestNote({action:'save',attemptId:model.attemptId,note:model.value,revision:model.revision});
   model.revision=data.revision;model.value=model.original=data.note;
   const saved=Boolean(data.note.trim());
   model.message=saved?'Justificativa salva.':'Justificativa removida.';
   if(unified?.concursoId===model.exam){
    for(const r of records)if(r.attemptId===model.attemptId&&r.origin==='Site')r.hasJustification=saved;
    model.view?.refreshBadge(saved);
   }
   return true;
  }catch(e){
   if(e.code==='conflict')model.revision=null;
   model.message=e.message;
   return false;
  }finally{model.busy=false;syncNoteField(model);notifyDay(model.exam,model.day);}
 }
 function noteField(r,exam,refreshBadge){
  const attemptId=r.attemptId,key=noteKey(exam,attemptId);
  let model=noteDrafts.get(key);
  if(!model){
   model={exam,day:dayKey(r),attemptId,revision:null,loaded:false,value:'',original:'',busy:false,message:'',view:null};
   noteDrafts.set(key,model);
  }
  const box=text('details','results-simulation-note results-daily-note');
  box.append(text('summary','',r.result==='blank'?'Por que deixei em branco?':'Justificar resposta (opcional)'));
  const form=text('form','');
  const label=text('label','',r.result==='blank'?'O que fez você deixar este item sem resposta?':'Qual detalhe do enunciado decidiu sua resposta?');
  const field=text('textarea','');field.maxLength=2500;field.rows=3;
  field.spellcheck=false;field.setAttribute('autocorrect','off');field.setAttribute('writingsuggestions','false');
  field.placeholder=r.result==='blank'?'O que faltou para eu conseguir responder?':'Qual regra ou detalhe me fez marcar assim?';
  label.append(field);
  const save=text('button','results-button primary','Salvar justificativa');save.type='submit';
  const status=text('p','results-caption','');status.setAttribute('role','status');
  const source=window.ResultsAttachReviewSource?.(box,r,exam);
  if(source)form.append(source.holder);
  form.append(label,save,status);box.append(form);
  model.view={box,field,save,status,refreshBadge};
  field.value=model.value;field.disabled=!model.loaded||model.busy;save.disabled=true;
  status.textContent=model.message;
  field.addEventListener('input',()=>{
   const wasDirty=changed(model),hadNotice=dayNotices.delete(noteKey(exam,model.day));
   model.value=field.value;
   if(wasDirty!==changed(model)||hadNotice){syncNoteField(model);notifyDay(exam,model.day);}
  });
  box.addEventListener('toggle',async()=>{
   if(!box.open||!box.isConnected)return;
   syncNoteField(model);
   if(model.busy||model.revision!==null)return;
   const recovering=model.loaded&&changed(model);
   model.busy=true;model.message='Carregando…';syncNoteField(model);notifyDay(exam,model.day);
   try{
    const data=await requestNote({action:'read',attemptId});
    if(data.officialSource)source?.fromAttempt(data.officialSource);
    model.revision=data.revision;model.original=data.note;
    if(!recovering)model.value=data.note;
    model.loaded=true;model.message=recovering&&changed(model)?
     'Seu rascunho foi mantido. Salvar agora substitui a versão salva na outra aba ou dispositivo.':'';
   }catch(e){model.message=e.message+' Feche e reabra o campo para tentar novamente.';}
   finally{model.busy=false;syncNoteField(model);notifyDay(exam,model.day);}
  });
  if(changed(model)&&model.revision!==null)box.open=true;
  form.addEventListener('submit',async e=>{
   e.preventDefault();
   if(daySaves.has(noteKey(exam,model.day))||!await saveNote(model)||unified?.concursoId!==exam)return;
   if(pendingOnly&&model.value.trim()){
    notice='Justificativa salva. A questão saiu da lista de pendências.';
    draw();target.querySelector('#results-only-unjustified')?.focus();
   }else updateReviewCount(selectedRows());
  });
  return box;
 }
 function daySaveControls(exam,day,title){
  const key=noteKey(exam,day),controls=text('div','results-daily-save');
  controls.dataset.key=key;
  const button=text('button','results-button primary','Salvar todas');button.type='button';
  button.setAttribute('aria-label','Salvar todas as justificativas de '+title);
  const draftCount=text('p','results-caption results-daily-drafts');
  const status=text('p','results-caption','');status.setAttribute('role','status');
  controls.append(button,draftCount,status);
  button.addEventListener('click',async()=>{
   if(daySaves.has(key))return;
   const drafts=getDayDrafts(exam,day);
   const actionable=drafts.filter(m=>!m.busy&&m.revision!==null);
   if(!actionable.length)return;
   daySaves.set(key,true);dayNotices.set(key,'Salvando as justificativas do dia…');
   notifyDay(exam,day);drafts.forEach(syncNoteField);
   let saved=0;
   try{
    // Enfileira no endpoint existente sem disparar requisições simultâneas.
    for(const model of actionable)if(await saveNote(model))saved++;
   }finally{daySaves.delete(key);drafts.forEach(syncNoteField);}
   const remaining=getDayDrafts(exam,day).length;
   const done=saved+(saved===1?' alteração salva.':' alterações salvas.');
   const left=remaining?' '+remaining+(remaining===1?' rascunho mantido.':' rascunhos mantidos.'):'';
   dayNotices.set(key,done+left);
   notifyDay(exam,day);
   if(unified?.concursoId!==exam)return;
   if(pendingOnly&&saved){
    notice=done+left;draw();
    const next=[...target.querySelectorAll('.results-daily-save')].find(x=>x.dataset.key===key)?.querySelector('button');
    (next&&!next.disabled?next:target.querySelector('#results-only-unjustified'))?.focus();
   }else updateReviewCount(selectedRows());
  });
  return controls;
 }
 // A revisão completa exige a sessão própria. Só carregar e renderizar
 // explicações quando a pessoa abrir o gabarito, nunca ao abrir a justificativa.
 const simulationExplanations=new Map();
 async function loadSimulationExplanation(r,exam,output){
  if(!r.sessionId||!r.questionId)return;
  const id=exam+':'+r.sessionId;
  if(!simulationExplanations.has(id))simulationExplanations.set(id,fetch('/v1/study/simulation-review',{
   method:'POST',credentials:'same-origin',cache:'no-store',
   headers:{'Content-Type':'application/json',Accept:'application/json'},
   body:JSON.stringify({concursoId:exam,sessionId:r.sessionId})
  }).then(async res=>{
   if(!res.ok)throw Error('Não foi possível consultar a explicação.');
   const data=await res.json();if(!Array.isArray(data.review))throw Error('Revisão indisponível.');
   return new Map(data.review.filter(q=>typeof q.explanation==='string'&&q.explanation.trim()&&
    q.explanation.trim()!=='Confira a resposta no gabarito definitivo do caderno oficial.')
    .map(q=>[q.questionId,q.explanation]));
  }).catch(e=>{simulationExplanations.delete(id);throw e;}));
  output.textContent='Carregando explicação…';
  try{
   const explanations=await simulationExplanations.get(id);output.replaceChildren();
   appendExplanation(output,explanations.get(r.questionId)||'Ainda não há explicação disponível neste item.');
  }catch{output.textContent='Não foi possível carregar a explicação. Feche e reabra para tentar novamente.';}
 }
 function card(r,exam,manifest){
  const item=text('article','results-daily-card');
  const head=text('div','results-daily-card-head');
  head.append(text('strong','',r.topic||r.subject||'Questão registrada'),text('span','',(r.result==='blank'?'Em branco':r.result==='uncertain'?'Acerto inseguro':'Erro')+' · '+(r.simulation?'Simulado':r.origin)));
  item.append(head);
  const caseText=typeof r.caseText==='string'?r.caseText.trim():'';
  const statement=r.statement||(r.result==='blank'&&r.referenceSimulation?'Abra a justificativa para consultar o item no caderno oficial.':'Enunciado não disponível neste registro.');
  if(caseText&&!statement.includes(caseText)){
   const context=text('div','results-simulation-case');
   context.append(text('p','results-simulation-kicker','Contexto da questão'),text('p','results-simulation-case-text',caseText));
   item.append(context);
  }
  item.append(text('p','results-daily-statement',statement));
  if(exam==='camara-2026'&&r.origin==='Site'&&r.attemptId&&(r.referenceSimulation||(!r.simulation&&reviewModes.has(r.mode)))&&
    (r.result==='incorrect'||r.confidence==='insecure'||(r.result==='blank'&&r.referenceSimulation))){
   const state=text('span','results-daily-note-state','');
   const refreshBadge=()=>{
    state.hidden=typeof r.hasJustification!=='boolean';
    state.dataset.state=r.hasJustification?'saved':'pending';
    state.textContent=r.hasJustification?'Justificativa salva':'Sem justificativa';
   };
   refreshBadge();head.append(state);
   item.append(noteField(r,exam,refreshBadge));
  }
  const answers=text('div','results-daily-answers');
  const mine=text('p','');mine.append(text('strong','','Sua resposta: '),document.createTextNode(r.result==='blank'?'Em branco':answer(r.mine)));
  const correct=text('p','');correct.append(text('strong','','Resposta correta: '),document.createTextNode(answer(r.correct)));
  answers.append(mine,correct);
  const why=text('div','results-daily-explanation');
  const explanation=text('p','');
  appendExplanation(explanation,r.explanation||'A explicação não foi armazenada com este registro.');
  why.append(text('strong','','Por que essa resposta está correta'),explanation);
  if(r.result==='blank'||r.referenceSimulation){
   const correction=text('details','results-simulation-correction');
   correction.append(text('summary','','Ver gabarito e explicação'),answers,why);
   if(r.referenceSimulation)correction.addEventListener('toggle',()=>{
    if(correction.open)void loadSimulationExplanation(r,exam,explanation);
   });
   item.append(correction);
  }else item.append(answers,why);
  const link=articleUrl(r.articleId,r.section,exam,manifest);
  if(link){const a=text('a','results-link','Ler a matéria'+(r.section?': '+r.section:''));a.href=link;a.rel='noreferrer';item.append(a);}
  else item.append(text('p','results-caption','Matéria ainda sem vínculo direto confirmado.'));
  return item;
 }
 let manifest=new Map();
 async function getManifest(){
  try{
   const response=await fetch('/manifest.json',{cache:'no-store'});
   if(response.ok){const items=await response.json();if(Array.isArray(items))manifest=new Map(items.filter(x=>x.articleId).map(x=>[x.articleId,x]));}
  }catch{}
 }
 function reviewCount(rows){
  const errors=rows.filter(r=>r.result==='incorrect').length;
  const uncertain=rows.filter(r=>r.result==='uncertain').length;
  const blanks=rows.filter(r=>r.result==='blank').length;
  return errors+' '+(errors===1?'erro':'erros')+' · '+uncertain+' '+(uncertain===1?'acerto inseguro':'acertos inseguros')+
   (blanks?' · '+blanks+' em branco':'');
 }
 const dayKey=r=>r.day||'sem-data';
 const pendingJustification=r=>r.hasJustification===false;
 function scopedRows(){
  const subject=$('results-subject-filter')?.value||'';
  return records.filter(r=>(!subject||r.subject===subject)&&
   (includeSimulations||r.simulation===false||(!classifying&&r.simulation===null&&!Array.isArray(unified.cguSimulations))));
 }
 function selectedRows(scoped=scopedRows()){
  return dayFilter?scoped.filter(r=>dayKey(r)===dayFilter):scoped;
 }
 function orderedDays(rows,today,withToday){
  const keys=rows.map(dayKey);
  return [...new Set(withToday?[today,...keys]:keys)]
   .sort((a,b)=>a===today?-1:b===today?1:a==='sem-data'?1:b==='sem-data'?-1:b.localeCompare(a));
 }
 const dayTitle=(key,today)=>key===today?'Hoje · '+date(key):key==='sem-data'?'Data não registrada':date(key);
 function updateReviewCount(rows){
  const total=rows.filter(pendingJustification).length;
  const counter=target.querySelector('#results-justification-count');
  if(counter)counter.textContent=total===1?'1 justificativa pendente':total+' justificativas pendentes';
 }
 function reviewControls(scoped,today){
  const tray=text('div','results-daily-review-toolbar');
  const content=text('div','results-daily-review-intro');
  const title=text('strong','','Justificativas do treino');
  const status=text('p','results-caption','');status.id='results-justification-count';
  if(!noteStatusAvailable)status.textContent=classifying?'Consultando as pendências…':'Não foi possível consultar as pendências.';
  content.append(title,status);
  const controls=text('div','results-daily-review-controls');
  const label=text('label','results-daily-date-label','Data');
  const select=text('select','results-daily-date');select.id='results-daily-date';
  const option=(value,label)=>{const o=text('option','',label);o.value=value;return o;};
  select.append(option('','Todas as datas'));
  for(const key of orderedDays(scoped,today,true))select.append(option(key,dayTitle(key,today)));
  select.value=dayFilter;
  select.addEventListener('change',()=>{
   dayFilter=select.value;visibleDays=1;notice='';draw();target.querySelector('#results-daily-date')?.focus();
  });
  label.append(select);
  const filter=text('button','results-button'+(pendingOnly?' primary':''),'Sem justificativa');
  filter.id='results-only-unjustified';filter.type='button';filter.disabled=!noteStatusAvailable;
  filter.setAttribute('aria-pressed',String(pendingOnly));
  filter.addEventListener('click',()=>{pendingOnly=!pendingOnly;visibleDays=1;notice='';draw();target.querySelector('#results-only-unjustified')?.focus();});
  controls.append(label,filter);
  tray.append(content,controls);
  tray.append(text('p','results-daily-review-hint','Por padrão, só treino. Use Incluir simulados para ver também os itens em branco do simulado da Câmara e justificar sem alterar a nota.'));
  return tray;
 }
 function draw(){
  if(!unified)return;
  const exam=unified.concursoId,scoped=scopedRows(),today=dayFormat.format(new Date());
  if(dayFilter&&!orderedDays(scoped,today,true).includes(dayFilter))dayFilter='';
  const selected=selectedRows(scoped);
  const rows=pendingOnly?selected.filter(pendingJustification):selected;
  const days=dayFilter?(pendingOnly&&!rows.length?[]:[dayFilter]):orderedDays(rows,today,!pendingOnly);
  const count=Math.min(visibleDays,days.length);
  target.replaceChildren();
  if(exam==='camara-2026'){
   target.append(reviewControls(scoped,today));
   if(noteStatusAvailable)updateReviewCount(selected);
  }
  if(notice)target.append(text('p','results-caption',notice));
  if(noteStatusAvailable&&pendingOnly&&!rows.length)target.append(text('p','results-daily-empty','Nenhuma justificativa pendente nesta seleção. Troque a data ou a matéria, ou desative o filtro.'));
  if(Array.isArray(unified.cguSimulations)||records.some(r=>r.referenceSimulation)){
   const controls=text('div','results-daily-scope');
   controls.setAttribute('role','group');controls.setAttribute('aria-label','Origem dos erros');
   for(const [label,value] of [['Só treino',false],['Incluir simulados',true]]){
    const button=text('button','results-button'+(includeSimulations===value?' primary':''),label);
    button.type='button';button.setAttribute('aria-pressed',String(includeSimulations===value));
    button.addEventListener('click',()=>{
     includeSimulations=value;visibleDays=1;draw();
     target.querySelectorAll('.results-daily-scope button')[value?1:0]?.focus();
    });
    controls.append(button);
   }
   target.append(controls);
   if(classifying&&!includeSimulations)target.append(text('p','results-caption','Separando as respostas do site entre treino e simulado…'));
  }
  const caption=text('p','results-caption',reviewCount(rows)+
   ' nesta seleção. Dias do mais recente para o mais antigo.');
  target.append(caption);
  if(errorMessage)target.append(text('p','results-caption',errorMessage));
  for(const day of days.slice(0,count)){
   const items=rows.filter(r=>(r.day||'sem-data')===day);
   const split=exam==='camara-2026';
   const section=text('section','results-daily-group'+(split?' results-daily-group--date-rail':''));
   const title=dayTitle(day,today);
   const heading=text('h3','results-daily-day',title);
   heading.append(text('span','results-daily-count',reviewCount(items)));
   if(split){
    const rail=text('div','results-daily-rail');rail.append(heading);
    rail.append(daySaveControls(exam,day,title));
    section.append(rail);
   }else section.append(heading);
   const list=split?text('div','results-daily-items'):section;
   if(split)section.append(list);
   if(!items.length)list.append(text('p','results-caption',day===today?'Nenhum erro ou acerto inseguro registrado hoje para esta matéria.':'Nenhum erro ou acerto inseguro registrado nesta data.'));
   if(split){
    for(const [type,title] of [['incorrect','Erros'],['uncertain','Acertos com dúvida'],['blank','Em branco']]){
     const group=items.filter(item=>item.result===type);
     if(!group.length)continue;
     list.append(text('h4','',title));
     for(const item of group)list.append(card(item,exam,manifest));
    }
   }else for(const item of items)section.append(card(item,exam,manifest));
   target.append(section);
   if(split)notifyDay(exam,day);
  }
  if(count<days.length){
   const more=text('button','results-concept-more','Ver mais: '+(days.length-count)+' '+(days.length-count===1?'dia':'dias')+' anteriores');
   more.type='button';
   more.addEventListener('click',()=>{visibleDays+=1;draw();const sections=target.querySelectorAll('.results-daily-group');sections[sections.length-1]?.scrollIntoView({behavior:'smooth',block:'start'});});
   target.append(more);
  }
 }
 async function load(data){
  unified=data;
  const exam=data.concursoId,seq=++pending;
  errorMessage='';notice='';visibleDays=1;classifying=true;noteStatusAvailable=false;
  if(loadedExam!==exam){includeSimulations=false;pendingOnly=false;dayFilter='';}
  target.replaceChildren(text('p','results-caption','Consultando erros e acertos inseguros…'));
  // Mostra os erros do chat imediatamente, sem aguardar catálogo e D1.
  records=normalizeChat(data);
  loadedExam=exam;
  draw();
  const simulationIds=new Set((data.cguSimulations||[]).map(sample=>sample.sessionId));
  const [,siteResult]=await Promise.allSettled([getManifest(),siteReviewRows(exam,simulationIds)]);
  if(seq!==pending)return;
  classifying=false;
  if(siteResult.status==='fulfilled'){
   noteStatusAvailable=siteResult.value.noteStatusAvailable;
   records=reconcileRows(records,siteResult.value.rows);
  }else errorMessage='Não foi possível separar as respostas do site. O filtro Só treino mostra apenas registros com origem confirmada.';
  if(!noteStatusAvailable)pendingOnly=false;
  draw();
 }
 let pendingData=null,drawnData=null;
 function loadWhenVisible(){
  const panel=$('results-view-erros');
  if(panel?.hidden||!pendingData||pendingData===drawnData)return;
  drawnData=pendingData;
  void load(pendingData);
 }
 window.addEventListener('results:data',e=>{if(e.detail?.data){pendingData=e.detail.data;loadWhenVisible();}});
 window.addEventListener('results:view',e=>{if(e.detail?.id==='erros')loadWhenVisible();});
 window.addEventListener('results:filter',()=>{visibleDays=1;if(unified&&!$('results-view-erros')?.hidden)draw();});
})();
