"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, RotateCcw, Undo2 } from "lucide-react";
import { concepts } from "@/data/concepts";
import { philosopherBySlug } from "@/data/philosophers";
import { dayKey, reviewCard, useProgress, type Progress } from "@/lib/progress";
import { shuffle } from "@/lib/atelier";

const NEW_PER_SESSION = 8;

/** Cartes à revoir aujourd'hui : celles dont l'échéance est passée, puis quelques nouvelles. */
export function dueCards(progress: Progress) {
  const today = dayKey();
  const due = concepts.filter((c) => (progress.review[`concept:${c.slug}`]?.due ?? "9999") <= today);
  const fresh = concepts.filter((c) => !progress.review[`concept:${c.slug}`]);
  return { due, fresh };
}

/** Révisions espacées (méthode de Leitner) sur les notions du lexique. */
export function Revision() {
  const progress = useProgress();
  const [session, setSession] = useState(0);
  // La pile est figée au début de la séance, pour ne pas bouger pendant qu'on révise.
  const deck = useMemo(() => {
    const { due, fresh } = dueCards(progress);
    return [...shuffle(due), ...shuffle(fresh).slice(0, NEW_PER_SESSION)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  const card = deck[index];
  const learned = Object.values(progress.review).filter((r) => r.box >= 3).length;

  const answer = (knew: boolean) => {
    reviewCard(`concept:${card.slug}`, knew);
    if (knew) setKnown((k) => k + 1);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  const restart = () => {
    setSession((s) => s + 1);
    setIndex(0);
    setKnown(0);
    setFlipped(false);
  };

  const stats = (
    <p className="text-sm text-white/45">
      {learned} notion{learned > 1 ? "s" : ""} bien ancrée{learned > 1 ? "s" : ""} sur {concepts.length}
    </p>
  );

  if (!card) {
    return (
      <div className="glass rounded-[2rem] p-8 text-center sm:p-12">
        <p className="text-xs tracking-[0.35em] text-gold-300/80 uppercase">Séance terminée</p>
        <p className="mt-4 font-display text-3xl text-white">
          {deck.length === 0 ? "Rien à revoir aujourd'hui." : `${known} sur ${deck.length} retenues.`}
        </p>
        <p className="mx-auto mt-3 max-w-md text-white/55">
          Les cartes reviennent de plus en plus espacées : 1 jour, 3 jours, une semaine, deux semaines, un mois. Ce que tu
          as oublié revient dès la prochaine séance.
        </p>
        <div className="mt-5">{stats}</div>
        <button
          onClick={restart}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-300/90 px-6 py-2.5 text-sm font-medium text-ink-950 transition hover:bg-gold-200"
        >
          <RotateCcw size={15} /> Relancer une séance
        </button>
      </div>
    );
  }

  const box = progress.review[`concept:${card.slug}`]?.box;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        {stats}
        <span className="text-sm text-white/45">
          {index + 1} / {deck.length}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.button
          key={`${card.slug}-${flipped}`}
          onClick={() => setFlipped((f) => !f)}
          initial={{ opacity: 0, rotateX: -20 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: 20 }}
          transition={{ duration: 0.25 }}
          className="glass relative block min-h-[18rem] w-full overflow-hidden rounded-[2rem] p-8 text-left sm:p-12"
        >
          <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-gold-300/10 blur-3xl" />
          <p className="text-xs tracking-[0.3em] text-gold-300/70 uppercase">
            {flipped ? "Réponse" : box === undefined ? "Nouvelle notion" : `Boîte ${box + 1}`}
          </p>
          {!flipped ? (
            <>
              <p className="mt-6 font-display text-5xl font-light text-white">{card.name}</p>
              <p className="mt-6 text-white/45">Formule pour toi-même ce que signifie cette notion, puis touche la carte.</p>
            </>
          ) : (
            <>
              <p className="mt-5 font-display text-2xl leading-snug text-white">{card.short}</p>
              <p className="mt-4 leading-relaxed text-white/60">{card.body}</p>
              <p className="mt-4 text-sm text-white/40">
                {card.philosophers
                  .map((s) => philosopherBySlug[s]?.name)
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </>
          )}
        </motion.button>
      </AnimatePresence>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/concepts#${card.slug}`} className="text-sm text-gold-200/70 underline-offset-4 hover:underline">
          Ouvrir dans le lexique
        </Link>
        {flipped ? (
          <div className="flex gap-2">
            <button
              onClick={() => answer(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/70 transition hover:border-rose-300/50 hover:text-white"
            >
              <Undo2 size={14} /> À revoir
            </button>
            <button
              onClick={() => answer(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-300/90 px-5 py-2.5 text-sm font-medium text-ink-950 transition hover:bg-gold-200"
            >
              <Check size={14} /> Je savais
            </button>
          </div>
        ) : (
          <button
            onClick={() => setFlipped(true)}
            className="rounded-full border border-gold-300/40 px-5 py-2.5 text-sm text-gold-200 transition hover:border-gold-300/80"
          >
            Retourner la carte
          </button>
        )}
      </div>
    </div>
  );
}
