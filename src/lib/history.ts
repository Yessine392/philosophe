"use client";

import { useSyncExternalStore } from "react";
import type { AgoraFormat, DialogueMode } from "./modes";

/** Historique des échanges : dialogues, cercles et débats, gardés dans le navigateur. */

export type ChatMsg = { role: "user" | "assistant"; content: string };
export type AgoraEntry = { speaker: string; text: string };

export type DialogueSession = {
  id: string;
  kind: "dialogue";
  updatedAt: number;
  slug: string;
  messages: ChatMsg[];
  /** Manière de dialoguer (maïeutique, contradiction…) ; absent = conversation libre. */
  style?: DialogueMode;
};
export type CercleSession = {
  id: string;
  kind: "cercle";
  updatedAt: number;
  asked: string;
  voices: { slug: string; raw: string; reply?: string }[];
  /** Carte du cercle dressée par le professeur. */
  synthesis?: string;
};
export type AgoraSession = {
  id: string;
  kind: "agora";
  updatedAt: number;
  a: string;
  b: string;
  topic: string;
  entries: AgoraEntry[];
  synthesis: string;
  format?: AgoraFormat;
};
export type Session = DialogueSession | CercleSession | AgoraSession;

const KEY = "philosophe:history:v1";
const LIMIT = 80;
const EMPTY: Session[] = [];

let cache: Session[] | null = null;
const listeners = new Set<() => void>();

function load(): Session[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as Session[]) : [];
  } catch {
    cache = [];
  }
  cache = migrate(cache);
  return cache;
}

/** Reprend les dialogues enregistrés avant l'historique (une conversation par philosophe). */
function migrate(list: Session[]): Session[] {
  try {
    if (localStorage.getItem(`${KEY}:migre`)) return list;
    const extra: Session[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k?.startsWith("philosophe:chat:")) continue;
      const slug = k.slice("philosophe:chat:".length);
      const messages = JSON.parse(localStorage.getItem(k) || "[]") as ChatMsg[];
      if (messages.length && !list.some((s) => s.kind === "dialogue" && s.slug === slug)) {
        extra.push({ id: newId(), kind: "dialogue", updatedAt: Date.now() - extra.length - 1, slug, messages });
      }
    }
    localStorage.setItem(`${KEY}:migre`, "1");
    if (!extra.length) return list;
    const merged = [...list, ...extra].sort((x, y) => y.updatedAt - x.updatedAt);
    localStorage.setItem(KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return list;
  }
}

function persist(list: Session[]) {
  cache = list;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Stockage plein : on retire les plus anciens échanges et on réessaie.
    try {
      cache = list.slice(0, Math.floor(list.length / 2));
      localStorage.setItem(KEY, JSON.stringify(cache));
    } catch {
      /* tant pis : l'historique reste en mémoire pour cette visite */
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useHistory(): Session[] {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}

export function getSessions(): Session[] {
  return load();
}

export function getSession(id: string | null | undefined): Session | undefined {
  return id ? load().find((s) => s.id === id) : undefined;
}

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/** Enregistre (ou met à jour) un échange et le place en tête de l'historique. */
export function saveSession(session: Session) {
  const list = load().filter((s) => s.id !== session.id);
  persist([{ ...session, updatedAt: Date.now() }, ...list].slice(0, LIMIT));
}

export function deleteSession(id: string) {
  persist(load().filter((s) => s.id !== id));
}

export function clearHistory() {
  persist([]);
}

/** Lit un paramètre d'adresse, aussi bien dans l'app que dans la version Artifact. */
export function queryParam(name: string): string | null {
  const w = window as Window & { __philoSearch?: string };
  return new URLSearchParams(w.__philoSearch ?? window.location.search).get(name);
}

export function resumeHref(s: Session): string {
  if (s.kind === "dialogue") return `/dialogue/${s.slug}?session=${s.id}`;
  if (s.kind === "cercle") return `/cercle?session=${s.id}`;
  return `/agora?session=${s.id}`;
}

export function sessionSlugs(s: Session): string[] {
  if (s.kind === "dialogue") return [s.slug];
  if (s.kind === "cercle") return s.voices.map((v) => v.slug);
  return [s.a, s.b];
}

export function sessionTitle(s: Session): string {
  if (s.kind === "dialogue") return s.messages.find((m) => m.role === "user")?.content ?? "Dialogue";
  if (s.kind === "cercle") return s.asked;
  return s.topic;
}

export function sessionSteps(s: Session): number {
  if (s.kind === "dialogue") return s.messages.filter((m) => m.role === "assistant").length;
  if (s.kind === "cercle") return s.voices.length;
  return s.entries.length;
}

export function timeAgo(t: number): string {
  const d = (Date.now() - t) / 1000;
  if (d < 60) return "à l'instant";
  if (d < 3600) return `il y a ${Math.floor(d / 60)} min`;
  if (d < 86400) return `il y a ${Math.floor(d / 3600)} h`;
  if (d < 86400 * 2) return "hier";
  if (d < 86400 * 7) return `il y a ${Math.floor(d / 86400)} jours`;
  return new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
}
