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

function contract(s: string): string {
  return s
    .replace(/(?<!\p{L})de le (?=[^aeiouyhéèêàâîôû])/giu, (m) => (m[0] === "D" ? "Du " : "du "))
    .replace(/(?<!\p{L})de les(?!\p{L})/giu, (m) => (m[0] === "D" ? "Des" : "des"))
    .replace(/(?<!\p{L})à le (?=[^aeiouyhéèêàâîôû])/giu, (m) => (m[0] === "À" ? "Au " : "au "))
    .replace(/(?<!\p{L})à les(?!\p{L})/giu, (m) => (m[0] === "À" ? "Aux" : "aux"))
    .replace(/(?<!\p{L})de ([aeiouyéèêàâîôû])/giu, (m, v) => `${m[0] === "D" ? "D" : "d"}'${v}`)
    .replace(/(?<!\p{L})que ([aeiouyéèêàâîôû])/giu, (m, v) => `${m[0] === "Q" ? "Q" : "q"}u'${v}`);
}
