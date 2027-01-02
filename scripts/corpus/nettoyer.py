"""Nettoyage des pages Wikisource (rendu Markdown) : on garde le texte de l'œuvre, rien d'autre."""
import re

LINK = re.compile(r'\[((?:[^\[\]]|\[[^\[\]]*\])*)\]\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)')

def corps(t):
    i = t.find('La bibliothèque libre')
    if i > 0: t = t[i:]
    # l'en-tête se termine en général par « ( p. 12 - 34 ). »
    m = re.search(r'\(\s*(?:\[[^\]]*\]\([^)]*\)\s*,?\s*)?p\. ?[\dxivlc]+[^)\n]{0,40}\)\s*\.?', t[:3500])
    if m: t = t[m.end():]
    for fin in ('Récupérée de', "Dernière modification de cette page", "\n* [](https://www.wikimedia"):
        j = t.find(fin)
        if j > 0: t = t[:j]
    # les notes de l'éditeur commencent à « 1. ↑ »
    m = re.search(r'\n\s*1\\?\.\s*↑', t)
    if m: t = t[:m.start()]
    return t

def propre(t):
    t = re.sub(r'\[\[[^\]]*\]\]\([^)]*\)', '', t)
    for _ in range(3): t = LINK.sub(r'\1', t)
    t = re.sub(r'!\[[^\]]*\]', '', t)
    t = re.sub(r'\\([\[\]()_.\-*#])', r'\1', t)
    t = re.sub(r'\*\*([A-ZÀÉÈÊ’])\*\* (?=[a-zà-ÿ’])', r'\1', t)
    t = re.sub(r'(?m)^(#+ .*|\s*)$', r'\1', t)
    t = re.sub(r'(?<![\w’])_([^_\n]+)_(?![\w])', r'\1', t)
    t = t.replace('_', '')
    # lettrines détachées : « S oit », « L ’homme »
    t = re.sub(r'(?m)^((?:[IVXL]+(?: er)?\s*\.?\s*)?(?:§ ?\d+\. )?)([B-NP-XZÉ]) (?=[a-zà-ÿ’])', r'\1\2', t)
    t = re.sub(r'(\d|[IVX]) (er|e|o)\b', r'\1\2', t)
    t = re.sub(r'[ \t\u00a0]+', ' ', t)
    t = re.sub(r" ([,.)\]])", r'\1', t)
    t = re.sub(r"\( ", '(', t)
    t = t.replace("'", '’')
    return t
