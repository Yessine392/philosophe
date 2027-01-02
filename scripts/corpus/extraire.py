"""Extrait des œuvres les passages courts, autonomes et denses, avec leur référence.
Usage : python3 scripts/corpus/extraire.py DOSSIER_DES_PAGES stems.json src/data/bibliotheque/passages.json
DOSSIER_DES_PAGES contient des .txt/.json {results:[{url, full_content}]} (pages Wikisource en Markdown)."""
import glob, json, re, sys, unicodedata, urllib.parse as u
from collections import Counter, defaultdict
from multiprocessing import Pool
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from nettoyer import corps, sans_appareil, propre
from oeuvres import OEUVRES

src, stems_f, out = sys.argv[1:4]  # phares.py passe aussi par là
MAX_PAR_PHILO, MAX_PAR_THEME = 95, 5

def norm(s):
    s = unicodedata.normalize('NFD', s.lower().replace('œ', 'oe').replace('æ', 'ae').replace('’', "'"))
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r"[^a-z0-9\s'-]", ' ', s)

THEMES = json.load(open(stems_f))
try: PHARES = json.load(open(__file__.rsplit('/', 1)[0] + '/phares.json'))
except OSError: PHARES = []
def themes(t):
    n = ' ' + norm(t) + ' '; ws = re.split(r"[\s'-]+", n)
    r = []
    for th in THEMES:
        s = 0
        for st in th['stems']:
            if ' ' in st or "'" in st: s += n.count(st) > 0
            elif len(st) <= 3: s += st in ws
            else: s += any(w.startswith(st) for w in ws)
        if s: r.append((s * th['poids'], th['id']))
    return sorted(r, reverse=True)

# --- orthographe du XVIIIe siècle : « étoit » → « était » (usage éditorial courant)
GARDE = {'soit','voit','croit','doit','droit','boit','endroit','étroit','adroit','maladroit','toit','froid','exploit','détroit','surcroit','choit','fois','mois','lois','rois','bois','dois','vois','crois','trois','parfois','toutefois','autrefois','quelquefois','bourgeois','courtois','sournois','villageois','chinois','danois','françois','gaulois','suédois','hongrois','génois','crétois','carquois','minois','patois','pavois','soient','voient','croient','doient','boient','emploient','noient','envoient','ploient','déploient','aperçoient','octroient','broient','renvoient'}
def moderne(t):
    def f(m):
        w = m.group(0); l = w.lower()
        if l in GARDE or re.search(r'(voit|çoit|çois|croit|crois|vois|droit|voient|ploient|oloit)$', l) and not re.search(r'(avoit|avois|savoient|avoient|devoit|devois|devoient|pouvoit|trouvoit|vivoit|servoit)', l): return w
        return re.sub(r'oi(s|t|ent)$', r'ai\1', w)
    t = re.sub(r"[A-Za-zÀ-ÿ]+oi(?:s|t|ent)\b", f, t)
    for a, b in ((r'\b(re|mé|)conn?oître\b', r'\1connaître'), (r'\b(dis|ap|com|)paroître\b', r'\1paraître'), (r'\b([Ff])oible', r'\1aible'), (r'\b([Aa])ffoibl', r'\1ffaibl'), (r'\blong-temps\b', 'longtemps'), (r'\b([Tt])ems\b', r'\1emps'), (r'\b(sentim|mom|élém|jugem|mouvem|fondem|tourm|par|enf|sav)([ea])ns\b', r'\1\2nts'), (r'\btrès-', 'très '), (r'\bpoëte', 'poète'), (r'\bpoëme', 'poème'), (r'\bcollège\b', 'collège')):
        t = re.sub(a, b, t)
    return t

