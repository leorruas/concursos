#!/usr/bin/env python3
"""Aplica data/revisoes-questoes/<arquivo>.json: reescreve o enunciado (e acrescenta ao comentário) de itens
ainda não respondidos, mantendo ID, gabarito e demais campos. Guarda o texto anterior em `enunciadoAnterior`.
Uso: python3 scripts/revisar-itens.py data/revisoes-questoes/2026-11-29.json
Só use IDs que não constam em quiz_attempts (D1) nem nas sessões privadas."""
import json,sys,glob,os
spec=json.load(open(sys.argv[1],encoding='utf8'))
rev={r['id']:r for r in spec['revisoes']}
feitos=set()
for f in sorted(glob.glob('data/questoes-*.json')):
    if ' 2.json' in f: continue
    raw=open(f,encoding='utf8').read(); d=json.loads(raw)
    if json.dumps(d,ensure_ascii=False,indent=2).rstrip('\n')!=raw.rstrip('\n'): continue
    arrs=[d] if isinstance(d,list) else [d.get(k,[]) for k in('expansao','pilotoDidatico','questoes') if isinstance(d.get(k),list)]
    mudou=False
    for a in arrs:
        for q in a:
            if isinstance(q,dict) and q.get('id') in rev:
                r=rev[q['id']]
                if q.get('correctAnswer')!=r['correctAnswer']: raise SystemExit('Gabarito diverge em '+q['id'])
                q.setdefault('enunciadoAnterior',q['statement'])
                q['statement']=r['statement']
                if r.get('explanationAppend'): q['explanation']=q['explanation'].rstrip()+' '+r['explanationAppend']
                q['revisadoEm']=spec['data']; feitos.add(q['id']); mudou=True
    if mudou: open(f,'w',encoding='utf8').write(json.dumps(d,ensure_ascii=False,indent=2)+('\n' if raw.endswith('\n') else ''))
faltam=set(rev)-feitos
print(len(feitos),'itens reescritos;','não encontrados:',sorted(faltam))
sys.exit(1 if faltam else 0)
