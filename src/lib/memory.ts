"use client";

import { useSyncExternalStore } from "react";
import { philosopherBySlug } from "@/data/philosophers";
import { sceneOf } from "@/data/tableaux";
import { getSessions, timeAgo, type DialogueSession } from "./history";
import { getProgress } from "./progress";
import type { Memory } from "./modes";

/**
 * La mémoire des échanges : les philosophes se souviennent de l'élève.
 * Tout reste dans le navigateur ; seul un court résumé accompagne chaque question.
 */

const KEY = "philosophe:memoire:v1";
const listeners = new Set<() => void>();

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setMemoryEnabled(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    /* préférence gardée pour cette visite seulement */
  }
  listeners.forEach((l) => l());
}

export function useMemoryEnabled(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => true,
  );
}

/** Première phrase, sans markdown ni citation, pour un souvenir compact. */
function gist(text: string, max = 220) {
  const plain = sceneOf(text)
    .body.split("\n")
    .filter((l) => !l.trim().startsWith(">"))
    .join(" ")
    .replace(/[*_#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const first = plain.match(/^[^.!?…]+[.!?…]+/)?.[0] ?? plain;
  return first.length > max ? first.slice(0, max - 1) + "…" : first;
}

/** Ce que le philosophe sait de l'élève, hors du voyage en cours. */
export function memoryFor(slug: string, currentId?: string): Memory | undefined {
  if (!read()) return undefined;
  const sessions = getSessions().filter((s) => s.id !== currentId);
  const past = sessions
    .filter((s): s is DialogueSession => s.kind === "dialogue" && s.slug === slug)
    .slice(0, 3)
    .map((s) => {
      const turns: { q: string; a: string }[] = [];
      for (let i = 0; i < s.messages.length - 1 && turns.length < 3; i++) {
        const m = s.messages[i];
        const r = s.messages[i + 1];
        if (m.role === "user" && r.role === "assistant" && r.content) turns.push({ q: m.content.slice(0, 280), a: gist(r.content) });
      }
      return { when: timeAgo(s.updatedAt), turns };
    })
    .filter((s) => s.turns.length);

  const elsewhere: Memory["elsewhere"] = [];
  for (const s of sessions) {
    if (elsewhere.length >= 4) break;
    if (s.kind === "dialogue" && s.slug !== slug) {
      const q = s.messages.find((m) => m.role === "user")?.content;
      const name = philosopherBySlug[s.slug]?.name;
      if (q && name) elsewhere.push({ name, q: q.slice(0, 180) });
    } else if (s.kind === "cercle") {
      elsewhere.push({ name: "le Cercle", q: s.asked.slice(0, 180) });
    } else if (s.kind === "agora") {
      elsewhere.push({ name: `l'Agora (${philosopherBySlug[s.a]?.name} contre ${philosopherBySlug[s.b]?.name})`, q: s.topic.slice(0, 180) });
    }
  }

  let notes: string[] = [];
  try {
    notes = getProgress()
      .notes.filter((n) => n.source.includes("/"))
      .slice(0, 3)
      .map((n) => gist(n.text.split("\n\n").slice(1).join(" ") || n.text, 260));
  } catch {
    notes = [];
  }

  if (!past.length && !elsewhere.length && !notes.length) return undefined;
  return { past, elsewhere, notes };
}

/** Combien de souvenirs ce philosophe garde de l'élève, pour l'afficher. */
export function memoryCount(slug: string, currentId?: string): number {
  return getSessions().filter((s) => s.id !== currentId && s.kind === "dialogue" && s.slug === slug && s.messages.length > 1).length;
}
