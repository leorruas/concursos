/* Leitor local de contexto: nenhum PDF é transferido ao servidor. */
(function(){
'use strict';
const maxBytes=50*1024*1024,maxCache=2,files=new Map(),pages=new Map();
let current=null,dbPromise=null;
const DB='camara-local-pdf-reader-v1',STORE='originals';
function localDb(){
 if(dbPromise)return dbPromise;
 dbPromise=new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB){reject(Error('Cache local indisponível.'));return;}
  let settled=false;
  const finish=(cb,value)=>{if(settled){if(value?.close)value.close();return;}settled=true;clearTimeout(timer);cb(value);};
  const timer=setTimeout(()=>finish(reject,Error('Cache local demorou a abrir.')),3500);
  const req=indexedDB.open(DB,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE);};
  req.onsuccess=()=>finish(resolve,req.result);
  req.onerror=()=>finish(reject,req.error);req.onblocked=()=>finish(reject,Error('Cache local bloqueado.'));
 }).catch(e=>{dbPromise=null;throw e;});
 return dbPromise;
}
async function cache(action,key,blob){
 const db=await localDb();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(STORE,action==='get'?'readonly':'readwrite'),store=tx.objectStore(STORE);
  const req=action==='get'?store.get(key):action==='put'?store.put(blob,key):store.delete(key);
  let settled=false;
  const finish=(cb,val)=>{if(settled)return;settled=true;clearTimeout(timer);cb(val);};
  const timer=setTimeout(()=>{try{tx.abort();}catch{}finish(reject,Error('Cache local demorou a responder.'));},3500);
  tx.oncomplete=()=>finish(resolve,req.result);
  tx.onerror=tx.onabort=()=>finish(reject,tx.error||req.error||Error('Cache local indisponível.'));
 });
}
async function verify(file,sha){
 if(!file||typeof file.arrayBuffer!=='function'||file.size<5||file.size>maxBytes)throw Error('Tamanho fora do permitido (até 50 MiB).');
 const bytes=await file.arrayBuffer();
 if(String.fromCharCode(...new Uint8Array(bytes,0,5))!=='%PDF-')throw Error('Arquivo não reconhecido como PDF.');
 if(!globalThis.crypto?.subtle)throw Error('Conferência criptográfica indisponível neste navegador.');
 const got=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
 if(got!==sha)throw Error('Este PDF não corresponde ao caderno esperado. Nenhum novo arquivo foi aberto.');
 return new Blob([bytes],{type:'application/pdf'});
}

