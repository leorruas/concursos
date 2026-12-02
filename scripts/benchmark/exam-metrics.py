#!/usr/bin/env python3
"""Métricas aproximadas de cadernos Cebraspe (Certo/Errado) a partir do texto extraído com pdf-text.swift.

Uso:  python3 scripts/benchmark/exam-metrics.py nome=caderno.txt[:gabarito.txt] [...]
Cada argumento é um rótulo, o texto do caderno e, opcionalmente, o texto do gabarito definitivo.
As medidas são aproximadas: a extração de PDF em duas colunas pode misturar linhas. Medianas são mais confiáveis que máximos.
Não mede dificuldade estatística (não há dados de candidatos).
"""
import re, json, statistics, collections, sys
def gab(p):
    t=open(p+'.txt').read(); g={}
    lines=[l.strip() for l in t.split('\n')]
    for i,l in enumerate(lines):
        if re.fullmatch(r'(\d{1,3} )+\d{1,3}',l) and i+1<len(lines) and re.fullmatch(r'([CEX*]\s?)+',lines[i+1]):
            nums=l.split(); lets=lines[i+1].split()
            if len(nums)==len(lets):
                for n,x in zip(nums,lets): g[int(n)]=x
    return g
def parse(p,valid):
    t=open(p+'.txt').read()
    t=re.sub(r'=====PAG \d+\s*','\n',t); t=re.sub(r'\|\|[^|]*\|\|','',t); t=re.sub(r'CESPE \| CEBRASPE[^\n]*|CEBRASPE – [^\n]*Edital: 20\d\d|RASCUNHO','',t)
    items={};cur=None
    for ln in t.split('\n'):
        ln=ln.strip()
        if not ln: continue
        m=re.match(r'^(\d{1,3})\s+(.*)$',ln)
        if m and (valid is None or int(m.group(1)) in valid) and int(m.group(1))not in items:
            cur=int(m.group(1)); items[cur]=m.group(2)
            # linhas só com números seguidos de texto: "101 102 103 Texto"
            rest=items[cur]
            m2=re.match(r'^((?:\d{1,3}\s+)+)(.*)$',rest)
            if m2:
                extra=[int(x) for x in m2.group(1).split()]
                for e in extra:
                    if valid is None or e in valid: items.setdefault(e,'')
                items[cur]=m2.group(2)
        elif cur is not None:
            if re.search(r'julgue|Julgue',ln) and len(ln)<260 and not re.search(r'[a-z]\)\s*$',ln):
                cur=None; continue
            items[cur]+=' '+ln
    return items
def feats(txt):
    w=re.findall(r'\S+',txt)
    L=txt.lower()
    return dict(w=len(w),dig=bool(re.search(r'\d',txt)),money=bool(re.search(r'R\$|%|\d{2,}',txt)),
     absw=bool(re.search(r'\b(sempre|nunca|jamais|somente|apenas|exclusivamente|necessariamente|qualquer|todo|todos|todas|obrigatoriamente|única|único|nenhum|nenhuma|invariavelmente|inexoravelmente)\b',L)),
     neg=bool(re.search(r'\b(não|nem|nenhum|nenhuma|sem|jamais|nunca)\b',L)),
     cond=bool(re.search(r'\b(caso|se|desde que|quando|havendo|hipótese)\b',L)),
     contr=bool(re.search(r'\b(enquanto|ao passo que|diferentemente|ao contrário|embora|contudo|todavia|mas)\b',L)),
     norm=bool(re.search(r'\b(lei|decreto|art\.|nbc|cpc|constituição|lc|resolução|portaria|súmula|norma|normas|mcasp|lrf|cf/88|jurisprudência)\b',L)),
     hyp=bool(re.search(r'situação hipotética|hipoteticamente|suponha|considere',L)),
     def_=bool(re.search(r'\b(consiste|é definid|corresponde|caracteriza-se|refere-se|entende-se)\b',L)))
def summarize(name,items,g=None):
    F={k:feats(v) for k,v in items.items() if len(v.split())>=4}
    ws=sorted(f['w'] for f in F.values())
    n=len(F)
    def pct(key): return round(100*sum(1 for f in F.values() if f[key])/n)
    out=dict(nome=name,itens_lidos=n,palavras_mediana=ws[n//2],p25=ws[n//4],p75=ws[3*n//4],p90=ws[int(n*.9)],max=ws[-1],
      pct_numeros=pct('money'),pct_absolutas=pct('absw'),pct_negacao=pct('neg'),pct_condicional=pct('cond'),pct_contraste=pct('contr'),pct_norma=pct('norm'),pct_hipotese=pct('hyp'),pct_definicao=pct('def_'),
      pct_3plus_virgulas=round(100*sum(1 for v in items.values() if v.count(',')>=3 and len(v.split())>=4)/n))
    if g:
        ans={k:g[k] for k in F if k in g}
        c=sum(1 for v in ans.values() if v=='C'); e=sum(1 for v in ans.values() if v=='E'); x=sum(1 for v in ans.values() if v=='X')
        out.update(C=c,E=e,anulados=x)
        ab=[k for k in F if F[k]['absw'] and k in g and g[k] in 'CE']
        if ab: out['E_entre_absolutas']=f"{sum(1 for k in ab if g[k]=='E')}/{len(ab)}"
        ng=[k for k in F if F[k]['neg'] and k in g and g[k] in 'CE']
        if ng: out['E_entre_negacoes']=f"{sum(1 for k in ng if g[k]=='E')}/{len(ng)}"
    return out

def dados_numericos(txt):
    return bool(re.search(r'R\$|\d\s?%|\d+\s?(mil|milhões|milhão)\b|\b\d{1,3}(\.\d{3})+\b',txt))
if __name__=="__main__":
    if len(sys.argv)<2: print(__doc__); sys.exit(1)
    for arg in sys.argv[1:]:
        nome,_,resto=arg.partition('=')
        cad,_,gabp=resto.partition(':')
        g=gab(gabp.removesuffix('.txt')) if gabp else {}
        items=parse(cad.removesuffix('.txt'),set(g) if g else None)
        r=summarize(nome,items,g)
        ok=[v for v in items.values() if len(v.split())>=4]
        r['pct_dados_numericos_reais']=round(100*sum(1 for v in ok if dados_numericos(v))/max(len(ok),1))
        print(json.dumps(r,ensure_ascii=False))