MAUVAIS_DEBUT = re.compile(r"^(Mais|Car|Or|Donc|Et|Il (?!faut|n’y a|y a|est (?:plus |bien |très |souvent |toujours |si )?(?:difficile|facile|beau|bon|juste|impossible|nécessaire|doux|dangereux|rare|honteux|vrai|certain|absurde|naturel|aisé|utile|mieux)|vaut)|Ils|Elles?|Cela|Ceci|Ça|Ce (?!qui|que|n’est pas|n’est point|sont les|monde)|C’est (?!une? |être|le propre|la |le |folie|chose|en )|C’était|Cet|Cette|Ces|Ainsi|Aussi|De plus|De même|De là|D’où|D’ailleurs|Ensuite|Enfin|En effet|En outre|En conséquence|Au contraire|Au reste|Du reste|Lui|Eux|Celui-c|Celui-l|Celle-|Ceux-|Voilà|Voici|Tels?\b|Telles?\b|Alors|Puis|Ici|Là|Son|Sa|Ses|Leurs?|Autrement|Cependant|Toutefois|Pourtant|Néanmoins|Par conséquent|Par exemple|Dès lors|Soit|Oui|Non|Eh|Ah|Oh|Ô|Certes|Sans doute|Peut-être|Quant|D’abord|Premièrement|Deuxièmement|Secondement|Troisièmement|L’un|L’autre|Les uns|Les autres|Tous deux|Encore|Également|Rien de tout|Après cela|Pour moi|En ce|À cela|Sur ce|Dans ce|De cette|De ces|De ce|Comme (?:il|elle|je|nous l)|Je (?:dis|réponds|répond|viens|vais|parle|passe|reviens)|Nous (?:avons|venons|allons|verrons|dirons)|Dit|Reprit|Or,|J’ai (?:dit|montré|parlé)|Lorsqu’il|Quand il|S’il (?!est|n’y|y)|Si (?:elle|ils)\b|S’ils|Cicéron|Notre homme|[a-zà-ÿ])")
# Rien qui présente la mort volontaire comme une issue : l'application parle aussi à des personnes fragiles.
DEDANS = re.compile(r"(suicid|se tuer|te tuer|me tuer|s’ôter la vie|mort volontaire|sortir de la vie|sors de la vie|quitter la vie|portes de l’Hadès|ne pas naître|mettre fin à (?:sa|ses|tes) |s’ouvrir les veines|pédérast|devenir rien|plus précieux à l’homme|amour illégitime|mauvaise mort|comme tu dis|comme tu le dis|tu as raison|tu dis vrai|^[AB]\. |lame |plutot|sur-tout|qu’il en soit ainsi|ceci doit suffire|passons aux|[¹²³⁰⁴-⁹]|dit-il|dit-elle|dis-je|repris-je|reprit|répondit|répondis|répliqua|demanda|s’écria|m’écriai|ajouta|continua|ci-dessus|ci-après|plus haut|plus bas|précédent|suivant[es]? (?:chapitre|section)|chapitre|paragraphe|propos\.|scholie|scolie|coroll|axiome|définition \d|voy\.|voyez|\bliv\.|\bchap\.|\bp\.|etc\.|&|\bibid|\bMM?\. |C\. Q\. F|Socrate|Glaucon|Adimante|Thrasymaque|Calliclès|Lucilius|Novatus|Sérénus|Criton|Simmias|Cébès|Phèdre|Agathon|Pausanias|lecteur|traduct|édition|note|Molina|Jésuit|Tseu|tzeu|Tzeu|K’oung|Meng|nègre|sauvages?\b|Juifs?\b|juive|race|[|\[\]{}<>↑§=*#~]|\d|…|\.\.|ſ|\xad|http|messieurs|Messieurs|Monsieur|Madame|Athéniens|mon cher|mon ami|monseigneur|Votre Altesse|Émile\b|Sophie|Tch|Ts’|Yen)")
FEMMES = re.compile(r"\b(les femmes|la femme|une femme|le sexe|les esclaves|l’esclave)\b", re.I)
GENERAL = re.compile(r"\b(l’homme|les hommes|l’âme|l’esprit|la vie|la raison|la nature|nous|on|celui qui|ceux qui|toujours|jamais|chacun|tout|rien|personne|il faut|vérité|vertu|bonheur|liberté|mort|amour|sage|bien|mal)\b", re.I)
VIEUX = re.compile(r"\b(iceluy|estre|estoit|mesme|quelcun|aultre|sçavoir|sçav\w+|fust|vn|vne|luy|moy|loy|roy|foy|ay|celuy|cy|veuë|escrit|apres|tres|feroit)\b")

