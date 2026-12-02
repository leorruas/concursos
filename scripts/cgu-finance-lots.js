// Validador segregado para as unidades P3.2.1 (Finanças Públicas) e P3.2.4/P3.2.5 (Contabilidade Pública) da CGU; sem leitura de estado pessoal.
const PROFILES = {
  'financas-publicas': {
    units: {'up3-2-1': {refs: ['P3.2.1'], checklist: /^- \[[ xX]\] 1 Economia do setor público:/}}
  },
  'orcamento-publico': {
    units: {
      'up3-2-2': {refs: ['P3.2.2','P3.2.2.1','P3.2.2.2'], checklist: /^- \[[ xX]\] 2 Orçamento e planejamento:/},
      'up3-2-3': {refs: ['P3.2.3','P3.2.3.1','P3.2.3.2'], checklist: /^- \[[ xX]\] 3 Execução e responsabilidade fiscal:/}
    }
  },
  'contabilidade-publica': {
    units: {
      'up3-2-4': {refs: ['P3.2.4','P3.2.4.1','P3.2.4.2'], checklist: /^- \[[ xX]\] 4 Informação contábil:/},
      'up3-2-5': {refs: ['P3.2.5','P3.2.5.1','P3.2.5.2'], checklist: /^- \[[ xX]\] 5 Custos e execução:/},
      'up3-2-6': {refs: ['P3.2.6','P3.2.6.1','P3.2.6.2','P3.2.6.3'], checklist: /^- \[[ xX]\] 6 Informação societária/},
      'up3-2-7': {refs: ['P3.2.7','P3.2.7.1','P3.2.7.2','P3.2.7.3','P3.2.7.4'], checklist: /^- \[[ xX]\] 7 Governança de estatais/}
    }
  }
};
// Demais matérias do edital CGU 2026 (P1, P2 e P3 fora de finanças). Unidade = subitem numerado do edital;
// o catálogo não tem checklist por unidade, então a validação confere o código do edital e a artigo/seção do percurso.
const blockUnits = (base, n) => Object.fromEntries(Array.from({length: n}, (_, i) => [
  `up${base.slice(1).replace('.', '-')}-${i + 1}`, {refs: [`${base}.${i + 1}`, `${base}.${i + 1}.1`, `${base}.${i + 1}.2`]}]));
