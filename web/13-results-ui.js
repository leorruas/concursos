Warning: truncated output (original token count: 23821)
Total output lines: 1569

/* Painel pessoal. Respostas somente por API autenticada da mesma origem. */
(function(){
'use strict';
const $=id=>document.getElementById(id),root=$('results-content'),status=$('results-status');
const WORKER='https://concurso-estudo.leoruas.workers.dev';
const select=$('results-contest');
const DISPLAY={
 'portugues':'Língua Portuguesa','ingles':'Língua Inglesa','direito-administrativo':'Direito Administrativo',
 'administracao-publica':'Administração Pública','direito-constitucional':'Direito Constitucional',
 'informatica':'Tecnologia da Informação','comunicacao':'Comunicação Social','estado-democracia':'Ciência Política e Estado',
 'orcamento-publico':'Orçamento Público','etica-publica':'Ética e decoro parlamentar','redacao':'Redação',
 'sem-materia':'Matéria não identificada'
};
let manifest=new Map(),current=null,subjectCatalog=null,discursiveProposals=[];
let retestLoadFailed=false;
let selectedSubject='',retests=null,coverageData=null,transferData=null,transferCombined=false,quizLearningAttempts=null;
let subjectPeriod='total';
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=String(text);return x;};
function fmtDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||'')))return 'data não registrada';const [y,m,d]=s.split('-');return d+'/'+m+'/'+y;}
function title(subject){return DISPLAY[subject]||subject||'Matéria sem classificação';}
function articleLink(article,section=''){
 const meta=manifest.get(article.articleId);
 const slug=meta?.articleSlug||article.articleId;
 const hash='#/artigo/'+encodeURIComponent(slug)+'?concurso='+encodeURIComponent(current?.concursoId||'camara-2026')+
   (section?'&secao='+encodeURIComponent(section):'');
 return WORKER+'/estudo/'+hash;
}
function renderQuestion(q,article){
 const details=el('details','results-question');
 const summary=el('summary','',q.result==='incorrect'?'Questão errada · '+fmtDate(q.date):'Acerto com insegurança · '+fmtDate(q.date));
 details.append(summary);
 if(q.topic||q.subtopic)details.append(el('p','results-meta',[q.topic,q.subtopic].filter(Boolean).join(' / ')));
 details.append(el('p','',q.statement||'Enunciado não disponível no registro histórico.'));
 details.append(el('p','','Sua resposta: '+(q.userAnswer??'não registrada')+' · Gabarito: '+(q.correctAnswer??'não registrado')));
 if(q.explanation)details.append(el('p','',q.explanation));
 if(q.section){
  const a=el('a','results-link','Ir ao trecho da teoria: '+q.section);
  a.href=articleLink(article,q.section);a.rel='noreferrer';
  details.append(a);
 }
 return details;
}
function makeArticle(article){
 const meta=manifest.get(article.articleId),name=meta?.tituloExibicao||meta?.titulo||article.articleId;
 const row=el('article','results-history-article');
 const head=el('div','results-history-article-top');
 const copy=el('div','results-history-article-copy');
 copy.append(el('strong','',name),
  el('small','',article.reason||'Registro de erro ou insegurança'));
 head.append(copy,priorityLabel(article.priority));
 const details=el('div','results-history-article-actions');
 const link=el('a','results-link','Ler artigo');
 link.href=articleLink(article);link.rel='noreferrer';details.append(link);
 const mistakes=article.mistakes||[],uncertain=article.uncertainCorrect||[];
 const count=mistakes.length+uncertain.length;
 const note=el('span','results-history-article-count',
  mistakes.length+' '+(mistakes.length===1?'erro':'erros')+' · '+uncertain.length+' acertos inseguros');
 row.append(head,note,details);
 if(count){
  const disclosure=el('details','results-history-article-evidence');
  if(new URLSearchParams(location.search).get('artigo')===article.articleId)disclosure.open=true;
  disclosure.append(el('summary','','Ver '+count+' '+(count===1?'resposta registrada':'respostas registradas')));
  if(mistakes.length)for(const q of mistakes)disclosure.append(renderQuestion(q,article));
  if(uncertain.length)for(const q of uncertain)disclosure.append(renderQuestion(q,article));
  row.append(disclosure);
 }
 return row;
}
function conceptLinks(container,concept){
 const articleIds=[...new Set(Array.isArray(concept.articles)?concept.articles:[])].filter(id=>manifest.has(id));
 const links=el('div','results-article-links');
 if(!articleIds.length){
  links.append(el('small','results-caption','Ainda sem artigo vinculado no catálogo.'));
 }else{
  links.append(el('small','results-caption','Ler no artigo:'));
  for(const id of articleIds.slice(0,4)){
   const meta=manifest.get(id);
   const link=el('a','results-link',meta?.tituloExibicao||meta?.titulo||'Artigo relacionado');
   link.href=articleLink({articleId:id});
   link.rel='noreferrer';
   links.append(link);
  }
  if(articleIds.length>4)links.append(el('small','results-caption','e mais '+(articleIds.length-4)+' artigo(s)'));
 }
 container.append(links);
}
function manifestSubject(articleId){
 const category=manifest.get(articleId)?.categoria;
 if(typeof category!=='string')return '';
 const simple=category.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const mapped={'direito constitucional':'direito-constitucional','direito administrativo':'direito-administrativo',
  'administracao publica':'administracao-publica','orcamento publico':'orcamento-publico',
  'comunicacao':'comunicacao','portugues':'portugues','ingles':'ingles','informatica':'informatica',
  'estado e democracia':'estado-democracia','etica publica':'etica-publica','redacao':'redacao'};
 return mapped[simple]||'';
}
function articleSubject(article,concepts=[]){
 const candidates=[article.subjectId,article.materiaId,manifestSubject(article.articleId),
  ...(article.mistakes||[]).map(q=>q.subjectId),...(article.uncertainCorrect||[]).map(q=>q.subjectId)];
 const associated=concepts.filter(c=>Array.isArray(c.articles)&&c.articles.includes(article.articleId));
 candidates.push(...associated.map(c=>c.subjectId));
 return candidates.find(s=>typeof s==='string'&&s.trim())||'sem-materia';
}
function subjectGroups(rows,getSubject){
 const groups=new Map();
 for(const item of rows){const subject=getSubject(item)||'sem-materia';if(!groups.has(subject))groups.set(subject,[]);groups.get(subject).push(item);}
 return [...groups].sort((a,b)=>title(a[0]).localeCompare(title(b[0]),'pt-BR'));
}
function subjectHeading(subject,count){
 const h=el('h3','results-subject-heading',title(subject));
 h.append(el('small','',count+' recomendaç'+(count===1?'ão':'ões')));
 return h;
}
function evidenceLabel(attempts,errors){
 if(attempts<3)return 'Poucas ocorrências de erro ou insegurança. Consulte outras questões antes de concluir que há uma lacuna.';
 if(errors>1)return 'Erros registrados. Verifique se ocorreram em dias diferentes antes de considerar a dificuldade recorrente.';
 return 'Recomendação baseada nas ocorrências registradas, sujeita a novos resultados.';
}
function articleReviewEvidence(article){
 const mistakes=Array.isArray(article.mistakes)?article.mistakes:[];
 const unsure=Array.isArray(article.uncertainCorrect)?article.uncertainCorrect:[];
 const days=new Set(mistakes.map(q=>q.date).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(String(d||''))));
 if(mistakes.length>=2&&days.size>=2)return 'Erros em '+days.size+' dias distintos: revisar o conceito e testar novamente.';
 if(mistakes.length>=2)return 'Mais de um erro registrado; recorrência entre dias ainda não demonstrada.';
 if(mistakes.length===1)return 'Um erro registrado; confirmar com novas questões antes de ampliar a revisão.';
 if(unsure.length)return 'Acerto com insegurança: reforçar o conceito e retestar.';
 return 'Sem ocorrência de erro ou insegurança vinculada.';
}
function showEditalCoverage(){
 const target=$('results-edital-coverage');if(!target)return;
 target.replaceChildren();
 const coverage = current?.adaptive?.coverage;
 if (coverage?.units?.length) {
  const units=coverage.units.filter(unit=>!selectedSubject||unit.subjectId===selectedSubject);
  const total=units.reduce((sum,unit)=>sum+unit.items.length,0);
  const evaluated=units.reduce((sum,unit)=>sum+unit.items.filter(item=>item.attempts>0).length,0);
  target.append(el('p','results-coverage-overview',evaluated+' de '+total+' '+(total===1?'referência':'referências')+' com respostas vinculadas'),
   el('p','results-caption','A cobertura conta respostas vinculadas a cada referência exata do edital. A lista de conceitos também inclui respostas registradas por matéria ou tema com referência geral.'));
  for(const unit of units){
   const section=el('section','results-edital-unit');
   const heading=el('div','results-edital-unit-heading');
   const unitName=el('h3','',unit.title);
   const covered=unit.items.filter(item=>item.attempts>0).length;
   heading.append(unitName,el('span','results-edital-unit-total',covered+' / '+unit.items.length+' referências'));
   section.append(heading);
   let description='';
   if(unit.studyStatus==='studied-unassessed')description='Estudo registrado em '+fmtDate(unit.exposition)+'. Sem respostas vinculadas a esta unidade.';
   else if(unit.studyStatus==='confirmed-not-studied')description='Ainda não estudado, conforme registro de '+fmtDate(unit.confirmedNotStudiedOn)+'.';
   else if(unit.studyStatus==='unknown')description='Sem informação suficiente sobre estudo ou respostas.';
   else if(unit.studyStatus==='evaluated')description=unit.evaluated+' respostas associadas à unidade, incluindo referências gerais.';
   if(description)section.append(el('p','results-edital-unit-description',description));
   const list=el('div','results-edital-list');
   for(const item of unit.items){
    const row=el('div','results-edital-row');
    const reference=el('span','results-edital-ref',item.editalRef);
    const count=Number(item.attempts)||0;
    const state=el('span','results-edital-state',count>0
     ?count+' '+(count===1?'resposta vinculada':'respostas vinculadas'):'Sem respostas vinculadas a esta referência');
    if(count>0)state.classList.add('has-results');
    row.append(reference,state);list.append(row);
   }
   if(!unit.items.length)section.append(el('p','results-caption','Sem referências detalhadas neste grupo.'));
   else section.append(list);
   target.append(section);
  }
  const program = subjectCatalog?.programaCamara;
  if (program?.concursoId === current.concursoId && Array.isArray(program.blocks)) {
   const blocks = program.blocks.filter(block => !selectedSubject || block.subjects.includes(selectedSubject));
   if (blocks.length) {
    const official = el('details', 'results-revision-details');
    const count = blocks.reduce((sum, block) => sum + block.codes.split(' ').length, 0);
    official.append(el('summary', '', 'Programa oficial · ' + count + ' itens e subitens numerados'));
    official.append(el('p', 'results-caption', program.sourceVersion + '. As contagens oficiais usam somente vínculos conferidos entre o banco e a numeração do edital.'));
    const list = el('ul');
    for (const block of blocks) {
     const row = el('li');
     const link = el('a', '', block.part + ' · ' + block.title);
     link.href = program.source + '#page=' + block.page;
     const codes = block.codes.split(' ');
     const prefix = block.section + ' / ' + (block.referenceTitle || block.title) + ' / ';
     const linked = new Map();
     for (const unit of units) {
      if (!block.subjects.includes(unit.subjectId)) continue;
      for (const item of unit.items) {
       if (!item.editalRef.startsWith(prefix)) continue;
       const coverageByCode = item.officialCodeAttempts ||
        (item.officialEditalCode ? {[item.officialEditalCode]:item.attempts} : {});
       for (const [code, attempts] of Object.entries(coverageByCode)) {
        if (codes.includes(code)) linked.set(code, (linked.get(code) || 0) + attempts);
       }
      }
     }
     const results = el('ul', 'results-caption');
     for (const code of codes) {
      const attempts = linked.get(code);
      results.append(el('li', '', code + ' · ' + (attempts === undefined ? 'Vínculo ainda não conferido' :
       attempts === 0 ? 'Sem respostas registradas' : attempts + (attempts === 1 ? ' resposta registrada' : ' respostas registradas'))));
     }
     row.append(link, el('p', 'results-caption', block.section + ' · ' +
      [...linked.values()].filter(attempts => attempts > 0).length + ' de ' + codes.length +
      ' códigos com respostas vinculadas'), results);
     list.append(row);
    }
    official.append(list);
    target.append(official);
   }
  }
  if(!selectedSubject&&coverage.unmapped)target.append(el('p','results-caption',
   coverage.unmapped+' tentativa(s) sem correspondência exata com uma referência detalhada do catálogo.'));
  return;
 }
 if(!subjectCatalog||!current){target.append(el('p','results-caption','Catálogo de matérias indisponível.'));return;}
 const rows=window.ResultsStudyPlan.catalogCoverage(subjectCatalog,current.concursoId,current.bySubject||[])
  .filter(s=>!selectedSubject||s.subjectId===selectedSubject);
 if(!rows.length){target.append(el('p','results-caption','Nenhuma matéria cadastrada nesta seleção.'));return;}
 for(const s of rows){
  const row=el('div','results-concept'),left=el('div');
  left.append(el('strong','',s.label),
   el('small','',(s.editalRef?'Referência: '+s.editalRef+' · ':'')+s.articleCount+' artigo(s) relacionado(s) no catálogo'),
   el('small','',s.status==='nao-avaliada'?'Nenhuma tentativa registrada nesta matéria.':
    s.status==='amostra-pequena'?'Amostra pequena: '+s.attempts+' tentativa(s).':
    s.attempts+' tentativa(s) registradas. O domínio do edital não foi avaliado integralmente.'));
  const a=el('a','results-link','Abrir matéria');
  if(s.hubArticleId&&manifest.has(s.hubArticleId)){a.href=articleLink({articleId:s.hubArticleId});a.rel='noreferrer';row.append(left,a);}
  else row.append(left,el('small','results-caption','Hub não encontrado no manifesto.'));
  target.append(row);
 }
}
function showQuestionStock(){
 const section=$('results-question-stock-section'),target=$('results-question-stock');
 if(!section||!target)return;
 target.replaceChildren();
 const stock=current?.questionStock;
 if(!stock||stock.version!==1||!Array.isArray(stock.bySubject)){section.hidden=true;return;}
 section.hidden=false;
 const subjects=stock.bySubject.filter(row=>!selectedSubject||row.subjectId===selectedSubject);
 target.append(el('p','results-coverage-overview',Number(stock.unansweredItems||0)+' de '+Number(stock.catalogItems||0)+' questões sem tentativa identificada'));
 if(!subjects.length){target.append(el('p','results-caption','Sem itens inéditos classificados para esta matéria.'));return;}
 const list=el('div','results-subjects-list');
 for(const row of subjects){
  const item=el('div','results-subject-row');
  item.append(el('strong','',title(row.subjectId)),el('span','',`${Number(row.unansweredItems)||0} disponíveis · ${Number(row.recordedItems)||0} já registrados · ${Number(row.catalogItems)||0} no catálogo`));
  list.append(item);
 }
 target.append(list);
}
function showReviewQueue(){
 const target=$('results-review-queue');if(!target)return;
 target.replaceChildren();
 if(!current)return;
 const raw=(current.articles||[]).map(a=>({...a,subjectId:articleSubject(a,current.concepts||[])}));
 const rows=window.ResultsStudyPlan.reviewQueue(raw,current.concepts||[],
  transferCombined?transferData||[]:[],selectedSubject,current.adaptive?.principles||[]).slice(0,25);
 if(!rows.length){target.append(el('p','results-caption','Sem recomendações baseadas em erros, insegurança ou revisões previstas nesta seleção.'));return;}
 for(const [subject,items] of subjectGroups(rows,x=>x.subjectId)){
  const group=el('section','results-subject-group');group.append(subjectHeading(subject,items.length));
  for(const item of items){
   const row=el('div','results-concept'),left=el('div');
   const meta=manifest.get(item.articleId);
   const name=item.kind==='concept'?(item.label||item.conceptId):(meta?.tituloExibicao||meta?.titulo||'Artigo relacionado');
   left.append(el('strong','',name),el('small','',
    item.reason+' · '+item.errors+' erro(s) · '+item.unsure+' insegurança(s)'),
    el('small','','Prioridade relativa: '+item.score+'/100. Não é medida de domínio.'));
   row.append(left);
   if(item.articleId&&meta){
    const a=el('a','results-link','Revisar artigo');
    a.href=articleLink(item);a.rel='noreferrer';row.append(a);
   }else row.append(el('small','results-caption','Sem artigo correspondente no catálogo.'));
   group.append(row);
  }
  target.append(group);
 }
}
function showNextStudies(){
 const target=$('results-next-studies');if(!target||!current)return;
 target.replaceChildren();
 const articles=(current.articles||[]).map(a=>({...a,subjectId:articleSubject(a,current.concepts||[])}));
 const queue=window.ResultsStudyPlan.reviewQueue(articles,current.concepts||[],transferCombined?transferData||[]:[],selectedSubject,current.adaptive?.principles||[]);
 const coverage=window.ResultsStudyPlan.catalogCoverage(subjectCatalog,current.concursoId,current.bySubject||[])
  .filter(x=>!selectedSubject||x.subjectId===selectedSubject);
 const plan=window.ResultsStudyPlan.studySequence(queue,coverage,7);
 if(!plan.length){target.append(el('p','results-caption','Não há dados suficientes para sugerir uma sequência de revisão.'));return;}
 for(const item of plan){
  const row=el('div','results-concept'),left=el('div'),meta=manifest.get(item.articleId);
  const name=item.kind==='diagnostic'?item.label:(item.label||meta?.tituloExibicao||meta?.titulo||title(item.subjectId));
  left.append(el('strong','',item.order+'. '+name),
   el('small','',(item.kind==='diagnostic'?'Resolver questões diagnósticas da matéria': 'Revisar teoria e depois resolver questões diferentes')+' · '+item.reason));
  row.append(left);
  if(item.articleId&&meta){
   const link=el('a','results-link','Abrir conteúdo');
   link.href=articleLink(item);link.rel='noreferrer';row.append(link);
  }
  target.append(row);
 }
}
function showCoverage(){
 const root=$('results-coverage');root.replaceChildren();
 // A API unificada já concilia IDs de origem repetidos. Uma questão do
 // ChatGPT não precisa existir no banco público para integrar esta contagem.
 const report=subjectPeriodData(current,subjectPeriod,new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date()));
 const rows=(subjectPeriod==='total'?(current?.difficulty?.bySubject||[]):report.rows)
  .filter(x=>!selectedSubject||x.id===selectedSubject)
  .sort((a,b)=>title(a.id).localeCompare(title(b.id),'pt-BR'));
 if(!rows.length){root.append(el('p','results-caption',report.available?'Sem questões respondidas nesta matéria e período.':'Histórico diário indisponível.'));return;}
 for(const x of rows){
  const total=Number(x.total)||0,correct=Number(x.correct)||0,incorrect=Number(x.incorrect)||0;
  const blank=Number(x.blank)||0;
  const row=el('div','results-concept'),left=el('div');
  left.append(el('strong','',title(x.id)),
   el('small','',correct+' acerto(s) · '+incorrect+' erro(s)'+(blank?' · '+blank+' em branco':'')));
  row.append(left,el('strong','results-score',total+' questão(ões)'));
  root.append(row);
 }
}
function showConceptTransfer(){
 const target=$('results-concept-transfer');target.replaceChildren();
 if(!transferData){target.append(el('p','results-caption','Aguardando dados para comparação de questões distintas.'));return;}
 const rows=transferData.filter(x=>!selectedSubject||x.subjectId===selectedSubject);
 if(!rows.length){target.append(el('p','results-caption','Sem comparações válidas entre questões diferentes do mesmo conceito, em dias distintos.'));return;}
 const statusNames={'needs-review':'Revisão prioritária','mixed':'Desempenho instável',
  'insecure':'Acerto inseguro','promising':'Sinal inicial de melhora','progress':'Melhora observada'};
 for(const [subject,items] of subjectGroups(rows,x=>x.subjectId)){
  const group=el('section','results-subject-group');group.append(subjectHeading(subject,items.length));
  for(const x of items){
   const row=el('div','results-concept'),left=el('div'),meta=manifest.get(x.articleId);
   const label=typeof x.conceptId==='string'&&x.conceptId.trim()?x.conceptId.replaceAll('-',' '):'Conceito vinculado';
   left.append(el('strong','',label),
    el('small','',statusNames[x.state]+' · '+x.distinctQuestions+' questões diferentes · '+x.wrong+' erro(s) posterior(es) · '+x.secure+' acerto(s) seguro(s) · '+x.insecure+' inseguro(s)'),
    el('small','',typeof x.independent==='number'?x.independent+' acerto(s) independente(s) em '+x.independentDays+' dia(s) · '+x.supported+' com apoio · '+x.unknownContext+' sem contexto completo':'Independência não aferida nesta versão dos dados'),
    el('small','',transferCombined
      ?'Fontes consideradas: '+(x.sources?.chat||0)+' questão(ões) do ChatGPT e '+(x.sources?.site||0)+' do site · '+(x.distinctDays||'?')+' dia(s) · evidência '+(x.confidence==='moderate'?'moderada':'limitada')
      :'Somente baterias do site. Indício de progresso, não certificação de domínio.'));
   row.append(left);
   if(x.articleId&&manifest.has(x.articleId)){
    const a=el('a','results-link','Abrir '+(meta?.tituloExibicao||meta?.titulo||'artigo'));
    a.href=articleLink(x,x.section);a.rel='noreferrer';row.append(a);
   }else{
    row.append(el('small','results-caption','Sem artigo vinculado no catálogo atual.'));
   }
   group.append(row);
  }
  target.append(group);
 }
}
function showProgressRetests(){
 const target=$('results-progress-retests');
 if(!target)return;
 target.replaceChildren();
 const principles=current?.adaptive?.principles?.filter(p=>!selectedSubject||p.subjectId===selectedSubject);
 if(principles){
  const confirmed=principles.filter(p=>(p.signals||[]).some(s=>s.kind==='independent')).length;
  const context=el('p','results-caption','Evidência em questões diferentes: '+confirmed+' conceito(s) com acerto seguro após intervalo, sem consulta nem correção prévia declarada. Esta medida não é a taxa dos retestes abaixo.');
  target.append(context);
 }
 if(!retests){
  target.append(el('p','results-caption',retestLoadFailed?'Retestes do site indisponíveis.':'Carregando retestes do site…'));
  return;
 }
 const rows=retests.filter(x=>!selectedSubject||x.subjectId===selectedSubject);
 const sum=field=>rows.reduce((n,x)=>n+(Number(x[field])||0),0);
 const repeated=sum('questions'),correct=sum('latestCorrect');
 if(!repeated){target.append(el('p','results-caption','Nenhuma questão idêntica refeita em dias diferentes no site nesta seleção.'));return;}
 const positive=sum('positive'),insecure=sum('insecure'),persistent=sum('persistent'),reappeared=sum('reappeared');
 const other=Math.max(0,repeated-positive-insecure-persistent-reappeared);
 const share=Math.round(1000*correct/repeated)/10;
 const headline=el('div','results-retest-headline');
 const score=el('div','results-retest-score');
 score.append(el('strong','',share+'%'),el('span','',correct+' de '+repeated+' corretas na última tentativa'));
 headline.append(score,el('p','results-caption','Questões idênticas respondidas em dias diferentes no site. Cada questão entra uma vez: comparamos a primeira resposta com a mais recente. Acerto final pode incluir questão que já estava certa.'));
 const bar=el('div','results-retest-bar');bar.setAttribute('role','img');bar.setAttribute('aria-label',correct+' de '+repeated+' questões corretas na última tentativa');
 const fill=el('span');fill.style.width=share+'%';bar.append(fill);
 const grid=el('div','results-retest-breakdown');
 const metric=(n,label,description)=>{
  const box=el('div','results-retest-metric');
  box.append(el('strong','',n),el('span','',label),el('small','',description));return box;
 };
 grid.append(
  metric(positive,'Erros corrigidos com segurança','Erro inicial e acer…11821 tokens truncated…count.setAttribute('role','status');count.setAttribute('aria-live','polite');
 const search=el('input','results-concept-search');
 search.type='search';search.placeholder='Buscar conceito ou matéria';
 search.setAttribute('aria-label','Buscar conceitos para revisão');
 const explanation=el('p','results-caption','Os conceitos vêm de respostas registradas no ChatGPT e no site. O banco de exercícios e os links de teoria são vínculos separados.');
 const list=el('div','results-concepts-list');
 const footer=el('div','results-concepts-footer');
 conceptToolbar.append(count,search);
 conceptRoot.append(explanation,conceptToolbar,list,footer);
 let shown=8;
 const renderConceptList=()=>{
  const term=search.value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filtered=cs.filter(c=>!term||
   (c.title+' '+title(c.subjectId)).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(term));
  const total=filtered.length;
  const visible=filtered.slice(0,shown);
  const subjects=new Set(filtered.map(c=>c.subjectId).filter(Boolean)).size;
  count.textContent=total+' '+(total===1?'conceito':'conceitos')+' em '+subjects+
   (subjects===1?' matéria':' matérias')+' · mostrando '+visible.length+' de '+total;
  list.replaceChildren();
  const groups=subjectGroups(visible,c=>c.subjectId);
  for(const [subject,items] of groups){
   const group=el('section','results-concept-group');
   const heading=el('h3','results-concept-group-title',title(subject));
   const subjectTotal=filtered.filter(c=>c.subjectId===subject).length;
   heading.append(el('span','results-concept-group-count',subjectTotal+' conceitos'));
   group.append(heading);
   for(const c of items){
    const row=el('div','results-concept-compact');
    const heading=el('strong','',c.title);
    const attempts=Number.isFinite(c.attempts)?c.attempts:0;
    const signals=el('small','',c.errors+' erros · '+c.uncertain+' inseguros · '+attempts+' tentativas');
    const info=el('div','results-concept-compact-copy');
    info.append(heading,signals);
    const articleId=(Array.isArray(c.articles)?c.articles:[]).find(id=>manifest.has(id));
    if(articleId){
     const link=el('a','results-link','Ler artigo');
     link.href=articleLink({articleId});link.rel='noreferrer';info.append(link);
    }else{
     info.append(el('small','','Sem artigo vinculado no catálogo atual.'));
    }
    row.append(info,priorityLabel(c.priority));group.append(row);
   }
   list.append(group);
  }
  if(!total)list.append(el('p','results-caption','Nenhum conceito encontrado para este filtro.'));
  footer.replaceChildren();
  if(total>shown){
   const more=el('button','results-concept-more','Mostrar mais '+Math.min(8,total-shown)+' conceitos');
   more.type='button';
   more.addEventListener('click',()=>{shown+=8;renderConceptList();});
   footer.append(more);
  } else if(total>8){
   const less=el('button','results-concept-more','Mostrar menos');
   less.type='button';
   less.addEventListener('click',()=>{shown=8;renderConceptList();});
   footer.append(less);
  }
 };
 search.addEventListener('input',()=>{shown=8;renderConceptList();});
 renderConceptList();
 const filter=$('results-subject-filter');
 const subjects=new Set([...(current.bySubject||[]).map(s=>s.id),...allArticles.map(a=>articleSubject(a,concepts)),...concepts.map(c=>c.subjectId)].filter(Boolean));
 const nextOptions=[['','Todas as matérias'],...[...subjects].sort((a,b)=>title(a).localeCompare(title(b),'pt-BR')).map(s=>[s,title(s)])];
 filter.replaceChildren(...nextOptions.map(([value,label])=>{const option=el('option','',label);option.value=value;return option;}));
 if(selectedSubject&&!subjects.has(selectedSubject))selectedSubject='';
 filter.value=selectedSubject;
 renderSubjectPeriod();
 $('results-unified-method').textContent='Histórico até '+fmtDate(current.cut)+'. '+valid+' tentativas válidas de estudo, sem somar duas vezes um registro identificado nas duas fontes.';
 $('results-legacy').hidden=false;
 root.hidden=false;
 showEditalCoverage();showReviewQueue();showNextStudies();
 showRetests();showCoverage();showConceptTransfer();
 status.textContent='Histórico privado atualizado.';
}

/* Recomendações de leitura das baterias do site, calculadas somente após autenticação. */
let quizBank=null,cguQuizBank=null,loadVersion=0;
async function quizQuestions(examId){
 if(!quizBank){
  const response=await fetch('/data/questoes-publicas.json',{cache:'no-store'});
  if(!response.ok)throw Error('Banco de questões indisponível');
  const catalog=await response.json();
  if(catalog.version!==1||!Array.isArray(catalog.questions))throw Error('Catálogo incompatível');
  quizBank=new Map(catalog.questions.map(q=>[q.id,q]));
 }
 if(examId!=='cgu-2026')return quizBank;
 if(!cguQuizBank)cguQuizBank=(async()=>{
  const response=await fetch('/v1/study/cgu-catalog',{credentials:'same-origin',cache:'no-store'});
  if(!response.ok)throw Error('Acervo indisponível');
  const catalog=await response.json();
  if(catalog.version!==1||catalog.concursoId!=='cgu-2026'||!Array.isArray(catalog.questions))
   throw Error('Formato inválido');
  return new Map([...catalog.questions.map(q=>[q.id,q]),...quizBank]);
 })().catch(()=>{cguQuizBank=null;return quizBank;});
 return cguQuizBank;
}
function quizLearningSignals(attempts,examId,subjectId='',now=Date.now()){
 const eligible=attempts.filter(a=>a?.concursoId===examId&&(!subjectId||a.subjectId===subjectId)
  &&['correct','incorrect','blank'].includes(a.result)&&Number.isFinite(Number(a.answeredAt)));
 const summarize=(list)=>{
  const judged=list.filter(a=>a.result!=='blank');
  const recorded=judged.filter(a=>typeof a.consulted==='boolean'&&typeof a.feedbackBefore==='boolean');
  const correct=judged.filter(a=>a.result==='correct');
  const independent=correct.filter(a=>a.consulted===false&&a.feedbackBefore===false);
  return {total:list.length,judged:judged.length,withMetadata:recorded.length,correct:correct.length,
   independent:independent.length,independentSecure:independent.filter(a=>a.confidence==='secure').length,
   consultedCorrect:correct.filter(a=>a.consulted===true).length,
   seenCorrectionCorrect:correct.filter(a=>a.feedbackBefore===true).length,
   supportedCorrect:correct.filter(a=>a.consulted===true||a.feedbackBefore===true).length,
   missingMetadata:judged.length-recorded.length};
 };
 return {all:summarize(eligible),week:summarize(eligible.filter(a=>Number(a.answeredAt)>=now-7*86400000&&Number(a.answeredAt)<=now)),
  month:summarize(eligible.filter(a=>Number(a.answeredAt)>=now-30*86400000&&Number(a.answeredAt)<=now))};
}
function renderQuizLearning(attempts,examId,now){
 const root=$('results-quiz-learning');
 if(!root)return;
 const data=quizLearningSignals(attempts,examId,selectedSubject,now);
 const percent=(n,d)=>d?(100*n/d).toFixed(0)+'%':'Sem amostra';
 const show=(name,item)=>{
  const row=el('div','results-mode-row');
  const info=el('div','results-mode-name'),values=el('div','results-mode-measures');
  info.append(el('strong','',name),el('span','results-caption',item.judged+' respostas julgadas · '+item.withMetadata+' com contexto completo'));
  values.append(el('strong','results-mode-total',item.independent+' acertos independentes ('+percent(item.independent,item.judged)+')'),
   el('span','results-mode-breakdown',item.consultedCorrect+' acertos com consulta · '+item.seenCorrectionCorrect+' após correção'),
   el('span','results-mode-breakdown',item.independentSecure+' independentes com segurança · '+item.missingMetadata+' sem dados completos'));
  row.append(info,values);return row;
 };
 root.replaceChildren(show('Últimos 7 dias',data.week),show('Últimos 30 dias',data.month),
  el('p','results-caption','Indicadores sobre respostas do site. Consulta e correção prévia podem coincidir. Acerto independente: acerto com ambos os campos registrados como falsos; não comprova retenção. Registros antigos sem esses campos permanecem fora dessa classificação.'));
}
function quizPriorityGroups(attempts,questionMap,examId,cutoff){
 const groups=new Map();
 for(const a of attempts){
  if(a.concursoId!==examId||(cutoff&&Number(a.answeredAt)<cutoff))continue;
  const q=questionMap.get(a.questionId);
  if(!q?.articleId||q.concursoId!==examId)continue;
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
  const section=q.section||'';
  g.sections.set(section,(g.sections.get(section)||0)+weight);
  groups.set(q.articleId,g);
 }
 return [...groups.values()].map(g=>({...g,section:[...g.sections].sort((a,b)=>b[1]-a[1])[0]?.[0]||''}))
  .sort((a,b)=>b.score-a.score||b.secureErrors-a.secureErrors||b.errors-a.errors||a.articleId.localeCompare(b.articleId));
}
function quizPriorityReason(g){
 const p=[];
 if(g.errors)p.push(g.errors+' erro'+(g.errors===1?'':'s')+(g.secureErrors?' ('+g.secureErrors+' com segurança declarada)':''));
 if(g.uncertainCorrect)p.push(g.uncertainCorrect+' acerto'+(g.uncertainCorrect===1?'':'s')+' inseguro'+(g.uncertainCorrect===1?'':'s'));
 if(g.blanks)p.push(g.blanks+' em branco');
 if(g.assistedCorrect)p.push(g.assistedCorrect+' acerto'+(g.assistedCorrect===1?'':'s')+' com consulta ou correção prévia');
 return p.join(' · ');
}
function quizArticleLink(articleId,section,examId){
 const m=manifest.get(articleId);
 return WORKER+'/estudo/#/artigo/'+encodeURIComponent(m?.articleSlug||articleId)+
  '?concurso='+encodeURIComponent(examId)+(section?'&secao='+encodeURIComponent(section):'');
}
function showQuizPriorities(attempts,questionMap,examId,now){
 const root=$('results-quiz-priorities');
 if(!root)return;
 const sorted=quizPriorityGroups(attempts,questionMap,examId,now-30*86400000).slice(0,7);
 root.replaceChildren();
 $('results-quiz-priority-description').textContent=sorted.length
  ?'Ordem sugerida por erros, acertos inseguros e acertos com apoio dos últimos 30 dias. Indica onde retestar sem consulta, não mede retenção.'
  :'Sem erros, acertos inseguros, acertos com apoio ou respostas em branco registrados nos últimos 30 dias.';
 sorted.forEach((g,i)=>{
  const article=el('article','results-quiz-priority'),left=el('div');
  const tag=el('span','results-section-label',String(i+1).padStart(2,'0')+' · '+(g.errors?'revisar primeiro':'reforçar'));
  const name=el('strong','',manifest.get(g.articleId)?.tituloExibicao||manifest.get(g.articleId)?.titulo||'Artigo vinculado');
  const reason=el('small','',quizPriorityReason(g));
  left.append(tag,name,reason);
  if(g.section)left.append(el('small','','Trecho: '+g.section));
  const link=el('a','','Ler trecho');
  link.href=quizArticleLink(g.articleId,g.section,examId);link.rel='noreferrer';
  article.append(left,link);root.append(article);
 });
}
async function loadQuizResults(examId,version){
 const statusQuiz=$('results-quiz-status'),stats=$('results-quiz-stats'),subjects=$('results-quiz-subjects');
 const periods=$('results-quiz-periods'),priorities=$('results-quiz-priorities');
 statusQuiz.textContent='Consultando respostas do site…';
 stats.replaceChildren();subjects.replaceChildren();periods.replaceChildren();priorities.replaceChildren();
 try{
  const response=await fetch('/v1/study/quiz?concurso='+encodeURIComponent(examId),{
   credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}
  });
  if(version!==loadVersion)return {authenticated:false,stale:true};
  if(response.status===401){
   statusQuiz.textContent='Entre com sua conta GitHub para consultar as baterias.';
   return {authenticated:false};
  }
  if(!response.ok)throw Error('HTTP '+response.status);
  const payload=await response.json();
  if(payload?.version!==1||!Array.isArray(payload.attempts))throw Error('Resposta de questões inválida');
  if(version!==loadVersion)return {authenticated:false,stale:true};
  const attempts=payload.attempts.filter(a=>a?.concursoId===examId&&['correct','incorrect','blank'].includes(a.result));
  const now=Date.now(),lastSession=attempts.length?[...attempts].sort((a,b)=>b.answeredAt-a.answeredAt)[0].sessionId:null;
  const last=attempts.filter(a=>a.sessionId===lastSession);
  const lastCorrect=last.filter(a=>a.result==='correct').length;
  const lastWrong=last.filter(a=>a.result==='incorrect').length;
  const lastUnsure=last.filter(a=>a.result==='correct'&&a.confidence==='insecure').length;
  const rate=rows=>{const judged=rows.filter(a=>a.result!=='blank');return judged.length?(100*judged.filter(a=>a.result==='correct').length/judged.length).toFixed(0)+'%':'sem amostra';};
  const recent=days=>attempts.filter(a=>a.answeredAt<=now&&a.answeredAt>=now-days*86400000);
  stats.replaceChildren(
   stat('Última bateria',last.length?lastCorrect+'/'+last.length:'Sem respostas'),
   stat('Acerto na última',rate(last)),
   stat('Erros na última',lastWrong),
   stat('Acertos inseguros',lastUnsure)
  );
  periods.replaceChildren(
   el('span','','Últimos 7 dias: '+recent(7).length+' tentativas · '+rate(recent(7))),
   el('span','','Últimos 30 dias: '+recent(30).length+' tentativas · '+rate(recent(30))),
   el('span','','Histórico no site: '+attempts.length+' tentativas')
  );
  const grouped=new Map();
  for(const a of attempts){
   const key=typeof a.subjectId==='string'&&a.subjectId?a.subjectId:'sem-materia';
   if(!grouped.has(key))grouped.set(key,{id:key,total:0,correct:0,incorrect:0});
   const item=grouped.get(key);item.total++;
   if(a.result==='correct')item.correct++;
   if(a.result==='incorrect')item.incorrect++;
  }
  subjects.replaceChildren(...[...grouped.values()].sort((a,b)=>b.total-a.total||title(a.id).localeCompare(title(b.id),'pt-BR')).map(v=>{
   const tr=el('tr'),judged=v.correct+v.incorrect;
   for(const x of [title(v.id),v.total,v.correct,v.incorrect,judged?(100*v.correct/judged).toFixed(1)+'%':'Sem amostra'])tr.append(el('td','',x));
   return tr;
  }));
  renderQuizLearning(attempts,examId,now);
  try{showQuizPriorities(attempts,await quizQuestions(examId),examId,now);}
  catch{$('results-quiz-priority-description').textContent='Seus resultados foram recuperados, mas os vínculos com os artigos estão temporariamente indisponíveis.';}
  statusQuiz.textContent=attempts.length
   ?'Respostas sincronizadas no banco privado. As prioridades abaixo já incluem suas tentativas do site.'
   :'Ainda não há questões sincronizadas para este concurso.';
  return {authenticated:true};
 }catch(e){
  if(version!==loadVersion)return {authenticated:false,stale:true};
  $('results-quiz-learning')?.replaceChildren();
  statusQuiz.textContent='Histórico das baterias indisponível ('+e.message+'). As respostas já salvas não são apagadas.';
  return {authenticated:false};
 }
}
async function catalogLoad(){
 try{
  const r=await fetch('/data/catalogo-materias-por-concurso.json',{cache:'no-store'});
  if(!r.ok)throw Error('catálogo');
  const data=await r.json();
  subjectCatalog=data?.schemaVersion&&Array.isArray(data.contests)?data:null;
 }catch{subjectCatalog=null;}
}
async function loadDiscursiveProposals() {
 try {
  const response = await fetch('/data/propostas-discursivas-camara.json');
  if (!response.ok) return;
  const data = await response.json();
  if (data.concursoId === 'camara-2026' && Array.isArray(data.propostas)) discursiveProposals = data.propostas;
 } catch {
  discursiveProposals = [];
 }
}
async function manifestLoad(){
 try{const r=await fetch('/manifest.json',{cache:'no-store'});if(!r.ok)throw Error('manifesto');const list=await r.json();if(Array.isArray(list))manifest=new Map(list.filter(a=>a.articleId).map(a=>[a.articleId,a]));}
 catch{manifest=new Map();}
}
const quizSyncKey = 'concursos-quiz-sincronizado';
const studyDay = new Intl.DateTimeFormat('sv-SE', {timeZone:'America/Sao_Paulo'});
let lastStudyDay = null, loading = false, pendingRefresh = false;
function refreshIfNeeded(force = false) {
 if (!current || document.hidden) return;
 if (force || lastStudyDay !== studyDay.format(new Date())) pendingRefresh = true;
 if (pendingRefresh && !loading) {
  pendingRefresh = false;
  void load({keepCurrent:true});
 }
}
async function load({keepCurrent = false} = {}){
 const examId=select.value,version=++loadVersion;
 const requestDay = studyDay.format(new Date());
 loading = true;
 if (!keepCurrent) {
  current=null;retests=null;coverageData=null;transferData=null;transferCombined=false;quizLearningAttempts=null;root.hidden=true;
  $('results-login').hidden=true;
  $('results-retry').hidden=true;
  $('results-logout').hidden=true;
  status.textContent='Consultando histórico do chat e do site…';
 }
 try{
  const res=await fetch('/v1/study/unified?concurso='+encodeURIComponent(examId),{
   credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}
  });
  if(version!==loadVersion)return;
  if(res.status===401){
   current=null;
   root.hidden=true;
   $('results-logout').hidden=true;
   $('results-login').hidden=false;
   $('results-retry').hidden=false;
   const safeContest=[...select.options].some(o=>o.value===select.value)?select.value:'camara-2026';
   const returnQuery=new URLSearchParams({concurso:safeContest});
   if(/^[a-z0-9-]{1,100}$/.test(selectedSubject))returnQuery.set('materia',selectedSubject);
   const returnPage=location.origin===WORKER ? location.pathname : '/resultados.html';
   const returnPath=returnPage+'?'+returnQuery.toString();
   $('results-login').href=WORKER+'/v1/login/github?return='+encodeURIComponent(returnPath);
   status.textContent='Entre com GitHub para consultar seu histórico unificado.';
   return;
  }
  if(!res.ok)throw Error('As fontes não puderam ser reunidas (HTTP '+res.status+').');
  const data=await res.json();
  if(data?.version!==2||data.concursoId!==examId||!data.sources)throw Error('Contrato de diagnóstico desatualizado.');
  if(version!==loadVersion)return;
  current=data;
  retestLoadFailed=false;
  lastStudyDay=requestDay;
  transferCombined=data.learning?.version===1&&Array.isArray(data.learning.byConcept);
  transferData=transferCombined?data.learning.byConcept:null;
  const transferInfo=$('results-concept-transfer-description');
  if(transferInfo)transferInfo.textContent=transferCombined
   ?'Combina questões do ChatGPT e do site, com identificador de conceito e enunciados diferentes em dias distintos. Não apresenta textos nem respostas individuais nesta seção. A comparação indica tendência e não comprova domínio.'
   :'A API ainda não fornece evolução conjunta. Exibimos temporariamente apenas as baterias do site, quando disponíveis.';
  $('results-logout').hidden=false;
  $('results-login').hidden=true;
  $('results-retry').hidden=true;
  render();
  window.dispatchEvent(new CustomEvent('results:data',{detail:{data,version}}));
  void loadRetests(examId,version);
 }catch(e){
  if(version!==loadVersion)return;
  if (keepCurrent && current) {
   status.textContent='Atualização indisponível. Exibindo a última consulta bem-sucedida.';
   $('results-login').hidden=false;
   $('results-login').href=WORKER+'/v1/login/github?return='+encodeURIComponent(location.pathname+location.search);
   $('results-login').textContent='Entrar novamente com GitHub';
   $('results-retry').hidden=false;
   return;
  }
  status.textContent=location.origin===WORKER
   ?'Não foi possível carregar o histórico unificado: '+e.message+' As respostas originais continuam preservadas.'
   :'O diagnóstico privado fica disponível após login no ambiente de estudos.';
  $('results-login').hidden=false;
  $('results-login').href=location.origin===WORKER
   ?WORKER+'/v1/login/github?return='+encodeURIComponent(location.pathname+location.search)
   :WORKER+'/resultados.html?concurso='+encodeURIComponent(examId);
  $('results-login').textContent=location.origin===WORKER?'Entrar novamente com GitHub':'Abrir ambiente e entrar com GitHub';
  $('results-retry').hidden=false;
 } finally {
  if (version === loadVersion) {
   loading = false;
   if (pendingRefresh) refreshIfNeeded();
  }
 }
}
$('results-retry').addEventListener('click',()=>void load({keepCurrent:Boolean(current)}));
const themeButton=$('results-theme');
function setResultsTheme(theme){
 document.documentElement.setAttribute('data-theme',theme);
 themeButton.textContent=theme==='light'?'modo escuro':'modo claro';
 try{localStorage.setItem('tema-concursos',theme);}catch{}
}
themeButton.addEventListener('click',()=>{
 setResultsTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light');
});
themeButton.textContent=document.documentElement.getAttribute('data-theme')==='light'?'modo escuro':'modo claro';
const initialParams=new URLSearchParams(location.search);
const requestedContest=initialParams.get('concurso');
if([...select.options].some(x=>x.value===requestedContest))select.value=requestedContest;
selectedSubject=initialParams.get('materia')||'';
subjectPeriod=['30','60'].includes(initialParams.get('periodo'))?initialParams.get('periodo'):'total';
const subjectPeriodControl=$('results-subject-period');
if(subjectPeriodControl){subjectPeriodControl.value=subjectPeriod;subjectPeriodControl.addEventListener('change',()=>{subjectPeriod=['30','60'].includes(subjectPeriodControl.value)?subjectPeriodControl.value:'total';syncResultsFilters();renderSubjectPeriod();showCoverage();});}
function syncResultsFilters(){
 const url=new URL(location.href);url.searchParams.set('concurso',select.value);
 if(selectedSubject)url.searchParams.set('materia',selectedSubject);
 else url.searchParams.delete('materia');
 if(subjectPeriod!=='total')url.searchParams.set('periodo',subjectPeriod);else url.searchParams.delete('periodo');
 history.replaceState(history.state,'',url);
 for(const a of document.querySelectorAll('.results-views-nav a,#results-review-concept-link')){
  const target=new URL(a.href);target.searchParams.set('concurso',select.value);
  if(selectedSubject)target.searchParams.set('materia',selectedSubject);
  else target.searchParams.delete('materia');
  if(subjectPeriod!=='total')target.searchParams.set('periodo',subjectPeriod);else target.searchParams.delete('periodo');
  a.href=target.href;
 }
}
select.addEventListener('change',()=>{selectedSubject='';syncResultsFilters();load();});
$('results-subject-filter').addEventListener('change',value=>{
 selectedSubject=value.target.value;syncResultsFilters();render();
  window.dispatchEvent(new CustomEvent('results:filter',{detail:{subject:selectedSubject}}));
});
$('results-logout').addEventListener('click',async()=>{
 ++loadVersion;
 current=null;
 loading=false;
 pendingRefresh=false;
 root.hidden=true;
 try{await fetch('/v1/logout',{method:'POST',credentials:'same-origin',headers:{Origin:location.origin}});}catch{}
 current=null;root.hidden=true;status.textContent='Sessão encerrada neste navegador.';$('results-login').hidden=false;$('results-logout').hidden=true;
});
window.addEventListener('pageshow', event => { if (event.persisted) refreshIfNeeded(true); });
document.addEventListener('visibilitychange', () => refreshIfNeeded(true));
window.addEventListener('storage', event => {
 if (event.key !== quizSyncKey) return;
 pendingRefresh = true;
 refreshIfNeeded();
});
window.setInterval(refreshIfNeeded, 60000);
void Promise.all([manifestLoad(),catalogLoad(),loadDiscursiveProposals()]).then(() => load());
})();
