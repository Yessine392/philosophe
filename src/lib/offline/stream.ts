import { fixFrench } from "./text";

/** Diffuse une réponse de la bibliothèque mot à mot, comme une parole qui se forme. */
export const OFFLINE_HEADER = "X-Philosophe-Source";

export function streamOffline(raw: string, signal?: AbortSignal | null): Response {
  const text = fixFrench(raw);
  const enc = new TextEncoder();
  // La ligne de scène part d'un bloc, pour que le tableau s'anime tout de suite.
  const m = text.match(/^\s*\[\[[^\]]*\]\]\s*/);
  const head = m ? m[0] : "";
  const tokens = text.slice(head.length).match(/\S+\s*|\s+/g) ?? [];
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      if (head) controller.enqueue(enc.encode(head));
      for (let i = 0; i < tokens.length; i += 3) {
        if (signal?.aborted) break;
        controller.enqueue(enc.encode(tokens.slice(i, i + 3).join("")));
        await new Promise((r) => setTimeout(r, 28));
      }
      controller.close();
    },
  });
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", [OFFLINE_HEADER]: "bibliotheque" },
  });
}
