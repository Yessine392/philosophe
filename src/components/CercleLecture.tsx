"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, Download, Users } from "lucide-react";
import { philosopherBySlug } from "@/data/philosophers";
import { motifs as motifLabels, paintingsFor, parseScene, sceneOf } from "@/data/tableaux";
import { addNote } from "@/lib/progress";
import { useHistory } from "@/lib/history";
import { useCercleRun, type CercleVoice } from "@/lib/cercleRun";
import { downloadCercle } from "@/lib/download";
import { Avatar } from "./Avatar";
import { Markdown } from "./Markdown";
import { Tableau } from "./Tableau";

const noop = () => () => {};

/** Une réponse du Cercle en pleine page, avec précédent / suivant. */
export function CercleLecture() {
  const params = useSearchParams();
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  if (!isClient) return <div className="min-h-[100svh]" />;
  return <Lecture sessionId={params.get("session") ?? ""} voix={params.get("voix") ?? ""} />;
}

function Lecture({ sessionId, voix }: { sessionId: string; voix: string }) {
  const router = useRouter();
  const run = useCercleRun();
  const history = useHistory();
  const [kept, setKept] = useState(false);
  const [saving, setSaving] = useState<string | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const live = run?.id === sessionId ? run : null;
  const saved = history.find((s) => s.id === sessionId && s.kind === "cercle");
  const asked = live?.asked ?? (saved?.kind === "cercle" ? saved.asked : "");
  const voices: CercleVoice[] =
    live?.voices ??
    (saved?.kind === "cercle" ? saved.voices.map((v) => ({ slug: v.slug, raw: v.raw, status: v.raw ? "fini" : "attente", ...(v.reply ? { reply: v.reply, replyStatus: "fini" as const } : {}) })) : []);

  const index = Math.max(0, voices.findIndex((v) => v.slug === voix));
  const voice = voices[index];
  const prev = voices[index - 1];
  const next = voices[index + 1];
  const href = (slug: string) => `/cercle/lecture?session=${sessionId}&voix=${slug}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, textarea")) return;
      if (e.key === "ArrowLeft" && prev) router.push(href(prev.slug));
      if (e.key === "ArrowRight" && next) router.push(href(next.slug));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    stripRef.current?.querySelector('[data-current="true"]')?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);

  if (!voice) {
    return (
      <div className="mx-auto max-w-xl px-4 pt-48 pb-32 text-center">
        <p className="font-display text-2xl text-white/70 italic">Ce cercle est introuvable.</p>
        <Link href="/cercle" className="mt-6 inline-block rounded-full border border-gold-300/40 px-5 py-2.5 text-sm text-gold-200 hover:bg-gold-300/10">
          Retour au Cercle
        </Link>
      </div>
    );
  }

  const p = philosopherBySlug[voice.slug];
  const painting = paintingsFor(p)[0];
  const streaming = voice.status === "parle";
  const scene = streaming ? parseScene(voice.raw) : sceneOf(voice.raw);

  const keep = () => {
    if (!scene.body || kept) return;
    addNote(`*Au Cercle : « ${asked} »*\n\n${scene.body}`, p.slug);
    setKept(true);
  };

  const download = async () => {
    setSaving("…");
    const ok = await downloadCercle(asked, voices, live?.synthesis ?? (saved?.kind === "cercle" ? saved.synthesis : undefined));
    setSaving(ok ? "Téléchargé" : "Refusé");
    setTimeout(() => setSaving(null), 2500);
  };

  return (
    <div className="relative">
      <div className="fixed inset-0 -z-0">
        <Tableau key={p.slug} painting={painting} motifs={scene.motifs} seed={index + 11} className="tableau-reveal h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/40 to-ink-950/95" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-4 pt-28 pb-48 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            href={`/cercle?session=${sessionId}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink-950/60 px-4 py-2 text-sm text-white/70 backdrop-blur transition hover:text-white"
          >
            <Users size={15} /> Tout le cercle
          </Link>
          <p className="rounded-full bg-ink-950/60 px-4 py-2 text-xs tracking-[0.25em] text-gold-200/90 uppercase backdrop-blur">
            {index + 1} / {voices.length}
          </p>
        </div>

        <motion.p
          key={`q-${sessionId}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center font-display text-2xl leading-snug text-white/90 italic drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-3xl"
        >
          «&nbsp;{asked}&nbsp;»
        </motion.p>

        <motion.article
          key={p.slug}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-[1.75rem] border border-gold-300/20 bg-ink-950/75 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-9"
        >
          <div className="mb-5 flex items-center gap-4">
            <Avatar philosopher={p} size={56} />
            <div className="min-w-0">
              <h1 className="font-display text-2xl leading-tight text-white sm:text-3xl">{p.name}</h1>
              <p className="text-xs text-white/50">
                {p.dates} · {p.school}
              </p>
            </div>
          </div>
          <div className="voyage-text text-[1.06rem] leading-[1.8] text-white/88">
            {voice.status === "erreur" ? (
              <p className="text-sm text-rose-200">{voice.error}</p>
            ) : scene.body ? (
              <>
                <Markdown text={scene.body} />
                {streaming && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-gold-300" />}
              </>
            ) : (
              <p className="font-display text-white/50 italic">{voice.status === "attente" ? "Attend son tour de parole…" : "Réfléchit…"}</p>
            )}
          </div>
          {voice.reply && voice.replyStatus !== "erreur" && (
            <div className="mt-6 rounded-2xl border border-gold-300/15 bg-gold-300/[0.05] p-5">
              <p className="mb-2 text-[10px] tracking-[0.25em] text-gold-300/80 uppercase">Au second tour</p>
              <div className="text-[0.98rem] leading-[1.75] text-white/82">
                <Markdown text={sceneOf(voice.reply).body} />
              </div>
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            {scene.motifs.map((m) => (
              <span key={m} className="rounded-full border border-gold-300/25 px-2.5 py-0.5 text-[11px] text-gold-200/80">
                {motifLabels[m]}
              </span>
            ))}
            <span className="mr-auto text-[11px] text-white/35 italic">{painting.style}</span>
            {scene.body && !streaming && (
              <>
                <button onClick={keep} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-white/50 hover:bg-white/5 hover:text-gold-200">
                  {kept ? <BookmarkCheck size={14} /> : <Bookmark size={14} />} {kept ? "Gardé" : "Garder"}
                </button>
                <button onClick={download} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-white/50 hover:bg-white/5 hover:text-gold-200">
                  <Download size={14} /> {saving ?? "Tout télécharger"}
                </button>
                <Link
                  href={`/dialogue/${p.slug}?q=${encodeURIComponent(asked)}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/30 px-3 py-1 text-xs text-gold-100 hover:bg-gold-300/10"
                >
                  Poursuivre en voyage <ArrowRight size={13} />
                </Link>
              </>
            )}
          </div>
        </motion.article>
      </div>

      {/* Précédent / suivant */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-ink-950 via-ink-950/90 to-transparent px-3 pt-10 pb-4">
        <div className="mx-auto flex max-w-4xl items-center gap-2">
          {prev ? (
            <Link
              href={href(prev.slug)}
              className="glass flex shrink-0 items-center gap-2 rounded-full bg-ink-950/70 py-2 pr-4 pl-2 text-sm text-white/80 transition hover:border-gold-300/40 hover:text-white"
              aria-label={`Réponse précédente : ${philosopherBySlug[prev.slug].name}`}
            >
              <ChevronLeft size={18} />
              <Avatar philosopher={philosopherBySlug[prev.slug]} size={28} />
              <span className="hidden max-w-[9rem] truncate md:inline">{philosopherBySlug[prev.slug].name.split(" (")[0]}</span>
            </Link>
          ) : (
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white/20">
              <ArrowLeft size={18} />
            </span>
          )}
          <div ref={stripRef} className="scrollbar-none flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto px-1 py-1">
            {voices.map((v, i) => (
              <Link
                key={v.slug}
                href={href(v.slug)}
                data-current={i === index}
                className={`shrink-0 rounded-full transition ${i === index ? "scale-110 ring-2 ring-gold-300" : v.raw ? "opacity-70 hover:opacity-100" : "opacity-30"}`}
                aria-label={philosopherBySlug[v.slug].name}
              >
                <Avatar philosopher={philosopherBySlug[v.slug]} size={30} />
              </Link>
            ))}
          </div>
          {next ? (
            <Link
              href={href(next.slug)}
              className="flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-br from-gold-200 to-gold-400 py-2 pr-2 pl-4 text-sm font-medium text-ink-950 transition hover:scale-[1.03]"
              aria-label={`Réponse suivante : ${philosopherBySlug[next.slug].name}`}
            >
              <span className="hidden max-w-[9rem] truncate md:inline">{philosopherBySlug[next.slug].name.split(" (")[0]}</span>
              <Avatar philosopher={philosopherBySlug[next.slug]} size={28} />
              <ChevronRight size={18} />
            </Link>
          ) : (
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white/20">
              <ArrowRight size={18} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
