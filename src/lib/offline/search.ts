/**
 * Le moteur de recherche de la bibliothèque : il retrouve, dans plus de 2 300 passages authentiques
 * et dans les positions rédigées, ce qui répond le mieux à une phrase quelconque, même hors des thèmes prévus.
 * Classement BM25 sur des racines françaises, élargi par des familles de mots voisins.
 */
import corpus from "@/data/bibliotheque/passages.json";
import { voisins } from "@/data/bibliotheque/voisins";
import { normalize, words } from "./text";

const SUFFIXES =
  "issements issement issaient issantes issante issants issant issons issent issait ements ement atrices atrice ateurs ateur ations ation itions ition amment emment euses euse ables able ibles ible ismes isme istes iste aient erons eront erait irait iques ique ences ence ances ance ites ite ives ive eurs eur ants ante antes ant ents ent ions ons ees ees ee ait ais era ira ez er ir es if e s x".split(" ");

/** Racine approximative d'un mot déjà normalisé : « mentir », « mentent » et « menteurs » se rejoignent. */
export function root(w: string): string {
  for (const s of SUFFIXES) if (w.endsWith(s) && w.length - s.length >= 4) return w.slice(0, -s.length).replace(/(.)\1$/, "$1");
  return w;
}

const roots = (s: string) => words(s).map(root);

/** Chaque racine, avec les familles de mots voisins auxquelles elle appartient. */
const families = new Map<string, string[]>();
for (const line of voisins) {
  const rs = [...new Set(line.split(" ").map((w) => root(normalize(w).trim())))];
  for (const r of rs) families.set(r, [...(families.get(r) ?? []), ...rs.filter((x) => x !== r)]);
}

/** Les mots d'une question et leurs voisins, avec leur poids. */
function expand(query: string): Map<string, number> {
  const q = new Map<string, number>();
  for (const r of new Set(roots(query))) q.set(r, 1);
  for (const r of [...q.keys()]) for (const v of families.get(r) ?? []) if (!q.has(v)) q.set(v, 0.45);
  return q;
}

/** Un petit index BM25, construit à la première recherche. */
export class Index<T> {
  private docs: { item: T; tf: Map<string, number>; len: number }[] = [];
  private df = new Map<string, number>();
  private avg = 1;

  constructor(items: readonly T[], textOf: (t: T) => string) {
    let total = 0;
    for (const item of items) {
      const tf = new Map<string, number>();
      const rs = roots(textOf(item));
      for (const r of rs) tf.set(r, (tf.get(r) ?? 0) + 1);
      for (const r of tf.keys()) this.df.set(r, (this.df.get(r) ?? 0) + 1);
      total += rs.length;
      this.docs.push({ item, tf, len: rs.length });
    }
    this.avg = total / Math.max(1, items.length);
  }

  private idf(r: string): number {
    const n = this.df.get(r) ?? 0;
    return Math.log(1 + (this.docs.length - n + 0.5) / (n + 0.5));
  }

  /** `share` : part du sens de la question que le document recouvre, entre 0 et 1. */
  search(query: string, bonus: (t: T) => number = () => 0): { item: T; score: number; share: number }[] {
    const q = expand(query);
    const weights = [...q].map(([r, w]) => ({ r, w, idf: this.idf(r) }));
    const full = weights.filter((x) => x.w === 1).reduce((a, x) => a + x.idf, 0) || 1;
    return this.docs
      .map((d) => {
        let score = 0;
        let got = 0;
        for (const { r, w, idf } of weights) {
          const f = d.tf.get(r);
          if (!f) continue;
          score += w * idf * ((f * 2.2) / (f + 1.2 * (0.25 + (0.75 * d.len) / this.avg)));
          got += w * idf;
        }
        return { item: d.item, score: score + bonus(d.item), share: Math.min(1, got / full) };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);
  }
}

export interface Passage {
  slug: string;
  text: string;
  /** Œuvre, division et traducteur. */
  source: string;
  themes: string[];
  /** Passage célèbre, choisi à la main : cité de préférence. */
  famous: boolean;
}

const raw = corpus as unknown as { sources: string[]; passages: Record<string, [string, number, string, number?][]> };

const bySlug = new Map<string, Passage[]>();
for (const [slug, list] of Object.entries(raw.passages))
  bySlug.set(slug, list.map(([text, s, t, f]) => ({ slug, text, source: raw.sources[s], themes: t.split(" "), famous: !!f })));

export const passagesOf = (slug: string): Passage[] => bySlug.get(slug) ?? [];
export const allPassages = (): Passage[] => [...bySlug.values()].flat();

let index: Index<Passage> | null = null;

export interface Found {
  item: Passage;
  score: number;
  share: number;
}

/** Les passages qui répondent à une phrase, avec un avantage à ceux qui traitent les thèmes donnés. */
export function searchPassages(query: string, opts: { slug?: string; themes?: string[] } = {}): Found[] {
  index ??= new Index(allPassages(), (p) => p.text);
  const th = opts.themes ?? [];
  const bonus = (p: Passage) => (th.length && p.themes[0] === th[0] ? 4 : th.some((t) => p.themes.includes(t)) ? 2 : 0) + (p.famous ? 2.5 : 0);
  return index.search(query, bonus).filter((f) => !opts.slug || f.item.slug === opts.slug);
}

/** Un passage assez proche pour être cité, ou rien : mieux vaut se taire que citer à côté. */
export function fittingPassage(query: string, opts: { slug?: string; themes?: string[]; skip?: (p: Passage) => boolean }): Passage | undefined {
  const main = opts.themes?.[0];
  return searchPassages(query, opts).find((f) => {
    if (opts.skip?.(f.item)) return false;
    const onTheme = !!main && f.item.themes.includes(main);
    if (f.item.famous && onTheme) return true;
    return f.share >= 0.75 || (onTheme && f.share >= (f.item.themes[0] === main ? 0.45 : 0.6));
  })?.item;
}
