/** L'Agora et l'Atelier sans IA. */
import { philosopherBySlug, philosophers } from "@/data/philosophers";
import type { AgoraFormat } from "@/lib/modes";
import type { Theme } from "@/data/bibliotheque/themes";
import type { Philosopher } from "@/lib/types";
import { callName, cite, conceptsFor, detectThemes, distinctThemes, ideasFor, passageFor, positionOf, positionsNear, voicesOn } from "./knowledge";
import { HELP, inDistress, plain } from "./familier";
import { examine, formOf, related } from "./relance";
import { searchPassages } from "./search";
import { detectSchema, schemas } from "./schemas";
import { cap, firstSentence, normalize, rng, sentencesOf, standsAlone, thesisOf, uncap, words } from "./text";

type Entry = { speaker: string; text: string };

const usedIn = (transcript: Entry[], piece: string) => {
  const k = normalize(piece).slice(0, 50);
  return transcript.some((e) => normalize(e.text).includes(k));
};

/** Les annonces qui précèdent un argument, sans en faire partie. */
const LEAD = /^(?:Je poursuis mon idée\.|Voici ce qui commande ma réponse, chez moi :)\s*/;

/** Les arguments d'un orateur sur le sujet, et sur la question qu'on vient de lui poser. */
function argumentsOf(p: Philosopher, topic: string, asked = ""): { onTopic: string[]; near: string[] } {
  // Un thème à peine effleuré (« sens » pour le langage) ne mérite pas un argument.
  const found = detectThemes(topic);
  const detected = found.filter((x) => x.score >= found[0].score * 0.5).map((x) => x.theme.id);
  const split = (x: string) => {
    const s = sentencesOf(x);
    if (s.length <= 3) return [x];
    // La seconde moitié reprend la parole : si elle ne se comprend pas seule, on le dit.
    const rest = s.slice(2).join(" ");
    return [s.slice(0, 2).join(" "), standsAlone(rest) ? rest : `Je poursuis mon idée. ${rest}`];
  };
  const pos = detected.map((id) => positionOf(p.slug, id)).filter((x): x is string => !!x);
  const aw = words(asked);
  const onTopic = [...pos.flatMap(split), ...ideasFor(p, topic).filter((i) => related(topic, i))];
  if (aw.length) {
    // On lui pose une question précise : l'argument qui la touche passe devant.
    const allowed = new Set([...detected, ...detectThemes(asked).map((x) => x.theme.id)]);
    const direct = positionsNear(p, asked).filter((x) => allowed.has(x.theme.id)).slice(0, 1).flatMap((x) => split(x.text));
    onTopic.unshift(...direct);
  }
  const near = detected.length ? [] : positionsNear(p, topic).map((x) => x.text).filter((x) => !pos.includes(x)).flatMap(split);
  return { onTopic: [...new Set(onTopic)], near };
}

/** Ce que l'orateur a soutenu : l'argument, pas la formule d'ouverture ni la question finale. */
function claimOf(e: Entry, isStudent: boolean): string {
  const plain = e.text.replace(/^\s*\[\[[^\]]*\]\]\s*/, "").replace(/^>.*$/gm, "");
  const paras = plain
    .split(/\n{2,}/)
    .map((x) => x.replace(/^\*\*Réponse :\*\*\s*(?:je distingue\.)?\s*/, "").replace(LEAD, "").trim())
    .filter((x) => x && !x.startsWith("**Objection") && !/^[^«]{2,60}, tu dis : «/.test(x) && !/La question est : «|^Voilà ma position/.test(x));
  const core = isStudent ? plain : [...paras].sort((x, y) => y.length - x.length)[0] ?? plain;
  return thesisOf(core, 170).replace(/[«»]/g, "").replace(/\s+/g, " ").trim();
}

/** Un coup de méthode (distinguer, examiner, éprouver) : ce n'est pas une thèse, on ne le cite pas comme telle. */
const isMove = (e: Entry) => /Nous risquons de parler de deux choses|Mettons nos thèses à l'épreuve|Examinons ta phrase\.|Revenons au point précis|Je n'ai pas d'argument plus fort|ma thèse laisse une question ouverte|Nous tournons maintenant|Laissons l'élève/.test(e.text);

