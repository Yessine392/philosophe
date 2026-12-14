"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Trash2 } from "lucide-react";
import { philosopherBySlug } from "@/data/philosophers";
import { paintingsFor, sceneOf } from "@/data/tableaux";
import {
  clearHistory,
  deleteSession,
  resumeHref,
  sessionSlugs,
  sessionTitle,
  timeAgo,
  useHistory,
  type Session,
} from "@/lib/history";
import { Tableau } from "./Tableau";
import { AvatarStack, KindIcon, kindLabel, stepsLabel } from "./RecentSessions";

const filters = [
  ["tous", "Tous"],
  ["dialogue", "Dialogues"],
  ["cercle", "Cercles"],
  ["agora", "Agora"],
] as const;

function lastWords(s: Session): string {
  let text = "";
  if (s.kind === "dialogue") text = sceneOf([...s.messages].reverse().find((m) => m.role === "assistant")?.content ?? "").body;
  else if (s.kind === "cercle") text = sceneOf(s.voices.find((v) => v.raw)?.raw ?? "").body;
  else text = sceneOf(s.synthesis || s.entries[s.entries.length - 1]?.text || "").body;
  return text.replace(/[*_#>]/g, "").replace(/\s+/g, " ").trim().slice(0, 220);
}

function subtitle(s: Session) {
  const names = sessionSlugs(s).map((slug) => philosopherBySlug[slug]?.name.split(" (")[0] ?? slug);
  if (s.kind === "agora") return `${names[0]} contre ${names[1]}`;
  return names.join(", ");
}

export function Historique() {
  const all = useHistory();
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("tous");
  const [confirmAll, setConfirmAll] = useState(false);
  const list = all.filter((s) => filter === "tous" || s.kind === filter);

  if (!all.length) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-32 text-center">
        <p className="font-display text-2xl text-white/70 italic">Aucun échange pour l&apos;instant.</p>
        <p className="mt-3 text-white/45">Tes dialogues, tes cercles et tes débats apparaîtront ici, prêts à être repris.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/philosophes" className="rounded-full border border-gold-300/40 px-5 py-2.5 text-sm text-gold-200 hover:bg-gold-300/10">
            Dialoguer avec un philosophe
          </Link>
          <Link href="/cercle" className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/70 hover:bg-white/5">
            Ouvrir un cercle
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="glass inline-flex rounded-full p-1">
          {filters.map(([k, label]) => {
            const n = k === "tous" ? all.length : all.filter((s) => s.kind === k).length;
            return (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  filter === k ? "bg-gradient-to-br from-gold-200 to-gold-400 text-ink-950" : "text-white/60 hover:text-white"
                }`}
              >
                {label} <span className={filter === k ? "text-ink-950/60" : "text-white/30"}>{n}</span>
              </button>
            );
          })}
        </div>
        {confirmAll ? (
          <p className="text-xs text-white/50">
            Tout effacer ?{" "}
            <button
              onClick={() => {
                clearHistory();
                setConfirmAll(false);
              }}
              className="ml-2 text-rose-300 hover:text-rose-200"
            >
              Oui, tout effacer
            </button>
            <button onClick={() => setConfirmAll(false)} className="ml-3 text-white/50 hover:text-white">
              Annuler
            </button>
          </p>
        ) : (
          <button onClick={() => setConfirmAll(true)} className="text-xs text-white/30 hover:text-rose-300">
            Effacer l&apos;historique
          </button>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <AnimatePresence initial={false}>
          {list.map((s, i) => (
            <SessionCard key={s.id} session={s} index={i} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SessionCard({ session: s, index }: { session: Session; index: number }) {
  const [confirm, setConfirm] = useState(false);
  const slugs = sessionSlugs(s);
  const first = philosopherBySlug[slugs[0]];
  if (!first) return null;
  const painting = paintingsFor(first)[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, transition: { delay: Math.min(index, 8) * 0.05 } }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="flex flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink-900/80 transition hover:border-gold-300/30"
    >
      <Link href={resumeHref(s)} className="group block">
        <Tableau painting={painting} motifs={[]} seed={index} still className="aspect-[3/1] w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/70 px-3 py-1 text-[11px] text-gold-200 backdrop-blur">
            <KindIcon kind={s.kind} size={12} /> {kindLabel[s.kind]}
          </div>
          <div className="absolute bottom-3 left-4">
            <AvatarStack slugs={slugs} size={36} />
          </div>
        </Tableau>
        <div className="px-5 pt-3">
          <p className="text-xs text-white/45">{subtitle(s)}</p>
          <p className="mt-1 line-clamp-2 font-display text-xl leading-snug text-white group-hover:text-gold-100">{sessionTitle(s)}</p>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/50">{lastWords(s)}</p>
        </div>
      </Link>
      <div className="mt-auto flex items-center gap-3 px-5 pt-4 pb-4 text-xs text-white/40">
        <span>
          {stepsLabel(s)} · {timeAgo(s.updatedAt)}
        </span>
        <span className="flex-1" />
        {confirm ? (
          <>
            <button onClick={() => deleteSession(s.id)} className="text-rose-300 hover:text-rose-200">
              Supprimer
            </button>
            <button onClick={() => setConfirm(false)} className="hover:text-white">
              Annuler
            </button>
          </>
        ) : (
          <button onClick={() => setConfirm(true)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/5 hover:text-rose-300" aria-label="Supprimer cet échange">
            <Trash2 size={14} />
          </button>
        )}
        <Link
          href={resumeHref(s)}
          className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/35 px-3.5 py-1.5 text-gold-100 transition hover:bg-gold-300/10"
        >
          Reprendre <ArrowRight size={13} />
        </Link>
      </div>
    </motion.article>
  );
}
