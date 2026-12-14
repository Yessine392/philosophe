/**
 * Transforme une requête de l'application en consigne pour Claude.
 * Partagé par les routes /api/* et par la version Artifact (sample-bridge),
 * pour que les deux versions parlent exactement de la même façon.
 */
import { getPhilosopher } from "@/data/philosophers";
import {
  agoraSystemPrompt,
  circleReplySystemPrompt,
  circleSynthesisSystemPrompt,
  circleSystemPrompt,
  dialogueSystemPrompt,
  synthesisSystemPrompt,
} from "@/lib/persona";
import { correctorSystemPrompt, draftMessage } from "@/lib/atelierPrompt";
import { offlineAgora, offlineAtelier } from "@/lib/offline/agora";
import { offlineCircle, offlineCircleMap, offlineCircleReply, offlineDialogue } from "@/lib/offline/dialogue";
import { isAgoraFormat, isMode, type Memory } from "@/lib/modes";

export type Turn = { role: "user" | "assistant"; content: string };
export type Built =
  | {
      ok: true;
      system: string;
      messages: Turn[];
      maxTokens: number;
      /** La même réponse, composée sans IA à partir de la bibliothèque. */
      offline: () => string;
    }
  | { ok: false; status: number; error: string };

const fail = (status: number, error: string): Built => ({ ok: false, status, error });
const str = (x: unknown, max: number) => (typeof x === "string" ? x.trim().slice(0, max) : "");

/** Nettoie et borne l'historique envoyé par le client. */
export function sanitizeHistory(raw: unknown, maxTurns = 40): Turn[] {
  if (!Array.isArray(raw)) return [];
  const turns = raw
    .filter(
      (m): m is Turn =>
        !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim().length > 0,
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, 6000) }))
    .slice(-maxTurns);
  // L'API exige que la conversation commence par l'utilisateur.
  while (turns.length && turns[0].role !== "user") turns.shift();
  return turns;
}

/** La mémoire vient du navigateur : on la borne strictement. */
export function sanitizeMemory(raw: unknown): Memory | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const r = raw as Record<string, unknown>;
  const arr = (x: unknown) => (Array.isArray(x) ? x : []);
  const past = arr(r.past)
    .slice(0, 4)
    .map((s) => ({
      when: str((s as Record<string, unknown>)?.when, 40) || "autrefois",
      turns: arr((s as Record<string, unknown>)?.turns)
        .slice(0, 4)
        .map((t) => ({ q: str((t as Record<string, unknown>)?.q, 300), a: str((t as Record<string, unknown>)?.a, 300) }))
        .filter((t) => t.q),
    }))
    .filter((s) => s.turns.length);
  const elsewhere = arr(r.elsewhere)
    .slice(0, 6)
    .map((e) => ({ name: str((e as Record<string, unknown>)?.name, 60), q: str((e as Record<string, unknown>)?.q, 200) }))
    .filter((e) => e.name && e.q);
  const notes = arr(r.notes)
    .slice(0, 4)
    .map((n) => str(n, 280))
    .filter(Boolean);
  if (!past.length && !elsewhere.length && !notes.length) return undefined;
  return { past, elsewhere, notes };
}

export function buildDialogue(body: Record<string, unknown> | null): Built {
  const p = body && typeof body.slug === "string" ? getPhilosopher(body.slug) : undefined;
  if (!p || !body) return fail(404, "Philosophe inconnu.");
  const messages = sanitizeHistory(body.messages);
  if (!messages.length || messages[messages.length - 1].role !== "user") return fail(400, "Aucune question à poser.");

  if (body.mode === "cercle") {
    const others = Array.isArray(body.others)
      ? body.others.map((s: unknown) => getPhilosopher(String(s))?.name).filter((n): n is string => !!n).slice(0, 4)
      : [];
    const asked = messages[messages.length - 1].content;
    return { ok: true, system: circleSystemPrompt(p, others), messages: messages.slice(-1), maxTokens: 2048, offline: () => offlineCircle(p.slug, asked) };
  }
  const mode = isMode(body.style) ? body.style : "voyage";
  const memory = sanitizeMemory(body.memory);
  return {
    ok: true,
    system: dialogueSystemPrompt(p, { mode, memory }),
    messages,
    maxTokens: 4096,
    offline: () => offlineDialogue(p.slug, messages, mode),
  };
}

type Answer = { slug: string; text: string };
function answersOf(raw: unknown, max = 12): Answer[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((a) => a && typeof a.slug === "string" && typeof a.text === "string" && getPhilosopher(a.slug))
    .slice(0, max)
    .map((a) => ({ slug: a.slug as string, text: (a.text as string).slice(0, 1600) }));
}

