"use client";

import { useSyncExternalStore } from "react";
import { recordMessage } from "./progress";
import { getSession, newId, saveSession, type CercleSession } from "./history";

/**
 * Le cercle en cours vit hors des composants : il continue de répondre
 * pendant qu'on lit une réponse sur une autre page, puis qu'on revient.
 */

export type VoiceStatus = "attente" | "parle" | "fini" | "erreur";
export type CercleVoice = {
  slug: string;
  raw: string;
  status: VoiceStatus;
  error?: string;
  /** Deuxième tour : sa réponse aux autres. */
  reply?: string;
  replyStatus?: VoiceStatus;
};
export type CercleRun = {
  id: string;
  asked: string;
  voices: CercleVoice[];
  running: boolean;
  /** Carte du cercle par le professeur. */
  synthesis?: string;
  synthStatus?: VoiceStatus;
  synthError?: string;
};

const CONCURRENCY = 3;

let run: CercleRun | null = null;
let controller: AbortController | null = null;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const snapshot = () => run;

export function useCercleRun(): CercleRun | null {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}

export function getCercleRun() {
  return run;
}

function update(id: string, fn: (r: CercleRun) => CercleRun) {
  if (!run || run.id !== id) return;
  run = fn(run);
  emit();
}

function setVoice(id: string, slug: string, patch: Partial<CercleVoice>) {
  update(id, (r) => ({ ...r, voices: r.voices.map((v) => (v.slug === slug ? { ...v, ...patch } : v)) }));
}

function persist(id: string) {
  if (!run || run.id !== id) return;
  const session: CercleSession = {
    id,
    kind: "cercle",
    updatedAt: Date.now(),
    asked: run.asked,
    voices: run.voices.map((v) => ({ slug: v.slug, raw: v.raw, ...(v.reply ? { reply: v.reply } : {}) })),
    ...(run.synthesis && run.synthStatus === "fini" ? { synthesis: run.synthesis } : {}),
  };
  saveSession(session);
}

async function ask(id: string, slug: string, text: string, others: string[], signal: AbortSignal) {
  setVoice(id, slug, { status: "parle", raw: "", error: undefined });
  recordMessage(slug);
  try {
    const res = await fetch("/api/dialogue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, mode: "cercle", others: others.slice(0, 8), messages: [{ role: "user", content: text }] }),
      signal,
    });
    if (!res.ok || !res.body) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Ce philosophe garde le silence.");
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let acc = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      acc += decoder.decode(value, { stream: true });
      setVoice(id, slug, { raw: acc });
    }
    setVoice(id, slug, { status: "fini" });
    persist(id);
  } catch (e) {
    if ((e as Error).name === "AbortError") setVoice(id, slug, { status: run?.voices.find((v) => v.slug === slug)?.raw ? "fini" : "attente" });
    else setVoice(id, slug, { status: "erreur", error: (e as Error).message });
  }
}

async function work(id: string, slugs: string[], text: string) {
  controller?.abort();
  const ctrl = new AbortController();
  controller = ctrl;
  update(id, (r) => ({ ...r, running: true }));
  const all = run?.voices.map((v) => v.slug) ?? slugs;
  const queue = [...slugs];
  const worker = async () => {
    while (queue.length && !ctrl.signal.aborted) {
      const slug = queue.shift()!;
      await ask(id, slug, text, all.filter((s) => s !== slug), ctrl.signal);
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, slugs.length) }, worker));
  update(id, (r) => ({ ...r, running: false }));
  persist(id);
}

/** Soumet une phrase au cercle : chaque philosophe répond à son tour. */
export function startCercle(asked: string, slugs: string[]) {
  const id = newId();
  run = { id, asked, voices: slugs.map((slug) => ({ slug, raw: "", status: "attente" })), running: false };
  emit();
  persist(id);
  void work(id, slugs, asked);
  return id;
}

/** Relance les philosophes qui n'ont pas (encore) répondu. */
export function completeCercle() {
  if (!run || run.running) return;
  const missing = run.voices.filter((v) => v.status !== "fini" || !v.raw).map((v) => v.slug);
  if (missing.length) void work(run.id, missing, run.asked);
}

export function stopCercle() {
  controller?.abort();
}