Object.assign(PROFILES, {
  'estado-democracia': {itemEdital: 'P1.1', units: blockUnits('P1.1', 9)},
  'sociedade-brasileira': {itemEdital: 'P1.2', units: blockUnits('P1.2', 5)},
  'etica-publica': {itemEdital: 'P1.3', units: blockUnits('P1.3', 5)},
  'administracao-publica': {itemEdital: 'P1.4', units: blockUnits('P1.4', 5)},
  'governanca-riscos-integridade': {itemEdital: 'P2.1', units: blockUnits('P2.1', 5)},
  'transparencia-ouvidoria': {itemEdital: 'P2.2', units: blockUnits('P2.2', 5)},
  'direito-administrativo': {itemEdital: 'P2.3', units: blockUnits('P2.3', 5)},
  'evidencias-dados-ia': {itemEdital: 'P2.4', units: blockUnits('P2.4', 5)},
  'politicas-publicas': {itemEdital: 'P3.3', units: blockUnits('P3.3', 7)},
  'contratacoes-transferencias': {itemEdital: 'P3.4', units: blockUnits('P3.4', 5)},
  'integridade-responsabilizacao': {itemEdital: 'P3.5', units: blockUnits('P3.5', 7)},
  // Auditoria é cobrada em P2.5 (fundamentos) e P3.1 (específicos); o examPart acompanha o código do edital.
  'auditoria-governamental': {itemEdital: 'P2.5', units: Object.fromEntries(Array.from({length: 14}, (_, i) => [
    `u${String(i + 1).padStart(2, '0')}`, {refs: [1,2,3,4,5,6].map(n => `P3.1.${n}`).concat([1,2,3,4,5].map(n => `P2.5.${n}`))}]))}
});
for (const spec of Object.values(PROFILES)) spec.itemEdital ??= 'P3.2';
export function validateCguFinanceLot(lot, {catalog, articlePaths, articleContents, existingIds, reservedIds, editalText}) {
  const fail = (id, reason) => { throw new Error(`Lote CGU de Finanças/Contabilidade (${id}): ${reason}`); };
  if (!Array.isArray(lot) || !lot.length) fail('arquivo', 'lote vazio ou inválido');
  const subjectId = lot[0]?.subjectId;
  const profile = PROFILES[subjectId];
  if (!profile || lot.some(q => q?.subjectId !== subjectId)) fail('programa', 'matéria incompatível ou lote com mais de uma matéria');
  const subject = catalog?.contests?.find(c => c.concursoId === 'cgu-2026')?.subjects?.find(s => s.subjectId === subjectId);
  if (subject?.itemEdital !== profile.itemEdital || !Array.isArray(subject.articleIds)) fail('programa', 'matéria ou referência de edital ausente');
  // Mapeamento do item 15.2.4, Cargo 1, registrado no checklist da CGU.
  // Não utilizar o mapa de referências da Câmara para validar estas unidades.
  const lines = String(editalText || '').split(/\r?\n/);
  const heading = lines.findIndex(l => /^### 2\. Finanças públicas, orçamento e contabilidade pública\s*$/.test(l));
  const section = heading < 0 ? [] : lines.slice(heading + 1, lines.findIndex((l,i)=>i>heading && /^### /.test(l)) < 0 ? lines.length : lines.findIndex((l,i)=>i>heading && /^### /.test(l)));
  for (const [unit, spec] of Object.entries(profile.units)) {
    if (spec.checklist && lot.some(q => q.unitId === unit) && !section.some(l => spec.checklist.test(l))) fail('programa', `unidade ${unit} não localizada no checklist CGU`);
  }
  const allowedArticles = new Set(subject.articleIds);
  const seen = new Set(existingIds);
  const required = ['id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','articleId','section','conceptId','mechanism','questionType','cognitiveOperation','estimatedDifficulty','format','origin','statement','correctAnswer','explanation','reviewStatus'];
  const hasHeading = (id, title) => {
    const path = articlePaths.get(id);
    const content = path && articleContents.get(path);
    return typeof content === 'string' && content.split(/\r?\n/).some(line => /^#{1,6} /.test(line) && line.replace(/^#{1,6} /,'').trim() === title);
  };
  const cases = new Map();
  const projected = lot.map(q => {
    const id = q?.id || 'sem ID';
    if (!q || !required.every(k => typeof q[k] === 'string' && q[k].trim())) fail(id,'campos obrigatórios ausentes');
    if (seen.has(id) || reservedIds.has(id)) fail(id,'ID duplicado ou reservado');
    const unitSpec = profile.units[q.unitId];
    if (q.concursoId !== 'cgu-2026' || q.subjectName !== subject.rotulo || !unitSpec ||
        q.unitName !== subject.rotulo || q.examPart !== q.editalRef.slice(0, 2) || !unitSpec.refs.includes(q.editalRef)) fail(id,'concurso, matéria ou unidade incompatível com o edital CGU');
    if (q.format !== 'CE' || q.origin !== 'inedita' || q.questionType !== 'autoral' || !['C','E'].includes(q.correctAnswer) ||
        !['facil','media','dificil'].includes(q.estimatedDifficulty) || !['A','D','I','Q','R'].includes(q.cognitiveOperation)) fail(id,'formato, origem, operação ou gabarito inválido');
    if (q.reviewStatus !== 'revisada-ia') fail(id,'item não liberado para treino (reviewStatus)');
    if (q.explanation.trim().length < 180) fail(id,'explicação insuficiente para o contrato do lote');
    if (!allowedArticles.has(q.articleId) || !hasHeading(q.articleId,q.section)) fail(id,'artigo ou seção fora do percurso');
    if (!Array.isArray(q.theoryRefs) || !q.theoryRefs.includes('article:'+q.articleId+'#'+q.section) ||
        new Set(q.theoryRefs).size !== q.theoryRefs.length || !q.theoryRefs.every(ref => {
          if (typeof ref !== 'string') return false;
          const match = /^article:([^#]+)#(.+)$/.exec(ref);
          return !!match && allowedArticles.has(match[1]) && hasHeading(match[1],match[2]);
        })) fail(id,'referência teórica inválida');
    // Casos compartilhados (opcional). caseId agrupa itens do mesmo caso; com caseText, o caso é escrito uma vez e o
    // statement traz só a afirmação. Lotes anteriores usam caseId com o caso dentro do statement (sem caseText).
    const hasCaseId = q.caseId !== undefined, hasCaseText = q.caseText !== undefined;
    if (hasCaseText && !hasCaseId) fail(id,'caseText exige caseId');
    if (hasCaseId && (typeof q.caseId !== 'string' || !/^[a-z0-9][a-z0-9-]{2,60}$/.test(q.caseId))) fail(id,'caseId inválido (kebab-case)');
    if (q.caseOrder !== undefined && (!hasCaseId || !Number.isInteger(q.caseOrder))) fail(id,'caseOrder exige caseId e deve ser inteiro');
    if (hasCaseText) {
      if (typeof q.caseText !== 'string' || q.caseText.trim().length < 80) fail(id,'caseText com ao menos 80 caracteres');
      const known = cases.get(q.caseId);
      if (known && (known.text !== q.caseText || known.subjectId !== q.subjectId)) fail(id,'itens do mesmo caso devem ter o mesmo caseText e a mesma matéria');
      cases.set(q.caseId, known || {text: q.caseText, subjectId: q.subjectId, count: 0});
      cases.get(q.caseId).count++;
    } else if (hasCaseId && cases.has(q.caseId)) fail(id,'caso com caseText não pode misturar itens sem caseText');
    seen.add(id);
    // Projeção explícita: não expor pareceres, dados pessoais, justificativas internas
    // nem declarar calibração competitiva a partir de status editorial.
    const fields = [...required,'theoryRefs',...(q.caseId !== undefined ? ['caseId',...(q.caseText !== undefined ? ['caseText'] : []),...(q.caseOrder !== undefined ? ['caseOrder'] : [])] : [])];
    return Object.fromEntries(fields.map(k => [k,q[k]]));
  });
  for (const [caseId, info] of cases) if (info.count < 2) fail(caseId,'caso compartilhado com um único item; use o enunciado completo ou acrescente itens');
  return projected;
}
