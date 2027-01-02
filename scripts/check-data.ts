import { philosophers, philosopherBySlug } from "../src/data/philosophers";
import { concepts, conceptBySlug } from "../src/data/concepts";
import { paths } from "../src/data/paths";
import { languages, rivals } from "../src/data/philosophers-more";
import { timeline } from "../src/data/timeline";
import { dissertationSubjects, fallacies, fallacyCases, argumentQuestions } from "../src/data/exercises";
import { positionsA } from "../src/data/bibliotheque/positions-a";
import { positionsB } from "../src/data/bibliotheque/positions-b";
import { positionsC } from "../src/data/bibliotheque/positions-c";
import { positionsD } from "../src/data/bibliotheque/positions-d";
import { positionsE } from "../src/data/bibliotheque/positions-e";
import { positionsF } from "../src/data/bibliotheque/positions-f";
import passages from "../src/data/bibliotheque/passages.json";
import { themes } from "../src/data/bibliotheque/themes";
let bad = 0;
const err = (m: string) => { bad++; console.error("✗", m); };
const seen = new Set<string>();
for (const p of philosophers) {
  if (seen.has(p.slug)) err("dup philosopher " + p.slug); seen.add(p.slug);
  for (const c of p.concepts) if (!conceptBySlug[c]) err(`${p.slug} → concept ${c}`);
}
for (const p of philosophers) if (!languages[p.slug]) err(`${p.slug} → langue manquante`);
for (const [s, list] of Object.entries(rivals)) for (const r of [s, ...list]) if (!philosopherBySlug[r]) err(`rivals ${s} → ${r}`);
for (const c of concepts) {
  for (const s of c.philosophers) if (!philosopherBySlug[s]) err(`concept ${c.slug} → philo ${s}`);
  for (const r of c.related) if (!conceptBySlug[r]) err(`concept ${c.slug} → related ${r}`);
}
for (const p of paths) for (const l of p.lessons) {
  for (const s of l.philosophers) if (!philosopherBySlug[s]) err(`lesson ${l.slug} → philo ${s}`);
  for (const q of l.quiz) if (q.answer >= q.options.length) err(`quiz ${l.slug}`);
  for (const c of l.concepts ?? []) if (!conceptBySlug[c]) err(`lesson ${l.slug} → concept ${c}`);
}
for (const e of timeline) if (e.philosopher && !philosopherBySlug[e.philosopher]) err(`frise → philo ${e.philosopher}`);
const pathSlugs = new Set<string>();
for (const p of paths) { if (pathSlugs.has(p.slug)) err("dup path " + p.slug); pathSlugs.add(p.slug); }
for (const d of dissertationSubjects) for (const part of d.plan) for (const s of part.philosophers) if (!philosopherBySlug[s]) err(`dissertation ${d.slug} → philo ${s}`);
for (const f of fallacyCases) if (!fallacies.some((x) => x.slug === f.answer)) err(`sophisme inconnu ${f.answer}`);
for (const q of argumentQuestions) if (q.answer >= q.options.length) err(`argument ${q.q.slice(0, 30)}`);
// Bibliothèque (mode sans IA)
let nPositions = 0;
const perPhilo = new Map<string, number>();
for (const [t, bySlug] of [positionsA, positionsB, positionsC, positionsD, positionsE, positionsF].flatMap((b) => Object.entries(b))) {
  if (!themes.some((x) => x.id === t)) err(`bibliothèque → thème inconnu ${t}`);
  for (const [s, text] of Object.entries(bySlug)) {
    if (!philosopherBySlug[s]) err(`bibliothèque ${t} → philo ${s}`);
    if (!text.trim()) err(`bibliothèque ${t} → ${s} vide`);
    nPositions++;
    perPhilo.set(s, (perPhilo.get(s) ?? 0) + 1);
  }
}
for (const t of themes) for (const c of t.concepts) if (!conceptBySlug[c]) err(`thème ${t.id} → concept ${c}`);
let nPassages = 0;
for (const [s, list] of Object.entries(passages.passages)) {
  if (!philosopherBySlug[s]) err(`passages → philo ${s}`);
  const texts = new Set<string>();
  for (const [text, source, ids] of list as [string, number, string][]) {
    nPassages++;
    const where = `passage ${s} « ${text.slice(0, 50)} »`;
    if (!passages.sources[source]) err(`${where} → source manquante`);
    if (texts.has(text)) err(`${where} → doublon`);
    texts.add(text);
    for (const t of ids.split(" ")) if (!themes.some((x) => x.id === t)) err(`${where} → thème ${t}`);
    if (/\d|[<>{}[\]|*#]|http/.test(text) || text.length < 25 || text.length > 540) err(`${where} → texte mal nettoyé`);
  }
}
const thin = philosophers.filter((p) => (perPhilo.get(p.slug) ?? 0) < 3).map((p) => `${p.slug} (${perPhilo.get(p.slug) ?? 0})`);
if (thin.length) console.warn(`Bibliothèque : moins de 3 positions pour ${thin.join(", ")}`);
console.log(`Bibliothèque : ${themes.length} thèmes, ${nPositions} positions, ${nPassages} passages d'œuvres`);
console.log(`${philosophers.length} philosophes, ${concepts.length} concepts, ${paths.length} parcours, ${paths.reduce((n,p)=>n+p.lessons.length,0)} leçons — ${bad} erreur(s)`);
process.exit(bad ? 1 : 0);