/** Quand les arguments sont dits, on ne change pas de sujet : on examine, on distingue, on met à l'épreuve. */
function movesOn(t: Theme | undefined, claim: string): string[] {
  const form = claim && !claim.endsWith("…") ? formOf(claim, t?.stems) : undefined;
  const exam = form && form.kind !== "simple" ? examine(form)[0] : undefined;
  return [
    ...(t?.distinctions ?? []).map((d) => `Nous risquons de parler de deux choses à la fois. Distinguons : ${d}. Ce que tu dis vaut peut-être de l'un, non de l'autre.`),
    ...(exam ? [`Examinons ta phrase. ${exam.remark} ${exam.question}`] : []),
    ...(t?.examples ?? []).map((x) => `Mettons nos thèses à l'épreuve d'un cas. ${x}`),
  ];
}

/** Quand tout est dit : revenir au point de désaccord plutôt que répéter. */
function closers(opp: Philosopher, theirs: string, mine: string, question?: string): string[] {
  return [
    ...(theirs && mine ? [`Revenons au point précis qui nous sépare. Toi : « ${theirs} » Moi : « ${mine} » Les deux peuvent-ils être vrais ensemble ?`] : []),
    ...(question ? [`Je le reconnais, ma thèse laisse une question ouverte. ${question}`] : []),
    ...(mine ? [`Je n'ai pas d'argument plus fort que celui-ci : « ${mine} » À toi, ${callName(opp)}, de montrer où il cède.`] : []),
    `Nous tournons maintenant autour de nos principes, et un principe ne se prouve pas : il se montre par ce qu'il permet de vivre et de comprendre.`,
  ];
}