const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const pageNumber=p=>Number.isSafeInteger(p)&&p>0&&p<10000;
function contract(q,authenticated,allowed){
 if(!authenticated||q?.format!=='CE')return null;
 const s=q.officialSource,m=s?.contextReader;
 if(!m||!['source-pdf','inline-licensed'].includes(s.presentation)||!Number.isSafeInteger(s.numero)||s.numero<1)return null;
 const source=allowed(s.url);
 if(!source||typeof m.sha256!=='string'||!/^[0-9a-f]{64}$/i.test(m.sha256)||!pageNumber(m.contextPage)||!pageNumber(m.itemPage)||m.itemPage<m.contextPage)return null;
 const base=s.textoBaseUrl?allowed(s.textoBaseUrl):new URL(source.href);
 if(!s.textoBaseUrl)base.hash='page='+m.contextPage;
 if(!base||source.origin!==base.origin||source.pathname!==base.pathname||source.search!==base.search||base.hash!=='#page='+m.contextPage)return null;
 if(s.textoBasePagina!==undefined&&s.textoBasePagina!==m.contextPage)return null;
 if(source.hash&&source.hash!=='#page='+m.itemPage)return null;
 const end=m.contextEndPage??m.contextPage;
 if(!pageNumber(end)||end<m.contextPage||end>m.itemPage)return null;
 const text=m.authorizedText;
 return {id:q.id,sha:m.sha256.toLowerCase(),start:m.contextPage,end,item:m.itemPage,source,base,
  text:text?.authorized===true&&text.verified===true&&typeof text.text==='string'&&text.text.trim()?text.text:null};
}
function detach(){
 if(!current)return;
 const {panel,url}=current;
 current=null;
 panel.replaceChildren();panel.hidden=true;
 if(url)URL.revokeObjectURL(url);
}
function clear(){detach();}
function forget(){
 detach();files.clear();pages.clear();
}
function remember(sha,file){
 files.delete(sha);files.set(sha,file);
 while(files.size>maxCache)files.delete(files.keys().next().value);
}
function show(panel,q,authenticated,allowed){
 detach();
 if(!panel)return;
 panel.replaceChildren();panel.hidden=true;
 const c=contract(q,authenticated,allowed);
 if(!c)return;
 const active={panel,c,url:null,epoch:0};
 current=active;panel.hidden=false;
 const title=el('h3','Texto-base · leitor local · item original '+q.officialSource.numero);
 const help=el('p','Importe o PDF original que você já possui. A conferência da impressão digital é local; o arquivo não sai desta aba.');
 const status=el('p');status.setAttribute('role','status');
 const input=el('input');input.type='file';input.accept='application/pdf,.pdf';
 input.setAttribute('aria-label','Importar PDF original do caderno');
 const retain=el('input');retain.type='checkbox';
 const label=el('label');label.append(retain,document.createTextNode(' Lembrar neste navegador (cópia local do PDF)'));

 const fallback=el('a','Abrir texto-base no caderno original');
 fallback.href=c.base.href;fallback.target='_blank';fallback.rel='noopener noreferrer';
 const itemFallback=el('a','Abrir página do item no caderno original');
 const itemUrl=new URL(c.source.href);itemUrl.hash='page='+c.item;
 itemFallback.href=itemUrl.href;itemFallback.target='_blank';itemFallback.rel='noopener noreferrer';
 const actions=el('div');actions.className='qs-reader-actions';
 const btn=(label,handler)=>{const b=el('button',label);b.type='button';b.addEventListener('click',handler);actions.append(b);return b;};
 const frame=el('iframe');frame.title='PDF local verificado do caderno';frame.hidden=true;
 const local=el('a','Abrir PDF local nesta página do caderno');local.target='_blank';local.rel='noopener noreferrer';local.hidden=true;
 const readPage=p=>{
  if(current!==active||!active.url)return;
  active.page=p;
  const k=c.sha+':'+String(c.id);
  // Lembrança apenas da página escolhida durante esta aba; nunca altera o ledger.
  pages.set(k,p);
  // O fragmento é solicitado ao leitor nativo; nem todos os leitores móveis o respeitam.
  frame.src=active.url+'#page='+p;
  frame.hidden=false;local.href=active.url+'#page='+p;local.hidden=false;
  status.textContent='PDF verificado · página solicitada '+p+'. Se seu leitor não respeitar o salto, use a numeração do caderno.';
  prev.disabled=!(p>c.start&&p<=c.end);
  next.disabled=!(p>=c.start&&p<c.end);
 };
 const start=btn('Início do texto',()=>readPage(c.start));
 const prev=btn('Texto anterior',()=>readPage(active.page-1));
 const next=btn('Texto seguinte',()=>readPage(active.page+1));
 const item=btn('Página do item',()=>readPage(c.item));
 const reset=btn('Remover PDF local',()=>{
  ++active.epoch;
  files.delete(c.sha);
  if(active.url){frame.removeAttribute('src');URL.revokeObjectURL(active.url);active.url=null;}
  frame.hidden=true;local.hidden=true;local.removeAttribute('href');
  setEnabled(false);input.value='';retain.checked=false;input.disabled=true;retain.disabled=true;
  status.textContent='Removendo a cópia local do PDF…';
  void cache('delete',c.sha).then(()=>{
   if(current===active)status.textContent='PDF removido deste navegador.';
  }).catch(()=>{
   if(current===active)status.textContent='PDF removido da aba; não foi possível confirmar a remoção do cache local.';
  }).finally(()=>{if(current===active){input.disabled=false;retain.disabled=false;}});

 });
 function setEnabled(on){for(const b of [start,prev,next,item,reset])b.disabled=!on;}
 function mount(file){
  if(current!==active)return;
  if(active.url)URL.revokeObjectURL(active.url);
  active.url=URL.createObjectURL(file);setEnabled(true);
  const saved=pages.get(c.sha+':'+String(c.id));
  readPage(saved===c.item||(saved>=c.start&&saved<=c.end)?saved:c.start);
 }
 setEnabled(false);
 const links=el('div');links.className='qs-reader-actions';links.append(fallback,itemFallback,local);
 panel.append(title,help,input,label,status,actions,links,frame);
 if(c.text){
  const detail=el('details');detail.append(el('summary','Texto-base autorizado e conferido'));
  const text=el('div',c.text);text.className='qs-reader-text';detail.append(text);
  detail.open=true;panel.insertBefore(detail,input);
 }
 input.addEventListener('change',async()=>{
  const file=input.files?.[0];if(!file)return;
  const epoch=++active.epoch,saveLocal=retain.checked;
  input.disabled=true;retain.disabled=true;status.textContent='Conferindo o PDF local…';
  try{
   const pdf=await verify(file,c.sha);
   if(current!==active||epoch!==active.epoch)return;
   remember(c.sha,pdf);mount(pdf);
   if(saveLocal){
    try{
     await cache('put',c.sha,pdf);
     if(current===active&&epoch===active.epoch)status.textContent+=' Cópia local guardada neste navegador.';
    }catch{
     if(current===active&&epoch===active.epoch)status.textContent+=' Cache indisponível; o PDF fica só nesta aba.';
    }
   }
  }catch(e){
   if(current===active&&epoch===active.epoch)status.textContent=e.message||'Não foi possível verificar o PDF.';
  }finally{if(current===active&&epoch===active.epoch){input.disabled=false;retain.disabled=false;input.value='';}}
 });
 const cached=files.get(c.sha);
 if(cached)mount(cached);
 else{
  status.textContent='Procurando cópia local previamente autorizada…';
  const epoch=active.epoch;
  void (async()=>{
   try{
    const saved=await cache('get',c.sha);
    if(current!==active||epoch!==active.epoch)return;
    if(saved){
     const checked=await verify(saved,c.sha);
     if(current!==active||epoch!==active.epoch)return;
     retain.checked=true;remember(c.sha,checked);mount(checked);return;
    }
   }catch{
    if(current!==active||epoch!==active.epoch)return;
    status.textContent='Cache não conferido; importe novamente o PDF original.';return;
   }
   if(current===active&&epoch===active.epoch)status.textContent='Aguardando o PDF original. Os links externos continuam disponíveis.';
  })();
 }

}
window.quizContextReader={show,clear,forget};
window.addEventListener('pagehide',forget);
})();
