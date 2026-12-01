import { correctorSystemPrompt, draftMessage } from "@/lib/atelierPrompt";
import { hasCredentials, missingKeyResponse, streamText } from "@/lib/claude";

/** Relecture d'un travail de dissertation par le « professeur » de l'Atelier. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const message = draftMessage(body);
  if (!message) {
    return Response.json({ error: "Écris au moins une problématique ou un plan avant de demander une relecture." }, { status: 400 });
  }
  if (!hasCredentials()) return missingKeyResponse();
  return streamText({ system: correctorSystemPrompt, messages: [{ role: "user", content: message }], maxTokens: 3000 });
}
