"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, History, Menu, Search, X } from "lucide-react";
import { openSearch } from "./CommandPalette";
import { rankOf, useProgress, xpOf } from "@/lib/progress";
import { useHistory } from "@/lib/history";

const links = [
  { href: "/parcours", label: "Parcours" },
  { href: "/atelier", label: "Atelier" },
  { href: "/philosophes", label: "Philosophes" },
  { href: "/cercle", label: "Cercle" },
  { href: "/agora", label: "Agora" },
  { href: "/concepts", label: "Concepts" },
  { href: "/frise", label: "Frise" },
];

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5 rounded-full" aria-label="Philosophe, accueil">
      <span className="relative grid h-9 w-9 place-items-center rounded-full border border-gold-300/40 bg-gradient-to-br from-gold-200/20 to-transparent font-display text-lg text-gold-200 transition group-hover:border-gold-300/80">
        Φ
        <span className="absolute inset-0 rounded-full bg-gold-300/20 opacity-0 blur-md transition group-hover:opacity-100" />
      </span>
      <span className="font-display text-xl tracking-tight text-white max-[420px]:hidden">Philosophe</span>
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const progress = useProgress();
  const xp = xpOf(progress);
  const rank = rankOf(xp);
  const sessions = useHistory().length;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Le menu se referme à chaque changement de page.
  if (open && openedAt !== pathname) setOpen(false);
  if (!open && openedAt !== pathname) setOpenedAt(pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Navigation principale"
        className={`flex w-full max-w-7xl items-center justify-between gap-3 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled || open ? "glass bg-ink-950/85 shadow-2xl shadow-black/40" : "border border-transparent"
        }`}
      >
        <Logo />
        <ul className="relative isolate hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative block rounded-full px-2 py-2 text-sm whitespace-nowrap transition-colors xl:px-3.5 ${
                    active ? "text-white" : "text-white/65 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={openSearch}
            className="group grid h-10 w-10 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white 2xl:flex 2xl:w-auto 2xl:gap-2 2xl:border 2xl:border-white/10 2xl:pr-2 2xl:pl-3.5"
            aria-label="Rechercher (Ctrl+K)"
            title="Rechercher (⌘K)"
          >
            <Search size={18} />
            <span className="hidden text-sm text-white/55 2xl:inline">Rechercher</span>
            <kbd className="hidden rounded-md border border-white/10 px-1.5 py-0.5 font-sans text-[10px] text-white/50 2xl:inline">⌘K</kbd>
          </button>
          <div className="hidden items-center rounded-full border border-white/10 sm:flex">
            <button
              onClick={() => window.history.back()}
              className="grid h-9 w-9 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              title="Revenir en arrière"
              aria-label="Revenir en arrière"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => window.history.forward()}
              className="grid h-9 w-9 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              title="Revenir en avant"
              aria-label="Revenir en avant"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <Link
            href="/historique"
            className={`relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10 ${
              pathname.startsWith("/historique") ? "bg-white/10 text-white" : "text-white/60 hover:text-white"
            }`}
            title="Mes échanges"
            aria-label="Mes échanges"
          >
            <History size={19} />
            {sessions > 0 && (
              <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold-300 px-1 text-[9px] font-semibold text-ink-950">
                {sessions > 99 ? "99+" : sessions}
              </span>
            )}
          </Link>
          <Link
            href="/carnet"
            className="group flex items-center gap-2 rounded-full border border-gold-300/25 bg-gold-300/5 py-1.5 pr-3.5 pl-1.5 text-sm text-gold-200 transition hover:border-gold-300/60"
            title={`${xp} points de sagesse`}
          >
            <span className="relative h-7 w-7">
              <svg viewBox="0 0 36 36" className="h-7 w-7 -rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="var(--color-gold-300)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${Math.max(0.02, rank.pct) * 94.2} 94.2`}
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center text-[10px] font-semibold text-gold-200">
                {rank.index + 1}
              </span>
            </span>
            <span className="hidden whitespace-nowrap text-gold-200 sm:inline lg:hidden xl:inline">{rank.title}</span>
          </Link>
          <button
            className="grid h-10 w-10 place-items-center rounded-full text-white/80 hover:bg-white/10 lg:hidden"
            onClick={() => {
              setOpenedAt(pathname);
              setOpen((o) => !o);
            }}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            key="voile"
            className="fixed inset-0 -z-10 bg-ink-950/75 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            aria-hidden
          />
        )}
        {open && (
          <motion.div
            key="menu"
            id="menu-mobile"
            className="absolute inset-x-3 top-[4.6rem] overflow-hidden rounded-3xl border border-white/10 bg-ink-900 p-3 shadow-2xl shadow-black/60 lg:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          >
            <nav aria-label="Menu principal" className="grid grid-cols-2 gap-1">
              {[...links, { href: "/historique", label: "Mes échanges" }, { href: "/carnet", label: "Mon carnet" }].map((l, i) => {
                const active = pathname.startsWith(l.href);
                return (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-2xl px-4 py-3.5 font-display text-lg transition ${
                        active ? "bg-gold-300/10 text-gold-200" : "text-white/85 hover:bg-white/5"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <button
              onClick={() => {
                setOpen(false);
                openSearch();
              }}
              className="mt-2 flex w-full items-center gap-3 rounded-2xl border border-white/10 px-4 py-3.5 text-left text-white/60"
            >
              <Search size={18} className="text-gold-300" /> Rechercher un philosophe, un concept…
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