/** Deuxième tour et synthèse du Cercle. */
export function buildCercle(body: Record<string, unknown> | null): Built {
  if (!body) return fail(400, "Requête vide.");
  const asked = str(body.asked, 600);
  if (!asked) return fail(400, "Aucune phrase soumise au cercle.");
  const answers = answersOf(body.answers, 40);
  if (answers.length < 2) return fail(400, "Il faut au moins deux réponses pour que le cercle débatte.");
  const render = (list: Answer[]) => list.map((a) => `**${getPhilosopher(a.slug)!.name}** : ${a.text}`).join("\n\n");

  if (body.kind === "synthese") {
    return {
      ok: true,
      system: circleSynthesisSystemPrompt(),
      messages: [{ role: "user", content: `La phrase de l'élève : « ${asked} »\n\nLes réponses du cercle :\n\n${render(answers.slice(0, 20))}\n\nDresse la carte du cercle.` }],
      maxTokens: 4096,
      offline: () => offlineCircleMap(asked, answers.map((a) => a.slug)),
    };
  }

  const p = typeof body.slug === "string" ? getPhilosopher(body.slug) : undefined;
  if (!p) return fail(404, "Philosophe inconnu.");
  const mine = answers.find((a) => a.slug === p.slug);
  const others = answers.filter((a) => a.slug !== p.slug).slice(0, 8);
  return {
    ok: true,
    system: circleReplySystemPrompt(p),
    messages: [
      {
        role: "user",
        content: `La phrase de l'élève : « ${asked} »\n\n${mine ? `Ta première réponse était :\n${mine.text}\n\n` : ""}Voici ce qu'ont répondu les autres :\n\n${render(others)}\n\nÀ toi : réponds-leur.`,
      },
    ],
    maxTokens: 2048,
    offline: () => offlineCircleReply(p.slug, asked, answers),
  };
}

type Entry = { speaker: string; text: string };

export function buildAgora(body: Record<string, unknown> | null): Built {
  const a = body ? getPhilosopher(String(body.a)) : undefined;
  const b = body ? getPhilosopher(String(body.b)) : undefined;
  const topic = body ? str(body.topic, 300) : "";
  if (!body || !a || !b || a.slug === b.slug || !topic) return fail(400, "Choisissez deux philosophes différents et une question.");
  const transcript: Entry[] = Array.isArray(body.transcript)
    ? (body.transcript as Entry[])
        .filter((e) => e && typeof e.speaker === "string" && typeof e.text === "string")
        .slice(-24)
        .map((e) => ({ speaker: e.speaker, text: e.text.slice(0, 4000) }))
    : [];
  const format = isAgoraFormat(body.format) ? body.format : "libre";
  const nameOf = (s: string) => (s === a.slug ? a.name : s === b.slug ? b.name : "L'élève (modérateur)");
  const rendered = transcript.length
    ? transcript.map((e) => `**${nameOf(e.speaker)}** : ${e.text}`).join("\n\n")
    : "(Le débat n'a pas encore commencé.)";

  if (body.next === "synthese") {
    return {
      ok: true,
      system: synthesisSystemPrompt(a, b, topic),
      messages: [{ role: "user", content: `Voici le débat :\n\n${rendered}\n\nRédige la synthèse.` }],
      maxTokens: 4096,
      offline: () => offlineAgora(a, b, topic, transcript, "synthese", format),
    };
  }

  const speaker = body.next === b.slug ? b : a;
  const opponent = speaker === a ? b : a;
  const opening =
    format === "interrogatoire"
      ? speaker === a
        ? `Ouvre l'interrogatoire sur la question « ${topic} » : pose à ${opponent.name} ta première question.`
        : `Réponds.`
      : `Ouvre le débat : expose ta position sur la question « ${topic} » et interpelle ${opponent.name}.`;
  const instruction = transcript.length
    ? `Voici le débat jusqu'ici :\n\n${rendered}\n\nC'est à toi, ${speaker.name}, de prendre la parole.`
    : opening;
  return {
    ok: true,
    system: agoraSystemPrompt(speaker, opponent, topic, format, a),
    messages: [{ role: "user", content: instruction }],
    maxTokens: 2048,
    offline: () => offlineAgora(a, b, topic, transcript, speaker.slug, format),
  };
}

export function buildAtelier(body: Record<string, unknown> | null): Built {
  const message = draftMessage(body);
  if (!message) return fail(400, "Écris au moins une problématique ou un plan avant de demander une relecture.");
  const d = body as Record<string, unknown>;
  const s = (k: string) => (typeof d[k] === "string" ? (d[k] as string).slice(0, 4000) : "");
  return {
    ok: true,
    system: correctorSystemPrompt,
    messages: [{ role: "user", content: message }],
    maxTokens: 3000,
    offline: () => offlineAtelier({ subject: s("subject").slice(0, 300), terms: s("terms"), problem: s("problem"), plan: s("plan"), intro: s("intro") }),
  };
}
