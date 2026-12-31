/* Contrato público do quiz: dados sintéticos, nunca respostas de estudante. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const files=['web/15-questoes-ui.js','web/13-results-ui.js'];
const getFunction=(src,name,next)=>{
 const a=src.indexOf('function '+name+'('),b=src.indexOf('function '+next+'(',a);
 assert.ok(a>=0&&b>a,'função de prioridade ausente: '+name);
 return vm.runInNewContext('('+src.slice(a,b).trim()+')',{Map,Number});
};
const now=Date.now();
const qs=new Map([
 ['c-1',{id:'c-1',concursoId:'camara-2026',articleId:'art-politicos',section:'Inelegibilidades'}],
 ['c-2',{id:'c-2',concursoId:'camara-2026',articleId:'art-regimento',section:'Reclamação em comissão'}],
 ['c-3',{id:'c-3',concursoId:'camara-2026',articleId:'art-regimento',section:'Arquivamento'}],
 ['c-4',{id:'c-4',concursoId:'camara-2026',articleId:'art-direitos',section:'Legalidade'}],
 ['c-5',{id:'c-5',concursoId:'cgu-2026',articleId:'art-other',section:'Outro'}]
]);
const attempt=(id,questionId,result,confidence,concursoId='camara-2026',timestamp=now)=>({
 id,questionId,result,confidence,concursoId,answeredAt:timestamp
});
const attempts=[
 attempt('a1','c-1','incorrect','secure'),
 attempt('a2','c-2','incorrect','insecure'),
 attempt('a3','c-3','correct','insecure'),
 attempt('a4','c-4','correct','insecure'),
 attempt('a5','c-5','incorrect','secure','cgu-2026'),
 attempt('a6','c-4','incorrect','secure','camara-2026',now-40*86400000)
];
for(const file of files){
 const src=fs.readFileSync(path.join(root,file),'utf8');
 execFileSync(process.execPath,['--check',path.join(root,file)]);
 const rank=getFunction(src,'quizPriorityGroups','quizPriorityReason');
 const result=rank(attempts,qs,'camara-2026',now-30*86400000);
 assert.equal(result.length,3,file);
 assert.equal(result[0].articleId,'art-politicos','erro seguro primeiro no empate de pesos');
 assert.equal(result[0].secureErrors,1);
 assert.equal(result[1].articleId,'art-regimento','erro + acerto inseguro no mesmo artigo');
 assert.equal(result[1].section,'Reclamação em comissão','link ao trecho que causou erro');
 assert.equal(result[2].articleId,'art-direitos');
 assert.equal(result[2].errors,0);
 assert.equal(rank([attempt('ok','c-1','correct','secure')],qs,'camara-2026',0).length,0);
 assert.equal(rank(attempts,qs,'dataprev-2026',0).length,0,'concurso isolado');
}
// Acertos que dependeram de consulta ou correção prévia continuam na fila de reteste.
for(const file of files){
 const src=fs.readFileSync(path.join(root,file),'utf8');
 const rank=getFunction(src,'quizPriorityGroups','quizPriorityReason');
 const consulted={...attempt('help','c-1','correct','secure'),consulted:true,feedbackBefore:false};
 const correction={...attempt('correction','c-2','correct','secure'),consulted:false,feedbackBefore:true};
 const both={...attempt('both','c-4','correct','insecure'),consulted:true,feedbackBefore:true};
 const assisted=rank([consulted,correction,both],qs,'camara-2026',0);
 assert.equal(assisted.length,3,file+' deve reconhecer acertos com apoio');
 assert.equal(assisted.find(x=>x.articleId==='art-direitos').assistedCorrect,1,'duas marcas no mesmo item não contam duas vezes');
 assert.equal(rank([{...consulted,consulted:false,feedbackBefore:false}],qs,'camara-2026',0).length,0,'acerto independente seguro não vira prioridade');
}
const resultsSource=fs.readFileSync(path.join(root,'web/13-results-ui.js'),'utf8');
const resultsHtml=fs.readFileSync(path.join(root,'resultados.html'),'utf8');
assert.ok(!resultsHtml.includes('id="results-nav-login"')&&resultsHtml.includes('id="results-login"'),
 'Meus Resultados mantém somente o botão principal de login abaixo da barra superior');
assert.ok(resultsHtml.includes('Entrar / renovar sessão GitHub')&&
 resultsSource.includes("$('results-login').textContent='Entrar ou renovar sessão GitHub';"),
 'o botão principal identifica claramente a opção de iniciar ou renovar sessão');
assert.ok(!resultsSource.includes('updateStudyLoginNav'),
 'não há atualização de um segundo botão na barra superior');
const learning=getFunction(resultsSource,'quizLearningSignals','renderQuizLearning');
const signalRows=[
 {...attempt('ind','c-1','correct','secure'),consulted:false,feedbackBefore:false},
 {...attempt('con','c-1','correct','secure'),consulted:true,feedbackBefore:false},
 {...attempt('cor','c-2','correct','secure'),consulted:false,feedbackBefore:true},
 {...attempt('both','c-2','correct','secure'),consulted:true,feedbackBefore:true},
 attempt('legacy','c-1','correct','secure'),
 {...attempt('err','c-1','incorrect','secure'),consulted:false,feedbackBefore:false}
];
const signal=learning(signalRows,'camara-2026','',now).all;
assert.equal(signal.total,6);
assert.equal(signal.independent,1);
assert.equal(signal.independentSecure,1);
assert.equal(signal.consultedCorrect,2);
assert.equal(signal.seenCorrectionCorrect,2);
assert.equal(signal.supportedCorrect,3);
assert.equal(signal.missingMetadata,1);
assert.equal(learning(signalRows,'camara-2026','direito-constitucional',now).all.total,0,'filtro de matéria respeitado');
assert.ok(fs.readFileSync(path.join(root,'resultados.html'),'utf8').includes('id="results-quiz-learning"'),'relatório presente');
const quizHtml=fs.readFileSync(path.join(root,'questoes.html'),'utf8');
const quizSource=fs.readFileSync(path.join(root,'web/15-questoes-ui.js'),'utf8');
const diagnosticPlan=getFunction(quizSource,'cguDiagnosticPlan','cguDiagnosticScore');
const diagnosticScore=getFunction(quizSource,'cguDiagnosticScore','offerCguDiagnostic');
const diagnosticSubjects={
 P1:['estado-democracia','sociedade-brasileira','etica-publica','administracao-publica'],
 P2:['governanca-riscos-integridade','transparencia-ouvidoria','direito-administrativo','evidencias-dados-ia','auditoria-governamental'],
 P3:['auditoria-governamental','financas-publicas','orcamento-publico','contabilidade-publica','politicas-publicas','contratacoes-transferencias','integridade-responsabilizacao']
};
const diagnosticQuestions=[];
for(const [part,subjects] of Object.entries(diagnosticSubjects)){
 const perSubject=part==='P1'?12:part==='P2'?12:15;
 for(const subjectId of subjects)for(let i=0;i<perSubject;i++)diagnosticQuestions.push({
  id:'diag-'+part+'-'+subjectId+'-'+i,subjectId,examPart:part
 });
}
const diagnosticSeen=new Set([diagnosticQuestions[0].id]);
const diagnostic=diagnosticPlan(diagnosticQuestions,diagnosticSeen,items=>items);
assert.deepEqual(Array.from(diagnostic.missing),[],'pool suficiente produz plano completo');
assert.equal(diagnostic.ids.length,170,'diagnóstico geral contém 170 itens');
assert.equal(new Set(diagnostic.ids).size,170,'diagnóstico não repete questões');
assert.ok(!diagnostic.ids.includes(diagnosticQuestions[0].id),'questão já exposta fica de fora');
assert.deepEqual(['P1','P2','P3'].map(part=>diagnostic.ids.filter(id=>diagnostic.partById[id]===part).length),[40,40,90],
 'distribuição respeita os blocos do edital');
// Roteiro reservado: 40/40/90 itens marcados entram como estão; um item visto quebra o roteiro e volta ao sorteio.
const reservedCount={P1:0,P2:0,P3:0},reservedLimit={P1:40,P2:40,P3:90};
const reservedPool=diagnosticQuestions.map(q=>({...q,practiceStatus:reservedCount[q.examPart]++<reservedLimit[q.examPart]?'reservada-simulado-cgu':undefined}));
const reservedPlan=diagnosticPlan(reservedPool,new Set(),items=>items);
assert.equal(reservedPlan.ids.length,170,'roteiro reservado completo é o simulado');
assert.ok(reservedPlan.ids.every(id=>reservedPool.find(q=>q.id===id).practiceStatus==='reservada-simulado-cgu'),'só itens reservados');
const brokenPlan=diagnosticPlan(reservedPool,new Set([reservedPlan.ids[0]]),items=>items);
assert.equal(brokenPlan.ids.length,170,'item reservado já visto: sorteio completa o simulado');
assert.ok(!brokenPlan.ids.includes(reservedPlan.ids[0]),'item visto fica de fora');
const diagnosticAnswers=[];
for(const [part,correctCount,wrongCount] of [['P1',30,10],['P2',35,5],['P3',70,20]]){
 const ids=diagnostic.ids.filter(id=>diagnostic.partById[id]===part);
 ids.forEach((questionId,index)=>diagnosticAnswers.push({questionId,result:index<correctCount?'correct':index<correctCount+wrongCount?'incorrect':'blank'}));
}
const diagnosticResult=diagnosticScore(diagnostic.ids,diagnostic.partById,diagnosticAnswers);
assert.equal(diagnosticResult.net,150,'questões P3 valem dois pontos líquidos');
assert.equal(diagnosticResult.complete,true,'respostas, inclusive brancos, fecham o caderno');
assert.equal(diagnosticResult.meetsMinima,true,'mínimos por bloco e total são verificados');
assert.equal(diagnosticScore(diagnostic.ids,diagnostic.partById,diagnosticAnswers.slice(0,-1)).complete,false,
 'bateria sem um registro não é completa');
// Simulado fixo da Câmara (Divulgação Institucional): 90 itens P1 + 90 P2, P1 antes de P2; mínimos 18, 27 e 54.
const divulgacaoPlan=getFunction(quizSource,'camaraDivulgacaoPlan','camaraDivulgacaoScore');
const divulgacaoScore=getFunction(quizSource,'camaraDivulgacaoScore','offerCamaraDivulgacao');
const divulgacaoPool=[];
for(const [part,prefix] of [['P2','cam26-simp2-'],['P1','cam26-simp1-']])for(let i=1;i<=90;i++)divulgacaoPool.push({id:prefix+String(i).padStart(3,'0'),examPart:part});
divulgacaoPool.push({id:'cam26-outro-001',examPart:'P1'});
const divulgacaoFull=divulgacaoPlan(divulgacaoPool);
assert.equal(divulgacaoFull.ids.length,180,'simulado Câmara tem 180 itens');
assert.equal(divulgacaoFull.ids[0],'cam26-simp1-001','P1 vem antes de P2');
assert.equal(divulgacaoFull.partById['cam26-simp2-090'],'P2','parte registrada por item');
assert.equal(divulgacaoPlan(divulgacaoPool.slice(1)),null,'simulado incompleto não é oferecido');
const divulgacaoAnswers=divulgacaoFull.ids.map((questionId,index)=>({questionId,result:index<60?'correct':index<70?'incorrect':index<90?'blank':index<150?'correct':'incorrect'}));
const alreadySeen=vm.runInNewContext('('+quizSource.slice(quizSource.indexOf('function camaraDivulgacaoAlreadySeen('),quizSource.indexOf('async function updateSuggestions(')).trim()+')');
const finishedFixed={concursoId:'camara-2026',mode:'simulado',finishedAt:'2026-12-14T12:00:00Z',answers:divulgacaoAnswers};
assert(alreadySeen(divulgacaoFull.ids,[finishedFixed],new Set()),'simulado concluído localmente deixa a vitrine');
assert(!alreadySeen(divulgacaoFull.ids,[{...finishedFixed,answers:divulgacaoAnswers.slice(0,-1)}],new Set()),'parcial não conta como conclusão');
assert(!alreadySeen(divulgacaoFull.ids,[{...finishedFixed,concursoId:'cgu-2026'}],new Set()),'sem misturar concursos');
assert(alreadySeen(divulgacaoFull.ids,[],new Set(divulgacaoFull.ids)),'caderno inteiramente já visto em outro navegador não é anunciado como inédito');
assert(!alreadySeen(divulgacaoFull.ids,[],new Set(divulgacaoFull.ids.slice(0,-1))),'histórico remoto parcial não oculta prova inteira');
assert(!quizHtml.includes('id="choice-lab"')&&!quizHtml.includes('web/15c-choice-practice.js'),'piloto por PDF não é montado na tela principal');
// Provas A–E: entrada própria para a página logada, sem montar o piloto nem misturar com o Certo/Errado.
{
 const entry=quizHtml.match(/<p id="qs-choice-entry"[^>]*>[\s\S]*?<\/p>/)?.[0]||'';
 assert(entry.includes(' hidden')&&entry.includes('href="/provas-multipla.html"'),'entrada A–E existe e começa oculta');
 assert(/Certo\/Errado/.test(entry),'entrada A–E diz que a pontuação é separada');
 const authBody=quizSource.slice(quizSource.indexOf('async function auth('),quizSource.indexOf('async function loadAuthenticatedCatalog('));
 assert(authBody.indexOf("toggle('qs-choice-entry',true)")>authBody.indexOf('if(!loggedIn)'),'entrada A–E só aparece depois do login confirmado');
 assert(authBody.indexOf('if(!privateOrigin)')<authBody.indexOf("toggle('qs-choice-entry',true)"),'entrada A–E nunca aparece na cópia pública');
}
// C/E oficial: a lista logada chega sem gabarito (versão 2) e a correção é pedida ao servidor depois da resposta.
{
 const start=quizSource.indexOf('const serverGraded=new Map();'),end=quizSource.indexOf('async function gradeOnServer(');
 assert(start>=0&&end>start,'auxiliares de correção no servidor presentes');
 const ctx={Map};
 vm.runInNewContext(quizSource.slice(start,end).replace(/^const /gm,'var '),ctx);
 const official={id:'oficial-sintetica',format:'CE',officialSource:{}};
 assert.equal(ctx.needsServerGrade(official),true,'item sem gabarito local pede correção ao servidor');
 assert.equal(ctx.needsServerGrade({id:'autoral',format:'CE',correctAnswer:'E'}),false,'item público mantém a correção local');
 assert.equal(ctx.keyOf(official),undefined,'sem gabarito antes da resposta');
 ctx.serverGraded.set('oficial-sintetica',{correctAnswer:'C',explanation:'Comentário sintético.'});
 assert.equal(ctx.keyOf(official),'C');assert.equal(ctx.explanationOf(official),'Comentário sintético.');
 assert.equal(ctx.keyOf({id:'autoral',correctAnswer:'E'}),'E');
 const answerBody=quizSource.slice(quizSource.indexOf('async function answer('),quizSource.indexOf('function canReviewQuizAnswer('));
 assert(answerBody.indexOf('await gradeOnServer(q,blank?null:v)')>answerBody.indexOf(`querySelector('input[name="qs-answer"]:checked')`),'correção só depois da alternativa marcada');
 assert(answerBody.indexOf('await gradeOnServer(')<answerBody.indexOf('session.answers.push(a)'),'resposta só é registrada depois da correção');
 assert(/correctAnswer:key,result:blank\?'blank':v===key/.test(answerBody),'registro usa o gabarito devolvido pelo servidor');
 assert(quizSource.includes("if(![1,2].includes(catalog.version)"),'aceita a lista oficial sem gabarito (versão 2)');
 assert(quizSource.includes("fetch('/v1/study/camara-official',{method:'POST'"),'correção pela rota autenticada');
}
const divulgacaoResult=divulgacaoScore(divulgacaoFull.ids,divulgacaoFull.partById,divulgacaoAnswers);
assert.equal(divulgacaoResult.totals.P1.net,50,'P1: +1 por acerto e -1 por erro');
assert.equal(divulgacaoResult.totals.P2.net,30,'P2: saldo calculado à parte');
assert.equal(divulgacaoResult.meetsMinima,true,'mínimos da Câmara verificados');
assert.equal(divulgacaoScore(divulgacaoFull.ids,divulgacaoFull.partById,divulgacaoAnswers.slice(0,-1)).complete,false,'simulado Câmara incompleto');
assert.ok(!quizHtml.includes('Arquivo da Dataprev')&&!quizHtml.includes('qs-archive'),'arquivo Dataprev removido da interface de questões');
assert.ok(quizHtml.indexOf('id="qs-login"')<quizHtml.indexOf('<footer class="qs-footer">')&&quizHtml.includes('class="study-topbar__links"'),'login fica no topo, fora dos paineis que somem durante a bateria');
assert.ok(quizHtml.includes('Entrar / renovar sessão GitHub')&&quizSource.includes("privateOrigin?'Entrar ou renovar sessão GitHub'"),'rótulo estático e dinâmico permite iniciar ou renovar a sessão');
assert.ok(quizHtml.includes('id="qs-sync-retry"'),'há controle visível para repetir uma sincronização pendente');
assert.ok(quizSource.includes('function showSyncLogin(')&&quizSource.includes('Entrar novamente para sincronizar'),'sessão expirada oferece novo login');
assert.ok(quizSource.includes("answer.mode!=='avaliacao'"),'retentativas não enviam itens de avaliação antes do encerramento');
assert.ok(quizSource.includes('pending.slice(i,i+50)'),'pendências são enviadas em lotes limitados');
const chapterIds=getFunction(quizSource,'quizChapterIds','updateChapterDisplay');
const editorial=JSON.parse(fs.readFileSync(path.join(root,'data/catalogo-materias-por-concurso.json'),'utf8'));
const admin=chapterIds(editorial,'camara-2026','direito-administrativo');
assert.equal(admin.length,27,'capítulos de Administrativo seguem o catálogo, não o nome do arquivo');
assert.equal(admin[9],'art-10a91f6bf9b53f1a','capítulo 10 é Classificações e espécies de atos administrativos');
assert.equal(admin[20],'art-b3edb79bff314c93','arquivo 10 - serviços públicos é capítulo 21');
assert.equal(chapterIds(editorial,'cgu-2026','direito-administrativo').length,7,'ordem própria de cada concurso');
assert.equal(chapterIds(editorial,'camara-2026','matéria-inexistente').length,0,'não inferir capítulos sem catálogo');
assert.ok(quizHtml.includes('id="qs-unidade" hidden'),'dropdown técnico deve permanecer oculto');
assert.ok(quizSource.includes('chapterIds.slice(0,n)'),'recorte deve incluir os primeiros n capítulos');
assert.ok(quizSource.includes("fetch('data/catalogo-materias-por-concurso.json'"),'catálogo editorial deve ser carregado');
// A montagem mantém dois blocos de decisão e um único ponto de ação.
for(const id of ['qs-content-title','qs-practice-title','qs-builder-footer','qs-chapter-picker']){
 const selector=id==='qs-builder-footer'||id==='qs-chapter-picker'?'class="'+id+'"':'id="'+id+'"';
 assert.ok(quizHtml.includes(selector),'agrupamento da montagem ausente: '+id);
}
assert.ok(quizHtml.indexOf('id="qs-content-title"') < quizHtml.indexOf('id="qs-practice-title"'));
assert.ok(quizHtml.indexOf('id="qs-practice-title"') < quizHtml.indexOf('id="qs-start"'));
for(const id of ['qs-concurso','qs-materia','qs-capitulo','qs-count','qs-difficulty-filter','qs-start'])
 assert.equal(quizHtml.split('id="'+id+'"').length-1,1,'controle duplicado: '+id);
assert.ok(quizHtml.includes('name="qs-scope" value="single"'),'modo de uma matéria preservado');
for(const mode of ['aprendizagem','reteste','avaliacao'])
 assert.ok(quizHtml.includes('name="qs-mode" value="'+mode+'"'),'modalidade '+mode+' preservada');
assert.ok(!quizHtml.includes('name="qs-mode" value="simulado"'),'modo legado não deve ser oferecido como quarta modalidade');
assert.ok(quizSource.includes('!reservedQuestionIds.has(q.id)'),'questões reservadas não entram no pool de aprendizagem');
assert.ok(quizSource.includes('data.questions=data.questions.filter(q=>!reservedQuestionIds.has(q.id))'),'gabaritos reservados são removidos do catálogo carregado pela interface');
const assessmentReserve=JSON.parse(fs.readFileSync(path.join(root,'data/avaliacao-reservada-camara-2026.json'),'utf8'));
assert.equal(assessmentReserve.reservedQuestionIds.length,183,'100 itens C/PL e 83 itens de decoro ficam reservados na interface pública');
assert.equal(new Set(assessmentReserve.reservedQuestionIds).size,183,'IDs reservados são únicos');
for(const id of ['qs-priorities','qs-unidade','qs-capitulo','qs-capitulo-value','qs-capitulo-description','qs-result-percent','qs-results-link'])
 assert.ok(quizHtml.includes('id="'+id+'"'),'campo ausente: '+id);
for(const id of ['results-quiz-priorities','results-legacy','results-quiz-stats'])
 assert.ok(resultsHtml.includes('id="'+id+'"'),'campo ausente: '+id);
const additional=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara-administrativo-extra.json'),'utf8'));
const adminCatalog=JSON.parse(fs.readFileSync(path.join(root,'data/catalogo-materias-por-concurso.json'),'utf8'))
 .contests.find(x=>x.concursoId==='camara-2026').subjects.find(x=>x.subjectId==='direito-administrativo').articleIds;
assert.equal(additional.length,64,'lote adicional tem 64 questões');
const canonical=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara.json'),'utf8'));
const normalizeStatement=t=>String(t||'').normalize('NFKC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim();
const originalStatements=new Set([...canonical.pilotoDidatico,...canonical.expansao].map(q=>normalizeStatement(q.statement)));
assert.equal(new Set(additional.map(q=>normalizeStatement(q.statement))).size,additional.length,'enunciados adicionais não se repetem');
for(const q of additional)assert.ok(!originalStatements.has(normalizeStatement(q.statement)),'questão adicional duplica o banco original: '+q.id);

assert.equal(new Set(additional.map(q=>q.id)).size,64,'IDs adicionais únicos');
for(const articleId of adminCatalog){
 const items=additional.filter(q=>q.articleId===articleId);
 assert.ok(items.length>=2,'cobertura mínima do capítulo '+articleId);
 assert.ok(items.every(q=>q.examPart==='P1'&&q.unitId==='direito-administrativo'&&['C','E'].includes(q.correctAnswer)));
}
assert.equal(additional.filter(q=>adminCatalog.slice(0,10).includes(q.articleId)).length,30,'trinta itens nos dez primeiros capítulos');
const variants=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara-administrativo-variantes.json'),'utf8'));
assert.equal(variants.length,54,'novo lote de reteste com 54 questões');
const prior=new Set([...canonical.pilotoDidatico,...canonical.expansao,...additional].map(q=>normalizeStatement(q.statement)));
const uniqueVariants=new Set(variants.map(q=>normalizeStatement(q.statement)));
assert.equal(uniqueVariants.size,variants.length,'variantes não podem ter enunciados idênticos entre si');
for(const q of variants){
 assert.ok(!prior.has(normalizeStatement(q.statement)),'variante de reteste duplica enunciado existente: '+q.id);
 assert.ok(adminCatalog.includes(q.articleId),'variante associada a capítulo ausente do edital: '+q.id);
 assert.equal(q.unitId,'direito-administrativo','variante deve permanecer na matéria');
 assert.ok(q.mechanism&&q.conceptId,'variante precisa registrar conceito e mecanismo');
}
for(const articleId of adminCatalog)assert.equal(variants.filter(q=>q.articleId===articleId).length,2,'duas variantes por capítulo: '+articleId);
assert.equal(variants.filter(q=>adminCatalog.slice(0,10).includes(q.articleId)).length,20,'vinte variantes nos primeiros dez capítulos');
assert.equal(new Set([...additional,...variants].map(q=>q.id)).size,118,'IDs dos lotes não podem colidir');
const applications=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara-administrativo-aplicacao.json'),'utf8'));
assert.equal(applications.length,64,'terceiro lote contém 64 aplicações');
const combinedStatements=new Set([...canonical.pilotoDidatico,...canonical.expansao,...additional,...variants].map(q=>normalizeStatement(q.statement)));
assert.equal(new Set(applications.map(q=>normalizeStatement(q.statement))).size,applications.length,'sem aplicações idênticas');
for(const q of applications){
 assert.ok(!combinedStatements.has(normalizeStatement(q.statement)),'enunciado já existente: '+q.id);
 assert.ok(adminCatalog.includes(q.articleId),'aplicação sem capítulo editorial: '+q.id);
 assert.ok(q.conceptId&&q.mechanism,'aplicação precisa registrar conceito e variação: '+q.id);
}
for(const [index,id] of adminCatalog.entries())
 assert.equal(applications.filter(q=>q.articleId===id).length,index<10?3:2,'cobertura aplicada do capítulo '+(index+1));
assert.equal(applications.filter(q=>adminCatalog.slice(0,10).includes(q.articleId)).length,30);
assert.equal(new Set([...additional,...variants,...applications].map(q=>q.id)).size,182,'IDs dos três lotes precisam ser únicos');
const casesAdmin=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara-administrativo-casos.json'),'utf8'));
assert.equal(casesAdmin.length,64,'quarto lote deve conter 64 questões de casos');
const previousStatements=new Set([...canonical.pilotoDidatico,...canonical.expansao,...additional,...variants,...applications]
 .map(q=>normalizeStatement(q.statement)));
assert.equal(new Set(casesAdmin.map(q=>normalizeStatement(q.statement))).size,casesAdmin.length,'enunciados novos não devem se repetir');
for(const q of casesAdmin){
 assert.ok(!previousStatements.has(normalizeStatement(q.statement)),'caso novo repete enunciado anterior: '+q.id);
 assert.ok(adminCatalog.includes(q.articleId),'caso sem vínculo a capítulo válido: '+q.id);
 assert.ok(q.conceptId&&q.mechanism,'caso sem conceito ou mecanismo: '+q.id);
 assert.ok(q.explanation.length>=45,'comentário insuficiente: '+q.id);
}
for(const [index,articleId] of adminCatalog.entries())
 assert.equal(casesAdmin.filter(q=>q.articleId===articleId).length,index<10?3:2,'cobertura capítulo '+(index+1));
assert.equal(casesAdmin.filter(q=>adminCatalog.slice(0,10).includes(q.articleId)).length,30);
assert.equal(new Set([...additional,...variants,...applications,...casesAdmin].map(q=>q.id)).size,246,'IDs únicos entre lotes');
const hardAdmin=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara-administrativo-dificeis.json'),'utf8'));
assert.ok(hardAdmin.length>=47,'o banco difícil deve preservar ao menos as 47 questões originais');
const priorHardStatements=new Set([...canonical.pilotoDidatico,...canonical.expansao,...additional,...variants,...applications,...casesAdmin]
 .map(q=>normalizeStatement(q.statement)));
assert.equal(new Set(hardAdmin.map(q=>normalizeStatement(q.statement))).size,hardAdmin.length,'enunciados difíceis distintos');
for(const q of hardAdmin){
 assert.ok(!priorHardStatements.has(normalizeStatement(q.statement)),'enunciado difícil idêntico ao anterior: '+q.id);
 assert.ok(adminCatalog.includes(q.articleId),'questão difícil sem artigo do catálogo: '+q.id);
 assert.ok(['muito-facil','facil','media','dificil','muito-dificil'].includes(q.estimatedDifficulty),'dificuldade válida: '+q.id);
 assert.ok(q.explanation.length>=100,'justificativa de questão difícil deve explicar regra e ressalva: '+q.id);
}
const stillHardAdmin=hardAdmin.filter(q=>q.estimatedDifficulty==='dificil');
for(const [i,id] of adminCatalog.entries())assert.ok(stillHardAdmin.filter(q=>q.articleId===id).length>=(i<10?3:1),'cobertura difícil capítulo '+(i+1));
assert.ok(stillHardAdmin.filter(q=>adminCatalog.slice(0,10).includes(q.articleId)).length>=30,'ao menos trinta difíceis nos primeiros dez capítulos');
assert.ok(Math.abs(stillHardAdmin.filter(q=>q.correctAnswer==='C').length-stillHardAdmin.filter(q=>q.correctAnswer==='E').length)<=3,'gabarito difícil equilibrado');

assert.equal(new Set([...additional,...variants,...applications,...casesAdmin,...hardAdmin].map(q=>q.id)).size,246+hardAdmin.length,'identificadores únicos nos lotes');
const hardDecoro=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara-decoro-dificeis.json'),'utf8'));
assert.ok(hardDecoro.length>=30,'banco de decoro deve preservar as 30 questões iniciais');
assert.ok(Math.abs(hardDecoro.filter(q=>q.correctAnswer==='C').length-hardDecoro.filter(q=>q.correctAnswer==='E').length)<=1,'gabarito de decoro equilibrado');

assert.equal(new Set(hardDecoro.map(q=>normalizeStatement(q.statement))).size,hardDecoro.length);
assert.equal(new Set([...canonical.expansao,...hardDecoro].map(q=>q.id)).size,canonical.expansao.length+hardDecoro.length,'IDs de decoro devem ser únicos no banco editorial revisado');
const out=path.join(root,'_site/data/questoes-publicas.json');
assert.ok(fs.existsSync(out),'exige build do site antes do teste');
const data=JSON.parse(fs.readFileSync(out,'utf8'));
assert.ok(data.questions.length>0,'sem questões publicadas');
const officialReferences=JSON.parse(fs.readFileSync(path.join(root,'data/questoes-camara-referencias-oficiais.json'),'utf8'));
const linkedOfficials=data.questions.filter(q=>q.officialSource);
assert.equal(linkedOfficials.length,officialReferences.itens.length);
for(const item of officialReferences.itens){
 const q=linkedOfficials.find(q=>q.id===`cam-oficial-${item.caderno}-${item.numero}`);
 const source=officialReferences.cadernos[item.caderno];
 assert.equal(q.origin,'real');
 assert.equal(q.format,'reference','só o item com enunciado é selecionável');
 assert.equal(q.correctAnswer,item.gabaritoDefinitivo);
 assert.equal(q.officialSource.gabarito,source.gabarito);
 assert.equal(q.officialSource.url,source.prova+'#page='+item.pagina);
 assert.equal(q.statement,`Julgue o item ${item.numero} do caderno ${source.codigo}: ${q.officialSource.url}`);
}
const camaraPool=data.questions.filter(q=>q.concursoId==='camara-2026');
const camaraIds=new Set(camaraPool.map(q=>q.id));
const sourceQuestionIds=new Set([...canonical.pilotoDidatico,...canonical.expansao].map(q=>q.id));
const publishedHardDecoro=camaraPool.filter(q=>hardDecoro.some(item=>item.id===q.id));
assert.equal(publishedHardDecoro.length,hardDecoro.length,'todo o lote suplementar de Decoro deve ser publicado');
assert.ok(publishedHardDecoro.every(q=>q.officialEditalCode==='7'),'lote suplementar de Decoro vinculado ao código 7 do edital');
assert.ok(assessmentReserve.reservedQuestionIds.every(id=>!camaraIds.has(id)), "itens reservados não são distribuídos no catálogo público");
assert.ok(assessmentReserve.reservedQuestionIds.every(id=>!sourceQuestionIds.has(id)), "itens reservados não permanecem na fonte pública");
const syncAttempt=vm.runInNewContext('('+quizSource.slice(
 quizSource.indexOf('function quizSyncAttempt('),
 quizSource.indexOf('async function sync(a)')
).trim()+')');
const legacyAttempt={id:'resposta-teste',mechanism:'caso-sanção',result:'correct'};
const normalized=syncAttempt(legacyAttempt);
assert.equal(normalized.mechanism,'caso-sancao');
assert.equal(normalized.id,legacyAttempt.id);
assert.equal(normalized.result,legacyAttempt.result);
assert.equal(legacyAttempt.mechanism,'caso-sanção');
assert.equal(syncAttempt({mechanism:null}).mechanism,null);
assert.ok(camaraPool.filter(q=>q.format==='CE').every(q=>!q.mechanism||
 /^[A-Za-z0-9][A-Za-z0-9_-]{0,179}$/.test(q.mechanism)));

assert.ok(!quizSource.includes('Praticar com cadernos'),'não oferecer bateria com leitura externa');
const mockElement=(tag,text='')=>({
 tag,text,children:[],
 get textContent(){return this.text;},
 set textContent(value){this.text=value;this.children=[];},
 append(...items){this.children.push(...items);},
 replaceChildren(...items){this.textContent='';this.children=items;}
});
const startRender=quizSource.indexOf('function questionStatement(');
const endRender=quizSource.indexOf('function render(){',startRender);
const makeRenderer=loggedIn=>vm.runInNewContext(quizSource.slice(startRender,endRender)+'\nquestionStatement',{
 URL,loggedIn,elem:mockElement,document:{createTextNode:text=>text}
});
const statementRenderer=makeRenderer(true);
const card=mockElement('p');
statementRenderer(card,linkedOfficials.find(q=>q.format==='reference'));
assert.equal(card.children[0].href,linkedOfficials[0].officialSource.url);
assert.equal(card.children[0].target,'_blank');
assert.ok(!card.children.some(child=>child.href===linkedOfficials[0].officialSource.gabarito));
const directOfficial={...linkedOfficials[0],format:'CE',statement:'Enunciado oficial de teste.'};
statementRenderer(card,directOfficial);
assert.equal(card.textContent,directOfficial.statement);
assert.equal(card.children.length,0,'item oficial direto não exige abrir o PDF');
const pdfOfficial={...directOfficial,officialSource:{...directOfficial.officialSource,presentation:'source-pdf'}};
statementRenderer(card,pdfOfficial);
assert.equal(card.children[0].href,pdfOfficial.officialSource.url,'o item C/E com localizador abre o caderno quando logado');
assert.ok(!card.children.some(child=>child.href===pdfOfficial.officialSource.gabarito),'gabarito não aparece antes da resposta');
makeRenderer(false)(card,pdfOfficial);
assert.equal(card.children.length,0,'o localizador do piloto não aparece sem sessão');
statementRenderer(card,{...pdfOfficial,officialSource:{...pdfOfficial.officialSource,url:'http://example.test/prova.pdf'}});
assert.equal(card.children.length,0,'não exibe localizador que não seja HTTPS');
statementRenderer(card,{...pdfOfficial,officialSource:{...pdfOfficial.officialSource,url:'https://example.test/prova.pdf#page=1'}});
assert.equal(card.children.length,0,'não exibe localizador fora dos sites da banca');
const contextualOfficial={...pdfOfficial,statement:'Texto que não pode ser mostrado sem autorização.',officialSource:{...pdfOfficial.officialSource,textoBasePagina:2,textoBaseUrl:pdfOfficial.officialSource.url.split('#')[0]+'#page=2'}};
statementRenderer(card,contextualOfficial);
assert.equal(card.children[0].href,pdfOfficial.officialSource.url);
assert.equal(card.children[card.children.length-1].href,contextualOfficial.officialSource.textoBaseUrl,'link do texto-base da mesma prova');
assert.ok(!card.textContent.includes('Texto que não pode'), 'não exibe transcrição de source-pdf');
makeRenderer(false)(card,contextualOfficial);
assert.equal(card.children.length,0,'não expõe links privados a visitantes');
assert.ok(!card.textContent.includes('Texto que não pode'));
statementRenderer(card,{...contextualOfficial,officialSource:{...contextualOfficial.officialSource,textoBaseUrl:'https://cdn.cebraspe.org.br/outro.pdf#page=2'}});
assert.equal(card.children.length,2,'não associa texto-base de caderno distinto');
statementRenderer(card,{...contextualOfficial,officialSource:{...contextualOfficial.officialSource,textoBaseUrl:contextualOfficial.officialSource.textoBaseUrl.replace('#page=2','#page=3')}});
assert.equal(card.children.length,2,'não aceita fragmento divergente');
const licensed={...contextualOfficial,statement:'Enunciado autorizado de teste.',officialSource:{...contextualOfficial.officialSource,presentation:'inline-licensed'}};
statementRenderer(card,licensed);
assert.equal(card.textContent,licensed.statement,'enunciado autorizado permanece visível e não é substituído por link');
assert.equal(card.children[1].href,licensed.officialSource.url);
assert.equal(card.children[3].href,licensed.officialSource.textoBaseUrl);
assert.ok(!card.children.some(child=>child.href===licensed.officialSource.gabarito));
statementRenderer(card,camaraPool.find(q=>q.origin==='inedita'));
assert.ok(card.textContent.trim());
assert.notEqual(card.textContent,linkedOfficials[0].statement);
assert.equal(card.children.length,0,'limpa o link ao mostrar o item autoral');
const caseFunctions=quizSource.slice(quizSource.indexOf('function caseKey('),quizSource.indexOf('function renderSuggestions('));
const groupFunction=quizSource.slice(quizSource.indexOf('function includeSharedCase('),quizSource.indexOf('function keepCasesTogether('));
const {sharedCasePracticeIds,includeSharedCase}=vm.runInNewContext(caseFunctions+groupFunction+';({sharedCasePracticeIds,includeSharedCase})');
const groupedPool=[
 {id:'a',subjectId:'s1'},{id:'b',subjectId:'s2'},{id:'c',subjectId:'s1'},
 {id:'case-1',subjectId:'s1',caseId:'k'},{id:'case-2',subjectId:'s1',caseId:'k'}
];
assert.deepEqual(Array.from(includeSharedCase(['a','b','c'],groupedPool,new Set())),['case-1','b','case-2']);
assert.deepEqual(Array.from(includeSharedCase(['a','b'],groupedPool,new Set())),['a','b']);
assert.deepEqual(Array.from(includeSharedCase(['a','b','c'],groupedPool,new Set(['case-1']))),['a','b','c']);
assert.ok(!/Praticar caso compartilhado|Praticar oficiais e autorais|Praticar questões oficiais/.test(quizSource));
for(const caseId of ['autotutela-vantagem-mensal','fiscalizacao-limpeza-dedicacao-exclusiva','orcamento-ponte-financiamento-e-execucao','orcamento-camara-auditorio-e-veto','orca-ampl-votacao-comissao']){
 const items=camaraPool.filter(q=>q.calibration?.caseId===caseId);
 const otherSeenIds=camaraPool.filter(q=>q.calibration?.caseId!==caseId).map(q=>q.id);
 assert.equal(items.length,3);
 assert.equal(new Set(items.map(q=>q.statement.split('\n\n')[0])).size,1);
 assert.equal(new Set(items.map(q=>q.mechanism)).size,3);
 assert.deepEqual(Array.from(sharedCasePracticeIds(camaraPool,new Set(otherSeenIds))),
  items.map(q=>q.id));
 assert.equal(sharedCasePracticeIds(camaraPool,new Set([...otherSeenIds,items[0].id])).length,0);
}
const weekStartInStudyZone=getFunction(quizSource,'weekStartInStudyZone','cumulativeWeeklySelection');
assert.equal(weekStartInStudyZone('2026-11-28'),'2026-11-23','semana começa na segunda-feira do fuso de estudo');
const cumulativeStart=quizSource.indexOf('function cumulativeWeeklySelection(');
const cumulativeEnd=quizSource.indexOf('async function startAssessment(',cumulativeStart);
const cumulativeWeeklySelection=vm.runInNewContext('('+quizSource.slice(cumulativeStart,cumulativeEnd).trim()+')',{
 Map,Set,Array,Boolean,Number,
 QuestionVariety:require('../web/15a-question-variety.js'),
 data:{questions:Array.from({length:80},(_,index)=>({
  id:'weekly-q-'+index,concursoId:'camara-2026',format:'CE',
  subjectId:index%4<2?'s1':'s2',unitId:['u1','u2','u3','u4'][index%4],conceptId:'concept-'+(index%4)
 }))},
 seenByContest:new Map([['camara-2026',new Set(['weekly-q-0'])]]),
 reservedQuestionIds:new Set(),loggedIn:true,shuffle:items=>items.slice(),storeRead:()=>[],
 answeredQuestionIds:()=>new Set(['weekly-q-1']),
 weekStartInStudyZone:()=> '2026-11-23'
});
const weeklySelection=cumulativeWeeklySelection({asOf:'2026-11-28',completedWeeklySimulationWeeks:[],coverage:{units:[
 {subjectId:'s1',unitId:'u1',studyStatus:'evaluated'},
 {subjectId:'s1',unitId:'u2',studyStatus:'studied-unassessed'},
 {subjectId:'s2',unitId:'u3',studyStatus:'evaluated'},
 {subjectId:'s2',unitId:'u4',studyStatus:'studied-unassessed'},
 {subjectId:'s2',unitId:'unseen',studyStatus:'confirmed-not-studied'}
 ]}},'camara-2026');
assert.equal(weeklySelection.ids.length,20);
assert.equal(weeklySelection.subjectCount,2);
assert.equal(weeklySelection.unitCount,4);
assert.ok(!weeklySelection.ids.includes('weekly-q-0')&&!weeklySelection.ids.includes('weekly-q-1'));
assert.equal(cumulativeWeeklySelection({asOf:'2026-11-28',completedWeeklySimulationWeeks:['2026-11-23'],coverage:{units:[]}},'camara-2026'),null,
 'não oferece outra bateria depois de concluir a semana');
assert.equal(cumulativeWeeklySelection({asOf:'2026-11-28',coverage:{units:[{subjectId:'s1',unitId:'u1',studyStatus:'unknown'}]}},'camara-2026'),null,
 'unidade sem evidência de estudo fica fora da seleção');
for (const [contestId, caseId] of [
 ['camara-2026','orcamento-camara-auditorio-e-veto'],
 ['cgu-2026','orcamento-cgu-oficina-e-fechamento'],
]) {
 const pool=data.questions.filter(q=>q.concursoId===contestId);
 const items=pool.filter(q=>q.calibration?.caseId===caseId);
 const seen=new Set(pool.filter(q=>q.calibration?.caseId!==caseId).map(q=>q.id));
 assert.equal(items.length,3);
 assert.deepEqual(Array.from(sharedCasePracticeIds(pool,seen)),items.map(q=>q.id));
 assert.equal(new Set(items.map(q=>q.statement.split('\n\n')[0])).size,1);
 for (const item of items) {
  statementRenderer(card,item);
  assert.equal(card.textContent,item.statement);
  assert.equal(card.textContent.split('\n\n').length,3);
 }
}
const publishedById=new Map(data.questions.map(q=>[q.id,q]));
for(const q of [...additional,...variants,...applications,...casesAdmin,...hardAdmin]){
 const published=publishedById.get(q.id);
 assert.ok(published,'questão suplementar ausente no banco público: '+q.id);
 for(const key of ['estimatedDifficulty','questionType','cognitiveOperation']){
  assert.equal(published[key],q[key],key+' divergente no banco público: '+q.id);
 }
}
for(const q of hardDecoro)assert.ok(data.questions.some(item=>item.id===q.id),'questão de decoro ausente no banco público: '+q.id);
assert.equal(new Set(data.questions.map(q=>q.id)).size,data.questions.length);
assert.ok(data.questions.every(q=>q.unitName&&typeof q.section==='string'&&!('reviewEvidence' in q)),'catálogo público precisa expor só vínculo didático, sem dados internos');
console.log('OK: prioridade por artigo, contexto do concurso, referência precisa, interface e dados públicos.');
