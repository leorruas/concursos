import { validateCguFinanceLot } from './cgu-finance-lots.js';

function runTests(validate) {
  const check = (condition, label) => { if (!condition) throw new Error('Falha: '+label); };
  const ctx = {
    catalog:{contests:[{concursoId:'cgu-2026',subjects:[{subjectId:'financas-publicas',rotulo:'Finanças Públicas',itemEdital:'P3.2',articleIds:['art-a','art-b']}]}]},
    articlePaths:new Map([['art-a','a.md'],['art-b','b.md'],['art-c','c.md']]),
    articleContents:new Map([['a.md','# A\n## Regra'],['b.md','# B\n## Exceção'],['c.md','# C\n## Regra']]),
    existingIds:new Set(['existente']),reservedIds:new Set(['reservado']),
    editalText:'### 2. Finanças públicas, orçamento e contabilidade pública\n- [ ] 1 Economia do setor público: funções do Estado.\n### 3. Outro assunto'
  };
  const q={id:'novo',concursoId:'cgu-2026',subjectId:'financas-publicas',subjectName:'Finanças Públicas',unitId:'up3-2-1',unitName:'Finanças Públicas',examPart:'P3',editalRef:'P3.2.1',articleId:'art-a',section:'Regra',conceptId:'regra',mechanism:'distincao',questionType:'autoral',cognitiveOperation:'D',estimatedDifficulty:'facil',format:'CE',origin:'inedita',statement:'Uma afirmação direta pode exigir distinção conceitual.',correctAnswer:'C',explanation:'Uma distinção teórica deve indicar a regra, a situação de aplicação e o efeito que permite julgar o enunciado. O contraste com a categoria próxima mostra por que uma mudança de hipótese levaria a outro julgamento.',reviewStatus:'revisada-ia',theoryRefs:['article:art-a#Regra','article:art-b#Exceção'],reviewEvidence:'interno',calibration:{type:'pendente'}};
  let n=0;
  const test=(name,fn)=>{fn();n++;};
  const rejects=(name,lot,context=ctx)=>test(name,()=>{let failed=false;try{validate(lot,context);}catch(e){failed=true;}check(failed,name);});
  test('aceita item direto e preserva metadados públicos',()=>{const [x]=validate([q],ctx);check(x.id===q.id&&x.reviewStatus===q.reviewStatus&&x.theoryRefs.length===2&&x.statement===q.statement,'projeção');check(!('reviewEvidence'in x)&&!('calibration'in x),'sem metadados internos');});
  rejects('rascunho',[{...q,reviewStatus:'rascunho'}]);
  rejects('concurso misturado',[q,{...q,id:'outro',concursoId:'camara-2026'}]);
  rejects('matéria errada',[{...q,subjectId:'orcamento-publico'}]);
  rejects('unidade errada',[{...q,unitId:'up3-2-2'}]);
  rejects('referência errada',[{...q,editalRef:'P3.2.2'}]);
  rejects('parte errada',[{...q,examPart:'P2'}]);
  rejects('programa ausente',[q],{...ctx,editalText:''});
  rejects('artigo fora do percurso',[{...q,articleId:'art-c',theoryRefs:['article:art-c#Regra']}]);
  rejects('seção inexistente',[{...q,section:'Ausente',theoryRefs:['article:art-a#Ausente']}]);
  rejects('segunda referência inválida',[{...q,theoryRefs:['article:art-a#Regra','article:art-b#Ausente']}]);
  rejects('referência principal ausente',[{...q,theoryRefs:['article:art-b#Exceção']}]);
  rejects('referência duplicada',[{...q,theoryRefs:['article:art-a#Regra','article:art-a#Regra']}]);
  rejects('ID existente',[{...q,id:'existente'}]);
  rejects('ID reservado',[{...q,id:'reservado'}]);
  rejects('ID repetido no lote',[q,q]);
  rejects('gabarito inválido',[{...q,correctAnswer:'A'}]);
  rejects('origem oficial',[{...q,origin:'real'}]);
  rejects('operação ausente',[{...q,cognitiveOperation:''}]);
  rejects('explicação curta',[{...q,explanation:'Curta.'}]);
  rejects('lote vazio',[]);
  // Contabilidade Pública (P3.2.4 e P3.2.5): perfil próprio, sem relaxar o de Finanças Públicas.
  const cctx = {...ctx,
    catalog:{contests:[{concursoId:'cgu-2026',subjects:[
      {subjectId:'financas-publicas',rotulo:'Finanças Públicas',itemEdital:'P3.2',articleIds:['art-a','art-b']},
      {subjectId:'contabilidade-publica',rotulo:'Contabilidade Pública',itemEdital:'P3.2',articleIds:['art-a','art-b']}]}]},
    editalText:'### 2. Finanças públicas, orçamento e contabilidade pública\n- [ ] 1 Economia do setor público: funções do Estado.\n- [ ] 4 Informação contábil: balanços.\n- [ ] 5 Custos e execução: custos.\n- [ ] 6 Informação societária de estatais: balanço.\n- [ ] 7 Governança de estatais: conselhos.\n### 3. Outro assunto'};
  const cq = {...q,subjectId:'contabilidade-publica',subjectName:'Contabilidade Pública',unitId:'up3-2-4',unitName:'Contabilidade Pública',editalRef:'P3.2.4'};
  test('aceita item de Contabilidade em P3.2.4 e P3.2.5',()=>{validate([cq],cctx);validate([{...cq,unitId:'up3-2-5',editalRef:'P3.2.5'}],cctx);});
  test('aceita item de Contabilidade em P3.2.6 e P3.2.7',()=>{validate([{...cq,unitId:'up3-2-6',editalRef:'P3.2.6'}],cctx);validate([{...cq,unitId:'up3-2-7',editalRef:'P3.2.7'}],cctx);});
  rejects('unidade 6 com referência da 4',[{...cq,unitId:'up3-2-6'}],cctx);
  rejects('contabilidade com unidade de finanças',[{...cq,unitId:'up3-2-1',editalRef:'P3.2.1'}],cctx);
  rejects('contabilidade com referência de outra unidade',[{...cq,editalRef:'P3.2.5'}],cctx);
  rejects('lote com duas matérias',[cq,{...q,id:'misto'}],cctx);
  rejects('contabilidade sem checklist do edital',[cq],{...cctx,editalText:'### 2. Finanças públicas, orçamento e contabilidade pública\n- [ ] 1 Economia do setor público: x.\n### 3. Outro'});
  rejects('nome de matéria incompatível',[{...cq,subjectName:'Finanças Públicas'}],cctx);
  // Casos compartilhados: caseId/caseText opcionais, sempre em par e com ao menos dois itens por caso.
  const texto='Uma entidade pública reconhece um tributo e realiza uma despesa no mesmo exercício, sem outros eventos relevantes para o caso.';
  const k1={...q,id:'caso-1',caseId:'caso-teste',caseText:texto,caseOrder:1}, k2={...q,id:'caso-2',caseId:'caso-teste',caseText:texto,caseOrder:2};
  test('aceita caso compartilhado e preserva os campos do caso',()=>{const [a,b]=validate([k1,k2],ctx);check(a.caseId==='caso-teste'&&a.caseText===texto&&b.caseOrder===2,'projeção do caso');});
  test('item sem caso não ganha campos de caso',()=>{const [a]=validate([q],ctx);check(!('caseId' in a)&&!('caseText' in a),'sem caso');});
  test('aceita caseId sem caseText (lotes anteriores, caso dentro do statement)',()=>{const [a]=validate([{...q,id:'leg',caseId:'caso-antigo'}],ctx);check(a.caseId==='caso-antigo'&&!('caseText' in a),'legado');});
  rejects('caseText misturado com item sem caseText',[k1,{...k2,caseText:undefined}]);
  rejects('caseText sem caseId',[{...k1,caseId:undefined},k2]);
  rejects('caso com um único item',[k1]);
  rejects('caseText divergente no mesmo caso',[k1,{...k2,caseText:texto+' Variação.'}]);
  rejects('caseText curto demais',[{...k1,caseText:'Curto.'},{...k2,caseText:'Curto.'}]);
  rejects('caseId fora do padrão',[{...k1,caseId:'Caso Inválido'},{...k2,caseId:'Caso Inválido'}]);
  rejects('caseOrder não inteiro',[{...k1,caseOrder:'1'},k2]);
  // Orçamento Público (P3.2.2 e P3.2.3).
  const octx = {...ctx,
    catalog:{contests:[{concursoId:'cgu-2026',subjects:[{subjectId:'orcamento-publico',rotulo:'Orçamento Público',itemEdital:'P3.2',articleIds:['art-a','art-b']}]}]},
    editalText:'### 2. Finanças públicas, orçamento e contabilidade pública\n- [ ] 2 Orçamento e planejamento: PPA, LDO e LOA.\n- [ ] 3 Execução e responsabilidade fiscal: empenho.\n### 3. Outro'};
  const oq = {...q,subjectId:'orcamento-publico',subjectName:'Orçamento Público',unitId:'up3-2-2',unitName:'Orçamento Público',editalRef:'P3.2.2'};
  test('aceita item de Orçamento em P3.2.2 e P3.2.3',()=>{validate([oq],octx);validate([{...oq,unitId:'up3-2-3',editalRef:'P3.2.3'}],octx);});
  rejects('orçamento com unidade de contabilidade',[{...oq,unitId:'up3-2-4',editalRef:'P3.2.4'}],octx);
  rejects('orçamento com referência de outra unidade',[{...oq,editalRef:'P3.2.3'}],octx);
  rejects('orçamento sem checklist do edital',[oq],{...octx,editalText:'### 2. Finanças públicas, orçamento e contabilidade pública\n- [ ] 1 Economia do setor público: x.\n### 3. Outro'});
  // Demais matérias do edital (P1, P2 e P3 fora de finanças) e auditoria em P2.5 e P3.1.
  const gctx = {...ctx,
    catalog:{contests:[{concursoId:'cgu-2026',subjects:[
      {subjectId:'estado-democracia',rotulo:'Estado e democracia',itemEdital:'P1.1',articleIds:['art-a','art-b']},
      {subjectId:'auditoria-governamental',rotulo:'Auditoria Governamental',itemEdital:'P2.5',articleIds:['art-a','art-b']}]}]}};
  const eq = {...q,subjectId:'estado-democracia',subjectName:'Estado e democracia',unitId:'up1-1-3',unitName:'Estado e democracia',examPart:'P1',editalRef:'P1.1.3'};
  test('aceita item de P1 sem checklist de finanças',()=>{validate([eq],gctx);});
  rejects('P1 com parte de P3',[{...eq,examPart:'P3'}],gctx);
  rejects('P1 com referência de outra matéria',[{...eq,editalRef:'P1.2.3'}],gctx);
  rejects('P1 com unidade inexistente',[{...eq,unitId:'up1-1-10',editalRef:'P1.1.10'}],gctx);
  const au = {...q,subjectId:'auditoria-governamental',subjectName:'Auditoria Governamental',unitId:'u07',unitName:'Auditoria Governamental',examPart:'P3',editalRef:'P3.1.3'};
  test('aceita auditoria em P3.1 e em P2.5',()=>{validate([au],gctx);validate([{...au,examPart:'P2',editalRef:'P2.5.3'}],gctx);});
  rejects('auditoria com parte incompatível com o código',[{...au,examPart:'P2'}],gctx);
  test('não modifica a fonte nem o conjunto de IDs',()=>{const before=JSON.stringify(q);validate([q],ctx);check(JSON.stringify(q)===before&&ctx.existingIds.size===1,'imutabilidade');});
  return n;
}
console.log('CGU Finanças e Contabilidade Públicas: '+runTests(validateCguFinanceLot)+' casos aprovados.');
