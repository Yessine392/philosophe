import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { PathIcon } from "@/components/PathIcon";
import { PathProgressBar } from "@/components/PathProgress";
import { Avatar } from "@/components/Avatar";
import { paths } from "@/data/paths";
import { philosopherBySlug } from "@/data/philosophers";

export const metadata: Metadata = { title: "Parcours" };

const groups = [
  {
    kind: "histoire",
    eyebrow: "Histoire de la pensée",
    title: "De l'Ionie à aujourd'hui",
    text: "Sept étapes chronologiques pour comprendre comment chaque époque a repris et transformé les questions des précédentes.",
    paths: paths.filter((p) => p.kind !== "question"),
  },
  {
    kind: "question",
    eyebrow: "Grandes questions",
    title: "Penser par problèmes",
    text: "Morale, politique, connaissance, temps et mort : chaque parcours confronte des penseurs de siècles et de mondes différents.",
    paths: paths.filter((p) => p.kind === "question"),
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Apprendre"
        title={
          <>
            Le chemin <span className="text-gilded italic">vers la sagesse</span>
          </>
        }
      >
        Traverse l&apos;histoire de la pensée siècle après siècle, ou attaque de front les grandes questions. Lis,
        médite, réponds au quiz, entraîne-toi à l&apos;Atelier, puis va discuter avec les philosophes rencontrés.
      </PageHeader>
      {groups.map((group) => (
        <section key={group.kind} className="mb-20">
          <div className="mx-auto mb-8 max-w-5xl px-4 sm:px-6">
            <p className="text-xs tracking-[0.35em] text-gold-300/80 uppercase">{group.eyebrow}</p>
            <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">{group.title}</h2>
            <p className="mt-2 max-w-2xl text-white/50">{group.text}</p>
          </div>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-[27px] hidden w-px bg-gradient-to-b from-gold-300/40 via-white/10 to-transparent sm:block" />
            <div className="space-y-6">
              {group.paths.map((path, i) => {
                const people = [...new Set(path.lessons.flatMap((l) => l.philosophers))];
                return (
                  <Reveal key={path.slug} delay={i * 0.05}>
                    <div className="flex gap-6">
                      <div className="relative z-10 hidden sm:block">
                        <span
                          className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-ink-900 text-white"
                          style={{ boxShadow: `0 0 40px -6px hsl(${path.hue} 80% 60% / 0.5)` }}
                        >
                          <PathIcon name={path.icon} size={22} strokeWidth={1.5} style={{ color: `hsl(${path.hue} 80% 75%)` }} />
                        </span>
                      </div>
                      <Link
                        href={`/parcours/${path.slug}`}
                        className="group glass relative flex-1 overflow-hidden rounded-[2rem] p-7 transition duration-500 hover:-translate-y-0.5 hover:border-white/20 sm:p-8"
                      >
                        <div
                          className="pointer-events-none absolute -top-20 -right-10 h-60 w-60 rounded-full opacity-40 blur-3xl transition group-hover:opacity-70"
                          style={{ background: `hsl(${path.hue} 70% 50% / 0.35)` }}
                        />
                        <div className="relative">
                          <p className="text-xs tracking-[0.3em] text-white/40 uppercase">
                            {group.kind === "histoire" ? `Parcours ${i + 1}` : `Question ${i + 1}`} · {path.subtitle}
                          </p>
                          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">{path.title}</h2>
                          <p className="mt-3 max-w-2xl leading-relaxed text-white/55">{path.description}</p>
                          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex -space-x-2">
                              {people.slice(0, 7).map((s) => (
                                <Avatar key={s} philosopher={philosopherBySlug[s]} size={32} className="rounded-full ring-2 ring-ink-900" />
                              ))}
                            </div>
                            <span className="inline-flex items-center gap-2 text-sm text-gold-200">
                              {path.lessons.length} leçons · {path.lessons.reduce((n, l) => n + l.minutes, 0)} min
                              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                            </span>
                          </div>
                          <div className="mt-6">
                            <PathProgressBar path={path} />
                          </div>
                        </div>
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
        </section>
      ))}
    </>
  );
}
