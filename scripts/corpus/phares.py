"""Retrouve dans les œuvres les passages célèbres listés dans phares.txt (rien n'est cité qui n'y figure mot pour mot).
Usage : python3 scripts/corpus/phares.py DOSSIER_DES_PAGES stems.json  → écrit scripts/corpus/phares.json et affiche les manquants."""
import json, re, sys
sys.argv = sys.argv[:3] + ['']
import extraire as E
from multiprocessing import Pool
here = __file__.rsplit('/', 1)[0]
L = [l.rstrip('\n').split('|') for l in open(here + '/phares.txt') if l.strip() and not l.startswith('#')]

def un(slug):
    par = [(ph, E.reference(src, ref)) for ph, src, ref, _ in E.paragraphes(slug)]
    r = []
    for s, th, cles in L:
        if s != slug: continue
        ks = E.norm(cles).split(); best = None
        for ph, src in par:
            ph = [re.sub(r'^— ?', '', x) for x in ph]
            ns = [' ' + re.sub(r"['\s-]+", ' ', E.norm(x)) for x in ph]
            for i in range(len(ph)):
                for k in (1, 2, 3):
                    if i + k > len(ph): break
                    n = ' '.join(ns[i:i + k]); t = ' '.join(ph[i:i + k])
                    if not 25 <= len(t) <= 520 or re.search(r'\d', t): continue
                    trouve = sum((' ' + re.sub("'", ' ', w)[:6]) in n for w in ks)
                    if trouve >= len(ks) - (len(ks) > 3):
                        c = len(t) + 400 * (len(ks) - trouve) + 60 * k + 80 * bool(re.match(r'(Mais|Car|Or|Donc|Et|Il|Ils|Elle|Cela|Ce)\b', t))
                        if best is None or c < best[0]: best = (c, t, src)
        r.append((s, th, cles, best and best[1], best and best[2]))
    return r
if __name__ == '__main__':
    with Pool(4) as p: R = [x for r in p.map(un, sorted({l[0] for l in L})) for x in r]
    R = [(s, th, c, t and E.toilette(t), src) for s, th, c, t, src in R]
    json.dump([x for x in R if x[3]], open(here + '/phares.json', 'w'), ensure_ascii=False, indent=0)
    for s, th, c, t, src in R: print(f'{s}|{c}| {t or "MANQUE"} | {src or ""}')
