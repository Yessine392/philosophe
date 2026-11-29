"use client";

import Link from "next/link";
import { ArrowRight, History, MessageCircle, Swords, Users } from "lucide-react";
import { philosopherBySlug } from "@/data/philosophers";
import { paintingsFor } from "@/data/tableaux";
import {
  resumeHref,
  sessionSlugs,
  sessionSteps,
  sessionTitle,
  timeAgo,
  useHistory,
  type Session,
} from "@/lib/history";
import { Avatar } from "./Avatar";
import { Tableau } from "./Tableau";

export const kindLabel: Record<Session["kind"], string> = {
  dialogue: "Dialogue",
  cercle: "Cercle",
  agora: "Agora",
};

export const KindIcon = ({ kind, size = 13 }: { kind: Session["kind"]; size?: number }) =>
  kind === "dialogue" ? <MessageCircle size={size} /> : kind === "cercle" ? <Users size={size} /> : <Swords size={size} />;

export function stepsLabel(s: Session) {
  const n = sessionSteps(s);
  if (s.kind === "dialogue") return `${n} étape${n > 1 ? "s" : ""}`;
  if (s.kind === "cercle") return `${n} voix`;
  return `${n} prise${n > 1 ? "s" : ""} de parole`;
}

export function AvatarStack({ slugs, size = 30 }: { slugs: string[]; size?: number }) {
  return (
    <span className="flex -space-x-2.5">
      {slugs.slice(0, 5).map((slug) => {
        const p = philosopherBySlug[slug];
        return p ? <Avatar key={slug} philosopher={p} size={size} className="rounded-full ring-2 ring-ink-950" /> : null;
      })}
    </span>
  );
}

/** Rangée « Reprendre » : les derniers échanges d'un type donné (ou de tous). */
export function RecentSessions({ kind, exclude, limit = 3 }: { kind?: Session["kind"]; exclude?: string; limit?: number }) {
  const all = useHistory();
  const list = all.filter((s) => (!kind || s.kind === kind) && s.id !== exclude).slice(0, limit);
  if (!list.length) return null;
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <p className="flex items-center gap-2 text-xs tracking-[0.25em] text-gold-300/80 uppercase">
          <History size={14} /> Reprendre
        </p>
        <Link href="/historique" className="text-xs text-white/45 hover:text-gold-200">
          Tous mes échanges
        </Link>
      </div>
      <div className="scrollbar-none -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1">
        {list.map((s) => (
          <Link
            key={s.id}
            href={resumeHref(s)}
            className="glass group flex w-[17rem] shrink-0 snap-start items-center gap-3 rounded-2xl p-3 transition hover:border-gold-300/40"
          >
            <AvatarStack slugs={sessionSlugs(s)} size={34} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-white/90">{sessionTitle(s)}</span>
              <span className="block truncate text-[11px] text-white/40">
                {stepsLabel(s)} · {timeAgo(s.updatedAt)}
              </span>
            </span>
            <ArrowRight size={15} className="text-white/30 transition group-hover:translate-x-0.5 group-hover:text-gold-200" />
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Grande entrée de l'accueil : le dernier échange, dans son tableau. */
export function ResumeLast() {
  const all = useHistory();
  const last = all[0];
  if (!last) return null;
  const slugs = sessionSlugs(last);
  const first = philosopherBySlug[slugs[0]];
  if (!first) return null;
  const painting = paintingsFor(first)[0];
  const who =
    last.kind === "dialogue"
      ? `avec ${first.name}`
      : last.kind === "agora"
        ? `${first.name} contre ${philosopherBySlug[slugs[1]]?.name ?? ""}`
        : `${slugs.length} philosophe${slugs.length > 1 ? "s" : ""} au cercle`;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <Link href={resumeHref(last)} className="group block overflow-hidden rounded-[2rem] border border-gold-300/20 shadow-2xl shadow-black/50">
        <Tableau painting={painting} motifs={[]} seed={7} className="min-h-[15rem] w-full sm:min-h-[13rem]">
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/70 to-ink-950/10" />
          <div className="relative flex h-full min-h-[15rem] flex-col justify-center gap-3 p-7 sm:min-h-[13rem] sm:p-10">
            <p className="flex items-center gap-2 text-xs tracking-[0.25em] text-gold-300/90 uppercase">
              <History size={14} /> Reprendre là où tu t&apos;es arrêté
            </p>
            <p className="line-clamp-2 max-w-2xl font-display text-2xl leading-snug text-white italic sm:text-3xl">
              «&nbsp;{sessionTitle(last)}&nbsp;»
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
              <AvatarStack slugs={slugs} size={30} />
              <span className="inline-flex items-center gap-1.5">
                <KindIcon kind={last.kind} /> {kindLabel[last.kind]} {who}
              </span>
              <span className="text-white/35">· {stepsLabel(last)} · {timeAgo(last.updatedAt)}</span>
            </div>
            <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-br from-gold-200 to-gold-400 px-5 py-2.5 text-sm font-medium text-ink-950 transition group-hover:scale-[1.03]">
              Reprendre <ArrowRight size={16} />
            </span>
          </div>
        </Tableau>
      </Link>
      {all.length > 1 && (
        <div className="mt-3 text-right">
          <Link href="/historique" className="text-sm text-white/45 hover:text-gold-200">
            Voir tous mes échanges ({all.length}) →
          </Link>
        </div>
      )}
    </section>
  );
}
