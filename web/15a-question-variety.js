/*
 * Seleção de questões com variedade de conceitos.
 *
 * Problema anterior: choose() alternava apenas entre matérias; dentro de cada
 * matéria sorteava ao acaso, de modo que seções grandes (ex.: "Competências do
 * Congresso e das Casas", 48 itens) dominavam as baterias e o mesmo conceito
 * reaparecia com outra redação.
 *
 * Estratégia (três níveis): matéria → seção da teoria → conceito.
 *  1. Rodízio entre matérias.
 *  2. Dentro da matéria, rodízio entre seções: nenhuma seção recebe a 2ª
 *     questão antes que todas as seções disponíveis tenham recebido a 1ª.
 *  3. Nunca repetir conceito na mesma bateria enquanto houver conceito novo.
 *  4. Prioridade: conceito nunca visto > conceito visto há mais tempo;
 *     questão inédita > questão já respondida.
 *  5. Irmãos (mesmo `siblingGroup`, itens autorais de mudança mínima): no máximo
 *     um por bateria; `siblingBlockedIds` tira do sorteio o irmão de um item
 *     respondido há menos de 7 dias, para que ele só volte como reteste espaçado.
 *
 * Funciona como script de navegador (window.QuestionVariety) e módulo Node.
 */
(function (root) {
  'use strict';

  function sectionKey(q) {
    if (q.section) return q.section;
    const ref = Array.isArray(q.theoryRefs) && q.theoryRefs[0];
    if (ref) return ref;
    return q.articleId || q.unitId || q.editalRef || 'sem-secao';
  }

  function conceptKey(q) {
    return q.subjectId + '/' + (q.conceptId || q.id);
  }

  function shuffle(list, random) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /**
   * @param {object[]} pool       questões elegíveis
   * @param {number}   n          quantidade desejada
   * @param {object}   [opts]
   * @param {Set<string>} [opts.seenIds]        IDs já respondidos (local + servidor)
   * @param {object[]}    [opts.catalog]        catálogo completo, para mapear seenIds → conceitos
   * @param {Map<string,number>} [opts.lastSeenAt] conceito → timestamp da última resposta
   * @param {() => number} [opts.random]
   * @returns {string[]} IDs na ordem de apresentação
   */
  function pickVaried(pool, n, opts) {
    opts = opts || {};
    const random = opts.random || Math.random;
    const seenIds = opts.seenIds || new Set();
    const lastSeenAt = opts.lastSeenAt || new Map();
    const catalog = opts.catalog || pool;

    const seenConcepts = new Set();
    for (const q of catalog) if (seenIds.has(q.id)) seenConcepts.add(conceptKey(q));

    // Agrupa: matéria → seção → conceito → questões
    const subjects = new Map();
    for (const q of shuffle(pool, random)) {
      const s = q.subjectId;
      if (!subjects.has(s)) subjects.set(s, new Map());
      const sections = subjects.get(s);
      const sec = sectionKey(q);
      if (!sections.has(sec)) sections.set(sec, new Map());
      const concepts = sections.get(sec);
      const c = conceptKey(q);
      if (!concepts.has(c)) concepts.set(c, []);
      concepts.get(c).push(q);
    }

    // Ordena questões de cada conceito: inéditas primeiro
    for (const sections of subjects.values())
      for (const concepts of sections.values())
        for (const list of concepts.values())
          list.sort((a, b) => Number(seenIds.has(a.id)) - Number(seenIds.has(b.id)));

    const conceptScore = c => {
      if (!seenConcepts.has(c)) return -Infinity; // nunca visto: máxima prioridade
      return lastSeenAt.get(c) || 0;              // mais antigo primeiro
    };

    const usedConcepts = new Set();
    const usedSiblings = new Set();
    const sectionUse = new Map();
    const result = [];

    // Estado por matéria: fila de seções em rodízio
    const state = new Map();
    for (const [s, sections] of subjects) {
      state.set(s, { order: shuffle([...sections.keys()], random), cursor: 0 });
    }

    function takeFromSection(subject, sec, allowConceptRepeat) {
      const concepts = subjects.get(subject).get(sec);
      let best = null, bestScore = Infinity;
      for (const [c, list] of concepts) {
        // Irmão de item já sorteado nesta bateria nunca entra nela.
        while (list.length && list[0].siblingGroup && usedSiblings.has(list[0].siblingGroup)) list.shift();
        if (!list.length) continue;
        if (!allowConceptRepeat && usedConcepts.has(c)) continue;
        const score = conceptScore(c);
        if (score < bestScore) { best = c; bestScore = score; }
      }
      if (best === null) return null;
      usedConcepts.add(best);
      const q = concepts.get(best).shift();
      if (q.siblingGroup) usedSiblings.add(q.siblingGroup);
      return q;
    }

    function takeFromSubject(subject, allowConceptRepeat) {
      const st = state.get(subject);
      const secs = st.order;
      // Seções menos usadas nesta bateria vêm antes
      for (let pass = 0; pass < secs.length; pass++) {
        const minUse = Math.min(...secs.map(sec => sectionUse.get(subject + '|' + sec) || 0));
        for (let k = 0; k < secs.length; k++) {
          const sec = secs[(st.cursor + k) % secs.length];
          const key = subject + '|' + sec;
          if ((sectionUse.get(key) || 0) !== minUse + pass) continue;
          const q = takeFromSection(subject, sec, allowConceptRepeat);
          if (q) {
            sectionUse.set(key, (sectionUse.get(key) || 0) + 1);
            st.cursor = (st.cursor + k + 1) % secs.length;
            return q;
          }
        }
      }
      return null;
    }

    const subjectOrder = shuffle([...subjects.keys()], random);
    for (const allowRepeat of [false, true]) {
      while (result.length < n) {
        let added = false;
        for (const s of subjectOrder) {
          if (result.length >= n) break;
          const q = takeFromSubject(s, allowRepeat);
          if (q) { result.push(q.id); added = true; }
        }
        if (!added) break;
      }
      if (result.length >= n) break;
    }
    return result;
  }

  const SIBLING_RETEST_MS = 7 * 86400000;
  /**
   * IDs do pool bloqueados porque outro item do mesmo `siblingGroup` foi respondido há menos de 7 dias.
   * @param {object[]} pool
   * @param {{questionId:string, answeredAt:number}[]} answers  respostas registradas (qualquer sessão)
   * @param {Map<string,object>|object[]} catalog  catálogo para achar o grupo do item respondido
   * @param {number} [now]
   * @returns {Set<string>}
   */
  function siblingBlockedIds(pool, answers, catalog, now) {
    now = now === undefined ? Date.now() : now;
    const groupOf = catalog instanceof Map ? id => catalog.get(id)?.siblingGroup
      : (m => id => m.get(id))(new Map((catalog || []).filter(q => q.siblingGroup).map(q => [q.id, q.siblingGroup])));
    const recent = new Map();
    for (const a of answers || []) {
      const g = a && groupOf(a.questionId), t = Number(a && a.answeredAt);
      if (!g || !Number.isFinite(t) || now - t >= SIBLING_RETEST_MS || t > now + 60000) continue;
      if (!recent.has(g)) recent.set(g, new Set());
      recent.get(g).add(a.questionId);
    }
    const blocked = new Set();
    for (const q of pool) {
      const ids = q.siblingGroup && recent.get(q.siblingGroup);
      if (ids && [...ids].some(id => id !== q.id)) blocked.add(q.id);
    }
    return blocked;
  }

  const api = { pickVaried, sectionKey, conceptKey, siblingBlockedIds, SIBLING_RETEST_MS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.QuestionVariety = api;
})(typeof window !== 'undefined' ? window : globalThis);