def phrases(p):
    p = re.sub(r'\s+', ' ', p).strip()
    return [x.strip() for x in re.split(r'(?<=[.!?])(?<!\b[A-Z]\.)(?<!av\.)(?<!J\.)\s+(?=[«A-ZÀ-Ý])', p) if x.strip()]

def correct(t):
    if len(t) < 90 or len(t) > 430: return False
    if MAUVAIS_DEBUT.match(t) or DEDANS.search(t) or VIEUX.search(t): return False
    if t.count('«') != t.count('»') or t.count('(') != t.count(')') or t.count('"') or t.count('“') != t.count('”'): return False
    if t.startswith(('—', '-', '«', '(', ',', ';')) or re.search(r'— ?$|: ?$', t) or not re.search(r'[.!?]$', t): return False
    if re.search(r'\b[b-zB-Z] [a-z]', t.replace('y a', 'ya').replace('À', 'à')) and not re.search(r'\b[yY]\b', t): return False
    if re.search(r'[a-zà-ÿ]- [a-z]|[a-z][A-Z]|  | ,|\bI{2,}\b|[A-ZÀ-Ý]{4,}', t): return False
    if t.count(';') > 4 or len(re.findall(r'\b[A-ZÀ-Ý][a-zà-ÿ]{2,}', re.sub(r'(^|[.!?:«—] )[A-ZÀ-Ý]', r'\1x', t).replace('Dieu', ''))) > 1: return False
    return True

ANAPHORE = re.compile(r"\b(cette|ces|cet|celui-ci|celle-ci|ceux-ci|celles-ci|celui-là|celle-là|ceux-là|ledit|susdit|auparavant|tout à l’heure|en question|nos adversaires|on objecte|on dira|on nous|dirai-je|réponds|répondre à|je l’ai|j’ai dit|jusqu’ici|à présent que|maintenant)\b|\bce (?!qui|que|qu’|n’|sont|serait|soit|dont|à quoi|monde)[a-zà-ÿ]|\b(donc|aussi bien|en effet)\b", re.I)
SUJET = re.compile(r"^(L’homme|Les hommes|L’âme|L’esprit|La |Le |Les |L’|Qui |Celui qui|Ceux qui|Quiconque|On |Nous |Il faut|Il n’y a|Il y a|Il est|Rien |Tout |Toute|Chacun|Chaque|Un |Une |Être |Ne |N’|Si |Quand |Plus |Aucun|Nul|Personne|Ce qui|Ce que|Dieu |Ce n’est)")
ESCLAVE = re.compile(r"\b(esclaves?|valets?|domestiques?|barbares?)\b", re.I)
def premiere(t): return re.split(r'(?<=[.!?])\s', t)[0]
def note(x, slug):
    n100 = len(x) / 100
    je = len(re.findall(r"\b(je|j’|mon|ma|mes|m’|me)\b", x, re.I)) / n100
    v = len(GENERAL.findall(x)) / n100
    v += 1.4 * bool(SUJET.match(x)) - 2.2 * bool(ANAPHORE.search(premiere(x)))
    v -= 0.9 * je * (slug not in ('montaigne', 'augustin', 'descartes', 'heloise', 'socrate', 'thoreau'))
    v += 0.8 if len(x) < 230 else 0.2 if len(x) < 320 else -0.6
    v -= 0.25 * x.count(';') + 0.5 * x.count('(') + 0.4 * x.count('—')
    debut = x[:45]
    if re.search(r'\b(lui|leurs?|eux|elles?|ils?|celui-l|y|en)\b', debut) and not re.match(r'(Celui|Ceux|Qui|Quiconque|L’homme|Il (faut|est|n’y|y)|On|Si|Nous|Les hommes|Chacun|Un homme)', x): v -= 1.3
    if ESCLAVE.search(x) and slug not in ('rousseau', 'mill', 'boece', 'seneque', 'nietzsche'): v -= 3
    return v

