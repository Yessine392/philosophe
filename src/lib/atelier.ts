import type { QuizQuestion } from "@/lib/types";
import { paths } from "@/data/paths";
import { philosophers } from "@/data/philosophers";
import { concepts } from "@/data/concepts";
import { argumentQuestions, fallacies, fallacyCases } from "@/data/exercises";

/** Une question d'exercice : un QCM, avec éventuellement une source (leçon, philosophe…). */
export interface Exercise extends QuizQuestion {
  /** Petit libellé au-dessus de la question. */
  tag?: string;
  /** Lien pour approfondir. */
  link?: { href: string; label: string };
}

/** Générateur pseudo-aléatoire déterministe (mulberry32) : même graine, même tirage. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedOf(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function shuffle<T>(list: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Mélange les options d'une question en gardant la bonne réponse. */
export function shuffleOptions<Q extends QuizQuestion>(q: Q, rand: () => number = Math.random): Q {
  const order = shuffle(
    q.options.map((_, i) => i),
    rand,
  );
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

/** Construit un QCM à partir d'une bonne réponse et d'un vivier de leurres. */
function choice(correct: string, pool: string[], rand: () => number, n = 4) {
  const distractors = shuffle(
    pool.filter((x) => x !== correct),
    rand,
  ).slice(0, n - 1);
  const options = shuffle([correct, ...distractors], rand);
  return { options, answer: options.indexOf(correct) };
}

/* ───────────── Toutes les questions des leçons ───────────── */

export const lessonQuestions: Exercise[] = paths.flatMap((p) =>
  p.lessons.flatMap((l) =>
    l.quiz.map((q) => ({
      ...q,
      tag: l.title,
      link: { href: `/parcours/${p.slug}/${l.slug}`, label: "Relire la leçon" },
    })),
  ),
);

/** Le défi du jour : cinq questions tirées des leçons et du lexique, les mêmes pour toute la journée. */
export function dailyChallenge(day: string): Exercise[] {
  const rand = rng(seedOf(`defi:${day}`));
  const fromLessons = shuffle(lessonQuestions, rand)
    .slice(0, 3)
    .map((q) => shuffleOptions(q, rand));
  return shuffle([...fromLessons, ...whoSaid(1, rand), ...conceptMatch(1, rand)], rand);
}

/* ───────────── Qui a dit ? ───────────── */

const cleanQuote = (q: string) => q.replace(/\s*\(([^)]*)\)\s*\.?$/, ".").replace(/\.\.$/, ".");
const quoteNote = (q: string) => q.match(/\(([^)]*)\)\s*\.?$/)?.[1];

export function whoSaid(n: number, rand: () => number = Math.random): Exercise[] {
  const pool = philosophers.flatMap((p) => p.quotes.map((quote) => ({ p, quote })));
  return shuffle(pool, rand)
    .slice(0, n)
    .map(({ p, quote }) => {
      // Leurres de préférence pris dans la même époque, pour que la question ait du sens.
      const sameEra = philosophers.filter((x) => x.era === p.era).map((x) => x.name);
      const others = philosophers.map((x) => x.name);
      const { options, answer } = choice(p.name, sameEra.length >= 4 ? sameEra : others, rand);
      const note = quoteNote(quote);
      return {
        tag: "Qui a dit ?",
        q: `« ${cleanQuote(quote)} »`,
        options,
        answer,
        explanation: `${p.name} (${p.dates}), ${p.school.toLowerCase()}.${note ? ` Précision : ${note}.` : ""}`,
        link: { href: `/philosophes/${p.slug}`, label: `Découvrir ${p.name}` },
      };
    });
}

/* ───────────── Notions ───────────── */

export function conceptMatch(n: number, rand: () => number = Math.random): Exercise[] {
  const names = concepts.map((c) => c.name);
  return shuffle(concepts, rand)
    .slice(0, n)
    .map((c) => {
      const { options, answer } = choice(c.name, names, rand);
      return {
        tag: "Quelle notion ?",
        q: c.short,
        options,
        answer,
        explanation: firstSentences(c.body, 220),
        link: { href: `/concepts#${c.slug}`, label: "Voir dans le lexique" },
      };
    });
}

/** Garde les premières phrases entières d'un texte, jusqu'à environ `max` caractères. */
function firstSentences(text: string, max: number) {
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if (out && out.length + s.length > max) break;
    out += s;
  }
  return out.trim();
}

/* ───────────── Sophismes ───────────── */

const fallacyName = Object.fromEntries(fallacies.map((f) => [f.slug, f.name]));

export function fallacyQuiz(n: number, rand: () => number = Math.random): Exercise[] {
  return shuffle(fallacyCases, rand)
    .slice(0, n)
    .map((c) => {
      const { options, answer } = choice(
        fallacyName[c.answer],
        fallacies.map((f) => f.name),
        rand,
      );
      return { tag: "Quel sophisme ?", q: c.text, options, answer, explanation: c.explanation };
    });
}

export function argumentQuiz(n: number, rand: () => number = Math.random): Exercise[] {
  return shuffle(argumentQuestions, rand)
    .slice(0, n)
    .map((q) => ({ ...shuffleOptions(q, rand), tag: "Argumenter" }));
}

/* ───────────── Chronologie ───────────── */

/** Tire des groupes de philosophes aux dates de naissance bien distinctes, à remettre dans l'ordre. */
export function chronologyRounds(rounds: number, size: number, rand: () => number = Math.random) {
  const out: (typeof philosophers)[] = [];
  for (let r = 0; r < rounds; r++) {
    const picked: typeof philosophers = [];
    // On écarte les dates trop incertaines (siècle seulement, dates traditionnelles).
    const datable = philosophers.filter((p) => !/s\.|trad/.test(p.dates));
    for (const p of shuffle(datable, rand)) {
      if (picked.every((x) => Math.abs(x.born - p.born) >= 15)) picked.push(p);
      if (picked.length === size) break;
    }
    out.push(picked);
  }
  return out;
}
