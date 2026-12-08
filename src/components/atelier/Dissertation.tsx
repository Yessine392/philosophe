"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { BookmarkPlus, Eye, GraduationCap, Loader2, PenLine } from "lucide-react";
import { dissertationMethod, dissertationSubjects, type DissertationSubject } from "@/data/exercises";
import { philosopherBySlug } from "@/data/philosophers";
import { addNote, recordExercise } from "@/lib/progress";
import { Markdown } from "@/components/Markdown";

type Draft = { terms: string; problem: string; plan: string; intro: string };
const EMPTY: Draft = { terms: "", problem: "", plan: "", intro: "" };
const KEY = "philosophe:dissertation:v1";

function loadDrafts(): Record<string, Draft> {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function saveDraft(slug: string, draft: Draft) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...loadDrafts(), [slug]: draft }));
  } catch {
    /* brouillon gardé seulement en mémoire */
  }
}

export function Dissertation() {
  const [subject, setSubject] = useState<DissertationSubject | null>(null);

  if (!subject) {
    return (
      <div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dissertationMethod.map((m, i) => (
            <div key={m.title} className="rounded-3xl border border-white/[0.08] p-5">
              <p className="font-display text-3xl text-gold-300/60 italic">{i + 1}</p>
              <p className="mt-2 font-display text-lg text-white">{m.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/50">{m.text}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-10 font-display text-2xl text-white">Choisis un sujet</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {dissertationSubjects.map((s) => (
            <button
              key={s.slug}
              onClick={() => setSubject(s)}
              className="group glass rounded-3xl p-6 text-left transition hover:border-gold-300/40"
            >
              <p className="text-xs tracking-[0.25em] text-white/40 uppercase">{s.notion}</p>
              <p className="mt-2 font-display text-2xl leading-snug text-white transition group-hover:text-gold-200">
                {s.subject}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return <Workbench key={subject.slug} subject={subject} onBack={() => setSubject(null)} />;
}

function Workbench({ subject, onBack }: { subject: DissertationSubject; onBack: () => void }) {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    // Reprend le brouillon gardé sur cet appareil.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft({ ...EMPTY, ...loadDrafts()[subject.slug] });
    return () => abort.current?.abort();
  }, [subject.slug]);

  const update = (k: keyof Draft, v: string) => {
    const next = { ...draft, [k]: v };
    setDraft(next);
    setSaved(false);
    saveDraft(subject.slug, next);
  };

  const filled = [draft.terms, draft.problem, draft.plan].filter((x) => x.trim().length > 20).length;

  const askCorrection = async () => {
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    setStatus("loading");
    setFeedback("");
    setError("");
    try {
      const res = await fetch("/api/atelier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: subject.subject, ...draft }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Le professeur est indisponible pour l'instant.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setFeedback(acc);
      }
      setStatus("idle");
      recordExercise(`dissertation:${subject.slug}`, 100);
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setError((e as Error).message);
      setStatus("error");
    }
  };

  const reveal = () => {
    setRevealed(true);
    if (filled >= 2) recordExercise(`dissertation:${subject.slug}`, 60);
  };

  const keep = () => {
    const text = [
      `**Dissertation : ${subject.subject}**`,
      draft.problem && `*Problématique.* ${draft.problem}`,
      draft.plan && `*Plan.*\n${draft.plan}`,
      feedback && `---\n${feedback}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    addNote(text, `atelier/dissertation/${subject.slug}`);
    setSaved(true);
  };

  const field = (k: keyof Draft, label: string, hint: string, rows: number) => (
    <label className="block">
      <span className="font-display text-xl text-white">{label}</span>
      <span className="mt-1 block text-sm text-white/45">{hint}</span>
      <textarea
        value={draft[k]}
        onChange={(e) => update(k, e.target.value)}
        rows={rows}
        className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-ink-950/50 p-4 leading-relaxed text-white placeholder:text-white/30 focus:border-gold-300/40 focus:outline-none"
        placeholder="Écris ici…"
      />
    </label>
  );

  return (
    <div>
      <button onClick={onBack} className="text-sm text-white/50 hover:text-white">
        ← Tous les sujets
      </button>
      <div className="mt-5 rounded-[2rem] border border-gold-300/20 bg-gradient-to-br from-gold-300/[0.07] to-transparent p-7 sm:p-10">
        <p className="text-xs tracking-[0.3em] text-gold-300/80 uppercase">{subject.notion}</p>
        <h3 className="mt-3 font-display text-3xl leading-tight text-white sm:text-4xl">{subject.subject}</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {subject.terms.map((t) => (
            <div key={t.term} className="rounded-2xl border border-white/[0.08] bg-ink-950/30 p-4">
              <p className="font-display text-lg text-gold-200">{t.term}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/55">{t.hint}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass mt-6 space-y-8 rounded-[2rem] p-7 sm:p-10">
        {field("terms", "1. Analyse des termes", "Définis les mots du sujet et ce qu'ils présupposent.", 4)}
        {field("problem", "2. Problématique", "Formule la tension : pourquoi la réponse n'est-elle pas évidente ?", 3)}
        {field("plan", "3. Plan", "Trois parties, chacune avec son idée directrice et un ou deux auteurs.", 6)}
        {field("intro", "4. Introduction (facultatif)", "Accroche, définition, problème, annonce du plan.", 5)}
        <p className="text-xs text-white/35">Ton brouillon est gardé automatiquement sur cet appareil.</p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={reveal}
            disabled={revealed}
            className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 px-5 py-2.5 text-sm text-gold-200 transition enabled:hover:border-gold-300/80 disabled:opacity-40"
          >
            <Eye size={15} /> Voir une proposition de corrigé
          </button>
          <button
            onClick={askCorrection}
            disabled={status === "loading" || filled === 0}
            className="inline-flex items-center gap-2 rounded-full bg-gold-300/90 px-5 py-2.5 text-sm font-medium text-ink-950 transition enabled:hover:bg-gold-200 disabled:opacity-40"
          >
            {status === "loading" ? <Loader2 size={15} className="animate-spin" /> : <GraduationCap size={15} />}
            Faire relire par le professeur
          </button>
        </div>
      </div>

      {(feedback || status === "error") && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass mt-6 rounded-[2rem] p-7 sm:p-10">
          <p className="flex items-center gap-2 text-xs tracking-[0.3em] text-gold-300/80 uppercase">
            <PenLine size={14} /> Relecture
          </p>
          {status === "error" ? (
            <p className="mt-4 text-rose-200/90">{error}</p>
          ) : (
            <div className="prose-philo mt-4 leading-relaxed text-white/80">
              <Markdown text={feedback} />
            </div>
          )}
        </motion.div>
      )}

      {revealed && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass mt-6 rounded-[2rem] p-7 sm:p-10">
          <p className="text-xs tracking-[0.3em] text-gold-300/80 uppercase">Une proposition parmi d&apos;autres</p>
          <p className="mt-4 font-display text-xl leading-relaxed text-white/90 italic">{subject.problem}</p>
          <ol className="mt-8 space-y-6">
            {subject.plan.map((part, i) => (
              <li key={part.title} className="flex gap-4">
                <span className="font-display text-2xl text-gold-300/60 italic">{["I", "II", "III"][i]}</span>
                <div>
                  <p className="font-display text-xl text-white">{part.title}</p>
                  <p className="mt-1.5 leading-relaxed text-white/60">{part.ideas}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {part.philosophers
                      .filter((s) => philosopherBySlug[s])
                      .map((s) => (
                        <Link
                          key={s}
                          href={`/dialogue/${s}?q=${encodeURIComponent(`Je prépare une dissertation : « ${subject.subject} ». Qu'en penses-tu ?`)}`}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60 transition hover:border-gold-300/50 hover:text-gold-200"
                        >
                          Demander à {philosopherBySlug[s].name}
                        </Link>
                      ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      )}

      {(feedback || revealed) && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={keep}
            disabled={saved}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/70 transition enabled:hover:text-white disabled:opacity-50"
          >
            <BookmarkPlus size={15} /> {saved ? "Gardé dans ton carnet ✓" : "Garder dans mon carnet"}
          </button>
        </div>
      )}
    </div>
  );
}
