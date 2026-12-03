const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../web/15b-daily-plan.js'),'utf8');
const ctx={Map,Set,Date,Number,Math,Intl,Array,String};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
const {retestSchedule,subjectBoard,dailyPlan}=ctx.DailyPlan;
const at=d=>Date.parse(d+'T12:00:00-03:00');
const mk=(id,concept,subject='s1')=>({id,concursoId:'c',subjectId:subject,conceptId:concept});
const questions=new Map(['a1','a2','a3','a4','b1','b2'].map(id=>[id,mk(id,id[0])]));
const t=(id,q,result,d,extra={})=>({id,concursoId:'c',questionId:q,result,confidence:'secure',consulted:false,feedbackBefore:false,answeredAt:at(d),...extra});

// Erro em 10/11: reteste vence em 11/11 (1 dia), depois +3 (13/11), depois +7 (17/11).
let s=retestSchedule([t('1','a1','incorrect','2026-11-10')],questions,'c',at('2026-11-10'));
assert.equal(s.length,1);assert.equal(s[0].due,false);assert.equal(s[0].interval,1);
s=retestSchedule([t('1','a1','incorrect','2026-11-10')],questions,'c',at('2026-11-12'));
assert.equal(s[0].due,true);assert.equal(s[0].overdueDays,1);
// Passo 1 cumprido com questão diferente, segura e sem ajuda.
const pass1=[t('1','a1','incorrect','2026-11-10'),t('2','a2','correct','2026-11-11')];
s=retestSchedule(pass1,questions,'c',at('2026-11-12'));
assert.equal(s[0].step,1);assert.equal(s[0].interval,3);assert.equal(s[0].due,false);
// Mesma questão, resposta assistida ou insegura não cumprem o passo.
for(const bad of [t('2','a1','correct','2026-11-11'),t('2','a2','correct','2026-11-11',{consulted:true}),
  t('2','a2','correct','2026-11-11',{feedbackBefore:true}),t('2','a2','correct','2026-11-11',{confidence:'insecure'})])
 assert.equal(retestSchedule([t('1','a1','incorrect','2026-11-10'),bad],questions,'c',at('2026-11-12'))[0].step,0);
// Acerto antes do vencimento ou no mesmo dia do erro não conta.
assert.equal(retestSchedule([t('1','a1','incorrect','2026-11-10'),t('2','a2','correct','2026-11-10')],questions,'c',at('2026-11-12'))[0].step,0);
// Três passos cumpridos encerram o ciclo; novo erro reinicia.
const full=[...pass1,t('3','a3','correct','2026-11-13'),t('4','a4','correct','2026-11-17')];
assert.equal(retestSchedule(full,questions,'c',at('2026-11-20')).length,0);
const again=[...full,t('5','a2','incorrect','2026-11-18')];
assert.equal(retestSchedule(again,questions,'c',at('2026-11-20'))[0].step,0);
// Tentativas duplicadas (mesmo id) e de outro concurso são ignoradas.
assert.equal(retestSchedule([t('1','a1','incorrect','2026-11-10'),t('1','a1','incorrect','2026-11-10'),
  {...t('9','b1','incorrect','2026-11-10'),concursoId:'x'}],questions,'c',at('2026-11-12')).length,1);

// Plano: reteste usa questão diferente e inédita do mesmo conceito; novas excluem as já respondidas.
const pool=[...questions.values()];
const plan=dailyPlan({attempts:[t('1','a1','incorrect','2026-11-10')],questions,pool,exam:'c',now:at('2026-11-12'),retestTarget:20,newTarget:30});
assert.deepEqual([...plan.retestIds],['a2']);
assert.ok(!plan.newIds.includes('a1')&&!plan.newIds.includes('a2'));
assert.equal(plan.dueTotal,1);
assert.equal(dailyPlan({attempts:[],questions,pool,exam:'c',now:at('2026-11-12'),newTarget:2}).newIds.length,2);
// Conceito sem questão alternativa não gera reteste falso.
const alone=new Map([['z1',mk('z1','z')]]);
assert.deepEqual([...dailyPlan({attempts:[t('1','z1','incorrect','2026-11-10')],questions:alone,pool:[...alone.values()],exam:'c',now:at('2026-11-12')}).retestIds],[]);

// Quadro: nota líquida só com a primeira resposta de cada item; branco vale 0.
const board=subjectBoard([t('1','a1','incorrect','2026-11-10'),t('2','a1','correct','2026-11-11'),
 t('3','a2','correct','2026-11-11'),{...t('4','a3','blank','2026-11-11'),result:'blank'},t('5','a4','incorrect','2026-11-12')],questions,'c');
const row=board.find(r=>r.subjectId==='s1');
assert.equal(row.answered,4);assert.equal(row.correct,1);assert.equal(row.wrong,2);assert.equal(row.net,-1);
assert.equal(row.sample,'amostra-pequena');
const props=[{id:'p1',command:'x'},{id:'p2',command:'y'},{id:'p3',command:'z'},{id:'bad'}];
const d1=ctx.DailyPlan.dailyDiscursive(props,at('2026-12-03')),d2=ctx.DailyPlan.dailyDiscursive(props,at('2026-12-04'));
assert.ok(d1&&d2&&d1.id!==d2.id);
assert.equal(ctx.DailyPlan.dailyDiscursive(props,at('2026-12-03')).id,d1.id);
assert.equal(ctx.DailyPlan.dailyDiscursive([],at('2026-12-03')),null);
console.log('daily-plan: ok');
