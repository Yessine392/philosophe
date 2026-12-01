"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import type { Exercise } from "@/lib/atelier";
import { recordExercise } from "@/lib/progress";

/** Enchaîne des QCM un par un, affiche l'explication, puis le score final. */
export function ExerciseRunner({
  id,
  make,
  verdicts = defaultVerdicts,
}: {
  /** Identifiant de l'exercice (pour garder le meilleur score). */
  id: string;
  /** Fabrique une nouvelle série de questions (rappelée à chaque « Recommencer »). */
  make: () => Exercise[];
  verdicts?: (pct: number) => string;
}) {
  const [questions, setQuestions] = useState(make);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const finished = index >= questions.length;
  const q = questions[index];

  const choose = (i: number) => {
    if (chosen !== null) return;
    setChosen(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    const last = index + 1 >= questions.length;
    if (last) recordExercise(id, (score / questions.length) * 100);
    setChosen(null);
    setIndex((i) => i + 1);
  };

  const restart = () => {
    setQuestions(make());
    setIndex(0);
    setChosen(null);
    setScore(0);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-[2rem] p-8 text-center sm:p-12"
      >
        <p className="text-xs tracking-[0.35em] text-gold-300/80 uppercase">Résultat</p>
        <p className="mt-4 font-display text-7xl font-light text-gilded">
          {score}/{questions.length}
        </p>
        <p className="mx-auto mt-4 max-w-md font-display text-xl text-white/80 italic">{verdicts(pct)}</p>
        <button
          onClick={restart}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-300/90 px-6 py-2.5 text-sm font-medium text-ink-950 transition hover:bg-gold-200"
        >
          <RotateCcw size={15} /> Nouvelle série
        </button>
      </motion.div>
    );
  }

  return (
    <div className="glass rounded-[2rem] p-6 sm:p-10">
      <div className="flex items-center justify-between gap-4 text-xs text-white/45">
        <span className="tracking-[0.25em] uppercase">{q.tag ?? "Question"}</span>
        <span>
          {index + 1} / {questions.length}
        </span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold-200 to-gold-400 transition-all duration-500"
          style={{ width: `${(index / questions.length) * 100}%` }}
        />
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          <p className="mt-8 font-display text-2xl leading-snug text-white sm:text-3xl">{q.q}</p>
          <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {q.options.map((o, oi) => {
              const isAnswer = oi === q.answer;
              const isChosen = chosen === oi;
              const state =
                chosen === null
                  ? "border-white/10 hover:border-gold-300/50 hover:bg-white/[0.03]"
                  : isAnswer
                    ? "border-emerald-400/60 bg-emerald-400/10 text-white"
                    : isChosen
                      ? "border-rose-400/60 bg-rose-400/10 text-white"
                      : "border-white/5 opacity-50";
              return (
                <button
                  key={oi}
                  onClick={() => choose(oi)}
                  disabled={chosen !== null}
                  className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-white/80 transition ${state}`}
                >
                  {o}
                  {chosen !== null && isAnswer && <Check size={16} className="shrink-0 text-emerald-300" />}
                  {isChosen && !isAnswer && <X size={16} className="shrink-0 text-rose-300" />}
                </button>
              );
            })}
          </div>
          {chosen !== null && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
              <p className="leading-relaxed text-white/60">{q.explanation}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                {q.link ? (
                  <Link href={q.link.href} className="text-sm text-gold-200/80 underline-offset-4 hover:underline">
                    {q.link.label}
                  </Link>
                ) : (
                  <span />
                )}
                <button
                  onClick={next}
                  autoFocus
                  className="inline-flex items-center gap-2 rounded-full bg-gold-300/90 px-5 py-2.5 text-sm font-medium text-ink-950 transition hover:bg-gold-200"
                >
                  {index + 1 >= questions.length ? "Voir mon score" : "Question suivante"} <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function defaultVerdicts(pct: number) {
  if (pct === 100) return "Sans faute. Socrate lui-même chercherait une autre question.";
  if (pct >= 70) return "Très solide. Il reste une ou deux nuances à méditer.";
  if (pct >= 40) return "Un bon début : relis les explications, puis retente ta chance.";
  return "Savoir qu'on ne sait pas, c'est déjà commencer. Recommence !";
}
