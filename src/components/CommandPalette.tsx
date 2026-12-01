"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, CornerDownLeft, Feather, Lightbulb, Search, Compass } from "lucide-react";
import type { SearchItem } from "@/lib/searchIndex";

type SearchFn = (q: string, limit?: number) => SearchItem[];

const kindLabel: Record<SearchItem["kind"], string> = {
  page: "Aller à",
  philosophe: "Philosophe",
  concept: "Concept",
  lecon: "Leçon",
};

const suggestions = ["liberté", "bonheur", "Socrate", "stoïcisme", "mort", "justice", "Kant", "le Tao"];

/** Ouvre la recherche universelle (⌘K / Ctrl+K, « / », ou tout bouton qui appelle openSearch()). */
export function openSearch() {
  window.dispatchEvent(new Event("philosophe:search"));
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [searchFn, setSearchFn] = useState<SearchFn | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const listId = useId();

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    // L'index (philosophes, concepts, leçons) n'est chargé qu'au premier usage.
    import("@/lib/searchIndex").then((m) => setSearchFn(() => m.search));
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.closest("input, textarea, [contenteditable=true]");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else show();
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("philosophe:search", show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("philosophe:search", show);
    };
  }, [open, show, close]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open]);

  const results = searchFn && query.trim() ? searchFn(query, 30) : [];

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (item: SearchItem) => {
    close();
    router.push(item.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Tab") {
      // Piège de focus minimal : le champ reste le seul point d'entrée.
      e.preventDefault();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-[12vh] sm:px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-md" onClick={close} aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Rechercher dans Philosophe"
            className="glass relative w-full max-w-2xl overflow-hidden rounded-3xl bg-ink-900/90 shadow-[0_40px_120px_-20px_rgb(0_0_0/0.8)]"
            initial={{ y: -16, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-5">
              <Search size={19} className="shrink-0 text-gold-300" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Un philosophe, un concept, une leçon…"
                className="h-16 w-full bg-transparent text-lg text-white placeholder:text-white/40 focus:outline-none focus-visible:outline-none"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls={listId}
                aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
                aria-autocomplete="list"
                enterKeyHint="go"
              />
              <kbd className="hidden rounded-md border border-white/15 px-2 py-1 text-[11px] text-white/50 sm:block">Échap</kbd>
            </div>

            <div className="max-h-[min(60vh,480px)] overflow-y-auto overscroll-contain p-2">
              {!query.trim() ? (
                <div className="p-4">
                  <p className="text-xs tracking-[0.25em] text-white/50 uppercase">Essaie</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setQuery(s);
                          inputRef.current?.focus();
                        }}
                        className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-white/70 transition hover:border-gold-300/40 hover:text-white"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <p className="px-4 py-10 text-center font-display text-lg text-white/55 italic">
                  {searchFn ? "Rien trouvé… le doute est un bon début." : "Ouverture de la bibliothèque…"}
                </p>
              ) : (
                <ul ref={listRef} id={listId} role="listbox" aria-label="Résultats">
                  {results.map((r, i) => (
                    <li
                      key={r.href + r.kind}
                      id={`${listId}-${i}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(r)}
                      className={`flex cursor-pointer items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors ${
                        i === active ? "bg-white/[0.07]" : ""
                      }`}
                    >
                      <Glyph item={r} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] text-white">{r.title}</p>
                        <p className="truncate text-xs text-white/55">{r.subtitle}</p>
                      </div>
                      <span className="hidden shrink-0 text-[10px] tracking-widest text-gold-300/80 uppercase sm:block">
                        {kindLabel[r.kind]}
                      </span>
                      {i === active && <CornerDownLeft size={15} className="shrink-0 text-white/50" aria-hidden />}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="hidden items-center gap-4 border-t border-white/[0.07] px-5 py-3 text-[11px] text-white/50 sm:flex">
              <span><kbd className="font-sans">↑↓</kbd> naviguer</span>
              <span><kbd className="font-sans">↵</kbd> ouvrir</span>
              <span className="ml-auto">
                <kbd className="font-sans">⌘K</kbd> ou <kbd className="font-sans">/</kbd> depuis n&apos;importe où
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Glyph({ item }: { item: SearchItem }) {
  const Icon = { page: Compass, philosophe: Feather, concept: Lightbulb, lecon: BookOpen }[item.kind];
  return (
    <span
      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10"
      style={
        item.hue !== undefined
          ? { background: `radial-gradient(circle at 30% 25%, hsl(${item.hue} 70% 55% / 0.45), hsl(${item.hue} 50% 18% / 0.6))` }
          : { background: "rgb(255 255 255 / 0.04)" }
      }
      aria-hidden
    >
      <Icon size={17} strokeWidth={1.6} className="text-gold-200" />
    </span>
  );
}
