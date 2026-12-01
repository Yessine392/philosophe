import { buildDialogue } from "@/lib/requests";
import { hasCredentials, missingKeyResponse, streamText } from "@/lib/claude";

export async function POST(request: Request) {
  const built = buildDialogue(await request.json().catch(() => null));
  if (!built.ok) return Response.json({ error: built.error }, { status: built.status });
  if (!hasCredentials()) return missingKeyResponse();
  return streamText({ system: built.system, messages: built.messages, maxTokens: built.maxTokens });
}
