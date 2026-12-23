#!/usr/bin/env node

import {
  destinosObrigatoriosIngestao,
  validarManifestoPropagacao,
  mapearPastaMateria
} from './ingestion-propagation-policy.js';

let failures = 0;
function assert(desc, condition) {
  if (condition) console.log(`✓ ${desc}`);
  else {
    console.error(`✗ ${desc}`);
    failures++;
  }
}

function manifest(paths) {
  return {
    version: 1,
    operations: paths.map((path) => ({ op: 'replace', path, expectedSha256: 'x', content: 'x' }))
  };
}

assert('Mapeia Comunicação', mapearPastaMateria('Comunicação Social') === 'Comunicacao');
assert('Mapeia Raciocínio Lógico', mapearPastaMateria('Raciocínio Lógico') === 'Logica');
assert('Mapeia Administração Geral', mapearPastaMateria('Administração Geral') === 'Administracao Geral');

const bateriaSemErro = destinosObrigatoriosIngestao({
  classification: 'bateria_dirigida',
  disciplina: 'Português',
  hasErrors: false
});
assert('Bateria exige ledger canônico', bateriaSemErro.includes('data/questoes-ledger.json'));
assert('Bateria não recria projeções aposentadas', !bateriaSemErro.some(p=>/Avancos|saturacao diaria/.test(p)));
assert('Bateria sem erro não exige Log de erros', !bateriaSemErro.includes('4 - Projetos/dataprev-2026/Log de erros.md'));

const bateriaComErro = destinosObrigatoriosIngestao({
  classification: 'bateria_dirigida',
  disciplina: 'Comunicação',
  hasErrors: true
});
assert('Bateria com erro exige erros recorrentes', bateriaComErro.includes('data/erros-recorrentes.json'));
assert('Bateria com erro exige Log de erros', bateriaComErro.includes('4 - Projetos/dataprev-2026/Log de erros.md'));

const simulado = destinosObrigatoriosIngestao({
  classification: 'simulado',
  hasErrors: true,
  sourcePath: '00 - Desempenho/Simulados/Simulado-fixture.md'
});
assert('Simulado não recria projeções aposentadas', !simulado.some(p=>/Avancos|saturacao diaria/.test(p)));
assert('Simulado exige catálogo', simulado.includes('00 - Desempenho/Simulados/00 - Catalogo de simulados.md'));
assert('Simulado exige dashboard', simulado.includes('4 - Projetos/dataprev-2026/00 Dashboard.md'));

let incompleteBlocked = false;
try {
  validarManifestoPropagacao(manifest(['log.md']), {
    classification: 'bateria_dirigida',
    disciplina: 'Lógica',
    hasErrors: false
  });
} catch {
  incompleteBlocked = true;
}
assert('Change set parcial de bateria é bloqueado', incompleteBlocked);

const completeBatteryPaths = destinosObrigatoriosIngestao({
  classification: 'bateria_dirigida',
  disciplina: 'Lógica',
  hasErrors: true
});
let completeAccepted = true;
try {
  validarManifestoPropagacao(manifest(completeBatteryPaths), {
    classification: 'bateria_dirigida',
    disciplina: 'Lógica',
    hasErrors: true
  });
} catch {
  completeAccepted = false;
}
assert('Change set completo de bateria é aceito', completeAccepted);

let theoryWithoutNoteBlocked = false;
try {
  validarManifestoPropagacao(manifest(['log.md', 'index.md']), {
    classification: 'teoria',
    hasErrors: false
  });
} catch {
  theoryWithoutNoteBlocked = true;
}
assert('Teoria sem nota canônica no change set é bloqueada', theoryWithoutNoteBlocked);

let theoryWithNoteAccepted = true;
try {
  validarManifestoPropagacao(manifest([
    'log.md',
    'index.md',
    '3 - Materias/Portugues/99 - fixture.md'
  ]), {
    classification: 'teoria',
    hasErrors: false
  });
} catch {
  theoryWithNoteAccepted = false;
}
assert('Teoria com nota + index + log é aceita pela política', theoryWithNoteAccepted);


const simuladoPath = '00 - Desempenho/Simulados/Simulado-fixture.md';
assert('Simulado exige registro do painel', simulado.includes('data/provas.json'));
assert('Simulado exige o próprio caderno', simulado.includes(simuladoPath));
const camara = destinosObrigatoriosIngestao({classification:'bateria_dirigida', disciplina:'Comunicação', concurso:'camara-2026', hasErrors:true});
assert('Câmara exige destinos do projeto Câmara', camara.includes('4 - Projetos/camara-2026/Log de erros.md'));
assert('Câmara nunca exige destinos Dataprev', !camara.some(p => p.includes('/dataprev-2026/')));
function bloqueia(paths, context) {
  try { validarManifestoPropagacao(manifest(paths), context); return false; }
  catch { return true; }
}
assert('Bloqueia destino de outro concurso mesmo junto dos destinos corretos', bloqueia([...camara, '4 - Projetos/dataprev-2026/Log de erros.md'], {classification:'bateria_dirigida', disciplina:'Comunicação', concurso:'camara-2026', hasErrors:true}));
const simContext = {classification:'simulado', sourcePath:simuladoPath};
const completos = destinosObrigatoriosIngestao(simContext);
assert('Bloqueia simulado sem JSON do painel', bloqueia(completos.filter(p=>p!=='data/provas.json'),simContext));
assert('Bloqueia simulado sem caderno', bloqueia(completos.filter(p=>p!==simuladoPath),simContext));
assert('Aceita simulado com propagação completa', !bloqueia(completos,simContext));

const cguBat = destinosObrigatoriosIngestao({ classification:'bateria_dirigida', disciplina:'Direito Administrativo', concurso:'cgu-2026', hasErrors:true });
assert('CGU exige hub por edital', cguBat.includes('00 - Desempenho/Provas/00 - Desempenho por edital e prova.md'));
assert('CGU exige ledger para baterias', cguBat.includes('data/questoes-ledger.json'));
assert('CGU não cria projeto em baterias', !cguBat.some(p=>p.startsWith('4 - Projetos/cgu-2026/')));
const cguSim = destinosObrigatoriosIngestao({ classification:'simulado', concurso:'cgu-2026', hasErrors:true, sourcePath:simuladoPath });
assert('CGU não cria projeto em simulados', !cguSim.some(p=>p.startsWith('4 - Projetos/cgu-2026/')));
assert('CGU aceita propagação compartilhada', !bloqueia(cguSim, {classification:'simulado', concurso:'cgu-2026', hasErrors:true, sourcePath:simuladoPath}));
assert('CGU rejeita recriação do projeto', bloqueia([...cguSim, '4 - Projetos/cgu-2026/00 Dashboard.md'], {classification:'simulado', concurso:'cgu-2026', hasErrors:true, sourcePath:simuladoPath}));

if (failures > 0) {
  console.error(`FALHA: ${failures} teste(s) de propagação falharam.`);
  process.exit(1);
}
console.log('SUCESSO: política de propagação da ingestão validada.');
