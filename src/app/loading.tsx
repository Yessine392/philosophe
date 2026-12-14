/** Pendant le chargement d'une page : un médaillon qui respire plutôt qu'un écran vide. */
export default function Loading() {
  return (
    <div className="grid min-h-[70svh] place-items-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-5">
        <span className="relative grid h-14 w-14 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full border border-gold-300/40" />
          <span className="grid h-14 w-14 place-items-center rounded-full border border-gold-300/50 bg-gold-300/5 font-display text-2xl text-gold-200">
            Φ
          </span>
        </span>
        <span className="font-display text-sm text-white/55 italic">Un instant de réflexion…</span>
      </div>
    </div>
  );
}
