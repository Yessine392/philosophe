import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative mx-auto max-w-2xl px-4 pt-40 text-center sm:pt-48">
      {/* La caverne : une ouverture lumineuse au fond, des ombres qui passent */}
      <div className="pointer-events-none absolute inset-x-0 top-16 -z-10 mx-auto h-80 w-80 rounded-full bg-gold-300/10 blur-3xl" aria-hidden />
      <p className="rise font-display text-8xl text-gilded italic sm:text-9xl">404</p>
      <h1 className="rise mt-6 font-display text-3xl text-white sm:text-4xl" style={{ ["--d" as string]: "0.1s" }}>
        Cette page est restée dans la caverne.
      </h1>
      <p className="rise mt-4 text-white/60" style={{ ["--d" as string]: "0.2s" }}>
        Ce que tu cherches n&apos;est peut-être qu&apos;une ombre sur la paroi.
      </p>
      <div className="rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ ["--d" as string]: "0.3s" }}>
        <Link
          href="/"
          className="rounded-full bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 px-6 py-3 font-medium text-ink-950 transition hover:-translate-y-0.5"
        >
          Remonter vers la lumière
        </Link>
        <Link href="/philosophes" className="rounded-full border border-white/15 px-6 py-3 text-white/80 transition hover:border-white/30 hover:text-white">
          Voir les philosophes
        </Link>
      </div>
    </div>
  );
}
