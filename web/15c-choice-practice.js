/* Treino separado: não integra notas, pontuação C/E nem tentativas do ledger. */
(function(){
 'use strict';
 const $=id=>document.getElementById('choice-'+id);
 if(!$('lab'))return;
 const origin='https://concurso-estudo.leoruas.workers.dev';
 let version=null,questions=[],position=0,request=0;
 function clear(){
  version=null;questions=[];position=0;
  $('sources').hidden=true;$('form').hidden=true;$('status').textContent='';$('login').hidden=true;
 }
 async function query(params,grade=null){
  if(new URL(location.href).hostname!==new URL(origin).hostname){$('login').href=origin+'/questoes.html';$('login').textContent='Abrir a página autenticada para praticar';$('login').hidden=false;return null;}
  const response=await fetch('/v1/study/choice-catalog?'+new URLSearchParams(params),{credentials:'same-origin',cache:'no-store',...(grade?{method:'POST',headers:{'Content-Type':'application/json','X-Quiz-Sync':'1'},body:JSON.stringify(grade)}:{})});
  if(response.status===401){$('login').hidden=false;return null;}
  if(!response.ok)throw Error('Não foi possível abrir essa prova. Tente listar as provas novamente.');
  return response.json();
 }
 function setLink(name,url){
  const link=$(name);link.hidden=true;link.removeAttribute('href');
  try{const u=new URL(url);if(u.protocol==='https:'&&['conhecimento.fgv.br','www.concursosfcc.com.br','www.fcc.org.br'].includes(u.hostname)){
   link.href=u.href;link.hidden=false;
  }}catch{}
 }
 function render(){
  const q=questions[position];
  if(!q){$('form').hidden=true;$('status').textContent='Fim do treino. Nenhum resultado de Certo/Errado foi alterado.';return;}
  const linked=q.format==='LINKED_MCQ';
  if(!['LINKED_MCQ','MCQ'].includes(q.format)||!Array.isArray(q.choices)||q.choices.length<2||
   !q.choices.every(a=>typeof a.label==='string'&&(linked||typeof a.text==='string'))||
   (!linked&&!q.annulled&&!q.choices.some(a=>a.label===q.correctChoice))){
    $('form').hidden=true;$('status').textContent='Formato de questão não suportado; nenhum gabarito foi inferido.';return;
  }
  $('form').hidden=false;$('locator').textContent=(position+1)+' de '+questions.length+' · '+q.locator;
  setLink('original',q.cadernoUrl);setLink('key',null);
  $('context').textContent=q.context||'';$('context').hidden=!q.context;
  $('statement').textContent=q.statement||'Leia a questão no caderno original e marque a letra aqui.';
  $('feedback').textContent=q.annulled?'Questão anulada. Não há resposta a pontuar.':'';
  $('options').replaceChildren(...q.choices.map(({label,text})=>{
   const wrapper=document.createElement('label'),radio=document.createElement('input');
   wrapper.style.cssText='display:block;padding:10px;overflow-wrap:anywhere';
   radio.type='radio';radio.name='choice-response';radio.value=label;radio.disabled=q.annulled;radio.required=!q.annulled;
   wrapper.append(radio,document.createTextNode(' '+label+(text?'. '+text:'')));return wrapper;
  }));
  $('answer').hidden=q.annulled;$('next').hidden=!q.annulled;
 }
 $('board').addEventListener('change',()=>{++request;clear();});
 $('load').addEventListener('click',async()=>{
  const wave=++request;clear();$('status').textContent='Consultando as provas cadastradas…';
  try{
   const x=await query({banca:$('board').value});
   if(wave!==request)return;
   $('status').textContent='';
   if(!x)return;
   if(!x.sources?.length){$('status').textContent='Ainda não há provas dessa banca prontas para praticar. Você pode pesquisá-las no site oficial acima.';return;}
   version=x.version;
   $('source').replaceChildren(...x.sources.map(s=>new Option(s.title,s.id)));$('sources').hidden=false;
  }catch(e){if(wave===request)$('status').textContent=e.message;}
 });
 $('start').addEventListener('click',async()=>{
  const wave=++request;if(!version)return;
  $('form').hidden=true;$('status').textContent='Carregando só a prova selecionada…';
  try{
   const x=await query({banca:$('board').value,versao:version,prova:$('source').value});
   if(wave!==request)return;
   $('status').textContent='';if(!x)return;
   questions=Array.isArray(x.questions)?x.questions:[];position=0;render();
  }catch(e){if(wave===request)$('status').textContent=e.message;}
 });
 $('form').addEventListener('submit',async e=>{
  e.preventDefault();const q=questions[position],answer=$('form').querySelector('input:checked');
  if(!q||q.annulled||!answer||$('answer').hidden||$('answer').disabled)return;
  const wave=request;let result={correct:answer.value===q.correctChoice,correctChoice:q.correctChoice};
  if(q.format==='LINKED_MCQ'){
   $('answer').disabled=true;
   try{
    result=await query({banca:$('board').value,versao:version,prova:$('source').value},{id:q.id,answer:answer.value});
    if(!result||wave!==request)return;
   }catch(e){if(wave===request)$('feedback').textContent=e.message;return;}
   finally{$('answer').disabled=false;}
  }
  $('feedback').textContent=(result.correct?'Acertou. ':'Errou. ')+
   'Gabarito: '+result.correctChoice+'.'+(result.topic?' Tema cobrado: '+result.topic+'.':'')+(q.explanation?' '+q.explanation:'');
  setLink('key',result.answerKeyUrl);
  for(const radio of $('form').querySelectorAll('input'))radio.disabled=true;
  $('answer').hidden=true;$('next').hidden=false;$('next').focus();
 });
 $('next').addEventListener('click',()=>{position++;render();const focus=$('form').querySelector('input:not(:disabled)')||(!$('next').hidden&&$('next'));if(focus)focus.focus();});
})();