export function offlineAgora(a: Philosopher, b: Philosopher, rawTopic: string, rawTranscript: Entry[], next: string, format: AgoraFormat): string {
  const topic = plain(rawTopic);
  const isStudent = (e?: Entry) => !!e && e.speaker !== a.slug && e.speaker !== b.slug;
  const transcript = rawTranscript.map((e) => (isStudent(e) ? { ...e, text: plain(e.text) } : e));
  const latest = transcript[transcript.length - 1];
  if (inDistress(topic) || (isStudent(latest) && inDistress(latest.text))) return `[[scène: aube, lumiere]]\n\n${HELP}`;
  if (next === "synthese") return synthesis(a, b, topic, transcript);
  const speaker = next === b.slug ? b : a;
  const opp = speaker === a ? b : a;
  const r = rng(`${speaker.slug}|${transcript.length}|${topic}`);
  const t = detectThemes(topic)[0]?.theme;
  const lastOther = [...transcript].reverse().find((e) => e.speaker !== speaker.slug);
  const fromStudent = !!lastOther && lastOther.speaker !== a.slug && lastOther.speaker !== b.slug;
  const moved = !!lastOther && !fromStudent && isMove(lastOther);
  const source = moved ? [...transcript].reverse().find((e) => e.speaker === opp.slug && !isMove(e)) : lastOther;
  const claim = source ? cap(claimOf(source, fromStudent)) : "";
  const answering = format === "interrogatoire" && speaker === b;
  const asked = fromStudent ? lastOther!.text : answering && lastOther ? (lastOther.text.match(/\*\*(.+?)\*\*/)?.[1] ?? "").replace(`${callName(b)}, `, "") : "";
  const unused = (x: string) => !usedIn(transcript, x.replace(LEAD, ""));
  const { onTopic, near } = argumentsOf(speaker, topic, asked);
  const mine = transcript.filter((e) => e.speaker === speaker.slug);
  const myClaim = mine.length ? claimOf(mine.find((e) => !isMove(e)) ?? mine[0], false) : "";
  const moves = answering ? [] : movesOn(t, fromStudent ? "" : claim);
  const canMove = !moved && !(mine.length && isMove(mine[mine.length - 1]));
  const principles = speaker.ideas.map((x) => `Voici ce qui commande ma réponse, chez moi : ${uncap(x)}`);
  const arg =
    onTopic.find(unused) ??
    near.find(unused) ??
    (canMove ? moves.find(unused) : undefined) ??
    principles.find(unused) ??
    moves.find(unused) ??
    closers(opp, claim, myClaim, t?.questions.find(unused)).find(unused) ??
    `Laissons l'élève trancher : il a entendu ${transcript.length} interventions, et c'est à lui de dire laquelle l'a fait changer d'avis.`;
  // La question de fin n'est jamais reprise dans le même débat.
  const open = t ? r.shuffle(t.questions).find((x) => unused(x) && !arg.includes(x)) : undefined;
  const ask = open ? uncap(open) : r.pick(["qu'opposes-tu à cela ?", "où vois-tu la faille ?", "que gardes-tu de ta première réponse ?"]);
  const motifs = (t?.motifs ?? ["feu"]).slice(0, 2).join(", ");
  const out: string[] = [];

  // Une pièce au dossier : un passage exact, une fois sur deux, jamais deux fois le même.
  const proof = r.next() < 0.6 ? passageFor(speaker, topic, detectThemes(topic).slice(0, 2).map((x) => x.theme.id), (x) => usedIn(transcript, x) || normalize(arg).includes(normalize(x).slice(0, 30))) : undefined;
  const proofBlock = proof && proof.text.length < 320 ? [`> « ${proof.text} »\n> — ${proof.source}`] : [];

  if (format === "interrogatoire") {
    const asker = speaker === a;
    if (asker) {
      if (lastOther) out.push(`Tu réponds : « ${claim} » Soit.`);
      const qs = [
        ...(t?.questions ?? []),
        `Que veux-tu dire exactement par les mots que tu emploies ?`,
        `Si tu avais raison, que faudrait-il en conclure ? L'accepterais-tu ?`,
      ].filter((q) => !usedIn(transcript, q));
      out.push(`**${callName(opp)}, ${uncap(qs[0] ?? "as-tu une autre réponse que celle-là ?")}**`);
      return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
    }
    out.push(r.pick([`Je réponds franchement.`, `Ta question est juste, voici ma réponse.`, `Je ne fuirai pas ta question.`]));
    out.push(arg, ...proofBlock);
    return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
  }

  if (fromStudent) {
    out.push(`À l'élève qui nous interroge : « ${claim} » Je te réponds d'abord.`);
    // Sa phrase mérite un examen, pas seulement une réponse à côté d'elle.
    const form = formOf(claim, t?.stems);
    if (form.kind !== "simple" && !claim.includes("?") && !claim.endsWith("…")) {
      const x = examine(form)[0];
      out.push(`${x.remark} ${x.question}`);
    }
  }

  if (format === "disputatio" && lastOther) {
    if (moved) out.push(`**Objection :** ${callName(opp)} demande que l'on précise, et la demande est juste.`);
    else out.push(`**Objection :** ${fromStudent ? "l'élève" : callName(opp)} soutient : « ${claim} »`);
    out.push(`**Réponse :** ${arg.startsWith("Nous risquons") ? "" : "je distingue. "}${arg}`, ...proofBlock);
    out.push(`${callName(opp)}, ${ask}`);
    return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
  }

  if (!transcript.length) {
    out.push(`${r.pick(["Puisqu'il faut ouvrir le débat", "Je commence, si tu le permets", "Entrons dans le vif"])}, ${callName(opp)}. La question est : « ${topic} »${/[?!.…]$/.test(topic) ? "" : "."}`);
    out.push(arg, ...proofBlock);
    out.push(`Voilà ma position. ${callName(opp)}, je sais que tu penses autrement : dis-nous pourquoi.`);
  } else {
    if (moved) out.push(`${callName(opp)}, ta remarque est juste, et elle m'oblige à préciser.`);
    else if (lastOther && !fromStudent) out.push(`${callName(opp)}, tu dis : « ${claim} » ${r.pick(["Je ne peux pas te suivre.", "C'est là que nous nous séparons.", "Je t'accorde une part de vérité, mais une part seulement."])}`);
    out.push(arg, ...proofBlock);
    out.push(r.pick([`Réponds à cela, ${callName(opp)}.`, `${callName(opp)}, ${ask}`, `Je te retourne la question, ${callName(opp)} : sur quoi fondes-tu ta position ?`]));
  }
  return `[[scène: ${motifs}]]\n\n${out.join("\n\n")}`;
}

