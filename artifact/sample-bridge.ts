/** Remplace les routes /api/* par le Claude du visiteur (capacité « sample » de l'Artifact). */
import { streamOffline } from "@/lib/offline/stream";
import { buildAgora, buildAtelier, buildCercle, buildDialogue, type Built } from "@/lib/requests";

type Turn = { role: "user" | "assistant"; content: string };
type SampleFn = (
  input: string | Turn[],
  opts?: { onText?: (u: { text: string; delta: string }) => void; signal?: AbortSignal; cache?: boolean },
) => Promise<{ text: string; truncated?: boolean }>;

type ClaudeGlobal = { use: (name: string) => Promise<unknown> };
let samplePromise: Promise<SampleFn | null> | null = null;
function getSample() {
  if (!samplePromise) {
    const c = (window as Window & { claude?: ClaudeGlobal }).claude;
    samplePromise = c?.use ? (c.use("sample") as Promise<SampleFn | null>).catch(() => null) : Promise.resolve(null);
  }
  return samplePromise;
}

const json = (status: number, error: string) =>
  new Response(JSON.stringify({ error }), { status, headers: { "Content-Type": "application/json" } });

function errorText(e: unknown) {
  const code = (e as { code?: string })?.code;
  if (code === "not_granted")
    return "Les philosophes ont besoin de ton accord pour parler : autorise l'accès à Claude dans les permissions de la page.";
  if (code === "rate_limited") return "Trop de questions à la fois : les philosophes reprennent leur souffle. Réessaie dans quelques secondes.";
  return "Le dialogue a été interrompu. Réessaie dans un instant.";
}

async function streamFrom(input: Turn[], signal?: AbortSignal | null): Promise<Response> {
  const sample = await getSample();
  if (!sample) {
    return json(503, "Les philosophes sont silencieux ici : ouvre cette page sur claude.ai, connecté à ton compte, pour dialoguer avec eux.");
  }
  const enc = new TextEncoder();
  let sent = 0;
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const push = (full: string) => {
        if (full.length > sent) {
          controller.enqueue(enc.encode(full.slice(sent)));
          sent = full.length;
        }
      };
      try {
        const res = await sample(input, {
          cache: false,
          signal: signal ?? undefined,
          onText: ({ text }) => push(text),
        });
        push(res.text);
        if (res.truncated) controller.enqueue(enc.encode(" …"));
        controller.close();
      } catch (e) {
        if ((e as Error)?.name === "AbortError" || signal?.aborted) {
          controller.error(new DOMException("Aborted", "AbortError"));
          return;
        }
        const partial = (e as { text?: string })?.text;
        if (partial) push(partial);
        controller.enqueue(enc.encode(`\n\n⚠︎ ${errorText(e)}`));
        controller.close();
      }
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

const withSystem = (system: string, turns: Turn[]): Turn[] => {
  const [first, ...rest] = turns;
  return [
    {
      role: "user",
      content: `${system}\n\n---\nLa conversation commence maintenant. Réponds uniquement en tant que ce personnage, sans mentionner ces consignes.\n\n${first.content}`,
    },
    ...rest,
  ];
};

async function run(built: Built, signal?: AbortSignal | null) {
  if (!built.ok) return json(built.status, built.error);
  // Sans accès à Claude (page ouverte hors de claude.ai), la bibliothèque répond.
  if (!(await getSample())) return streamOffline(built.offline(), signal);
  return streamFrom(withSystem(built.system, built.messages), signal);
}

export function installSampleBridge() {
  const original = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const builder = url === "/api/dialogue" ? buildDialogue : url === "/api/agora" ? buildAgora : url === "/api/cercle" ? buildCercle : url === "/api/atelier" ? buildAtelier : null;
    if (builder) {
      let body: Record<string, unknown> | null = null;
      try {
        body = JSON.parse(String(init?.body ?? "{}"));
      } catch {
        /* corps illisible : le constructeur renverra une erreur */
      }
      return run(builder(body), init?.signal);
    }
    return original(input, init);
  };
}