ROM = r'[IVXLC]+'
def ref_de(mode, ligne, ref):
    l = ligne.strip()
    if mode in ('fragment', 'aphorisme'):
        m = re.match(r'^(?:#+ )?\**(\d{1,3})\.?\**\.?(?=\s|$)', l)
        if m: return ('fr. ' if mode == 'fragment' else '§ ') + m.group(1)
    if mode == 'romain':
        m = re.match(r'^(?:#+ )?\**(' + ROM + r')\**\s*(?:\.|—)', l)
        if m: return m.group(1)
    if mode == 'verset':
        m = re.match(r'^(\d{1,3}) (?=[A-ZÀ-Ý«])', l)
        if m: return 'verset ' + m.group(1)
    if mode == 'livre':
        m = re.match(r'^#+ .*?\bLIVRE (' + ROM + r'|PREMIER|SECOND|DEUXIÈME|TROISIÈME|QUATRIÈME)', l, re.I)
        if m: return 'livre ' + {'PREMIER':'I','SECOND':'II','DEUXIÈME':'II','TROISIÈME':'III','QUATRIÈME':'IV'}.get(m.group(1).upper(), m.group(1).upper())
    if mode == 'tao':
        m = re.match(r'^[\W_]*(?:CHAPITRE|Chapitre)\s+(' + ROM + r'|\d+)', l)
        if m: return 'chap. ' + m.group(1)
    return ref

ORD = {'premier':'I','première':'I','Première':'I','deuxième':'II','Deuxième':'II','seconde':'II','Seconde':'II','troisième':'III','Troisième':'III','quatrième':'IV','Quatrième':'IV','Cinquième':'V','cinquième':'V','sixième':'VI','Sixième':'VI','dixième':'X','onzième':'XI'}
def titre(o, page):
    reste = page[len(o[0]):]
    brut = re.split(r'[._/ ]', reste)[0]
    n = ORD.get(brut, brut.lstrip('0') or brut)
    if o[1] == 'montaigne':
        m = re.match(r'(I+)/Chapitre_(\d+)', reste); n = f'{m.group(1)}, {m.group(2)}'
    if o[1] == 'descartes' and 'Discours' in o[0]: n = ORD[reste.split('_')[0]] + 'e partie' if ORD[reste.split('_')[0]] != 'I' else 'Ire partie'
    if 'Méditation_' in o[0]: n = 'méditation ' + n
    if 'Partie_' in o[0]: n = 'partie ' + n
    if 'Confessions' in o[0]: n = 'livre ' + n
    if 'Rêveries' in o[0]: n = ORD[reste.split('_')[0]] + 'e promenade' if ORD[reste.split('_')[0]] != 'I' else 'Ire promenade'
    if 'Lucilius' in o[0]: return o[2] + ', ' + n
    return o[2].replace('{n}', n).replace('{s}', reste)

pages = {}
for f in sorted(glob.glob(src + '/*')):
    try: d = json.load(open(f))
    except ValueError: continue
    for r in d.get('results', []):
        pages[u.unquote(r['url']).split('/wiki/')[-1]] = r.get('full_content') or ''

