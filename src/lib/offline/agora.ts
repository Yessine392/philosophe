/** L'Agora et l'Atelier sans IA. */
import { philosopherBySlug, philosophers } from "@/data/philosophers";
import type { AgoraFormat } from "@/lib/modes";
import type { Philosopher } from "@/lib/types";
import { cite, conceptsFor, detectThemes, distinctThemes, ideasFor, passageFor, positionOf, themesOf, voicesOn } from "./knowledge";
import { searchPassages } from "./search";
import { detectSchema, schemas } from "./schemas";
import { firstSentence, normalize, overlap, rng, uncap, words } from "./text";

type Entry = { speaker: string; text: string };

const sentences = (s: string) => (s.match(/[^.!?…]+[.!?…]+/g) ?? [s]).map((x) => x.trim());
const usedIn = (transcript: Entry[], piece: string) => {
  const k = normalize(piece).slice(0, 50);
  return transcript.some((e) => normalize(e.text).includes(k));
};

/** Les arguments disponibles pour un orateur, du plus au moins pertinent. */
function argumentsOf(p: Philosopher, topic: string): string[] {
  const tw = words(topic);
  const detected = detectThemes(topic).map((x) => x.theme.id);
  // Les positions des thèmes détectés d'abord, puis celles qui partagent le plus de mots avec la question.
  const others = themesOf(p.slug)
    .filter((t) => !detected.includes(t.id))
    .map((t) => ({ id: t.id, s: overlap(tw, words(positionOf(p.slug, t.id)!)) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .map((x) => x.id);
  const pos = [...detected, ...others].map((id) => positionOf(p.slug, id)).filter((x): x is string => !!x);
  const chunks = pos.flatMap((x) => {
    const s = sentences(x);
    return s.length > 3 ? [s.slice(0, 2).join(" "), s.slice(2).join(" ")] : [x];
  });
  return [...chunks, ...ideasFor(p, topic)];
}

export function offlineAgora(a: Philosopher, b: Philosopher, topic: string, transcript: Entry[], next: string, format: AgoraFormat): string {
  if (next === "synthese") return synthesis(a, b, topic, transcript);
  const speaker = next === b.slug ? b : a;
  const opp = speaker === a ? b : a;
  const r = rng(`${speaker.slug}|${transcript.length}|${topic}`);
  const t = detectThemes(topic)[0]?.theme;
  const args = argumentsOf(speaker, topic).filter((x) => !usedIn(transcript, x));
  const arg = args[0] ?? `Je maintiens ce qui fait le cœur de ma pensée : ${uncap(speaker.tagline)}`;
  const lastOther = [...transcript].reverse().find((e) => e.speaker !== speaker.slug);
  const fromStudent = lastOther && lastOther.speaker !== a.slug && lastOther.speaker !== b.slug;
  // On cite l'argument (deuxième paragraphe s'il existe), pas la formule d'ouverture.
  const quoteOf = (e: Entry) => {
    const paras = e.text.replace(/^\s*\[\[[^\]]*\]\]\s*/, "").split(/\n{2,}/).filter((x) => x.trim() && !x.trim().startsWith(">"));
    const core = paras.length >= 3 ? paras[1] : paras[0] ?? e.text;
    return firstSentence(core.replace(/\*\*[^*]+\*\*\s*:?/g, ""), 160).replace(/«|»/g, "").replace(/\s+/g, " ").trim();
  };
  const motifs = (t?.motifs ?? ["feu"]).slice(0, 2).join(", ");
  const out: string[] = [];

  // Une pièce au dossier : un passage exact, une fois sur deux, jamais deux fois le même.
  const proof = r.next() < 0.6 ? passageFor(speaker, topic, detectThemes(topic).slice(0, 2).map((x) => x.theme.id), (x) => usedIn(transcript, x) || normalize(arg).includes(normalize(x).slice(0, 30))) : undefined;
  const proofBlock = proof && proof.text.length < 320 ? [`> « ${proof.text} »\n> — ${proof.source}`] : [];

  if (format === "interrogatoire") {
    const asker = speaker === a;
    if (asker) {
      if (lastOther) out.push(`Tu réponds : « ${quoteOf(lastOther)} ». Soit.`);
      const qs = [
        ...(t?.questions ?? []),
        `Que veux-tu dire exactement par les mots que tu emploies ?`,
        `Si tu avais raison, que faudrait-il en conclure ? L'accepterais-tu ?`,
      ].filter((q) => !usedIn(transcript, q));
      out.push(`**${opp.name}, ${uncap(qs[0] ?? "as-tu une autre réponse que celle-là ?")}**`);
      return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
    }
    out.push(r.pick([`Je réponds franchement.`, `Ta question est juste, voici ma réponse.`, `Je ne fuirai pas ta question.`]));
    out.push(arg, ...proofBlock);
    return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
  }

  if (fromStudent) out.push(`À l'élève qui nous interroge : « ${quoteOf(lastOther!)} ». Je te réponds d'abord.`);

  if (format === "disputatio" && lastOther) {
    out.push(`**Objection :** ${fromStudent ? "l'élève soutient" : `${opp.name} soutient`} que ${uncap(quoteOf(lastOther)).replace(/[.!?…]$/, "")}.`);
    out.push(`**Réponse :** je distingue. ${arg}`, ...proofBlock);
    out.push(`${opp.name}, ${uncap(t ? r.pick(t.questions) : "que réponds-tu à cette distinction ?")}`);
    return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
  }

  if (!transcript.length) {
    out.push(`${r.pick(["Puisqu'il faut ouvrir le débat", "Je commence, si tu le permets", "Entrons dans le vif"])}, ${opp.name}. La question est : « ${topic} »${/[?!.…]$/.test(topic) ? "" : "."}`);
    out.push(arg, ...proofBlock);
    out.push(`Voilà ma position. ${opp.name}, je sais que tu penses autrement : dis-nous pourquoi.`);
  } else {
    if (lastOther && !fromStudent) out.push(`${opp.name}, tu dis : « ${quoteOf(lastOther)} » ${r.pick(["Je ne peux pas te suivre.", "C'est là que nous nous séparons.", "Je t'accorde une part de vérité, mais une part seulement."])}`);
    out.push(arg, ...proofBlock);
    out.push(r.pick([`Réponds à cela, ${opp.name}.`, `${opp.name}, ${uncap(t ? r.pick(t.questions) : "qu'opposes-tu à cela ?")}`, `Je te retourne la question, ${opp.name} : sur quoi fondes-tu ta position ?`]));
  }
  return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
}

function synthesis(a: Philosopher, b: Philosopher, topic: string, transcript: Entry[]): string {
  const t = detectThemes(topic)[0]?.theme;
  const r = rng(`synthese|${topic}|${a.slug}|${b.slug}`);
  const thesis = (p: Philosopher) => {
    const pos = t ? positionOf(p.slug, t.id) : undefined;
    return firstSentence(pos ?? ideasFor(p, topic)[0] ?? p.tagline, 240);
  };
  const shared = a.concepts.filter((c) => b.concepts.includes(c));
  const sameEra = a.era === b.era;
  const turns = transcript.filter((e) => e.speaker === a.slug || e.speaker === b.slug).length;
  const studentTurns = transcript.filter((e) => e.speaker !== a.slug && e.speaker !== b.slug).length;
  const third = t ? voicesOn(t.id).find((p) => p.slug !== a.slug && p.slug !== b.slug) : undefined;
  const sc = schemas[detectSchema(topic, detectThemes(topic).length >= 2 ? 2 : 1)];
  return [
    ...(sc.lens ? [`**La forme de la question** : c'est ${sc.label}. ${firstSentence(sc.lens, 260)}`] : []),
    `**Les thèses**\n- **${a.name}** : ${thesis(a)}\n- **${b.name}** : ${thesis(b)}`,
    `**Le désaccord** : ${sameEra ? `presque contemporains, ils ne partent pourtant pas des mêmes principes` : `ils ne parlent pas depuis le même monde`} (${a.name} : ${a.school} ; ${b.name} : ${b.school}). Pour le premier, ${uncap(a.tagline)} Pour le second, ${uncap(b.tagline)} Leur désaccord sur « ${topic} » vient de là : de ce qu'ils tiennent pour premier.`,
    shared.length
      ? `**Un point d'accord** : tous deux accordent une place centrale à la notion de « ${conceptsFor(a).find((c) => shared.includes(c.slug))?.name ?? shared[0]} ».`
      : `**Un point d'accord** : aucun accord de doctrine, mais une même exigence, ne pas se contenter de l'opinion commune sur « ${topic} ».`,
    `**Le débat** : ${turns} interventions${studentTurns ? `, et ${studentTurns} relance${studentTurns > 1 ? "s" : ""} de ta part` : ""}.${third ? ` Une troisième voix aurait pu s'en mêler : ${third.name}, pour qui ${uncap(firstSentence(positionOf(third.slug, t!.id)!, 180))}` : ""}`,
    `**À toi de penser** : ${t ? r.pick(t.questions) : `après ce débat, quelle réponse donnerais-tu à « ${topic} » ?`}`,
    `**À lire**\n- ${a.name} : *${a.works[0]}*\n- ${b.name} : *${b.works[0]}*`,
  ].join("\n\n");
}

/** La relecture d'une dissertation par des règles de méthode. */
export function offlineAtelier(d: { subject: string; terms?: string; problem?: string; plan?: string; intro?: string }): string {
  const subject = d.subject;
  const sw = words(subject);
  const problem = d.problem?.trim() ?? "";
  const plan = d.plan?.trim() ?? "";
  const terms = d.terms?.trim() ?? "";
  const intro = d.intro?.trim() ?? "";
  const good: string[] = [];
  const advice: { prio: number; text: string }[] = [];

  // Analyse des termes
  const termsCovered = sw.filter((w) => normalize(terms).includes(w.slice(0, 5)));
  if (terms && termsCovered.length >= Math.min(2, sw.length)) good.push(`Ton analyse des termes s'attaque bien aux mots du sujet (${termsCovered.slice(0, 3).map((w) => `« ${w} »`).join(", ")}).`);
  else advice.push({ prio: 3, text: `Commence par définir chaque mot important du sujet (${sw.slice(0, 4).map((w) => `« ${w} »`).join(", ")}), en cherchant au moins deux sens possibles pour chacun.` });

  // Problématique
  let problemText: string;
  if (!problem) {
    problemText = `Tu n'as pas encore de problématique. Cherche deux réponses plausibles au sujet qui s'opposent, et formule la tension entre elles.`;
    advice.push({ prio: 5, text: "Écris une problématique : la tension entre deux réponses plausibles." });
  } else {
    const pw = words(problem);
    const same = sw.length ? sw.filter((w) => pw.some((x) => x.startsWith(w.slice(0, 5)))).length / sw.length : 0;
    const tension = /\b(mais|pourtant|cependant|or|alors que|tandis que|si .* comment|faut-il|ou bien|ou au contraire|paradox)/.test(normalize(problem));
    const isQuestion = problem.includes("?");
    if (tension && isQuestion) {
      good.push(`Ta problématique fait apparaître une tension, et c'est ce qu'on attend : « ${problem.slice(0, 160)} ».`);
      problemText = `Elle pose un vrai problème. Vérifie seulement que chacune des deux branches est vraiment défendable.`;
    } else if (same > 0.8 && pw.length < sw.length + 4) {
      problemText = `Elle reprend presque mot pour mot le sujet : c'est une reformulation, pas encore un problème. Essaie une forme comme : « D'un côté…, et pourtant… : comment… ? »`;
      advice.push({ prio: 4, text: "Transforme la reformulation du sujet en vraie tension entre deux thèses." });
    } else {
      problemText = `On ne voit pas encore bien les deux thèses qui s'opposent. Fais apparaître la tension avec un « mais » ou un « pourtant ».`;
      advice.push({ prio: 4, text: "Fais apparaître la tension avec un « mais » ou un « pourtant »." });
    }
  }

  // Plan
  const partLines = plan.split(/\n+/).filter((l) => /^\s*(I{1,3}V?|IV|[1-4]|[A-C]|partie|premi|deuxi|troisi|seconde|enfin|d'abord|ensuite)\b[).:.\s-]*/i.test(l));
  const parts = partLines.filter((l) => /^\s*(I{1,3}|IV|[1-4]\b|partie|premi|deuxi|troisi|seconde)/i.test(l)).length || partLines.length;
  const names = philosophers.filter((p) => normalize(plan).includes(normalize(p.name.split(" ").slice(-1)[0]).trim()));
  let planText: string;
  if (!plan) {
    planText = `Pas encore de plan. Classiquement : une première partie défend la réponse la plus évidente, une deuxième en montre les limites, une troisième dépasse l'opposition.`;
    advice.push({ prio: 4, text: "Construis un plan en deux ou trois parties qui progressent." });
  } else {
    const progress = /\b(mais|pourtant|limite|depass|cependant|toutefois|neanmoins|au-dela)/.test(normalize(plan));
    planText = parts >= 2 && parts <= 3 ? `Ton plan compte ${parts} parties : c'est le bon nombre.` : parts > 3 ? `Ton plan compte ${parts} parties : c'est trop, regroupe-les en deux ou trois.` : `Je ne distingue pas clairement tes parties : numérote-les (I, II, III).`;
    planText += progress ? ` Il progresse : chaque partie semble répondre aux limites de la précédente.` : ` Mais je ne vois pas la progression : chaque partie doit naître des limites de la précédente (« mais », « pourtant », « au-delà »).`;
    if (progress && parts >= 2) good.push("Ton plan est construit et progressif.");
    if (!progress) advice.push({ prio: 3, text: "Écris pour chaque partie une phrase de transition qui dit pourquoi la précédente ne suffit pas." });
    if (names.length > 4) planText += ` Attention au catalogue d'auteurs (${names.map((p) => p.name).join(", ")}) : un auteur doit servir un argument, pas le remplacer.`;
    else if (names.length) good.push(`Tu mobilises des auteurs (${names.map((p) => p.name).join(", ")}).`);
  }

  // Introduction
  if (intro) {
    const hasQ = intro.includes("?");
    const announces = /\b(d'abord|dans un premier temps|ensuite|enfin|nous verrons|premiere partie)\b/.test(normalize(intro));
    if (hasQ && announces) good.push("Ton introduction pose la question et annonce le plan.");
    else advice.push({ prio: 2, text: `Ton introduction doit ${hasQ ? "" : "se terminer par ta problématique, sous forme de question, puis "}annoncer le plan.` });
  }

  // Pistes
  const t = detectThemes(`${subject} ${problem}`)[0]?.theme;
  const voices = t ? voicesOn(t.id).filter((p) => !names.includes(p)).slice(0, 3) : [];
  const pistes = voices.length
    ? voices.map((p) => `- **${p.name}**, *${p.works[0]}* : ${uncap(firstSentence(positionOf(p.slug, t!.id)!, 200))}`).join("\n")
    : "- Cherche dans le lexique une notion liée au sujet, et un auteur qui l'a pensée.";
  const example = t ? `\n- Un exemple à travailler : ${t.examples[0]}` : "";

  // Des citations exactes à commenter, d'auteurs différents.
  const ids = distinctThemes(subject).slice(0, 2).map((x) => x.theme.id);
  const cited = new Set<string>();
  const quotes = (ids.length ? searchPassages(subject, { themes: ids }) : [])
    .filter((f) => f.item.themes.includes(ids[0]) && (f.item.famous || f.share >= 0.35) && f.item.text.length < 300)
    .filter((f) => !cited.has(f.item.slug) && cited.add(f.item.slug))
    .slice(0, 3)
    .map((f) => ({ who: philosopherBySlug[f.item.slug], ...cite(f.item) }))
    .filter((x) => x.who);

  // Le type de sujet commande la méthode.
  const schemaId = detectSchema(subject.includes("?") ? subject : `${subject} ?`, detectThemes(subject).length >= 2 ? 2 : 1);
  const sc = schemas[schemaId];
  const all = normalize(`${terms} ${problem} ${plan}`);
  const checks: Partial<Record<typeof schemaId, [RegExp, string]>> = {
    possibilite: [/\b(droit|legitim|permis|capable|fait|possible)\b/, "Ton travail ne distingue pas encore le fait (est-ce possible ?) et le droit (est-ce légitime ?) : c'est la clé d'un sujet « Peut-on ».",],
    devoir: [/\b(necessit|devoir|oblig|utile|moyen|fin|morale)\w*/, "Dis au nom de quoi « il faut » : nécessité, utilité ou devoir moral. C'est le cœur d'un sujet « Faut-il »."],
    definition: [/\b(contre-exemple|contre exemple|definition|definir|distingu)\w*/, "Pour un sujet de définition, propose une définition puis éprouve-la par un contre-exemple."],
    relation: [/\b(condition|obstacle|consequence|lien|rapport|sans)\b/, "Ton sujet met deux notions en rapport : dis si l'une est la condition, l'obstacle ou la conséquence de l'autre."],
    cause: [/\b(cause|raison|fin|justifi|expliqu)\w*/, "Pour un sujet « Pourquoi », distingue la cause (ce qui explique) et la raison (ce qui justifie)."],
    alternative: [/\b(troisieme|depass|ni l'un|les deux)\w*/, "Ton sujet est une alternative : interroge-la elle-même, et cherche si une troisième voie la dépasse."],
  };
  const check = checks[schemaId];
  if (check && (problem || plan) && !check[0].test(all)) advice.push({ prio: 4.5, text: check[1] });

  advice.sort((a, b) => b.prio - a.prio);
  return [
    `**Ce qui est réussi** : ${good.length ? good.slice(0, 2).join(" ") : "tu t'es lancé, et c'est le plus difficile. Il y a de la matière à travailler."}`,
    ...(sc.method ? [`**Le type de sujet** : c'est ${sc.label}. ${sc.method} Le piège à éviter : ${sc.trap}.`] : []),
    `**La problématique** : ${problemText}`,
    `**Le plan** : ${planText}`,
    `**Pistes**\n${pistes}${example}`,
    ...(quotes.length ? [`**Citations exactes à exploiter** (explique-les, ne les empile pas)\n${quotes.map((x) => `- ${x.who.name} : « ${x.text} » (${x.source.replace(/^Platon, /, "")})`).join("\n")}`] : []),
    `**Le conseil du jour** : ${advice[0]?.text ?? "ton travail préparatoire est solide ; passe à la rédaction de l'introduction et de la première partie."}`,
    `*Relecture automatique de la bibliothèque : elle vérifie la méthode, pas la finesse de ta pensée.*`,
  ].join("\n\n");
}

export { philosopherBySlug };
