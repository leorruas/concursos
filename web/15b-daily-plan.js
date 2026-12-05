/* Plano do dia derivado de tentativas já existentes: não grava nem altera dados.
 * Retestes em 1, 3 e 7 dias contados a partir do último erro do conceito, sempre com
 * questão diferente da errada e em dia diferente. Só resposta segura e sem ajuda
 * (sem consulta e sem correção prévia) conta como reteste cumprido.
 */
(function(root){
 'use strict';
 const DAY=86400000,STEPS=[1,3,7];
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'});
 function dayNumber(ms){
  const [y,m,d]=fmt.format(ms).split('-').map(Number);
  return Math.round(Date.UTC(y,m-1,d)/DAY);
 }
 function valid(attempts,questions,exam){
  const seen=new Set(),out=[];
  for(const a of attempts||[]){
   if(!a||a.concursoId!==exam||!['correct','incorrect'].includes(a.result))continue;
   const q=questions.get(a.questionId),t=Number(a.answeredAt);
   if(!q||q.concursoId!==exam||!q.conceptId||!Number.isFinite(t)||t<=0)continue;
   if(a.id){if(seen.has(a.id))continue;seen.add(a.id);}
   out.push({a,q,t});
  }
  return out.sort((x,y)=>x.t-y.t||String(x.a.questionId).localeCompare(String(y.a.questionId)));
 }
 /* Um item por conceito com reteste pendente (ou ainda não vencido). */
 function retestSchedule(attempts,questions,exam,now){
  const today=dayNumber(now),state=new Map();
  for(const {a,q,t} of valid(attempts,questions,exam)){
   const key=(q.subjectId||'')+'::'+q.conceptId,day=dayNumber(t),s=state.get(key);
   if(a.result==='incorrect'){
    state.set(key,{subjectId:q.subjectId||'',conceptId:q.conceptId,errorDay:day,errorQuestion:a.questionId,
     step:0,lastDay:day,used:new Set([a.questionId])});
    continue;
   }
   if(!s||s.step>=STEPS.length)continue;
   s.used.add(a.questionId);
   const independent=a.confidence==='secure'&&a.consulted!==true&&a.feedbackBefore!==true;
   if(independent&&a.questionId!==s.errorQuestion&&day>s.lastDay&&day>=s.errorDay+STEPS[s.step]){
    s.step++;s.lastDay=day;
   }
  }
  const out=[];
  for(const s of state.values()){
   if(s.step>=STEPS.length)continue;
   const dueDay=s.errorDay+STEPS[s.step];
   out.push({subjectId:s.subjectId,conceptId:s.conceptId,step:s.step,interval:STEPS[s.step],dueDay,
    due:today>=dueDay,overdueDays:Math.max(0,today-dueDay),used:s.used});
  }
  return out.sort((a,b)=>b.overdueDays-a.overdueDays||a.dueDay-b.dueDay||a.conceptId.localeCompare(b.conceptId));
 }
 /* Nota líquida Cebraspe (C=+1, E=−1, branco=0) só sobre a primeira resposta de cada item. */
 function subjectBoard(attempts,questions,exam){
  const rows=new Map(),first=new Map();
  for(const q of questions.values()){
   if(q.concursoId!==exam||!q.subjectId)continue;
   const r=rows.get(q.subjectId)||{subjectId:q.subjectId,total:0,answered:0,correct:0,wrong:0,recurring:0};
   r.total++;rows.set(q.subjectId,r);
  }
  for(const a of (attempts||[]).slice().sort((x,y)=>Number(x.answeredAt)-Number(y.answeredAt))){
   if(a?.concursoId!==exam||!['correct','incorrect','blank'].includes(a.result))continue;
   const q=questions.get(a.questionId);
   if(!q||q.concursoId!==exam||!rows.has(q.subjectId)||first.has(a.questionId))continue;
   first.set(a.questionId,a.result);
   const r=rows.get(q.subjectId);
   r.answered++;
   if(a.result==='correct')r.correct++;else if(a.result==='incorrect')r.wrong++;
  }
  const errors=new Map();
  for(const {a,q} of valid(attempts,questions,exam)){
   if(a.result!=='incorrect')continue;
   const k=q.subjectId+'::'+q.conceptId;
   errors.set(k,(errors.get(k)||0)+1);
  }
  for(const [k,n] of errors)if(n>=2){const r=rows.get(k.split('::')[0]);if(r)r.recurring++;}
  return [...rows.values()].map(r=>({...r,net:r.correct-r.wrong,
   percentAnswered:r.total?Math.round(100*r.answered/r.total):0,
   sample:r.answered<15?'amostra-pequena':'amostra-minima'}))
   .sort((a,b)=>a.percentAnswered-b.percentAnswered||b.recurring-a.recurring||a.subjectId.localeCompare(b.subjectId));
 }
 /* pool: itens elegíveis do concurso. pickNew é injetável para manter a variedade do banco. */
 function dailyPlan({attempts,questions,pool,exam,now=Date.now(),retestTarget=20,newTarget=30,pickNew}){
  const schedule=retestSchedule(attempts,questions,exam,now),answered=new Set();
  for(const a of attempts||[])if(a?.concursoId===exam&&a.questionId)answered.add(a.questionId);
  const poolList=pool||[];
  const retestIds=[],retests=[];
  for(const item of schedule){
   if(!item.due||retestIds.length>=retestTarget)continue;
   const candidate=poolList.find(q=>q.conceptId===item.conceptId&&q.subjectId===item.subjectId&&
    !item.used.has(q.id)&&!retestIds.includes(q.id));
   if(!candidate)continue;
   retestIds.push(candidate.id);
   retests.push({subjectId:item.subjectId,conceptId:item.conceptId,interval:item.interval,
    overdueDays:item.overdueDays,questionId:candidate.id});
  }
  const fresh=poolList.filter(q=>!answered.has(q.id)&&!retestIds.includes(q.id));
  const board=subjectBoard(attempts,questions,exam);
  const weakest=new Map(board.map((r,i)=>[r.subjectId,i]));
  const ordered=pickNew?pickNew(fresh,newTarget):
   fresh.slice().sort((a,b)=>(weakest.get(a.subjectId)??99)-(weakest.get(b.subjectId)??99)||a.id.localeCompare(b.id))
    .slice(0,newTarget);
  return {retestIds,retests,newIds:ordered.map(q=>q.id),pending:schedule.length,
   dueTotal:schedule.filter(x=>x.due).length,board};
 }
 /* Uma proposta por dia, em rodízio estável por data (sem estado gravado). */
 function dailyDiscursive(proposals,now){
  const list=(proposals||[]).filter(p=>p&&p.id&&p.command);
  return list.length?list[((dayNumber(now)%list.length)+list.length)%list.length]:null;
 }
 root.DailyPlan={dailyDiscursive,dayNumber,retestSchedule,subjectBoard,dailyPlan,STEPS};
})(typeof window!=='undefined'?window:globalThis);
