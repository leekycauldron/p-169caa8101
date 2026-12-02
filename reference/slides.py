import re,sys
def show(f,pages=None):
    ps=open(f,encoding='utf-8').read().split('\f')
    for n,p in enumerate(ps,1):
        if pages and n not in pages: continue
        ls=[re.sub(r'\s{2,}','  ',l.strip()) for l in p.splitlines() if l.strip()]
        ls=[l for l in ls if not re.fullmatch(r'\d+( / \d+)?',l)]
        if ls: print(f"[{f.split('_')[0]} s{n}] "+" / ".join(ls))
f=sys.argv[1]; a,b=int(sys.argv[2]),int(sys.argv[3])
show(f,set(range(a,b+1)))
