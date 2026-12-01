"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpenText,
  Check,
  Download,
  Map as MapIcon,
  Maximize2,
  MessagesSquare,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
  Square,
  Users,
  X,
} from "lucide-react";
import type { Philosopher } from "@/lib/types";
import { philosophers, philosopherBySlug } from "@/data/philosophers";
import { eraById } from "@/data/eras";
import { motifs as motifLabels, paintingsFor, parseScene, sceneOf } from "@/data/tableaux";
import { addNote } from "@/lib/progress";
import { Avatar } from "./Avatar";
import { Markdown } from "./Markdown";
import { Tableau } from "./Tableau";
import { RecentSessions } from "./RecentSessions";
import { queryParam } from "@/lib/history";
import {
  completeCercle,
  getCercleRun,
  openCercle,
  startCercle,
  startReplies,
  startSynthesis,
  stopCercle,
  useCercleRun,
  type CercleVoice,
} from "@/lib/cercleRun";
import { downloadCercle } from "@/lib/download";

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

type Voice = CercleVoice;

const COUNTS = [1, 3, 5, 8, 12];
const ALL = philosophers.length;

const noop = () => () => {};

export function Cercle() {
  const params = useSearchParams();
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  if (!isClient) return <div className="min-h-[40rem]" />;
  return <CercleInner key={params.get("session") ?? "nouveau"} />;
}

