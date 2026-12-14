"use client";

import { useSyncExternalStore } from "react";

export interface Progress {
  /** clé « parcours/leçon » → meilleur score au quiz (0–3) */
  lessons: Record<string, number>;
  /** slugs des philosophes avec qui l'on a dialogué */
  met: string[];
  messages: number;
  debates: number;
  notes: { id: string; text: string; source: string; date: string }[];
  /** Jours d'activité (AAAA-MM-JJ, heure locale), pour la série de jours. */
  days: string[];
  /** Exercices de l'Atelier : identifiant → meilleur score (en %). */
  exercises: Record<string, number>;
  /** Cartes de révision : identifiant → boîte de Leitner et date de prochaine révision. */
  review: Record<string, { box: number; due: string }>;
}

const KEY = "philosophe:progress:v1";
export const EMPTY_PROGRESS: Progress = { lessons: {}, met: [], messages: 0, debates: 0, notes: [], days: [], exercises: {}, review: {} };
const EMPTY = EMPTY_PROGRESS;

let cache: Progress = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): Progress {
  if (loaded) return cache;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) cache = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* stockage indisponible : on garde la progression en mémoire */
  }
  listeners.forEach((l) => l());
}

export function updateProgress(fn: (p: Progress) => Progress) {
  write(fn(read()));
}

/** Date locale au format AAAA-MM-JJ. */
export function dayKey(d = new Date()) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const j = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${j}`;
}

/** Ajoute le jour courant aux jours d'activité (sans doublon, 400 jours gardés). */
function withToday(p: Progress): Progress {
  const today = dayKey();
  return p.days.includes(today) ? p : { ...p, days: [...p.days, today].slice(-400) };
}

/** Nombre de jours consécutifs d'activité jusqu'à aujourd'hui (ou hier, si la journée n'a pas encore commencé). */
export function streakOf(p: Progress) {
  // Sans activité, inutile de lire l'horloge (et le rendu serveur reste stable).
  if (p.days.length === 0) return 0;
  const set = new Set(p.days);
  const d = new Date();
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function recordExercise(id: string, pct: number) {
  updateProgress((p) =>
    withToday({ ...p, exercises: { ...p.exercises, [id]: Math.max(Math.round(pct), p.exercises[id] ?? 0) } }),
  );
}

/** Intervalles (en jours) des boîtes de Leitner 0 à 5. */
const BOX_DAYS = [0, 1, 3, 7, 16, 35];

export function reviewCard(id: string, knew: boolean) {
  updateProgress((p) => {
    const box = knew ? Math.min((p.review[id]?.box ?? 0) + 1, BOX_DAYS.length - 1) : 0;
    const due = new Date();
    due.setDate(due.getDate() + (knew ? BOX_DAYS[box] : 0));
    return withToday({ ...p, review: { ...p.review, [id]: { box, due: dayKey(due) } } });
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function xpOf(p: Progress) {
  const lessonXp = Object.values(p.lessons).reduce((n, score) => n + 40 + score * 20, 0);
  const exerciseXp = Object.values(p.exercises).reduce((n, pct) => n + 15 + Math.round(pct / 4), 0);
  const reviewXp = Object.values(p.review).reduce((n, r) => n + r.box * 3, 0);
  return lessonXp + exerciseXp + reviewXp + p.met.length * 25 + p.messages * 5 + p.debates * 30 + p.notes.length * 10;
}

export const ranks = [
  { min: 0, title: "Curieux", hint: "Tout commence par l'étonnement." },
  { min: 120, title: "Apprenti", hint: "Tu as franchi le seuil de l'Académie." },
  { min: 400, title: "Disciple", hint: "Tes questions deviennent plus fines." },
  { min: 900, title: "Dialecticien", hint: "Tu sais éprouver une thèse." },
  { min: 1600, title: "Philosophe", hint: "Tu aimes la sagesse et tu la cherches." },
  { min: 2600, title: "Sage", hint: "Tu as conversé avec les siècles." },
];

export function rankOf(xp: number) {
  let i = 0;
  for (let k = 0; k < ranks.length; k++) if (xp >= ranks[k].min) i = k;
  const next = ranks[i + 1];
  const pct = next ? (xp - ranks[i].min) / (next.min - ranks[i].min) : 1;
  return { ...ranks[i], index: i, next, pct };
}

export function recordMessage(slug: string) {
  updateProgress((p) => withToday({
    ...p,
    messages: p.messages + 1,
    met: p.met.includes(slug) ? p.met : [...p.met, slug],
  }));
}

export function recordLesson(key: string, score: number) {
  updateProgress((p) => withToday({
    ...p,
    lessons: { ...p.lessons, [key]: Math.max(score, p.lessons[key] ?? 0) },
  }));
}

export function recordDebate() {
  updateProgress((p) => withToday({ ...p, debates: p.debates + 1 }));
}

export function addNote(text: string, source: string) {
  updateProgress((p) => ({
    ...p,
    notes: [
      { id: Math.random().toString(36).slice(2), text, source, date: new Date().toISOString() },
      ...p.notes,
    ].slice(0, 200),
  }));
}

export function removeNote(id: string) {
  updateProgress((p) => ({ ...p, notes: p.notes.filter((n) => n.id !== id) }));
}

/** Lecture ponctuelle, hors composant (mémoire des échanges). */
export function getProgress(): Progress {
  return read();
}
