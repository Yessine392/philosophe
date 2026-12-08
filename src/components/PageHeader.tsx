import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-4xl px-4 pt-32 pb-12 sm:pt-36 text-center sm:px-6">
      <div className="rise">
        <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.35em] text-gold-300/90 uppercase">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-300/70" aria-hidden />
          {eyebrow}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-300/70" aria-hidden />
        </p>
        <h1 className="mt-5 font-display text-[2.75rem] leading-[1.02] font-light tracking-tight text-white sm:text-6xl md:text-7xl">
          {title}
        </h1>
        {children && <div className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/60">{children}</div>}
      </div>
    </header>
  );
}
