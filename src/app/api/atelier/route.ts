import { buildAtelier } from "@/lib/requests";
import { streamText, aiEnabled } from "@/lib/claude";
import { streamOffline } from "@/lib/offline/stream";

/** Relecture d'un travail de dissertation par le « professeur » de l'Atelier. */
export async function POST(request: Request) {
  const built = buildAtelier(await request.json().catch(() => null));
  if (!built.ok) return Response.json({ error: built.error }, { status: built.status });
  if (!aiEnabled()) return streamOffline(built.offline(), request.signal);
  return streamText({ system: built.system, messages: built.messages, maxTokens: built.maxTokens });
}
