"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, RotateCcw, Undo2, X } from "lucide-react";
import { chronologyRounds } from "@/lib/atelier";
import { recordExercise } from "@/lib/progress";
import { Avatar } from "@/components/Avatar";

const ROUNDS = 4;
const SIZE = 5;
const fmt = (y: number) => (y < 0 ? `${-y} av. J.-C.` : `${y}`);

/** Remettre des philosophes dans l'ordre de leur naissance, en touchant leurs noms un à un. */
export function Chronologie() {
  const [rounds, setRounds] = useState(() => chronologyRounds(ROUNDS, SIZE));
  const [round, setRound] = useState(0);
  const [order, setOrder] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [points, setPoints] = useState(0);

  const finished = round >= rounds.length;
  const group = rounds[round] ?? [];
  const truth = [...group].sort((a, b) => a.born - b.born).map((p) => p.slug);
  const correctCount = order.filter((s, i) => truth[i] === s).length;

  const pick = (slug: string) => {
    if (checked || order.includes(slug)) return;
    setOrder((o) => [...o, slug]);
  };

  const check = () => {
    setChecked(true);
    setPoints((p) => p + correctCount);
  };

  const next = () => {
    if (round + 1 >= rounds.length) recordExercise("chronologie", (points / (ROUNDS * SIZE)) * 100);
    setRound((r) => r + 1);
    setOrder([]);
    setChecked(false);
  };

  const restart = () => {
    setRounds(chronologyRounds(ROUNDS, SIZE));
    setRound(0);
    setOrder([]);
    setChecked(false);
    setPoints(0);
  };

  if (finished) {
    return (
      <div className="glass rounded-[2rem] p-8 text-center sm:p-12">
        <p className="text-xs tracking-[0.35em] text-gold-300/80 uppercase">Résultat</p>
        <p className="mt-4 font-display text-7xl font-light text-gilded">
          {points}/{ROUNDS * SIZE}
        </p>
        <p className="mx-auto mt-4 max-w-md font-display text-xl text-white/80 italic">
          {points >= 18 ? "Tu as les siècles en tête : un vrai sens de l'histoire." : points >= 12 ? "Belle intuition du temps long." : "La frise t'attend : quelques promenades et tout se mettra en place."}
        </p>
        <button
          onClick={restart}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-300/90 px-6 py-2.5 text-sm font-medium text-ink-950 transition hover:bg-gold-200"
        >
          <RotateCcw size={15} /> Nouvelle série
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-[2rem] p-6 sm:p-10">
      <div className="flex items-center justify-between text-xs text-white/45">
        <span className="tracking-[0.25em] uppercase">Du plus ancien au plus récent</span>
        <span>
          Série {round + 1} / {rounds.length}
        </span>
      </div>
      <p className="mt-6 font-display text-2xl text-white sm:text-3xl">Touche les philosophes dans l&apos;ordre de leur naissance.</p>

      <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
        {group.map((p) => {
          const pos = order.indexOf(p.slug);
          const placed = pos !== -1;
          const ok = checked && truth[pos] === p.slug;
          return (
            <button
              key={p.slug}
              onClick={() => pick(p.slug)}
              disabled={checked || placed}
              className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition ${
                !placed
                  ? "border-white/10 hover:border-gold-300/50 hover:bg-white/[0.03]"
                  : !checked
                    ? "border-gold-300/40 bg-gold-300/[0.06]"
                    : ok
                      ? "border-emerald-400/60 bg-emerald-400/10"
                      : "border-rose-400/60 bg-rose-400/10"
              }`}
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 font-display text-sm text-gold-200">
                {placed ? pos + 1 : ""}
              </span>
              <Avatar philosopher={p} size={36} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-white">{p.name}</span>
                {checked && <span className="text-xs text-white/50">{p.dates}</span>}
              </span>
              {checked && (ok ? <Check size={16} className="text-emerald-300" /> : <X size={16} className="text-rose-300" />)}
            </button>
          );
        })}
      </div>

      {checked && (
        <motion.ol initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex flex-wrap items-center gap-2 text-sm text-white/60">
          <span className="mr-1 text-white/40">Ordre juste :</span>
          {truth.map((s, i) => {
            const p = group.find((x) => x.slug === s)!;
            return (
              <li key={s} className="flex items-center gap-2">
                {i > 0 && <ArrowRight size={12} className="text-white/30" />}
                <span>
                  {p.name} <span className="text-white/35">({fmt(p.born)})</span>
                </span>
              </li>
            );
          })}
        </motion.ol>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => setOrder((o) => o.slice(0, -1))}
          disabled={checked || order.length === 0}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-white/60 transition enabled:hover:text-white disabled:opacity-30"
        >
          <Undo2 size={14} /> Annuler
        </button>
        {checked ? (
          <button
            onClick={next}
            className="inline-flex items-center gap-2 rounded-full bg-gold-300/90 px-5 py-2.5 text-sm font-medium text-ink-950 transition hover:bg-gold-200"
          >
            {correctCount}/{SIZE} · {round + 1 >= rounds.length ? "Voir mon score" : "Série suivante"} <ArrowRight size={15} />
          </button>
        ) : (
          <button
            onClick={check}
            disabled={order.length < group.length}
            className="rounded-full bg-gold-300/90 px-5 py-2.5 text-sm font-medium text-ink-950 transition enabled:hover:bg-gold-200 disabled:opacity-40"
          >
            Vérifier
          </button>
        )}
      </div>
    </div>
  );
}