function synthesis(a: Philosopher, b: Philosopher, topic: string, transcript: Entry[]): string {
  const t = detectThemes(topic)[0]?.theme;
  const r = rng(`synthese|${topic}|${a.slug}|${b.slug}`);
  const thesis = (p: Philosopher) => {
    const pos = t ? positionOf(p.slug, t.id) : undefined;
    return thesisOf(pos ?? ideasFor(p, topic)[0] ?? p.tagline, 260);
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
    `**Le désaccord** : ${sameEra ? `presque contemporains, ils ne partent pourtant pas des mêmes principes` : `ils ne parlent pas depuis le même monde`} (${a.name} : ${a.school} ; ${b.name} : ${b.school}).${t ? ` Pour le comprendre, distingue ${t.distinctions[0]}.` : ` Pour le premier, ${uncap(a.tagline)} Pour le second, ${uncap(b.tagline)}`}`,
    shared.length
      ? `**Un point d'accord** : tous deux accordent une place centrale à la notion de « ${conceptsFor(a).find((c) => shared.includes(c.slug))?.name ?? shared[0]} ».`
      : `**Un point d'accord** : aucun accord de doctrine, mais une même exigence, ne pas se contenter de l'opinion commune sur « ${topic} ».`,
    `**Le débat** : ${turns} interventions${studentTurns ? `, et ${studentTurns} relance${studentTurns > 1 ? "s" : ""} de ta part` : ""}.${third ? ` Une troisième voix aurait pu s'en mêler : ${third.name}, pour qui ${uncap(thesisOf(positionOf(third.slug, t!.id)!, 180))}` : ""}`,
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
  // « Bonheur » définit bien « heureux » : on compare aussi par thème, pas seulement par mot.
  const termThemes = new Set(detectThemes(terms).map((x) => x.theme.id));
  const termsCovered = sw.filter((w) => normalize(terms).includes(w.slice(0, 5)) || detectThemes(w).some((x) => termThemes.has(x.theme.id)));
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
    } else if (tension) {
      good.push("Ta problématique fait apparaître une tension : c'est l'essentiel.");
      problemText = `La tension est là. Il reste à la tourner en question : « … : comment alors… ? »`;
      advice.push({ prio: 2.5, text: "Termine ta problématique par une question qui oblige à choisir ou à dépasser les deux thèses." });
    } else if (same > 0.8 && pw.length < sw.length + 4) {
      problemText = `Elle reprend presque mot pour mot le sujet : c'est une reformulation, pas encore un problème. Essaie une forme comme : « D'un côté…, et pourtant… : comment… ? »`;
      advice.push({ prio: 4, text: "Transforme la reformulation du sujet en vraie tension entre deux thèses." });
    } else {
      problemText = `On ne voit pas encore bien les deux thèses qui s'opposent. Fais apparaître la tension avec un « mais » ou un « pourtant ».`;
      advice.push({ prio: 4, text: "Fais apparaître la tension avec un « mais » ou un « pourtant »." });
    }
  }

  // Plan
  const partLines = plan.split(/\n+|(?<=[\s,;.])(?=(?:I{1,3}|IV|[1-4])\s*[.):-])/).filter((l) => /^\s*(I{1,3}V?|IV|[1-4]|[A-C]|partie|premi|deuxi|troisi|seconde|enfin|d'abord|ensuite)\b[).:.\s-]*/i.test(l));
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
    if (/\bca depend\b/.test(normalize(plan).replace(/-/g, " "))) advice.push({ prio: 4.2, text: "Ne conclus pas par « ça dépend » : dis de quoi cela dépend, et cette condition devient ta troisième partie." });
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
  // Un sujet sur deux notions appelle des auteurs sur l'une et sur l'autre.
  const axes = distinctThemes(subject).slice(0, 2).map((x) => x.theme.id);
  if (!axes.length && t) axes.push(t.id);
  const picked = new Set<string>(names.map((p) => p.slug));
  const voices: { p: Philosopher; id: string }[] = [];
  for (let k = 0; voices.length < (axes.length > 1 ? 4 : 3) && k < 8; k++) {
    const id = axes[k % Math.max(1, axes.length)];
    const p = id && voicesOn(id).find((x) => !picked.has(x.slug));
    if (!p) continue;
    picked.add(p.slug);
    voices.push({ p, id });
  }
  const pistes = voices.length
    ? voices.map(({ p, id }) => `- **${p.name}**, *${p.works[0]}* : ${uncap(thesisOf(positionOf(p.slug, id)!, 200))}`).join("\n")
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
