import { philosophers } from "@/data/philosophers";
import { concepts } from "@/data/concepts";
import { paths } from "@/data/paths";

export type SearchKind = "page" | "philosophe" | "concept" | "lecon";

export interface SearchItem {
  kind: SearchKind;
  title: string;
  subtitle: string;
  href: string;
  /** Texte normalisé dans lequel on cherche. */
  haystack: string;
  /** Teinte pour la pastille (philosophes, parcours). */
  hue?: number;
  slug?: string;
}

export function norm(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

const pages: Omit<SearchItem, "haystack">[] = [
  { kind: "page", title: "Accueil", subtitle: "Retour au commencement", href: "/" },
  { kind: "page", title: "Parcours", subtitle: "Apprendre pas à pas, leçon après leçon", href: "/parcours" },
  { kind: "page", title: "Philosophes", subtitle: "Le panthéon, de toutes les époques", href: "/philosophes" },
  { kind: "page", title: "Le Cercle", subtitle: "Une phrase, plusieurs philosophes répondent", href: "/cercle" },
  { kind: "page", title: "L'Agora", subtitle: "Faire débattre deux penseurs", href: "/agora" },
  { kind: "page", title: "Concepts", subtitle: "Le lexique du philosophe", href: "/concepts" },
  { kind: "page", title: "Frise", subtitle: "Vingt-cinq siècles en un regard", href: "/frise" },
  { kind: "page", title: "Mes échanges", subtitle: "Reprendre un dialogue, un cercle, un débat", href: "/historique" },
  { kind: "page", title: "Mon carnet", subtitle: "Mes notes, ma progression", href: "/carnet" },
];

export const searchIndex: SearchItem[] = [
  ...pages.map((p) => ({ ...p, haystack: norm(`${p.title} ${p.subtitle}`) })),
  ...philosophers.map((p) => ({
    kind: "philosophe" as const,
    title: p.name,
    subtitle: `${p.dates} · ${p.school}`,
    href: `/philosophes/${p.slug}`,
    hue: p.hue,
    slug: p.slug,
    haystack: norm([p.name, p.school, p.place, p.tagline, ...p.ideas, ...p.works].join(" ")),
  })),
  ...concepts.map((c) => ({
    kind: "concept" as const,
    title: c.name,
    subtitle: c.short,
    href: `/concepts#${c.slug}`,
    haystack: norm(`${c.name} ${c.short}`),
  })),
  ...paths.flatMap((p) =>
    p.lessons.map((l) => ({
      kind: "lecon" as const,
      title: l.title,
      subtitle: `${p.title} · ${l.minutes} min`,
      href: `/parcours/${p.slug}/${l.slug}`,
      hue: p.hue,
      haystack: norm(`${l.title} ${p.title} ${p.subtitle}`),
    })),
  ),
];

/** Classement simple : début de titre > mot du titre > ailleurs. */
export function search(query: string, limit = 24): SearchItem[] {
  const q = norm(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of searchIndex) {
    if (!words.every((w) => item.haystack.includes(w))) continue;
    const t = norm(item.title);
    let score = 0;
    if (t.startsWith(q)) score += 100;
    else if (t.split(/[\s'’-]+/).some((w) => w.startsWith(words[0]))) score += 60;
    else if (t.includes(q)) score += 40;
    score += { page: 8, philosophe: 6, concept: 4, lecon: 2 }[item.kind];
    scored.push({ item, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.item);
}
