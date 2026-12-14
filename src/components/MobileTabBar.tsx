"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { BookOpen, Compass, Feather, Sparkles, Swords } from "lucide-react";

const tabs = [
  { href: "/", label: "Accueil", icon: Compass, exact: true },
  { href: "/parcours", label: "Parcours", icon: BookOpen },
  { href: "/philosophes", label: "Maîtres", icon: Feather },
  { href: "/cercle", label: "Cercle", icon: Sparkles },
  { href: "/agora", label: "Agora", icon: Swords },
];

/** Routes plein écran qui ont déjà leur propre barre de saisie en bas. */
export const immersive = (p: string) => p.startsWith("/dialogue/") || p.startsWith("/agora") || p.startsWith("/cercle");

/** Barre d'onglets au pouce, sur mobile uniquement. */
export function MobileTabBar() {
  const pathname = usePathname();
  if (immersive(pathname)) return null;
  return (
    <nav
      aria-label="Navigation rapide"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <ul className="glass mx-auto flex max-w-md items-stretch justify-between rounded-full bg-ink-950/92 p-1.5 shadow-[0_-10px_40px_-10px_rgb(0_0_0/0.7)]">
        {tabs.map((t) => {
          const active = t.exact ? pathname === t.href : pathname.startsWith(t.href);
          return (
            <li key={t.href} className="flex-1">
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center gap-0.5 rounded-full py-2 text-[10.5px] transition-colors ${
                  active ? "text-gold-200" : "text-white/60"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gold-300/10"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <t.icon size={19} strokeWidth={active ? 2 : 1.6} aria-hidden />
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
