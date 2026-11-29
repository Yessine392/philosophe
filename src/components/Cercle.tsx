"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Bookmark, BookmarkCheck, Check, Search, Shuffle, Sparkles, Square, Users, X } from "lucide-react";
import type { Philosopher } from "@/lib/types";
import { philosophers, philosopherBySlug } from "@/data/philosophers";
import { eraById } from "@/data/eras";
import { motifs as motifLabels, paintingsFor, parseScene, sceneOf } from "@/data/tableaux";
import { addNote, recordMessage } from "@/lib/progress";
import { Avatar } from "./Avatar";
import { Markdown } from "./Markdown";
import { Tableau } from "./Tableau";
import { RecentSessions } from "./RecentSessions";
import { getSession, newId, queryParam, saveSession } from "@/lib/history";

const MAX = 5;
const CONCURRENCY = 2;

const examples = [
  "Je ne sais pas si je suis libre.",
  "Le bonheur est-il un droit ?",
  "Faut-il avoir peur de la mort ?",
  "Une intelligence artificielle peut-elle penser ?",
  "Aimer, est-ce se perdre ?",
  "Le travail rend-il heureux ?",
];

/** Tirage au sort qui privilégie des époques et des traditions différentes. */
function draw(count: number): string[] {
  const pool = [...philosophers].sort(() => Math.random() - 0.5);
  const picked: Philosopher[] = [];
  const eras = new Set<string>();
  for (const p of pool) {
    if (picked.length >= count) break;
    if (!eras.has(p.era)) {
      picked.push(p);
      eras.add(p.era);
    }
  }
  for (const p of pool) {
    if (picked.length >= count) break;
    if (!picked.includes(p)) picked.push(p);
  }
  return picked.sort((a, b) => a.born - b.born).map((p) => p.slug);
}

type Voice = { slug: string; raw: string; status: "attente" | "parle" | "fini" | "erreur"; error?: string };

const noop = () => () => {};

export function Cercle() {
  const params = useSearchParams();
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  if (!isClient) return <div className="min-h-[40rem]" />;
  return <CercleInner key={params.get("session") ?? "nouveau"} />;
}

