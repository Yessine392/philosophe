/** Outils de texte du mode bibliothèque : normalisation, mots, hasard reproductible. */

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’ʼ]/g, "'")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[^a-z0-9\s'-]/g, " ");
}

const STOP = new Set(
  "le la les un une des du de d l au aux et ou mais donc or ni car que qu qui quoi dont ou ce cet cette ces se sa son ses ma mon mes ta ton tes leur leurs nos notre vos votre je tu il elle on nous vous ils elles me te lui y en ne pas plus moins tres est sont etre ai as a avons avez ont fait faire peut peux pour par sur sous dans avec sans comme si quand alors aussi tout tous toute toutes cela ca c s n m t j est-ce quel quelle quels quelles pourquoi comment chose choses vraiment selon toi vous penses pense crois dis dire".split(
    " ",
  ),
);

export function words(s: string): string[] {
  return normalize(s)
    .split(/[\s'-]+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
}

/** Vrai si un mot commence par l'une des racines. */
export const hasStem = (ws: string[], stem: string) => ws.some((w) => w.startsWith(stem));

/** Recouvrement entre deux textes, par racines de cinq lettres. */
export function overlap(a: string[], b: string[]): number {
  const root = (w: string) => w.slice(0, 5);
  const set = new Set(b.map(root));
  let n = 0;
  for (const w of new Set(a.map(root))) if (set.has(w)) n++;
  return n;
}

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Un tirage reproductible : la même question reçoit la même réponse. */
export function rng(seed: string) {
  let x = hash(seed) || 1;
  const next = () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
  return {
    next,
    pick<T>(list: readonly T[]): T {
      return list[Math.floor(next() * list.length)];
    },
    shuffle<T>(list: readonly T[]): T[] {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
  };
}

/** Première phrase d'un texte, sans les marques Markdown. */
export function firstSentence(s: string, max = 220): string {
  const plain = s
    .replace(/^\s*\[\[[^\]]*\]\]\s*/, "")
    .replace(/^>.*$/gm, "")
    .replace(/[*_]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const m = plain.match(/^(.{20,}?[.!?…])(\s|$)/);
  const out = (m ? m[1] : plain).trim();
  return out.length > max ? out.slice(0, max).replace(/\s+\S*$/, "") + "…" : out;
}

/** Les phrases d'un texte. */
export const sentencesOf = (s: string) => (s.match(/[^.!?…]+[.!?…]+/g) ?? [s]).map((x) => x.trim()).filter(Boolean);

/** La première phrase qui affirme quelque chose (une question ne résume pas une thèse), coupée proprement. */
export function thesisOf(s: string, max = 200): string {
  const list = sentencesOf(s.replace(/[*_]/g, "").replace(/\s+/g, " ").trim());
  // « Pourquoi… ? Non par…, mais… » : la question et sa réponse ne se séparent pas.
  const joined = list[0]?.endsWith("?") && /^(non|oui|parce|nullement|jamais)(?![\p{L}])/iu.test(list[1] ?? "") ? `${list[0]} ${list[1]}` : "";
  if (joined && joined.length <= max + 60) return joined;
  const best = list.find((x) => x.length > 24 && !x.endsWith("?")) ?? list[0] ?? s;
  return best.length > max ? best.slice(0, max).replace(/[\s,;:]+\S*$/, "") + "…" : best;
}

/** Une phrase qui se comprend sans ce qui la précède. */
export const standsAlone = (x: string) =>
  !/^(il|elle|ils|elles|cela|ce|cet|cette|ces|c'est|et|mais|donc|car|alors|pourtant|or|ainsi|voilà|là|l'un|l'une|l'autre|son|sa|ses|leur|leurs|en|y|le premier|le second|la première|la seconde|dans les deux|les deux)(?![\p{L}])/iu.test(x) && !/\b(donc|aussi|alors|encore)\b/i.test(x.slice(0, 60));

/** Met une majuscule à la première lettre. */
export const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);
/** Met une minuscule à la première lettre, sauf sigle ou nom propre probable. */
const PROPER = /^(Dieu|Logos|Tao|État|Zeus|Socrate|Platon|Aristote|Brahman|Atman|Bouddha|Allah|Christ|Jésus|Église|Europe|Occident|Orient|Dasein|Léviathan|Sisyphe|Abraham|Hayy|[A-ZÀ-Ý]{2,})\b/;
export const uncap = (s: string) => (s && /^[A-ZÀ-Ý]['’a-zà-ÿ ]/.test(s) && !PROPER.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

/** Contractions françaises oubliées par l'assemblage des phrases (« de le travail » → « du travail »). */
export function fixFrench(s: string): string {
  // Les citations (lignes « > ») sont authentiques : on n'y touche jamais.
  return s
    .split(/^(>.*)$/m)
    .map((part) => (part.startsWith(">") ? part : contract(part)))
    .join("");
}

/** « de le transformer » : devant un infinitif, « le » est un pronom et ne se contracte pas. */
const PRONOUN = /^(?!(?:rire|désir|plaisir|pouvoir|savoir|devoir|souvenir|avenir|loisir|métier|danger|maître|caractère|mystère|genre|nombre|livre|libre|centre|ordre|être|membre|monastère)s?(?!\p{L}))\p{L}+(?:er|ir|re)(?!\p{L})/iu;
const article = (to: string) => (m: string, next: string) => (PRONOUN.test(next) ? m : `${/\p{Lu}/u.test(m[0]) ? to[0].toUpperCase() + to.slice(1) : to} ${next}`);

function contract(s: string): string {
  return s
    .replace(/(?<!\p{L})de le (?=[^aeiouyhéèêàâîôû])(\p{L}+)/giu, article("du"))
    .replace(/(?<!\p{L})de les (\p{L}+)/giu, article("des"))
    .replace(/(?<!\p{L})à le (?=[^aeiouyhéèêàâîôû])(\p{L}+)/giu, article("au"))
    .replace(/(?<!\p{L})à les (\p{L}+)/giu, article("aux"))
    .replace(/(?<!\p{L})de ([aeiouyéèêàâîôû])/giu, (m, v) => `${m[0] === "D" ? "D" : "d"}'${v}`)
    .replace(/(?<!\p{L})que ([aeiouyéèêàâîôû])/giu, (m, v) => `${m[0] === "Q" ? "Q" : "q"}u'${v}`);
}
