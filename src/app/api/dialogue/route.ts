import { buildDialogue } from "@/lib/requests";
import { streamText, aiEnabled } from "@/lib/claude";
import { streamOffline } from "@/lib/offline/stream";

export async function POST(request: Request) {
  const built = buildDialogue(await request.json().catch(() => null));
  if (!built.ok) return Response.json({ error: built.error }, { status: built.status });
  if (!aiEnabled()) return streamOffline(built.offline(), request.signal);
  return streamText({ system: built.system, messages: built.messages, maxTokens: built.maxTokens });
}
