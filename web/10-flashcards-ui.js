(async function () {
    'use strict';
    const F=window.Flashcards, $=id=>document.getElementById('fc-'+id);
    let cards=[], catalog, state=F.empty(), revealed=false, storageOK=true, corrupt=false, activeChapterTrackKey='', recallDeck=null, localRecallDeck=null, recallSource='local', recallRequest=null;
    const RECALL_KEY='concursos-flashcards-recall-v1';
    // Sincronização somente quando existir serviço autenticado de mesma origem.
    const P=window.FlashcardsPrioritySync;
    const priorityEndpoint=P.endpointFromMeta(document,location);
    let prioritySync=priorityEndpoint?'checking':'local',priorityRequest=null;
    const progressEndpoint=window.FlashcardsProgressSync?.endpoint?.(priorityEndpoint)||null;
    let progressSync=progressEndpoint?'checking':'local',progressRequest=null,progressDirty=false;
    const recallEndpoint=priorityEndpoint?new URL('/v1/study/recall-deck?concurso=camara-2026',priorityEndpoint).href:null;
    const status=text=>{$('status').textContent=text;};
    const show=(id,visible)=>{$(id).hidden=!visible;};
    function save(next) {
        try { localStorage.setItem(F.KEY,JSON.stringify(next)); storageOK=true; }
        catch { storageOK=false; status('Não foi possível salvar neste navegador. A rodada continua em memória; exporte seu progresso antes de sair.'); }
        state=next;
    }
    function chapterTrack(exam=$('exam').value,subject=$('subject').value) {return catalog?.chapterTracks?.find(t=>t.examId===exam&&t.subjectId===subject)||null;}
    function subjectLabel(exam,subject) {return chapterTrack(exam,subject)?.subjectLabel||catalog.subjects.find(s=>s.id===subject)?.title||subject;}
    function selectedChapterIds(track=chapterTrack(),through=Number($('chapter-through')?.value)) {return track?[...new Set(track.chapters.filter(c=>c.sequence<=through).flatMap(c=>[c.articleId,...(c.legacyArticleIds||[])]))]:null;}
    function updateChapterFilter(restore=false) {
        const track=chapterTrack(), root=$('chapter-filter');show('chapter-filter',!!track);
        if(!track){root.dataset.track='';return;}
        const slider=$('chapter-through'),key=track.examId+'/'+track.subjectId,max=track.chapters.length;
        slider.max=String(max);$('chapter-last-label').textContent='Capítulo '+max;
        if(activeChapterTrackKey!==key){slider.value=String(max);activeChapterTrackKey=key;}
        if(restore&&state.session?.chapterThrough)slider.value=String(Math.min(max,state.session.chapterThrough));
        const through=Math.max(1,Math.min(max,Number(slider.value)||max));slider.value=String(through);
        $('chapter-through-value').textContent=String(through);
        const articleIds=new Set(selectedChapterIds(track,through));
        const count=cards.filter(c=>c.examIds.includes(track.examId)&&c.subjectIds.includes(track.subjectId)&&articleIds.has(c.note?.articleId)).length;
        $('chapter-summary').textContent=`Inclui os capítulos 1 a ${through}, inclusive · ${count} cartões neste recorte.`;
    }
    function scope() {
        const o={exam:$('exam').value,subject:$('subject').value,mode:$('mode').value,direction:$('direction').value},track=chapterTrack();
        if(track){o.chapterThrough=Number($('chapter-through').value);o.articleIds=selectedChapterIds(track,o.chapterThrough);}
        return o;
    }
    function filtered() {const o=scope(),allowed=o.articleIds&&new Set(o.articleIds);return cards.filter(c=>c.examIds.includes(o.exam)&&(!o.subject||c.subjectIds.includes(o.subject))&&(!allowed||allowed.has(c.note?.articleId)));}
    function options(select,items) {select.replaceChildren(...items.map(([value,label])=>{const o=document.createElement('option');o.value=value;o.textContent=label;return o;}));}
    function subjects() {
        const exam=$('exam').value;
        const contestLabels=catalog.contestSubjectLabels?.[exam]||null;
        options($('subject'),[['','Todas as matérias'],...catalog.subjects.filter(s=>(!contestLabels||Object.hasOwn(contestLabels,s.id))&&cards.some(c=>c.examIds.includes(exam)&&c.subjectIds.includes(s.id))).map(s=>[s.id,subjectLabel(exam,s.id)])]);
        const sessionMatches=state.session?.exam===exam&&catalog.subjects.some(x=>x.id===state.session.subject);
        if(sessionMatches)$('subject').value=state.session.subject;
        updateChapterFilter(!!sessionMatches);dashboard();
    }
    function loadRecallDeck(examFromURL) {
        try {localRecallDeck=F.validateRecallDeck(JSON.parse(localStorage.getItem(RECALL_KEY)||'null'),cards);recallDeck=localRecallDeck;} catch {}
        const params=new URLSearchParams(location.hash.slice(1));
        if(!params.has('revisao'))return;
        const requested=F.validateRecallDeck({exam:examFromURL||'camara-2026',cardIds:params.get('revisao').split(',')},cards);
        if(!requested){status('A seleção de revisão não está disponível. O conjunto anterior foi preservado.');return;}
        localRecallDeck=requested;recallDeck=requested;
        try {localStorage.setItem(RECALL_KEY,JSON.stringify(localRecallDeck));} catch {}
        // Não manter IDs personalizados no endereço depois da importação.
        try {history.replaceState(null,'',location.pathname+location.search);} catch {}
    }
    async function syncRecallDeck(){
        if(!recallEndpoint||!catalog||corrupt)return;
        if(recallRequest)return recallRequest;
        recallRequest=(async()=>{
            try{
                const response=await fetch(recallEndpoint,{method:'GET',mode:'same-origin',credentials:'same-origin',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer',headers:{Accept:'application/json'}});
                if(response.status===401||response.status===403){recallDeck=localRecallDeck;recallSource='local';}
                else if(response.ok){
                    const data=await response.json();
                    if(data?.version!==1||data.exam!=='camara-2026'||!Array.isArray(data.cardIds))return;
                    if(!data.cardIds.length){recallDeck=localRecallDeck;recallSource='local';}
                    else{
                        const validated=F.validateRecallDeck(data,cards);
                        if(!validated)return; // catálogo ainda não atualizado: preserve a seleção anterior.
                        recallDeck=validated;recallSource='account';
                    }
                }
            }catch{} // não apagar seleção ou histórico se o serviço falhar.
            dashboard();
        })();
        try{await recallRequest;}finally{recallRequest=null;}
    }
    function dashboard() {
        const stats=F.stats(filtered(),state);
        show('recall-panel',!!recallDeck);
        if(recallDeck) {
            const due=recallDeck.cardIds.filter(id=>{const c=cards.find(x=>x.id===id);const r=state.reviews[F.reviewKey(id,c.caseOnly?'contrast':'forward')];return !r||r.due<=Date.now();}).length;
            $('recall-detail').textContent=recallDeck.cardIds.length+' cartões selecionados · '+due+' disponíveis agora. '+(recallSource==='account'?'Seleção sincronizada com sua conta.':'Uma pergunta de cada vez, no seu ritmo.');
            $('recall-start').textContent=state.session?.mode==='recall'?'Retomar revisão':'Revisar agora';
        }
        const profile=state.priorities;
        const visibleIds=new Set(filtered().map(c=>c.id));
        const priorities=profile?.entries.filter(p=>p.examId===$('exam').value&&(!$('subject').value||p.subjectId===$('subject').value)&&visibleIds.has(p.cardId))||[];
        const count=new Set(priorities.map(p=>p.cardId)).size;
        const summary=profile ? `${count} cartões ligados aos erros deste recorte · dados de ${profile.cut}.${profile.unmappedCount ? ` ${profile.unmappedCount} lacuna(s) aguardam novos cartões no conjunto.` : ''}` : '';
        const detail=prioritySync==='connected'?' Atualizado pelo perfil privado autenticado.'
            : prioritySync==='unauthorized'?' Entre com GitHub para atualizar o perfil privado.'
            : prioritySync==='offline'?' Serviço privado indisponível. Usando os dados deste navegador.'
            : ' Cópia local. Sincronização remota ainda não configurada.';
        $('errors-status').textContent=(summary||'Histórico das questões privado.')+detail;
        show('priority-login',!!priorityEndpoint&&(prioritySync==='unauthorized'||progressSync==='unauthorized'));
        $('stats').replaceChildren(...[['known','Conhecidos'],['learning','Em aprendizagem'],['unknown','Ainda não sei'],['due','Precisam de revisão'],['unseen','Ainda não estudados']].map(([key,label])=>{
            const box=document.createElement('div'), n=document.createElement('strong'), t=document.createElement('span');n.textContent=stats[key];t.textContent=label;box.append(n,t);return box;
        }));
        $('stats').setAttribute('aria-label',`${stats.unknown} conceitos com resposta Não sei; revisões pendentes podem incluir conceitos conhecidos ou em aprendizagem.`);
        show('resume',!!state.session && state.session.exam!=='dataprev-2026');
    }
    // Sem backend: nenhuma requisição privada. Falhas mantêm o histórico local.
    async function syncPriorities() {
        if(!catalog||corrupt||!priorityEndpoint){if(catalog)dashboard();return !!state.priorities;}
        if(priorityRequest)return priorityRequest;
        priorityRequest=(async()=>{
            const result=await P.load(priorityEndpoint,state,cards,F,window.fetch.bind(window));
            prioritySync=result.status;
            if(result.updated)save(result.state);
            dashboard();return !!state.priorities;
        })();
        try{return await priorityRequest;}finally{priorityRequest=null;}
    }
    // Sincronização privada sem bloquear o estudo. Cada gravação local é preservada
    // se o servidor estiver indisponível; grades ocorridos durante a requisição
    // disparam uma nova conciliação, sem substituir a sessão aberta.
    async function syncProgress(){
        if(!progressEndpoint||corrupt||!catalog)return;
        if(progressRequest){progressDirty=true;return progressRequest;}
        progressRequest=(async()=>{
            do{
                progressDirty=false;
                const snapshot={...state.reviews};
                const result=await window.FlashcardsProgressSync.sync(progressEndpoint,snapshot,cards,window.fetch.bind(window));
                progressSync=result.status;
                if(result.status==='connected'){
                    const merged=window.FlashcardsProgressSync.merge(state.reviews,result.reviews);
                    if(JSON.stringify(merged)!==JSON.stringify(state.reviews))save({...state,reviews:merged});
                    dashboard();
                    if(storageOK)status('Progresso sincronizado com sua conta');
                }else if(storageOK){
                    status(result.status==='unauthorized'
                        ? 'Progresso local preservado · sessão GitHub expirada (401)'
                        : result.status==='forbidden'
                        ? 'Progresso local preservado · gravação recusada pelo servidor (403)'
                        : result.httpStatus
                        ? `Progresso local preservado · erro ${result.httpStatus} ao sincronizar (${result.phase||'requisição'})`
                        : 'Progresso salvo neste dispositivo · sincronização remota indisponível');
                    dashboard();
                }
            }while(progressDirty);
        })();
        try{return await progressRequest;}finally{progressRequest=null;}
    }
    function home() {document.querySelector('.fc-main').classList.remove('is-studying');show('dashboard',true);show('round',false);show('summary',false);dashboard();}
    function render() {
        const s=state.session;
        document.querySelector('.fc-main').classList.add('is-studying');
        if(storageOK)status(progressEndpoint&&progressSync==='connected'&&!progressDirty&&!progressRequest?'Progresso local e sincronizado com sua conta':'Progresso salvo neste dispositivo');
        if(!s || s.position>=s.queue.length) {
            show('dashboard',false);show('round',false);show('summary',true);
            if(s) {
                const due=F.nextReview(cards,state,s);
                const when=due ? ' Próxima revisão agendada: '+new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'}).format(new Date(due))+'.' : '';
                $('summary-heading').textContent=s.mode==='new'?'Não há novos cartões disponíveis.':s.mode==='errors'?'Sem prioridades elegíveis neste recorte.':'Sua fila está em dia.';
                $('summary-text').textContent=s.graded+' apresentações avaliadas nesta sessão.'+when+' Você pode escolher outro recorte ou encerrar por agora.';
                show('summary-end',true);
            } else {
                const x=state.lastSession;
                $('summary-heading').textContent='Sessão encerrada.';
                $('summary-text').textContent=x ? x.graded+' apresentações avaliadas, '+x.distinct+' conceitos distintos. Sei: '+x.grades.good+'; Quase lembrei: '+x.grades.hard+'; Não sei: '+x.grades.again+'.'+(x.legacyGraded?' Avaliações anteriores migradas sem detalhamento: '+x.legacyGraded+'.':'')+' As revisões continuam agendadas.' : 'As revisões continuam agendadas.';
                show('summary-end',false);
            }
            $('summary').focus();return;
        }
        show('dashboard',false);show('summary',false);show('round',true);
        const q=s.queue[s.position], c=cards.find(c=>c.id===q.id);
        revealed=false;show('answer',false);show('reveal',true);show('instruction',true);
        $('position').textContent=`${s.graded} cartões nesta sessão · ${s.mode==='recall'?'O que estou esquecendo':(subjectLabel(s.exam,s.subject) || catalog.exams.find(e=>e.id===s.exam)?.title || s.exam)}${s.chapterThrough?` · até capítulo ${s.chapterThrough}`:''}`;
        $('kind').textContent=`${c.topic} / ${q.direction==='reverse'?'DEFINIÇÃO → TERMO':q.direction==='contrast'?'CONTRASTE':'TERMO → DEFINIÇÃO'}`;
        const priority=F.studyPriority(c.id,state,{exam:s.exam,subject:s.subject});
        show('priority-hint',!!priority);
        $('priority-hint').textContent=priority ? (priority.priority===400?'Erro conceitual recorrente nas questões':priority.priority===300?'Erro nas questões':priority.priority===200?'Recuperação incerta nas questões':'Revisão posterior à recuperação imediata')+' · lembrar este cartão não encerra a lacuna das questões.' : '';
        $('prompt').textContent=q.direction==='reverse'?c.definition:q.direction==='contrast'?c.contrast.prompt:c.term;
        $('answer-title').textContent=c.term;
        $('definition').textContent=q.direction==='contrast'?c.contrast.answer:c.definition;
        $('extra').textContent=c.explanation||'';
        $('example').textContent=c.example;
        $('confusion').textContent=c.confusion?'Não confunda · '+c.confusion:'';
        $('note').href='index.html'+construirRotaArtigoId(c.note.articleId,c.note.section,s.exam);
        const glossaryId=c.glossaryId||c.glossaryIds?.[0];
        show('glossary',!!glossaryId);
        if(glossaryId)$('glossary').href='index.html'+construirRotaGlossario(glossaryId,s.exam);
        $('source').href=c.source.url;$('source').textContent=c.source.title+' · '+c.source.locator;
        $('prompt').focus();
    }
    function reveal() {if(!$('round').hidden&&!revealed){revealed=true;show('answer',true);show('reveal',false);show('instruction',false);document.querySelector('[data-grade="again"]').focus();}}
    function grade(value) {if(!revealed||$('round').hidden)return;save(F.refill(cards,F.rate(state,value)));progressDirty=!!progressEndpoint;render();void syncProgress();}
    try {
        const response=await fetch('data/flashcards.json',{cache:'no-cache'});
        if(!response.ok)throw Error('Coleção indisponível.');
        catalog=await response.json();cards=catalog.cards.filter(c=>c.status==='validated');
        // Publicação atômica: data/flashcards.json inclui cartões editoriais e derivados.
        // Um arquivo, uma versão. Preservar IDs e histórico do navegador.
        const availableIds=new Set(cards.map(c=>c.id));
        let raw, missingGlossary=false;
        try {
            raw=localStorage.getItem(F.KEY);
            if(raw) {
                const persisted=JSON.parse(raw);
                // Não regravar progresso caso uma versão antiga do catálogo não contenha
                // os cartões derivados já avaliados neste navegador.
                if(F.hasGlossaryReferences(persisted)&&
                    (!catalog.glossary || Object.keys(persisted.reviews||{}).some(key=>{
                        if(!key.startsWith('glossary-glo-'))return false;
                        const id=key.slice(0,key.lastIndexOf(':'));
                        return !availableIds.has(id);
                    }))) {
                    missingGlossary=true;
                    throw Error('Baralho do glossário incompleto.');
                }
                state=F.validateState(persisted,cards);
            }
        }catch{
            status(missingGlossary
                ? 'O catálogo ainda não contém todos os cartões do seu histórico. Seus dados foram preservados; atualize a página.'
                : 'Não foi possível ler o progresso salvo. Nenhum dado foi sobrescrito. Exporte uma cópia antes de iniciar uma nova rodada.');
            storageOK=false;corrupt=true;
        }
        if(priorityEndpoint)$('priority-login').href=P.loginUrl(priorityEndpoint);
        // Preservar cartões, avaliações e sessão antiga no armazenamento. Só retirar a escolha ativa.
        const activeExams=catalog.exams.filter(e=>e.id!=='dataprev-2026');
        options($('exam'),activeExams.map(e=>[e.id,e.title+' · '+e.board]));
        const examFromURL=new URLSearchParams(location.search).get('concurso');
        const sessionExam=activeExams.some(e=>e.id===state.session?.exam)?state.session.exam:null;
        loadRecallDeck(examFromURL);
        if(sessionExam)$('exam').value=sessionExam;
        else if(activeExams.some(e=>e.id===examFromURL))$('exam').value=examFromURL;
        else if(activeExams.some(e=>e.id==='camara-2026'))$('exam').value='camara-2026';
        subjects();home();
        void syncPriorities(true);
        void syncProgress();
        void syncRecallDeck();
        if(storageOK)status(`${cards.length} conceitos · ${catalog.glossary?.generatedCount || 0} do glossário · ${progressEndpoint?'sincronização privada disponível após login':'progresso neste dispositivo'}`);
        $('export').disabled=false;
        $('recall-start').addEventListener('click',async()=>{
            if($('recall-start').disabled)return;
            if(recallSource==='account'&&progressRequest){
                $('recall-start').disabled=true;
                try{await progressRequest;}finally{$('recall-start').disabled=false;}
            }
            if(corrupt){status('O progresso salvo não pôde ser lido. Exporte a cópia antes de iniciar uma nova sessão.');return;}
            if(!recallDeck)return;
            if(state.session?.mode==='recall'){
                const finished=state.session.position>=state.session.queue.length;
                const changed=JSON.stringify(state.session.cardIds)!==JSON.stringify(recallDeck.cardIds);
                if(!finished||!changed){if(finished)save(F.refill(cards,state));render();return;}
                save(F.finish(state)); // mantém avaliações e encerra apenas a rodada concluída.
            }
            if(state.session&&!confirm('Encerrar a sessão anterior e iniciar a revisão? As avaliações e agendamentos serão preservados.'))return;
            const base=state.session?F.finish(state):state;
            save(F.start(cards,base,{...recallDeck,subject:'',mode:'recall',direction:'forward'}));render();
        });
        $('form').addEventListener('submit',async e=>{
            e.preventDefault();
            if(corrupt){status('O progresso salvo não pôde ser lido. Exporte a cópia antes de iniciar uma nova sessão.');return;}
            if(state.session&&!confirm('Encerrar a sessão anterior e iniciar outra? As avaliações e agendamentos serão preservados.'))return;
            const o=scope();
            if(o.mode==='errors') {
                await syncPriorities(true);
                if(!state.priorities){status('O histórico privado ainda não está sincronizado neste navegador. Os outros modos continuam disponíveis.');return;}
            }else void syncPriorities();
            const base=state.session?F.finish(state):state;
            save(F.start(cards,base,o));render();
        });
        document.addEventListener('visibilitychange',()=>{
            if(document.visibilityState==='visible'){void syncPriorities();void syncProgress();void syncRecallDeck();}
        });
        $('exam').addEventListener('change',subjects);
        $('subject').addEventListener('change',()=>{updateChapterFilter();dashboard();});
        $('chapter-through').addEventListener('input',()=>{updateChapterFilter();dashboard();});
        $('resume').addEventListener('click',()=>{
            if (state.session && state.session.position>=state.session.queue.length) {
                save(F.refill(cards,state));
            }
            render();
        });
        $('pause').addEventListener('click',()=>{save(F.finish(state));render();});
        $('summary-end').addEventListener('click',()=>{save(F.finish(state));render();});
        $('reveal').addEventListener('click',reveal);
        document.querySelectorAll('[data-grade]').forEach(b=>b.addEventListener('click',()=>grade(b.dataset.grade)));
        $('another').addEventListener('click',()=>{home();$('mode').focus();});
        document.addEventListener('keydown',e=>{
            if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||$('round').hidden)return;
            if(e.code==='Space'&&!revealed){e.preventDefault();reveal();}
            if(revealed&&['1','2','3'].includes(e.key)){e.preventDefault();grade({1:'again',2:'hard',3:'good'}[e.key]);}
        });
        $('export').addEventListener('click',()=>{
            // Preserve damaged/unknown stored data for recovery instead of silently discarding it.
            let content=JSON.stringify(state,null,2);
            if(corrupt&&raw)content=raw;
            const url=URL.createObjectURL(new Blob([content],{type:'application/json'})), a=document.createElement('a');
            a.href=url;a.download='flashcards-progresso-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        });

    }catch(error){status('Não foi possível abrir os flashcards. Recarregue a página para tentar novamente. '+error.message);}
    try { document.documentElement.dataset.theme=localStorage.getItem('tema-concursos')||'dark'; } catch {}
    $('theme').addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('tema-concursos',t);}catch{}});
})();
