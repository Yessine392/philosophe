"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CalendarCheck,
  Feather,
  Flame,
  Hourglass,
  Layers,
  Quote,
  ShieldAlert,
  Sparkles,
  Swords,
  type LucideIcon,
} from "lucide-react";
import { dayKey, streakOf, useProgress } from "@/lib/progress";
import { argumentQuiz, conceptMatch, dailyChallenge, fallacyQuiz, lessonQuestions, shuffle, shuffleOptions, whoSaid } from "@/lib/atelier";
import { ExerciseRunner } from "./ExerciseRunner";
import { Chronologie } from "./Chronologie";
import { Revision, dueCards } from "./Revision";
import { Dissertation } from "./Dissertation";
import { PageHeader } from "@/components/PageHeader";

interface Workshop {
  id: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  hue: number;
  group: "jour" | "connaitre" | "raisonner" | "ecrire";
  render: () => ReactNode;
}

const workshops: Workshop[] = [
  {
    id: "defi",
    title: "Le défi du jour",
    tagline: "Cinq questions, les mêmes pour tous aujourd'hui. Reviens demain pour garder ta série.",
    icon: CalendarCheck,
    hue: 42,
    group: "jour",
    render: () => <ExerciseRunner id={`defi:${dayKey()}`} make={() => dailyChallenge(dayKey())} />,
  },
  {
    id: "revisions",
    title: "Révisions espacées",
    tagline: "Des cartes de notions qui reviennent juste avant que tu les oublies.",
    icon: Layers,
    hue: 200,
    group: "jour",
    render: () => <Revision />,
  },
  {
    id: "qui-a-dit",
    title: "Qui a dit ?",
    tagline: "Une phrase célèbre, quatre penseurs : retrouve l'auteur.",
    icon: Quote,
    hue: 330,
    group: "connaitre",
    render: () => <ExerciseRunner id="qui-a-dit" make={() => whoSaid(10)} />,
  },
  {
    id: "notions",
    title: "Notions et définitions",
    tagline: "Une définition, quatre notions du lexique : laquelle est la bonne ?",
    icon: Brain,
    hue: 268,
    group: "connaitre",
    render: () => <ExerciseRunner id="notions" make={() => conceptMatch(10)} />,
  },
  {
    id: "chronologie",
    title: "Les siècles en ordre",
    tagline: "Remets cinq philosophes dans l'ordre de leur naissance.",
    icon: Hourglass,
    hue: 24,
    group: "connaitre",
    render: () => <Chronologie />,
  },
  {
    id: "grand-quiz",
    title: "Le grand quiz",
    tagline: "Douze questions tirées de toutes les leçons des parcours.",
    icon: Sparkles,
    hue: 50,
    group: "connaitre",
    render: () => (
      <ExerciseRunner
        id="grand-quiz"
        make={() =>
          shuffle(lessonQuestions)
            .slice(0, 12)
            .map((q) => shuffleOptions(q))
        }
      />
    ),
  },
  {
    id: "sophismes",
    title: "Chasse aux sophismes",
    tagline: "Repère le piège caché dans des raisonnements du quotidien.",
    icon: ShieldAlert,
    hue: 4,
    group: "raisonner",
    render: () => <ExerciseRunner id="sophismes" make={() => fallacyQuiz(8)} />,
  },
  {
    id: "arguments",
    title: "L'art d'argumenter",
    tagline: "Déduction, induction, prémisses cachées, objections : les outils du raisonnement.",
    icon: Swords,
    hue: 160,
    group: "raisonner",
    render: () => <ExerciseRunner id="arguments" make={() => argumentQuiz(8)} />,
  },
  {
    id: "dissertation",
    title: "Atelier de dissertation",
    tagline: "Analyse un sujet, trouve le problème, construis ton plan, puis fais-toi relire.",
    icon: Feather,
    hue: 36,
    group: "ecrire",
    render: () => <Dissertation />,
  },
];

const groups = [
  { id: "jour", title: "Chaque jour" },
  { id: "connaitre", title: "Connaître les penseurs" },
  { id: "raisonner", title: "Raisonner juste" },
  { id: "ecrire", title: "Écrire en philosophe" },
] as const;

