// Validador segregado para a unidade P3.2.1 da CGU; sem leitura de estado pessoal.
export function validateCguFinanceLot(lot, {catalog, articlePaths, articleContents, existingIds, reservedIds, editalText}) {
  const fail = (id, reason) => { throw new Error(`Lote de Finanças Públicas CGU (${id}): ${reason}`); };
  const subject = catalog?.contests?.find(c => c.concursoId === 'cgu-2026')?.subjects?.find(s => s.subjectId === 'financas-publicas');
  if (subject?.itemEdital !== 'P3.2' || !Array.isArray(subject.articleIds)) fail('programa', 'matéria ou referência de edital ausente');
  // P3.2.1: mapeamento do item 15.2.4, Cargo 1, registrado no checklist da CGU.
  // Não utilizar o mapa de referências da Câmara para validar esta unidade.
  const lines = String(editalText || '').split(/\r?\n/);
  const heading = lines.findIndex(l => /^### 2\. Finanças públicas, orçamento e contabilidade pública\s*$/.test(l));
  const section = heading < 0 ? [] : lines.slice(heading + 1, lines.findIndex((l,i)=>i>heading && /^### /.test(l)) < 0 ? lines.length : lines.findIndex((l,i)=>i>heading && /^### /.test(l)));
  if (!section.some(l => /^- \[[ xX]\] 1 Economia do setor público:/.test(l))) fail('programa', 'unidade P3.2.1 não localizada no checklist CGU');
  if (!Array.isArray(lot) || !lot.length) fail('arquivo', 'lote vazio ou inválido');
  const allowedArticles = new Set(subject.articleIds);
  const seen = new Set(existingIds);
  const required = ['id','concursoId','subjectId','subjectName','unitId','unitName','examPart','editalRef','articleId','section','conceptId','mechanism','questionType','cognitiveOperation','estimatedDifficulty','format','origin','statement','correctAnswer','explanation','reviewStatus'];
  const hasHeading = (id, title) => {
    const path = articlePaths.get(id);
    const content = path && articleContents.get(path);
    return typeof content === 'string' && content.split(/\r?\n/).some(line => /^#{1,6} /.test(line) && line.replace(/^#{1,6} /,'').trim() === title);
  };
  return lot.map(q => {
    const id = q?.id || 'sem ID';
    if (!q || !required.every(k => typeof q[k] === 'string' && q[k].trim())) fail(id,'campos obrigatórios ausentes');
    if (seen.has(id) || reservedIds.has(id)) fail(id,'ID duplicado ou reservado');
    if (q.concursoId !== 'cgu-2026' || q.subjectId !== 'financas-publicas' || q.subjectName !== subject.rotulo ||
        q.unitId !== 'up3-2-1' || q.unitName !== subject.rotulo || q.examPart !== 'P3' || q.editalRef !== 'P3.2.1') fail(id,'concurso, matéria ou unidade incompatível com o edital CGU');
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
    seen.add(id);
    // Projeção explícita: não expor pareceres, dados pessoais, justificativas internas
    // nem declarar calibração competitiva a partir de status editorial.
    const fields = [...required,'theoryRefs'];
    return Object.fromEntries(fields.map(k => [k,q[k]]));
  });
}