function CercleInner() {
  const [restored] = useState(() => {
    const s = getSession(queryParam("session"));
    return s?.kind === "cercle" ? s : undefined;
  });
  const sessionRef = useRef(restored?.id ?? "");
  const [sentence, setSentence] = useState(restored?.asked ?? "");
  const [mode, setMode] = useState<"hasard" | "choix">("hasard");
  const [count, setCount] = useState(3);
  const [drawn, setDrawn] = useState<string[]>(() => draw(3));
  const [chosen, setChosen] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState(restored?.asked ?? "");
  const [voices, setVoices] = useState<Voice[]>(
    () => restored?.voices.map((v) => ({ slug: v.slug, raw: v.raw, status: v.raw ? "fini" : "erreur", error: v.raw ? undefined : "Pas de réponse enregistrée." })) ?? [],
  );
  const voicesRef = useRef(voices);
  voicesRef.current = voices;
  const [kept, setKept] = useState<Set<string>>(new Set());
  const [running, setRunning] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const selection = mode === "hasard" ? drawn : chosen;
  const sorted = useMemo(() => [...philosophers].sort((a, b) => a.born - b.born), []);
  const filtered = sorted.filter((p) => {
    const q = query.trim().toLowerCase();
    return !q || p.name.toLowerCase().includes(q) || p.school.toLowerCase().includes(q) || eraById[p.era].name.toLowerCase().includes(q);
  });

  const setVoice = (slug: string, patch: Partial<Voice>) =>
    setVoices((vs) => vs.map((v) => (v.slug === slug ? { ...v, ...patch } : v)));

  const toggle = (slug: string) =>
    setChosen((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : c.length >= MAX ? c : [...c, slug]));

  const changeCount = (n: number) => {
    setCount(n);
    setDrawn(draw(n));
  };

  /** Enregistre le cercle dans l'historique à chaque voix terminée. */
  function record(text: string, slug: string, raw: string) {
    const voicesNow = voicesRef.current.map((v) => ({ slug: v.slug, raw: v.slug === slug ? raw : v.raw }));
    saveSession({ id: sessionRef.current, kind: "cercle", updatedAt: Date.now(), asked: text, voices: voicesNow });
  }

  async function ask(slug: string, text: string, others: string[], signal: AbortSignal) {
    setVoice(slug, { status: "parle" });
    recordMessage(slug);
    try {
      const res = await fetch("/api/dialogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, mode: "cercle", others, messages: [{ role: "user", content: text }] }),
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
        setVoice(slug, { raw: acc });
      }
      setVoice(slug, { status: "fini" });
      record(text, slug, acc);
    } catch (e) {
      if ((e as Error).name === "AbortError") setVoice(slug, { status: "fini" });
      else setVoice(slug, { status: "erreur", error: (e as Error).message });
    }
  }

  async function submit(text = sentence) {
    const t = text.trim().slice(0, 600);
    if (!t || running || !selection.length) return;
    const slugs = [...selection];
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setAsked(t);
    sessionRef.current = newId();
    setKept(new Set());
    setVoices(slugs.map((slug) => ({ slug, raw: "", status: "attente" })));
    setRunning(true);
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);

    const queue = [...slugs];
    const worker = async () => {
      while (queue.length && !controller.signal.aborted) {
        const slug = queue.shift()!;
        await ask(slug, t, slugs.filter((s) => s !== slug), controller.signal);
      }
    };
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, slugs.length) }, worker));
    setRunning(false);
  }

  const keep = (v: Voice) => {
    const body = sceneOf(v.raw).body;
    if (!body || kept.has(v.slug)) return;
    addNote(`*Au Cercle : « ${asked} »*\n\n${body}`, v.slug);
    setKept(new Set(kept).add(v.slug));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 sm:px-6">
      {/* La phrase */}
      <div className="mx-auto max-w-3xl">
        <RecentSessions kind="cercle" exclude={asked ? sessionRef.current : undefined} />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="glass rounded-[2rem] p-3 focus-within:border-gold-300/40"
        >
          <textarea
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            rows={2}
            maxLength={600}
            placeholder="Écris une phrase, une question, une intuition…"
            className="w-full resize-none bg-transparent px-4 pt-3 font-display text-2xl leading-snug text-white placeholder:text-white/30 focus:outline-none sm:text-3xl"
          />
          <div className="flex flex-wrap items-center gap-2 px-2 pb-1">
            {examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setSentence(ex)}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50 transition hover:border-gold-300/40 hover:text-gold-100"
              >
                {ex}
              </button>
            ))}
          </div>
        </form>

        {/* Qui répond */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="glass inline-flex rounded-full p-1">
              {(
                [
                  ["hasard", "Au hasard", Shuffle],
                  ["choix", "Je choisis", Users],
                ] as const
              ).map(([m, label, Icon]) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                    mode === m ? "bg-gradient-to-br from-gold-200 to-gold-400 text-ink-950" : "text-white/60 hover:text-white"
                  }`}
                >
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>
            {mode === "hasard" ? (
              <div className="flex items-center gap-2">
                <span className="text-xs tracking-wider text-white/40 uppercase">Voix</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => changeCount(n)}
                    className={`grid h-9 w-9 place-items-center rounded-full border font-display text-lg transition ${
                      count === n ? "border-gold-300/70 bg-gold-300/15 text-gold-100" : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-white/45">
                <span className="font-display text-lg text-gold-200">{chosen.length}</span> / {MAX} choisis
              </p>
            )}
          </div>

          <AnimatePresence mode="wait">
            {mode === "hasard" ? (
              <motion.div
                key="hasard"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
              >
                {drawn.map((slug, i) => {
                  const p = philosopherBySlug[slug];
                  return (
                    <motion.div
                      key={slug}
                      initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ delay: i * 0.07, type: "spring", damping: 16 }}
                      className="flex w-24 flex-col items-center text-center"
                    >
                      <Avatar philosopher={p} size={64} />
                      <span className="mt-2 line-clamp-2 text-xs leading-tight text-white/75">{p.name}</span>
                      <span className="text-[10px] text-white/35">{eraById[p.era].name}</span>
                    </motion.div>
                  );
                })}
                <button
                  onClick={() => setDrawn(draw(count))}
                  className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-full border border-dashed border-gold-300/40 text-[10px] text-gold-200/80 transition hover:border-gold-300/80 hover:text-gold-100"
                  aria-label="Nouveau tirage"
                >
                  <Shuffle size={18} /> Retirer
                </button>
              </motion.div>
            ) : (
              <motion.div key="choix" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-6">
                <div className="flex min-h-12 flex-wrap items-center gap-2">
                  {chosen.length === 0 && <p className="text-sm text-white/40">Choisis jusqu&apos;à cinq penseurs ci-dessous.</p>}
                  {chosen.map((slug) => {
                    const p = philosopherBySlug[slug];
                    return (
                      <button
                        key={slug}
                        onClick={() => toggle(slug)}
                        className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-gold-300/10 py-1 pr-3 pl-1 text-sm text-gold-100"
                      >
                        <Avatar philosopher={p} size={28} /> {p.name.split(" (")[0]} <X size={14} className="text-gold-200/70" />
                      </button>
                    );
                  })}
                </div>
                <div className="glass mt-4 flex items-center gap-2 rounded-full px-4 py-2.5">
                  <Search size={16} className="text-white/40" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Chercher un philosophe, une école, une époque…"
                    className="flex-1 bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                  />
                </div>
                <div className="scrollbar-none mt-4 grid max-h-80 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-5 md:grid-cols-6">
                  {filtered.map((p) => {
                    const on = chosen.includes(p.slug);
                    const full = !on && chosen.length >= MAX;
                    return (
                      <button
                        key={p.slug}
                        onClick={() => toggle(p.slug)}
                        disabled={full}
                        className={`relative flex flex-col items-center rounded-2xl border px-1 py-3 text-center transition ${
                          on ? "border-gold-300/60 bg-gold-300/10" : "border-transparent hover:border-white/10 hover:bg-white/[0.04]"
                        } disabled:opacity-30`}
                      >
                        <Avatar philosopher={p} size={44} />
                        <span className="mt-1.5 line-clamp-2 text-[11px] leading-tight text-white/75">{p.name}</span>
                        {on && (
                          <span className="absolute top-1.5 right-1.5 grid h-5 w-5 place-items-center rounded-full bg-gold-300 text-ink-950">
                            <Check size={12} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 flex justify-center">
            {running ? (
              <button
                onClick={() => abortRef.current?.abort()}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-white transition hover:bg-white/20"
              >
                <Square size={14} fill="currentColor" /> Interrompre le cercle
              </button>
            ) : (
              <button
                onClick={() => submit()}
                disabled={!sentence.trim() || !selection.length}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-200 to-gold-400 px-7 py-3.5 font-medium text-ink-950 shadow-lg shadow-gold-400/20 transition enabled:hover:scale-[1.03] disabled:opacity-30"
              >
                <Sparkles size={17} /> Soumettre au cercle
                {selection.length > 0 && <span className="text-ink-950/60">· {selection.length} voix</span>}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Les réponses */}
      <div ref={resultsRef} className="scroll-mt-28">
        {voices.length > 0 && (
          <>
            <motion.p
              key={asked}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-20 max-w-3xl text-center font-display text-3xl leading-snug text-white/90 italic sm:text-4xl"
            >
              «&nbsp;{asked}&nbsp;»
            </motion.p>
            <div className="hairline mx-auto mt-8 mb-10 max-w-xs" />
            <div
              className={`grid gap-6 ${
                voices.length === 1 ? "mx-auto max-w-2xl" : voices.length === 2 || voices.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"
              }`}
            >
              {voices.map((v, i) => (
                <VoiceCard key={`${asked}-${v.slug}`} voice={v} index={i} asked={asked} kept={kept.has(v.slug)} onKeep={() => keep(v)} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function VoiceCard({ voice, index, asked, kept, onKeep }: { voice: Voice; index: number; asked: string; kept: boolean; onKeep: () => void }) {
  const p = philosopherBySlug[voice.slug];
  const painting = paintingsFor(p)[0];
  const live = voice.status === "parle";
  const scene = live ? parseScene(voice.raw) : sceneOf(voice.raw);
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col overflow-hidden rounded-[1.75rem] border border-gold-300/15 bg-ink-900/80 shadow-2xl shadow-black/40"
    >
      <Tableau painting={painting} motifs={scene.motifs} seed={index + 3} className="aspect-[16/9] w-full shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5">
          <Avatar philosopher={p} size={48} className="shadow-xl shadow-black/60" />
          <div className="min-w-0">
            <p className="truncate font-display text-xl leading-tight text-white drop-shadow">{p.name}</p>
            <p className="truncate text-xs text-white/55">
              {p.dates} · {p.school}
            </p>
          </div>
        </div>
      </Tableau>
      <div className="flex flex-1 flex-col p-6 pt-4">
        <div className="flex-1 text-[0.98rem] leading-[1.75] text-white/85">
          {voice.status === "erreur" ? (
            <p className="text-sm text-rose-200">{voice.error}</p>
          ) : scene.body ? (
            <>
              <Markdown text={scene.body} />
              {live && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-gold-300" />}
            </>
          ) : (
            <p className="inline-flex items-center gap-2 font-display text-white/45 italic">
              {voice.status === "attente" ? "attend son tour de parole" : "réfléchit"}
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold-300/70" style={{ animationDelay: `${d * 0.2}s` }} />
              ))}
            </p>
          )}
        </div>
        {voice.status === "fini" && scene.body && (
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            {scene.motifs.map((m) => (
              <span key={m} className="rounded-full border border-gold-300/25 px-2.5 py-0.5 text-[11px] text-gold-200/80">
                {motifLabels[m]}
              </span>
            ))}
            <span className="flex-1" />
            <button onClick={onKeep} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-white/45 transition hover:bg-white/5 hover:text-gold-200">
              {kept ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
              {kept ? "Gardé" : "Garder"}
            </button>
            <Link
              href={`/dialogue/${p.slug}?q=${encodeURIComponent(asked)}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/30 px-3 py-1 text-xs text-gold-100 transition hover:bg-gold-300/10"
            >
              Poursuivre en voyage <ArrowRight size={13} />
            </Link>
          </div>
        )}
      </div>
    </motion.article>
  );
}
