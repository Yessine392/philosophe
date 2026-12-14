"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Landmark } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Avatar } from "@/components/Avatar";
import { eras, traditionById, traditions } from "@/data/eras";
import { philosophers, philosopherBySlug } from "@/data/philosophers";
import { timeline, type TimelineEvent } from "@/data/timeline";
import type { Philosopher, TraditionId } from "@/lib/types";

const fmt = (y: number) => (y < 0 ? `${-y} av. J.-C.` : `${y}`);

type Item = { year: number; person?: Philosopher; event?: TimelineEvent };

/** Frise chronologique : philosophes, œuvres et événements, filtrables par tradition. */
export function Frise() {
  const [tradition, setTradition] = useState<TraditionId | "toutes">("toutes");
  const [showEvents, setShowEvents] = useState(true);

  const keep = (t?: TraditionId) => tradition === "toutes" || t === tradition;
  const eventTradition = (e: TimelineEvent) => e.tradition ?? philosopherBySlug[e.philosopher ?? ""]?.tradition;

  return (
    <>
      <div className="sticky top-20 z-20 mx-auto mb-10 flex max-w-5xl justify-center px-4 sm:px-6">
        <div className="glass flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-ink-950/80 p-1.5 scrollbar-none">
          {[{ id: "toutes" as const, name: "Toutes" }, ...traditions].map((t) => (
            <button
              key={t.id}
              onClick={() => setTradition(t.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm transition ${
                tradition === t.id ? "bg-gold-300/90 text-ink-950" : "text-white/60 hover:text-white"
              }`}
            >
              {t.name}
            </button>
          ))}
          <span className="mx-1 h-5 w-px shrink-0 bg-white/15" />
          <button
            onClick={() => setShowEvents((s) => !s)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm transition ${
              showEvents ? "bg-white/10 text-white" : "text-white/50 hover:text-white"
            }`}
            aria-pressed={showEvents}
          >
            Œuvres et événements
          </button>
        </div>
      </div>
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="absolute top-0 bottom-0 left-12 w-px bg-gradient-to-b from-transparent via-gold-300/30 to-transparent md:left-1/2" />
        {eras.map((era) => {
          const items: Item[] = [
            ...philosophers.filter((p) => p.era === era.id && keep(p.tradition)).map((p): Item => ({ year: p.born, person: p })),
            ...(showEvents ? timeline.filter((e) => e.era === era.id && keep(eventTradition(e))) : []).map((e): Item => ({
              year: e.year,
              event: e,
            })),
          ].sort((a: Item, b: Item) => a.year - b.year || (a.person ? -1 : 1));
          if (items.length === 0) return null;
          let side = 0;
          return (
            <section key={era.id} className="relative pb-10">
              <Reveal>
                <div className="sticky top-36 z-10 mb-8 flex md:justify-center">
                  <div className="glass ml-14 max-w-[calc(100%_-_3.5rem)] rounded-3xl px-5 py-2 md:ml-0 md:max-w-none md:rounded-full">
                    <span className="font-display text-lg text-white">{era.name}</span>
                    <span className="ml-3 text-xs tracking-wider text-white/45 uppercase">{era.range}</span>
                  </div>
                </div>
              </Reveal>
              <div className="space-y-5">
                {items.map((it) => {
                  if (it.event) return <EventRow key={`e-${it.event.year}-${it.event.title}`} e={it.event} hue={era.hue} />;
                  const p = it.person!;
                  const left = side++ % 2 === 0;
                  return (
                    <Reveal key={p.slug} y={16}>
                      <div className={`relative flex md:w-1/2 ${left ? "md:pr-12" : "md:ml-auto md:pl-12"}`}>
                        <span
                          className={`absolute top-6 left-8 h-3 w-3 -translate-x-1/2 rounded-full ring-4 ring-ink-950 ${left ? "md:right-0 md:left-auto md:translate-x-1/2" : "md:left-0"}`}
                          style={{ background: `hsl(${era.hue} 80% 65%)` }}
                        />
                        <Link
                          href={`/philosophes/${p.slug}`}
                          className="group glass ml-14 flex min-w-0 flex-1 items-center gap-4 rounded-3xl p-4 transition hover:border-white/20 md:ml-0"
                        >
                          <Avatar philosopher={p} size={52} />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs text-gold-300/70">{fmt(p.born)}</p>
                            <h3 className="truncate font-display text-xl text-white">{p.name}</h3>
                            <p className="truncate text-sm text-white/45">
                              {p.school} · {traditionById[p.tradition].name}
                            </p>
                          </div>
                        </Link>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function EventRow({ e, hue }: { e: TimelineEvent; hue: number }) {
  const p = e.philosopher ? philosopherBySlug[e.philosopher] : undefined;
  const Icon = e.kind === "oeuvre" ? BookOpen : Landmark;
  const body = (
    <>
      <Icon size={15} className="mt-0.5 shrink-0" style={{ color: `hsl(${hue} 75% 72%)` }} />
      <span className="min-w-0">
        <span className="mr-2 text-xs text-gold-300/70">{e.when ?? fmt(e.year)}</span>
        <span className="text-sm text-white/70">{e.title}</span>
      </span>
    </>
  );
  return (
    <Reveal y={10}>
      <div className="relative flex md:justify-center">
        <span
          className="absolute top-3 left-8 h-2 w-2 -translate-x-1/2 rotate-45 ring-4 ring-ink-950 md:left-1/2"
          style={{ background: `hsl(${hue} 60% 55%)` }}
        />
        {p ? (
          <Link
            href={`/philosophes/${p.slug}`}
            className="ml-14 flex max-w-md items-start gap-2.5 rounded-2xl border border-white/[0.06] bg-ink-950/70 px-4 py-2.5 transition hover:border-white/20 md:mt-5 md:ml-0"
          >
            {body}
          </Link>
        ) : (
          <div className="ml-14 flex max-w-md items-start gap-2.5 rounded-2xl border border-dashed border-white/[0.08] bg-ink-950/70 px-4 py-2.5 md:mt-5 md:ml-0">
            {body}
          </div>
        )}
      </div>
    </Reveal>
  );
}