export function Atelier() {
  const params = useSearchParams();
  const router = useRouter();
  const progress = useProgress();
  const current = workshops.find((w) => w.id === params.get("ex"));

  const streak = streakOf(progress);
  const today = dayKey();
  const dailyDone = progress.exercises[`defi:${today}`] !== undefined;
  const { due } = useMemo(() => dueCards(progress), [progress]);
  const best = (w: Workshop) =>
    w.id === "defi"
      ? progress.exercises[`defi:${today}`]
      : w.id === "dissertation"
        ? Object.entries(progress.exercises).filter(([k]) => k.startsWith("dissertation:")).length || undefined
        : w.id === "revisions"
          ? undefined
          : progress.exercises[w.id];

  if (current) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-32 sm:px-6">
        <Link href="/atelier" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white">
          <ArrowLeft size={16} /> L&apos;Atelier
        </Link>
        <div className="mt-8 flex items-center gap-4">
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-ink-900"
            style={{ boxShadow: `0 0 50px -8px hsl(${current.hue} 80% 60% / 0.55)` }}
          >
            <current.icon size={24} strokeWidth={1.5} style={{ color: `hsl(${current.hue} 80% 75%)` }} />
          </span>
          <div>
            <h1 className="font-display text-4xl font-light text-white sm:text-5xl">{current.title}</h1>
            <p className="mt-1 text-white/50">{current.tagline}</p>
          </div>
        </div>
        <div className="mt-10">{current.render()}</div>
      </div>
    );
  }

  return (
    <>
    <PageHeader
      eyebrow="L'Atelier"
      title={
        <>
          S&apos;exercer <span className="text-gilded italic">à penser</span>
        </>
      }
    >
      On ne devient pas philosophe en lisant seulement : on s&apos;entraîne. Défi du jour, révisions espacées, chasse
      aux sophismes, art d&apos;argumenter et atelier de dissertation.
    </PageHeader>
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={<Flame size={18} />} value={`${streak} jour${streak > 1 ? "s" : ""}`} label="série en cours">
          {streak === 0 ? "Fais un exercice ou une leçon aujourd'hui pour l'allumer." : "Chaque jour de pratique l'entretient."}
        </Stat>
        <Stat icon={<CalendarCheck size={18} />} value={dailyDone ? "Relevé ✓" : "À relever"} label="défi du jour">
          {dailyDone ? `Score : ${progress.exercises[`defi:${today}`]} %` : "Cinq questions, deux minutes."}
        </Stat>
        <Stat icon={<Layers size={18} />} value={`${due.length} carte${due.length > 1 ? "s" : ""}`} label="à réviser">
          {Object.keys(progress.review).length === 0 ? "Commence tes premières révisions." : "Les notions qui t'attendent aujourd'hui."}
        </Stat>
      </div>

      {groups.map((g) => (
        <section key={g.id} className="mt-14">
          <h2 className="font-display text-2xl text-white">{g.title}</h2>
          <div className={`mt-5 grid gap-4 ${g.id === "ecrire" ? "" : "sm:grid-cols-2"}`}>
            {workshops
              .filter((w) => w.group === g.id)
              .map((w, i) => {
                const score = best(w);
                return (
                  <motion.button
                    key={w.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => router.push(`/atelier?ex=${w.id}`)}
                    className="group glass relative overflow-hidden rounded-[2rem] p-7 text-left transition duration-500 hover:-translate-y-0.5 hover:border-white/20"
                  >
                    <div
                      className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full opacity-40 blur-3xl transition group-hover:opacity-70"
                      style={{ background: `hsl(${w.hue} 70% 50% / 0.35)` }}
                    />
                    <div className="relative flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/15 bg-ink-900">
                        <w.icon size={20} strokeWidth={1.5} style={{ color: `hsl(${w.hue} 80% 75%)` }} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-2xl text-white">{w.title}</h3>
                          {score !== undefined && (
                            <span className="rounded-full border border-gold-300/40 bg-gold-300/10 px-2.5 py-0.5 text-[11px] text-gold-200">
                              {w.id === "dissertation" ? `${score} sujet${score > 1 ? "s" : ""} travaillé${score > 1 ? "s" : ""}` : `meilleur : ${score} %`}
                            </span>
                          )}
                          {w.id === "revisions" && due.length > 0 && (
                            <span className="rounded-full bg-gold-300 px-2.5 py-0.5 text-[11px] font-medium text-ink-950">
                              {due.length} à revoir
                            </span>
                          )}
                        </div>
                        <p className="mt-2 leading-relaxed text-white/55">{w.tagline}</p>
                      </div>
                      <ArrowRight size={18} className="mt-2 hidden text-gold-300 transition group-hover:translate-x-1 sm:block" />
                    </div>
                  </motion.button>
                );
              })}
          </div>
        </section>
      ))}
    </div>
    </>
  );
}

function Stat({ icon, value, label, children }: { icon: ReactNode; value: string; label: string; children: ReactNode }) {
  return (
    <div className="glass rounded-[2rem] p-6">
      <div className="flex items-center gap-2 text-gold-300">
        {icon}
        <span className="text-xs tracking-[0.25em] text-white/45 uppercase">{label}</span>
      </div>
      <p className="mt-3 font-display text-3xl text-white">{value}</p>
      <p className="mt-1 text-sm text-white/45">{children}</p>
    </div>
  );
}