def toilette(t):
    """Coquilles de numérisation et graphies anciennes sûres ; jamais un mot changé."""
    for a, b in ((r'\ufeff', ''), (r' ?[⁰¹²³⁴-⁹]+', ''), (r'’ (?=[a-zà-ÿ])', '’'), (r' & ', ' et '), (r'\b([Mm])aitre', r'\1aître'), (r'obéïss', 'obéiss'), (r'\bpar-tout\b', 'partout'), (r'\b([Pp])iége', r'\1iège'), (r'\b([Ll])oix\b', r'\1ois'), (r'événemens', 'événements'), (r'\bprécede\b', 'précède'), (r'\bappetit\b', 'appétit'), (r'le passe,', 'le passé,'), (r'(partic|rég|sing)uliere', r'\1ulière'), (r'\b([Ee])spece', r'\1spèce'), (r'chose du monde a laquelle', 'chose du monde à laquelle'), (r'capable, de contenir', 'capables de contenir'), (r' \(\?\?\)', ''), (r'complétement', 'complètement')): t = re.sub(a, b, t)
    return t.strip()

def reference(src_, ref):
    if not ref: return src_
    return src_.replace(' (trad.', f', {ref} (trad.') if '(trad.' in src_ else f'{src_}, {ref}'

def paragraphes(slug):
    """Chaque paragraphe des œuvres d'un philosophe : (phrases, source, division, parole rapportée ?)."""
    for o in OEUVRES:
        if o[1] != slug: continue
        for page, brut in pages.items():
            if not page.startswith(o[0]) or len(brut) < 3000 or re.search(r'Chambry\)/Livre_(I|II)$', page): continue
            if o[1] == 'hegel' and page.endswith('(Hegel)'): continue
            # Le premier paragraphe d'une lettre à Lucilius est un sommaire du traducteur, pas une phrase de Sénèque.
            if 'Lucilius' in o[0]: brut = re.sub(r'(## LETTRE [^\n]*\n\s*\n)[^\n]+\n', r'\1\n', brut, count=1)
            # L'introduction de Boèce est du traducteur, celle de Travail salarié et capital est d'Engels.
            t = sans_appareil(propre(corps(brut)), ('INTRODUCTION',) if o[1] == 'boece' or 'Travail_salarié' in o[0] else ())
            # La préface de La Pesanteur et la Grâce est de Gustave Thibon ; le chapitre « Israël », hostile au judaïsme, est écarté.
            if 'Pesanteur' in o[0]: t = re.sub(r'(?s)### ISRAËL.*?(?=### )', '', t[t.index('### LA PESANTEUR ET'):])
            mode = o[4]; ref = ''; base = titre(o, page)
            src_ = base + (f' (trad. {o[3]})' if o[3] and not o[3].startswith('mis') else '')
            for b in re.split(r'\n\s*\n', t):
                for l in b.split('\n')[:2]: ref = ref_de(mode, l, ref)
                if b.lstrip().startswith(('#', '|', '>', '◄')): continue
                b = b.replace('\u00ad', '')
                b = re.sub(r'\*\*[^*]{0,160}\*\*\s*—?', '', b)
                b = re.sub(r'^\s*(?:#+ )?(?:§ ?)?(?:\d{1,3}|' + ROM + r')(?:er)?\s*(?:\.|—|(?= [A-Z«]))\s*(?:—\s*)?', '', b)
                if mode in ('maitre', 'meng'):
                    qui = 'Le Maître|Confucius' if mode == 'maitre' else 'Meng tzeu'
                    for m in re.finditer(r'(?:' + qui + r')(?: dit| répondit)[^«]{0,12}«\s*([^«»]{30,420})\s*»', re.sub(r'\s+', ' ', b)): yield [m.group(1).strip()], src_, ref, True
                    continue
                if mode == 'aphorisme': b = re.sub(r'^[^.]{3,70}\s?\.\s?—\s?', '', b.strip())
                yield [moderne(x) for x in phrases(b)], src_, ref, False

def traiter(slug):
    L = []; vus = set()
    for ph, src_, ref, parole in paragraphes(slug):
        if parole:
            x = ph[0]
            if len(x) >= 80 and not DEDANS.search(x) and not re.match(r'(Oui|Non|Il|Elle|Et)\b', x): L.append((x, src_, ref))
            continue
        for i in range(len(ph)):
            best = None
            for j in range(i + 1, min(i + 5, len(ph)) + 1):
                x = ' '.join(ph[i:j]); x = re.sub(r'^— ?', '', x)
                if len(x) > 430: break
                if correct(x):
                    s = note(x, slug)
                    if best is None or s > best[0]: best = (s, x)
            if best:
                k = norm(best[1])[:50]
                if k not in vus: vus.add(k); L.append((best[1], src_, ref))
    return slug, L

