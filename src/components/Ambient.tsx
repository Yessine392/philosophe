"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";
import { immersive } from "./MobileTabBar";

/**
 * Petits raffinements globaux :
 * - halo qui suit le pointeur sur les cartes `.spotlight` (un seul écouteur délégué) ;
 * - fil de lecture doré en haut de page ;
 * - bouton « remonter » après un long défilement.
 */
export function Ambient() {
  const pathname = usePathname();
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const [far, setFar] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = (e.target as HTMLElement | null)?.closest?.(".spotlight") as HTMLElement | null;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => scrollY.on("change", (y) => setFar(y > 1400)), [scrollY]);

  const hide = immersive(pathname);

  return (
    <>
      {!hide && (
        <motion.div
          aria-hidden
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-500 via-gold-300 to-gold-200"
          style={{ scaleX: progress }}
        />
      )}
      <AnimatePresence>
        {far && !hide && (
          <motion.button
            key="top"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass fixed right-4 bottom-24 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink-950/80 text-gold-200 shadow-xl shadow-black/40 transition hover:border-gold-300/50 lg:right-6 lg:bottom-6"
            aria-label="Remonter en haut de la page"
            title="Remonter"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
