/* Questões erradas por artigo. Nunca inclui histórico pessoal no HTML público. */
(function(){
 'use strict';
 const WORKER='https://concurso-estudo.leoruas.workers.dev';
 const historyRequests=new Map();
 const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=String(text);return x;};
 // Respostas do treino de Questões guardadas neste navegador e ainda não enviadas ao histórico privado.
 // Só a página de Questões envia essa fila; um login feito aqui não a leva junto.
 function pendingQuizAnswers(){
  try{
   const saved=JSON.parse(localStorage.getItem('concursos-quiz-sessoes-v1')||'[]');
   if(!Array.isArray(saved))return 0;
   return saved.flatMap(s=>s?.mode==='avaliacao'?[]:(s?.answers||[])).filter(a=>a&&a.mode!=='avaliacao'&&!a.synced).length;
  }catch{return 0;}
 }
 const date=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''))?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'data não registrada';
 function makeItem(q,article,contest){
  const d=el('details','erros-artigo-item');
  d.append(el('summary','',q.result==='incorrect'?'Questão errada · '+date(q.date):'Acerto com insegurança · '+date(q.date)));
  if(q.topic||q.subtopic)d.append(el('p','erros-artigo-meta',[q.topic,q.subtopic].filter(Boolean).join(' / ')));
  d.append(el('p','',q.statement||'O enunciado não está disponível no registro antigo.'));
  d.append(el('p','','Sua resposta: '+(q.userAnswer??'não registrada')+' · Gabarito: '+(q.correctAnswer??'não registrado')));
  if(q.explanation)d.append(el('p','',q.explanation));
  if(q.section){
   const a=el('a','erros-artigo-link','Ir ao trecho da teoria');
   a.href=window.construirRotaArtigoId?construirRotaArtigoId(article.articleSlug||article.articleId,q.section,contest):'#';
   a.addEventListener('click',(event)=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
    if(typeof irParaSecaoArtigo!=='function')return;
    event.preventDefault();
    if(!irParaSecaoArtigo(q.section,'smooth')){
     a.textContent='Trecho não localizado nesta versão do artigo';
     a.removeAttribute('href');
     return;
    }
    // Atualiza o link compartilhável sem recarregar o artigo e fechar os erros.
    if(location.hash!==a.getAttribute('href')){
     history.pushState({artigo:article.titulo,categoria:article.categoria,secao:q.section},'',a.getAttribute('href'));
    }
   });
   d.append(a);
  }
  return d;
 }
 function load(concursoId){
  if(historyRequests.has(concursoId))return historyRequests.get(concursoId);
  const request=fetch('/v1/study/unified?concurso='+encodeURIComponent(concursoId),{
   credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}
  }).then(async r=>{
   if(r.status===401)return {unauthorized:true};
   if(!r.ok)throw Error('indisponível');
   const data=await r.json();
   if(!Array.isArray(data.articles))throw Error('histórico incompleto');
   return data;
  }).catch(()=>({offline:true})).then(result=>{
   // Um histórico carregado serve aos próximos artigos por 2 minutos; abrir cada artigo
   // pedia de novo o histórico completo ao servidor.
   if(result.offline||result.unauthorized)historyRequests.delete(concursoId);
   else setTimeout(()=>{if(historyRequests.get(concursoId)===request)historyRequests.delete(concursoId);},120000);
   return result;
  });
  historyRequests.set(concursoId,request);
  return request;
 }
 function addLink(into,article,contest){
  const url=WORKER+'/estudo/#/artigo/'+encodeURIComponent(article.articleId)+'?concurso='+encodeURIComponent(contest);
  const a=el('a','erros-artigo-link','Abrir este artigo com meu histórico privado');
  a.href=url;a.rel='noreferrer';into.append(a);
 }
 function render(article){
  if(!article?.articleId)return;
  const container=document.getElementById('artigo-corpo');
  if(!container)return;
  const contest=window.obterProgramaSelecionado?.()?.concursoId||'camara-2026';
  const practice=el('p','erros-artigo-pratica');
  const go=el('a','erros-artigo-link erros-artigo-treino','Fazer questões só deste capítulo');
  go.href=WORKER+'/questoes.html#capitulo='+encodeURIComponent(article.articleId)+'&concurso='+encodeURIComponent(contest);
  practice.append(go);
  const waiting=location.origin===WORKER?pendingQuizAnswers():0;
  if(waiting){
   const note=el('span','erros-artigo-meta',' '+waiting+' resposta(s) do treino estão salvas só neste navegador e ainda não foram enviadas ao histórico privado. ');
   const send=el('a','erros-artigo-link','Abrir Questões para enviá-las');
   send.href='questoes.html';
   practice.append(note,send);
  }
  container.append(practice);
  const box=el('details','erros-artigo-caixa');
  box.append(el('summary','','Questões'));
  const body=el('div','erros-artigo-corpo');
  const intro=el('p','erros-artigo-meta','Confira as tentativas registradas e volte ao trecho de teoria quando necessário.');
  body.append(intro);
  box.append(body);
  container.append(box);
  box.addEventListener('toggle',async()=>{
   if(!box.open||box.dataset.loaded)return;
   box.dataset.loaded='loading';
   if(location.origin!==WORKER){
    body.append(el('p','','Esta é a cópia pública. Seus erros só aparecem no site de estudo, com login.'));
    addLink(body,article,contest);box.dataset.loaded='done';return;
   }
   body.replaceChildren(intro);
   const feedback=el('p','erros-artigo-meta','Consultando histórico privado…');body.append(feedback);
   const data=await load(contest);
   if(!box.isConnected)return;
   feedback.remove();
   if(data.unauthorized){
    const waitingLogin=pendingQuizAnswers();
    body.append(el('p','',waitingLogin
     ?'Entre com GitHub para consultar suas respostas. Depois do login, a página de Questões envia as '+waitingLogin+' resposta(s) que estão só neste navegador.'
     :'Entre com GitHub para consultar suas respostas.'));
    // Com respostas na fila, a volta do login vai para Questões, a única página que as envia.
    const target=waitingLogin?'/questoes.html':'/estudo/'+location.hash;
    const a=el('a','erros-artigo-link',waitingLogin?'Entrar com GitHub e enviar as respostas':'Entrar com GitHub');
    a.href='/v1/login/github?return='+encodeURIComponent(target);body.append(a);
   }else if(data.offline){
    body.append(el('p','','O histórico privado está indisponível neste momento. Feche e reabra “Questões” para tentar de novo.'));
    delete box.dataset.loaded;
    return;
   }else{
    const info=(data.articles||[]).find(item=>item.articleId===article.articleId);
    if(!info||!(info.mistakes?.length||info.uncertainCorrect?.length)){
     body.append(el('p','','Nenhuma questão errada ou acerto inseguro foi associado a este artigo nos registros disponíveis.'));
    }else{
     body.append(el('p','erros-artigo-meta',info.mistakes.length+' erro(s) e '+info.uncertainCorrect.length+' acerto(s) com insegurança. Prioridade de revisão: '+info.priority+'/100.'+(info.dueOn?' Revisão sugerida: '+info.dueOn+'.':'')));
     for(const q of info.mistakes)body.append(makeItem(q,article,contest));
     for(const q of info.uncertainCorrect)body.append(makeItem(q,article,contest));
    }
    const more=el('a','erros-artigo-link','Ver todas as prioridades de estudo');
    more.href='/resultados.html?concurso='+encodeURIComponent(contest)+'&artigo='+encodeURIComponent(article.articleId);body.append(more);
   }
   box.dataset.loaded='done';
  });
 }
 const style=document.createElement('style');
 style.textContent='.erros-artigo-pratica{margin:38px 0 0}.erros-artigo-treino{font-weight:650}.erros-artigo-pratica+.erros-artigo-caixa{margin-top:12px}.erros-artigo-caixa{margin:38px 0 24px;padding:16px 19px;border:1px solid color-mix(in srgb,var(--text) 23%,transparent);background:var(--surface);border-radius:9px}.erros-artigo-caixa>summary{color:var(--text);font-weight:650;cursor:pointer}.erros-artigo-caixa>summary::marker{color:var(--accent-blue)}.erros-artigo-corpo{padding-top:12px;font-size:.9em;line-height:1.5}.erros-artigo-item{padding:12px 0;border-top:1px solid color-mix(in srgb,var(--text) 16%,transparent)}.erros-artigo-item summary{cursor:pointer;color:var(--text)}.erros-artigo-item p{margin:10px 0}.erros-artigo-meta{color:var(--muted);font-size:.86em}.erros-artigo-link{color:var(--accent-blue);display:inline-block;margin:9px 12px 9px 0}';
 document.head.append(style);
 window.renderizarErrosPrivadosArtigo=render;
})();