# Relus et écartés : phrases qui ne se comprennent pas hors de leur page.
ECARTES = ('La faiblesse. Chaque jour', 'L’imagine qui pourra', 'Toujours serait-il que', 'On le voit assez', 'Il est vrai que, par les décrets', 'Ne sait-on pas que les plantes', 'Les liquides, comme l’air', 'Rien, diras-tu', 'Il est plus vrai de dire que dans ses', 'Ce qui te cause aujourd’hui tant', 'Si sa perfidie te fait', 'Il est vrai qu’on n’est pas d’accord', 'Chacune à son inconvénient', 'Il faut conclure de même et à plus', 'On peut en conjecturer autant')

def choisir(a):
    slug, L = a
    rares = RARES
    notes = []
    for x, s, r in L:
        if x.startswith(ECARTES) or re.search(r'répondit-elle|répondis-je|— Mais', x): continue
        if FEMMES.search(x) and slug != 'mill': continue
        n = note(x, slug)
        if n < 2: continue
        if any(w in rares for w in re.findall(r"[a-zà-ÿœæ]{4,}", x)): continue
        th = themes(x)
        if not th: continue
        ref = reference(s, r)
        notes.append((n + 1.1 * sum(a for a, _ in th[:2]) / (1 + len(x) / 250), x, ref, th[0][1], ' '.join(i for a, i in th[:2] if a >= th[0][0] * .6)))
    notes.sort(key=lambda a: -a[0])
    parth = Counter(); pris = []; mots = []
    for x in PHARES:
        if x[0] == slug: mots.append(set(norm(x[3]).split())); pris.append((x[3], x[4], x[1], 1))
    for n, x, s, th, ids in notes:
        x = toilette(x)
        if len(pris) >= MAX_PAR_PHILO: break
        if parth[th] >= MAX_PAR_THEME: continue
        w = set(norm(x).split())
        if any(len(w & v) / min(len(w), len(v)) > .7 for v in mots): continue
        parth[th] += 1; mots.append(w); pris.append((x, s, ids, 0))
    return slug, [[x.replace(' ;', '\u202f;').replace(' :', '\u00a0:').replace(' ?', '\u202f?').replace(' !', '\u202f!'), s, ids, f] for x, s, ids, f in pris], f'{slug:14} candidats {len(L):5}  retenus {len(pris):4}  thèmes {len(parth)}'

def principal():
    global RARES
    slugs = list(dict.fromkeys(o[1] for o in OEUVRES))
    with Pool(4) as p: cand = dict(p.map(traiter, slugs, chunksize=1))
    # un mot presque unique dans tout le corpus est le plus souvent une coquille de numérisation, ou un terme obscur
    freq = Counter(w for L in cand.values() for w in {(w, x[:40]) for x, _, _ in L for w in re.findall(r"[a-zà-ÿœæ]{4,}", x)})
    parmot = Counter(w for w, _ in freq)
    RARES = {w for w, n in parmot.items() if n < 3}
    res = {}
    with Pool(4) as p:
        for slug, L, msg in p.map(choisir, list(cand.items()), chunksize=1): res[slug] = L; print(msg)
    tot = sum(map(len, res.values()))
    # sources factorisées pour alléger le fichier
    sources = sorted({s for L in res.values() for _, s, _, _ in L}); idx = {s: i for i, s in enumerate(sources)}
    json.dump({'sources': sources, 'passages': {k: [[x, idx[s], i] + ([1] if f else []) for x, s, i, f in v] for k, v in res.items()}}, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('total', tot)

if __name__ == '__main__': principal()