function CercleInner() {
  // Un cercle demandé par l'adresse est rechargé depuis l'historique ; sinon on garde celui en cours.
  const [initial] = useState(() => {
    const sid = queryParam("session");
    return sid ? openCercle(sid) : getCercleRun();
  });
  const run = useCercleRun() ?? initial;
  const [sentence, setSentence] = useState(initial?.asked ?? "");
  const [mode, setMode] = useState<"hasard" | "choix">("hasard");
  const [count, setCount] = useState(3);
  const [drawn, setDrawn] = useState<string[]>(() => draw(3));
  const [chosen, setChosen] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [kept, setKept] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const voices = run?.voices ?? [];
  const asked = run?.asked ?? "";
  const running = !!run?.running;
  const done = voices.filter((v) => v.status === "fini" && v.raw).length;
  const missing = voices.length - done;
  const replied = voices.filter((v) => v.replyStatus === "fini" && v.reply).length;
  const canReply = !running && done >= 2 && replied < done;
  const synthesis = run?.synthesis ?? "";
  const synthStatus = run?.synthStatus;

  const selection = mode === "hasard" ? drawn : chosen;
  const sorted = useMemo(() => [...philosophers].sort((a, b) => a.born - b.born), []);
  const filtered = sorted.filter((p) => {
    const q = query.trim().toLowerCase();
    return !q || p.name.toLowerCase().includes(q) || p.school.toLowerCase().includes(q) || eraById[p.era].name.toLowerCase().includes(q);
  });

  const toggle = (slug: string) => setChosen((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : [...c, slug]));

  const changeCount = (n: number) => {
    setCount(n);
    setDrawn(n >= ALL ? sorted.map((p) => p.slug) : draw(n));
  };

  function submit(text = sentence) {
    const t = text.trim().slice(0, 600);
    if (!t || running || !selection.length) return;
    setKept(new Set());
    startCercle(t, [...selection]);
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  const keep = (v: Voice) => {
    const body = sceneOf(v.raw).body;
    if (!body || kept.has(v.slug)) return;
    addNote(`*Au Cercle : « ${asked} »*\n\n${body}`, v.slug);
    setKept(new Set(kept).add(v.slug));
  };

  async function download() {
    if (!run) return;
    setSaving("…");
    const ok = await downloadCercle(run.asked, run.voices, run.synthStatus === "fini" ? run.synthesis : undefined);
    setSaving(ok ? "Téléchargé" : "Téléchargement refusé");
    setTimeout(() => setSaving(null), 2500);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 sm:px-6">
      {/* La phrase */}
      <div className="mx-auto max-w-3xl">
        <RecentSessions kind="cercle" exclude={run?.id} />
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
                <span className="hidden text-xs tracking-wider text-white/40 uppercase sm:inline">Voix</span>
                {[...COUNTS, ALL].map((n) => (
                  <button
                    key={n}
                    onClick={() => changeCount(n)}
                    className={`grid h-9 min-w-9 place-items-center rounded-full border px-2 font-display text-lg transition ${
                      count === n ? "border-gold-300/70 bg-gold-300/15 text-gold-100" : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {n === ALL ? <span className="font-sans text-xs">Tous</span> : n}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-3 text-sm text-white/45">
                <span>
                  <span className="font-display text-lg text-gold-200">{chosen.length}</span> choisi{chosen.length > 1 ? "s" : ""}
                </span>
                <button onClick={() => setChosen(sorted.map((p) => p.slug))} className="rounded-full border border-white/10 px-3 py-1 text-xs hover:border-gold-300/40 hover:text-gold-100">
                  Tous les philosophes
                </button>
                {chosen.length > 0 && (
                  <button onClick={() => setChosen([])} className="text-xs hover:text-white">
                    Vider
                  </button>
                )}
              </div>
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
                {drawn.length > 12 && (
                  <div className="flex w-full flex-wrap justify-center gap-1.5">
                    {drawn.map((slug) => (
                      <Avatar key={slug} philosopher={philosopherBySlug[slug]} size={34} />
                    ))}
                    <p className="mt-2 w-full text-center text-sm text-white/50">Les {drawn.length} philosophes de l&apos;application répondront, des présocratiques à aujourd&apos;hui.</p>
                  </div>
                )}
                {drawn.length <= 12 && drawn.map((slug, i) => {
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
                  {chosen.length === 0 && <p className="text-sm text-white/40">Choisis autant de penseurs que tu veux ci-dessous.</p>}
                  {chosen.length > 12 && <AvatarStackWide slugs={chosen} />}
                  {chosen.length <= 12 && chosen.map((slug) => {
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
                    return (
                      <button
                        key={p.slug}
                        onClick={() => toggle(p.slug)}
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
                onClick={() => stopCercle()}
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
            <div className="mx-auto mt-8 mb-10 flex max-w-3xl flex-col items-center gap-4">
              <div className="flex w-full max-w-md items-center gap-3 text-xs text-white/50">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-200 transition-all duration-700" style={{ width: `${(done / Math.max(1, voices.length)) * 100}%` }} />
                </div>
                <span>
                  {done} / {voices.length} réponse{voices.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {done > 0 && run && (
                  <Link
                    href={`/cercle/lecture?session=${run.id}&voix=${voices.find((v) => v.status === "fini" && v.raw)?.slug ?? voices[0].slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 px-4 py-2 text-sm text-gold-100 transition hover:bg-gold-300/10"
                  >
                    <BookOpenText size={15} /> Lire une à une
                  </Link>
                )}
                {done > 0 && (
                  <button onClick={download} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:bg-white/5">
                    <Download size={15} /> {saving ?? "Télécharger les réponses"}
                  </button>
                )}
                {canReply && (
                  <button
                    onClick={() => startReplies()}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-200 to-gold-400 px-4 py-2 text-sm font-medium text-ink-950 transition hover:scale-[1.03]"
                  >
                    <MessagesSquare size={15} /> {replied ? "Finir le second tour" : "Qu'ils se répondent"}
                  </button>
                )}
                {!running && done >= 2 && synthStatus !== "fini" && (
                  <button
                    onClick={() => startSynthesis()}
                    className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 px-4 py-2 text-sm text-gold-100 transition hover:bg-gold-300/10"
                  >
                    <MapIcon size={15} /> Carte du cercle
                  </button>
                )}
                {!running && missing > 0 && (
                  <button onClick={() => completeCercle()} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:bg-white/5">
                    <RotateCw size={15} /> Faire répondre les {missing} manquant{missing > 1 ? "s" : ""}
                  </button>
                )}
              </div>
            </div>
            <div
              className={`grid gap-6 ${
                voices.length === 1 ? "mx-auto max-w-2xl" : voices.length === 2 || voices.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"
              }`}
            >
              {voices.map((v, i) => (
                <VoiceCard key={`${run?.id}-${v.slug}`} voice={v} index={i} asked={asked} sessionId={run?.id ?? ""} kept={kept.has(v.slug)} onKeep={() => keep(v)} />
              ))}
            </div>
            {(synthesis || synthStatus === "parle" || synthStatus === "erreur") && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-[2rem] border border-gold-300/25 bg-gradient-to-b from-gold-300/[0.07] to-ink-900/80 p-7 shadow-2xl shadow-black/40 sm:p-10"
              >
                <p className="flex items-center gap-2 text-[11px] tracking-[0.3em] text-gold-300/85 uppercase">
                  <MapIcon size={14} /> Carte du cercle
                </p>
                <h3 className="mt-2 font-display text-3xl font-light text-white">Ce que le cercle a révélé</h3>
                <div className="mt-6 text-[0.98rem] leading-[1.75] text-white/85">
                  {synthStatus === "erreur" ? (
                    <p className="text-sm text-rose-200">{run?.synthError}</p>
                  ) : synthesis ? (
                    <Markdown text={synthesis} />
                  ) : (
                    <p className="animate-pulse-soft font-display text-white/45 italic">Le professeur relit chaque réponse…</p>
                  )}
                </div>
                {synthStatus === "fini" && (
                  <button
                    onClick={() => {
                      addNote(`*Carte du cercle : « ${asked} »*\n\n${synthesis}`, "cercle");
                      setKept(new Set(kept).add("__carte"));
                    }}
                    disabled={kept.has("__carte")}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-white/50 transition hover:bg-white/5 hover:text-gold-200 disabled:opacity-60"
                  >
                    {kept.has("__carte") ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                    {kept.has("__carte") ? "Gardée dans ton carnet" : "Garder la carte"}
                  </button>
                )}
              </motion.section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function AvatarStackWide({ slugs }: { slugs: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {slugs.map((slug) => (
        <Avatar key={slug} philosopher={philosopherBySlug[slug]} size={28} />
      ))}
    </div>
  );
}

function VoiceCard({
  voice,
  index,
  asked,
  sessionId,
  kept,
  onKeep,
}: {
  voice: Voice;
  index: number;
  asked: string;
  sessionId: string;
  kept: boolean;
  onKeep: () => void;
}) {
  const p = philosopherBySlug[voice.slug];
  const painting = paintingsFor(p)[0];
  const live = voice.status === "parle";
  const scene = live ? parseScene(voice.raw) : sceneOf(voice.raw);
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 6) * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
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
        {voice.replyStatus && (
          <div className="mt-5 rounded-2xl border border-gold-300/15 bg-gold-300/[0.05] p-4">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] tracking-[0.25em] text-gold-300/80 uppercase">
              <MessagesSquare size={12} /> Au second tour
            </p>
            <div className="text-[0.93rem] leading-[1.7] text-white/80">
              {voice.replyStatus === "erreur" ? (
                <p className="text-sm text-rose-200">{voice.reply}</p>
              ) : voice.reply ? (
                <>
                  <Markdown text={sceneOf(voice.reply).body} />
                  {voice.replyStatus === "parle" && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-gold-300" />}
                </>
              ) : (
                <p className="font-display text-white/40 italic">{voice.replyStatus === "attente" ? "lit les autres réponses…" : "prépare sa réplique…"}</p>
              )}
            </div>
          </div>
        )}
        {voice.status === "fini" && scene.body && (
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            {scene.motifs.map((m) => (
              <span key={m} className="rounded-full border border-gold-300/25 px-2.5 py-0.5 text-[11px] text-gold-200/80">
                {motifLabels[m]}
              </span>
            ))}
            <span className="flex-1" />
            <Link
              href={`/cercle/lecture?session=${sessionId}&voix=${p.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-white/45 transition hover:bg-white/5 hover:text-gold-200"
            >
              <Maximize2 size={13} /> Ouvrir
            </Link>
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
