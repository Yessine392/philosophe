/** Ce que le mode bibliothèque sait de chaque philosophe, et comment il le retrouve. */
import { conceptBySlug } from "@/data/concepts";
import { philosopherBySlug, philosophers } from "@/data/philosophers";
import { positionsA } from "@/data/bibliotheque/positions-a";
import { positionsB } from "@/data/bibliotheque/positions-b";
import { positionsC } from "@/data/bibliotheque/positions-c";
import { positionsD } from "@/data/bibliotheque/positions-d";
import { themeById, themes, type Theme } from "@/data/bibliotheque/themes";
import { visAVis } from "@/data/bibliotheque/vis-a-vis";
import type { Concept, Philosopher } from "@/lib/types";
import { normalize, overlap, words } from "./text";

const positions: Record<string, Record<string, string>> = mergePositions(positionsA, positionsB, positionsC, positionsD);

function mergePositions(...all: Record<string, Record<string, string>>[]) {
  const out: Record<string, Record<string, string>> = {};
  for (const block of all) for (const [t, bySlug] of Object.entries(block)) out[t] = { ...(out[t] ?? {}), ...bySlug };
  return out;
}

/** Position d'un philosophe sur un thème, s'il en a une dans la bibliothèque. */
export function positionOf(slug: string, themeId: string): string | undefined {
  return positions[themeId]?.[slug] || undefined;
}

/** Les thèmes sur lesquels ce philosophe a une position. */
export function themesOf(slug: string): Theme[] {
  return themes.filter((t) => positionOf(slug, t.id));
}

/** Les philosophes qui ont une position sur ce thème. */
export function voicesOn(themeId: string): Philosopher[] {
  return Object.keys(positions[themeId] ?? {})
    .filter((s) => positions[themeId][s])
    .map((s) => philosopherBySlug[s])
    .filter(Boolean);
}

function matches(ws: string[], text: string, stem: string): boolean {
  if (stem.includes(" ") || stem.includes("'")) return text.includes(stem);
  if (stem.length <= 3) return ws.includes(stem);
  return ws.some((w) => w.startsWith(stem));
}

/** Les thèmes d'un texte, du plus au moins probable. */
export function detectThemes(text: string): { theme: Theme; score: number }[] {
  const ws = words(text);
  const norm = ` ${normalize(text)} `;
  const extra = /\bia\b/.test(norm) ? ["intelligence artific"] : [];
  return themes
    .map((theme) => {
      let score = 0;
      const tail = ws.slice(-1);
      for (const stem of [...theme.stems, ...extra.filter(() => theme.id === "technique")]) {
        if (!matches(ws, norm, stem)) continue;
        score += stem.length > 5 ? 1.5 : 1;
        // En français, l'objet de la question vient souvent en dernier : « Faut-il respecter les traditions ? »
        if (!stem.includes(" ") && matches(tail, "", stem)) score += 0.5;
      }
      // Le nom même du thème compte double.
      if (ws.some((w) => normalize(theme.label).includes(w) && w.length > 4)) score += 1;
      return { theme, score };
    })
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score);
}

export const theme = (id: string) => themeById[id];

/** Les idées du philosophe, triées selon leur proximité avec la question. */
export function ideasFor(p: Philosopher, text: string): string[] {
  const ws = words(text);
  return [...p.ideas].map((idea, i) => ({ idea, s: overlap(ws, words(idea)) - i * 0.01 })).sort((a, b) => b.s - a.s).map((x) => x.idea);
}

/** La citation attestée la plus proche de la question, avec sa référence si elle est donnée. */
export function quotesFor(p: Philosopher, text: string): { text: string; source: string }[] {
  const ws = words(text);
  return p.quotes
    .map((q, i) => ({ q, s: overlap(ws, words(q)) - i * 0.01 }))
    .sort((a, b) => b.s - a.s)
    .map(({ q }) => splitQuote(p, q));
}

function splitQuote(p: Philosopher, raw: string): { text: string; source: string } {
  let text = raw.trim().replace(/^«\s*|\s*»$/g, "");
  let ref = "";
  const m = text.match(/\s*\(([^()]*(?:\d|[A-Z][a-z]+,|livre|chap|fragment|DK|cité)[^()]*)\)\s*\.?$/);
  if (m) {
    ref = m[1];
    text = text.slice(0, m.index).trim();
  }
  if (!/[.!?…]$/.test(text)) text += ".";
  return { text, source: ref ? `${p.name}, ${ref}` : p.name };
}

/** Les notions du lexique propres à ce philosophe ou liées au thème. */
export function conceptsFor(p: Philosopher, t?: Theme): Concept[] {
  const slugs = t ? [...t.concepts.filter((c) => p.concepts.includes(c)), ...p.concepts, ...t.concepts] : p.concepts;
  return [...new Set(slugs)].map((s) => conceptBySlug[s]).filter(Boolean);
}

/** Un interlocuteur pour éclairer la question : vis-à-vis historique, sinon un autre penseur du thème. */
export function contradictorOn(p: Philosopher, themeId: string | undefined, seed: number): { who: Philosopher; text: string } | null {
  const candidates = visAVis(p.slug)
    .map((s) => philosopherBySlug[s])
    .filter(Boolean);
  if (themeId) {
    const withPos = candidates.find((c) => positionOf(c.slug, themeId));
    if (withPos) return { who: withPos, text: positionOf(withPos.slug, themeId)! };
    const others = voicesOn(themeId).filter((o) => o.slug !== p.slug && (o.school !== p.school || o.era !== p.era));
    if (others.length) {
      const o = others[seed % others.length];
      return { who: o, text: positionOf(o.slug, themeId)! };
    }
  }
  const c = candidates[0];
  return c ? { who: c, text: c.tagline } : null;
}

/** Un philosophe nommé dans le texte (autre que l'interlocuteur). */
export function mentionedPhilosopher(text: string, except: string): Philosopher | undefined {
  const norm = ` ${normalize(text)} `;
  return philosophers.find((p) => {
    if (p.slug === except) return false;
    const names = [p.name, p.name.split(" ").slice(-1)[0], p.slug.replace(/-/g, " ")].map((n) => normalize(n).trim()).filter((n) => n.length > 3);
    return names.some((n) => norm.includes(` ${n} `) || norm.includes(` ${n}'`) || norm.includes(` ${n},`));
  });
}