/** Recharge un cercle enregistré (sauf s'il est justement en cours). */
export function openCercle(id: string): CercleRun | null {
  if (run?.id === id) return run;
  const s = getSession(id);
  if (s?.kind !== "cercle") return null;
  controller?.abort();
  run = {
    id: s.id,
    asked: s.asked,
    voices: s.voices.map((v) => ({
      slug: v.slug,
      raw: v.raw,
      status: v.raw ? "fini" : "attente",
      ...(v.reply ? { reply: v.reply, replyStatus: "fini" as const } : {}),
    })),
    running: false,
    ...(s.synthesis ? { synthesis: s.synthesis, synthStatus: "fini" as const } : {}),
  };
  emit();
  return run;
}

/** Lit une réponse diffusée par une route /api/*. */
async function streamPost(url: string, body: object, signal: AbortSignal, onText: (t: string) => void) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok || !res.body) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Le cercle s'est tu.");
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let acc = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    acc += decoder.decode(value, { stream: true });
    onText(acc);
  }
  return acc;
}

/** Les réponses du premier tour, sans indication de scène, pour les autres voix. */
function firstAnswers(r: CercleRun) {
  return r.voices
    .filter((v) => v.status === "fini" && v.raw)
    .map((v) => ({ slug: v.slug, text: v.raw.replace(/^\s*\[\[[^\]]*\]\]\s*/, "").slice(0, 1600) }));
}

/** Deuxième tour : chaque philosophe lit les autres et leur répond. */
export function startReplies() {
  if (!run || run.running) return;
  const id = run.id;
  const answers = firstAnswers(run);
  if (answers.length < 2) return;
  const slugs = run.voices.filter((v) => v.status === "fini" && v.raw && v.replyStatus !== "fini").map((v) => v.slug);
  if (!slugs.length) return;
  controller?.abort();
  const ctrl = new AbortController();
  controller = ctrl;
  update(id, (r) => ({
    ...r,
    running: true,
    voices: r.voices.map((v) => (slugs.includes(v.slug) ? { ...v, reply: "", replyStatus: "attente" } : v)),
  }));
  const queue = [...slugs];
  const worker = async () => {
    while (queue.length && !ctrl.signal.aborted) {
      const slug = queue.shift()!;
      setVoice(id, slug, { replyStatus: "parle" });
      recordMessage(slug);
      try {
        await streamPost("/api/cercle", { kind: "reponse", asked: run?.asked, slug, answers }, ctrl.signal, (t) => setVoice(id, slug, { reply: t }));
        setVoice(id, slug, { replyStatus: "fini" });
        persist(id);
      } catch (e) {
        if ((e as Error).name === "AbortError") {
          const v = run?.voices.find((x) => x.slug === slug);
          setVoice(id, slug, { replyStatus: v?.reply ? "fini" : undefined });
        } else setVoice(id, slug, { replyStatus: "erreur", reply: (e as Error).message });
      }
    }
  };
  void Promise.all(Array.from({ length: Math.min(CONCURRENCY, slugs.length) }, worker)).then(() => {
    update(id, (r) => ({ ...r, running: false }));
    persist(id);
  });
}

/** Le professeur dresse la carte du cercle. */
export function startSynthesis() {
  if (!run || run.running) return;
  const id = run.id;
  const answers = firstAnswers(run).map((a) => {
    const reply = run?.voices.find((v) => v.slug === a.slug && v.replyStatus === "fini")?.reply;
    return reply ? { ...a, text: `${a.text}\n\n(Au second tour : ${reply.replace(/^\s*\[\[[^\]]*\]\]\s*/, "").slice(0, 700)})` } : a;
  });
  if (answers.length < 2) return;
  controller?.abort();
  const ctrl = new AbortController();
  controller = ctrl;
  update(id, (r) => ({ ...r, running: true, synthesis: "", synthStatus: "parle", synthError: undefined }));
  streamPost("/api/cercle", { kind: "synthese", asked: run.asked, answers }, ctrl.signal, (t) => update(id, (r) => ({ ...r, synthesis: t })))
    .then(() => update(id, (r) => ({ ...r, synthStatus: "fini" })))
    .catch((e) => {
      if ((e as Error).name === "AbortError") update(id, (r) => ({ ...r, synthStatus: r.synthesis ? "fini" : undefined }));
      else update(id, (r) => ({ ...r, synthStatus: "erreur", synthError: (e as Error).message }));
    })
    .finally(() => {
      update(id, (r) => ({ ...r, running: false }));
      persist(id);
    });
}
