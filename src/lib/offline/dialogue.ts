/**
 * Le dialogue sans IA : une réponse composée à partir de la bibliothèque
 * (positions des philosophes, idées, citations attestées, notions, expériences de pensée).
 * Rien n'est inventé : les citations viennent des fiches, les positions sont des paraphrases relues.
 */
import { philosopherBySlug } from "@/data/philosophers";
import { conceptBySlug } from "@/data/concepts";
import { eraById } from "@/data/eras";
import type { Theme } from "@/data/bibliotheque/themes";
import type { DialogueMode } from "@/lib/modes";
import type { Philosopher } from "@/lib/types";
import { callName, theme,
  conceptsFor,
  contradictorOn,
  detectThemes,
  cite,
  distinctThemes,
  ideasFor,
  mentionedPhilosopher,
  nearestTheme,
  passageFor,
  positionsNear,
  positionOf,
  quotesFor,
  themesOf,
  voicesOn,
} from "./knowledge";
import { exercices } from "@/data/bibliotheque/exercices";
import { passagesOf, searchPassages } from "./search";
import { HELP, inDistress, plain } from "./familier";
import { coreOf, examine, formOf, greet, moveOf, related, type Move } from "./relance";
import { detectSchema, schemas, type Schema } from "./schemas";
import { cap, firstSentence, hash, normalize, overlap, rng, sentencesOf, standsAlone, thesisOf, uncap, words } from "./text";

export type Turn = { role: "user" | "assistant"; content: string };

const scene = (motifs: string[]) => `[[scène: ${[...new Set(motifs)].slice(0, 3).join(", ")}]]\n\n`;

const quoteBlock = (q: { text: string; source: string }) => `> « ${q.text} »\n> — ${q.source}`;

/** Les sentences de l'élève, en bref, pour les reprendre entre guillemets. */
function echo(text: string, max = 140): string {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, "") + "…" : t;
}

/** Les thèmes de la conversation : la dernière question d'abord, puis le fil des précédentes. */
function themeOfConversation(turns: Turn[], followUp = false): Theme | undefined {
  const users = turns.filter((t) => t.role === "user").slice(-4);
  const order = users.map((_, i) => users.length - 1 - i);
  // Une relance (« je ne comprends pas », « un exemple ? ») reste sur le sujet en cours.
  if (followUp && order.length > 1) order.push(order.shift()!);
  for (const i of order) {
    const found = detectThemes(users[i].content)[0];
    if (found) return found.theme;
  }
  for (const i of order) {
    const near = nearestTheme(users[i].content);
    if (near) return near;
  }
  return undefined;
}

/** Le sujet ouvert : celui de la dernière vraie question, sinon celui du début de l'échange. */
function openSubject(turns: Turn[]): Theme | undefined {
  const users = turns.filter((t) => t.role === "user").slice(0, -1);
  const asked = users.filter((u) => u.content.includes("?")).reverse();
  for (const u of [...asked, ...users]) {
    const found = detectThemes(u.content)[0];
    if (found) return found.theme;
  }
  return undefined;
}

const used = (turns: Turn[], piece: string) => {
  const key = normalize(piece).slice(0, 60);
  return turns.some((t) => t.role === "assistant" && normalize(t.content).includes(key));
};

type Intent = "detresse" | "salut" | "identite" | "lecture" | "citation" | "merci" | "explique" | "exemple" | "moderne" | "question";

function intentOf(text: string): Intent {
  const n = ` ${normalize(text)} `;
  if (inDistress(text)) return "detresse";
  if (/\b(merci|au revoir|a bientot|adieu|bonne nuit)\b/.test(n) && n.length < 60) return "merci";
  if (/^\s*(bonjour|salut|bonsoir|coucou|hello|hey|salutations|yo|wesh|cc|slt|bjr|ca va|comment (?:ca va|vas-tu|tu vas))\b/.test(n) && n.length < 40) return "salut";
  if (/\b(qui es[- ]tu|tu es qui|tu etais qui|c'est qui toi|presente[- ]toi|ta vie|ton histoire|d'ou viens|ou es[- ]tu ne|parle[- ]moi de toi)\b/.test(n)) return "identite";
  if (/\b(que lire|quel livre|quoi lire|tes livres|tes oeuvres|ton oeuvre|ouvrage|bibliographie|commencer par lire|lire de toi)\b/.test(n)) return "lecture";
  if (/\b(citation|une phrase de toi|cite[- ]moi|ta formule)\b/.test(n)) return "citation";
  if (/\b(exemple|concretement|illustre)\b/.test(n)) return "exemple";
  if (/\b(comprends pas|explique|plus simple|plus simplement|c'est[- ]a[- ]dire|pourquoi \?|precise|developpe)\b/.test(n) || /^\s*pourquoi\s*\??\s*$/.test(n)) return "explique";
  if (/\b(internet|smartphone|telephone|reseaux sociaux|ordinateur|ia|intelligence artificielle|robot|chatgpt|aujourd'hui|de nos jours|monde moderne|21e siecle|xxie|climat|ecran)\b/.test(n)) return "moderne";
  return "question";
}

const OPENERS = [
  (l: string) => `Tu m'interroges sur ${l}. La question est plus profonde qu'elle n'en a l'air.`,
  (l: string) => `${cap(l)}… J'y ai consacré une bonne part de ma vie.`,
  (l: string) => `Je vais te répondre sur ${l}, mais à une condition : que tu me répondes ensuite.`,
  (l: string) => `Avant tout, remarque que ta question suppose qu'on sache déjà ce qu'est ${l}. Voici ce que j'en pense.`,
  (l: string) => `Voilà une question qui mérite qu'on s'y arrête : ${l}.`,
];

const STATEMENT_OPENERS = [
  (e: string) => `Tu affirmes : « ${e} ». Examinons cela ensemble.`,
  (e: string) => `« ${e} » : c'est toi qui le dis. Je ne te contredirai pas tout de suite.`,
  (e: string) => `Tu dis : « ${e} ». Voyons si ta phrase résiste.`,
];

function closingQuestion(t: Theme | undefined, p: Philosopher, r: ReturnType<typeof rng>, turns: Turn[]): string {
  const pool = t ? t.questions : p.starters;
  const fresh = pool.filter((q) => !used(turns, q));
  return r.pick(fresh.length ? fresh : pool);
}

/** Ce qui annonce une citation exacte. */
const LEAD_IN = ["Je l'ai écrit ainsi :", "Voici mes propres mots :", "Relis-moi, lentement :", "Mon texte le dit mieux :"];
/** Ceux qui n'ont rien écrit eux-mêmes, ou dont les paroles ont été recueillies par d'autres. */
const SPOKEN = new Set(["confucius", "bouddha", "epictete", "mencius"]);
const leadIn = (p: Philosopher, r: ReturnType<typeof rng>) =>
  p.slug === "socrate" ? "Voici ce que Platon me fait dire :" : SPOKEN.has(p.slug) ? r.pick(["On a recueilli de moi ces paroles :", "Mes disciples ont gardé ces mots de moi :"]) : r.pick(LEAD_IN);

const ANSWER: Record<Move, string[]> = {
  accord: ["J'ajoute ceci, pour que notre accord ne s'endorme pas", "Allons un pas plus loin"],
  desaccord: ["Je maintiens pourtant ceci", "Voici ce que je ne peux pas te céder"],
  objection: ["Voici ce que j'y réponds", "Je te réponds ceci"],
  hypothese: ["Voici d'où je la jugerais", "Je la mesure à ce que je tiens pour vrai"],
  exemple: ["Voici ce que j'y vois", "Je le lis à ma manière"],
  ignorance: ["Un point d'appui", "Pars de ceci"],
  retour: ["Pour ma part", "Je te réponds sans détour"],
  affirmation: ["Voici ce que j'y réponds", "Je mets ceci en face de ta phrase"],
  question: ["Voici ce que j'en pense"],
};

/** Ce qu'on peut dire de neuf sur cette phrase sans quitter le sujet, du plus proche au plus lointain. */
function material(p: Philosopher, turns: Turn[], text: string, t: Theme | undefined, lead: string, seed: number): string | undefined {
  const say = (x: string) => `${lead} : ${uncap(x)}`;
  const pos = t && positionOf(p.slug, t.id);
  if (pos && !used(turns, pos)) return say(pos);
  // Une notion nouvelle, clairement nommée par l'élève.
  const fresh = detectThemes(text).find((x) => x.theme.id !== t?.id && x.score >= 2.5 && positionOf(p.slug, x.theme.id) && !used(turns, positionOf(p.slug, x.theme.id)!));
  if (fresh) return `Ta phrase fait entrer une autre notion, ${fresh.theme.label}. Sur ce point : ${uncap(positionOf(p.slug, fresh.theme.id)!)}`;
  const idea = ideasFor(p, text).find((i) => !used(turns, i) && overlap(words(text), words(i)) > 0);
  if (idea) return say(idea);
  // Il a dit ce qu'il pensait de ce sujet : il fait entendre une autre voix, puis une distinction.
  if (t) {
    const others = voicesOn(t.id).filter((o) => o.slug !== p.slug && !used(turns, firstSentence(positionOf(o.slug, t.id)!, 240)));
    const far = others.filter((o) => o.school !== p.school);
    const o = (far.length ? far : others)[seed % Math.max(1, (far.length ? far : others).length)];
    const justDid = turns[turns.length - 2]?.content.includes("séparons deux choses");
    const d = justDid && o ? undefined : t.distinctions.find((x) => !used(turns, x));
    if (d && seed % 2 === 0) return `Pour avancer, séparons deux choses que l'on confond : ${d}. De laquelle parles-tu ?`;
    if (o) return `Sur ce sujet, je t'ai dit ma pensée. Éprouve la tienne contre une autre : ${o.name} dit, en substance, ceci : ${uncap(firstTwo(positionOf(o.slug, t.id)!))}`;
    if (d) return `Pour avancer, séparons deux choses que l'on confond : ${d}. De laquelle parles-tu ?`;
  }
  const near = positionsNear(p, text).find((x) => !used(turns, x.text) && related(text, x.text));
  if (near) return say(near.text);
  const any = ideasFor(p, `${text} ${t?.label ?? ""}`).find((i) => !used(turns, i));
  return any && `Cela me ramène à ce que je tiens pour premier : ${uncap(any)}`;
}

/** La réponse à une phrase de l'élève : il part de ses mots, les examine, répond, et relance sur eux. */
function relance(p: Philosopher, turns: Turn[], last: string, move: Move, t: Theme | undefined, r: ReturnType<typeof rng>): string {
  const core = coreOf(last);
  const parts: string[] = [];
  const pickFresh = <T,>(list: T[], key: (x: T) => string): T => {
    const fresh = list.filter((x) => !turns.some((y) => y.role === "assistant" && y.content.includes(key(x).slice(0, 28))));
    return r.pick(fresh.length ? fresh : list);
  };
  const about = move === "ignorance" || move === "retour" || words(core).length < 2 ? (turns.filter((x) => x.role === "user").slice(-2)[0]?.content ?? last) : last;
  const exam = move === "ignorance" || move === "retour" || words(core).length < 1 ? undefined : pickFresh(examine(formOf(last, t?.stems)), (x) => x.remark);
  const hello = pickFresh(greet(move, core || last), (x) => x);
  // L'examen cite déjà la phrase quand elle se découpe : inutile de la répéter.
  const quoted = exam && ((exam.remark.match(/«/g) ?? []).length >= 2 || formOf(last).kind === "raison");
  parts.push([move === "affirmation" && quoted ? "" : hello, exam?.remark ?? ""].filter(Boolean).join(" "));

  const m = material(p, turns, about, t, r.pick(ANSWER[move]), hash(last));
  if (m) parts.push(m);

  const said = normalize(parts.join(" "));
  const passage = passageFor(p, about, [...(t ? [t.id] : []), ...detectThemes(about).slice(0, 2).map((x) => x.theme.id)], (x) => used(turns, x) || said.includes(normalize(x).slice(0, 30)));
  if (passage && parts.join(" ").split(/\s+/).length < 170) parts.push(`${leadIn(p, r)}\n\n${quoteBlock(passage)}`);
  else if (move === "ignorance" && t) parts.push(r.pick(t.examples));

  if (!m?.endsWith("?")) parts.push(exam ? exam.question : closingQuestion(t, p, r, turns));
  return parts.join("\n\n");
}

const GENTLE = [
  `Je t'écoute, et je ne vais pas faire de ta peine un exercice de logique.`,
  `Tu le dis simplement, et c'est bien ainsi.`,
  `Ce que tu vis là mérite mieux qu'une formule.`,
  `Merci de me le confier. Restons-en près.`,
];

/** Il parle de sa vie : ce qui aide d'abord, un geste concret, puis une question douce. */
function confidence(p: Philosopher, turns: Turn[], last: string, t: Theme | undefined, r: ReturnType<typeof rng>): string {
  const fresh = (x: string) => !used(turns, x);
  const near = felt(last);
  const consoling = ["souffrance", "emotions", "autrui", "soi", "bonheur", "desir", "sagesse"].map((id) => theme(id));
  const source = [...near, ...(t ? [t] : []), ...consoling].find((x) => x && positionOf(p.slug, x.id) && fresh(positionOf(p.slug, x.id)!) && gentle(firstTwo(positionOf(p.slug, x.id)!), last));
  const parts = [r.shuffle(GENTLE).find(fresh) ?? GENTLE[0]];
  if (source) parts.push(`${r.pick(["Voici ce qui, chez moi, peut t'aider", "Prends ceci comme un appui, non comme une leçon"])}. ${firstTwo(positionOf(p.slug, source.id)!)}`);
  else parts.push(`Je t'ai déjà donné ce que j'avais de plus utile. À présent, c'est à toi de me dire ce que tu en gardes.`);
  const practice = [...near, ...(source ? [source] : [])].flatMap((x) => exercices[x.id] ?? []).find(fresh);
  if (practice) parts.push(`**Un exercice pour cette semaine** : ${practice}`);
  const qs = schemas.vecu.questions.map((f) => f("", undefined));
  parts.push(r.shuffle(qs).find(fresh) ?? "Veux-tu m'en dire un peu plus ?");
  return parts.join("\n\n");
}

/** Ce qu'on ne dit pas à quelqu'un qui va mal, s'il n'en a pas parlé lui-même. */
const HARSH = /\b(mort|morts|mortel\w*|mourir|meur\w*|tue|tuer|cadavre|poison|supplice|tombeau|mepris\w*|faibles?|esclaves?|imbecile\w*|sots?)\b/;
const gentle = (x: string, said: string) => !HARSH.test(normalize(x)) || HARSH.test(normalize(said));
/** Dans une confidence, le sentiment nommé passe avant le décor. */
const FELT = ["peur", "jalousie", "honte", "rupture", "solitude", "mort", "souffrance", "emotions"];

function felt(text: string): Theme[] {
  const all = detectThemes(text).map((x) => x.theme);
  return [...all.filter((x) => FELT.includes(x.id)), ...all.filter((x) => !FELT.includes(x.id))];
}

/** Une réponse libre (mode « Conversation »). */
function voyage(p: Philosopher, turns: Turn[]): string {
  const last = turns[turns.length - 1].content;
  // « Par exemple, hier, j'ai… » : l'élève donne un exemple, il n'en demande pas.
  const gives = moveOf(last) === "exemple" && !/\b(donne|un exemple|illustre)\b/i.test(last);
  const intent = gives && intentOf(last) === "exemple" ? "question" : intentOf(last);
  const r = rng(`${p.slug}|${turns.length}|${last}`);
  const t0 = themeOfConversation(turns, intent === "explique" || intent === "exemple");
  // Parmi les thèmes de la question, préférer celui sur lequel ce philosophe a vraiment parlé.
  const followUp = intent === "explique" || intent === "exemple";
  let t = followUp ? t0 : (detectThemes(last).filter((x, _, all) => x.score >= all[0].score * 0.45).map((x) => x.theme).find((x) => positionOf(p.slug, x.id) && !used(turns, positionOf(p.slug, x.id)!)) ?? t0);
  // Une confidence : chercher, chez ce philosophe, ce qui console ou aide à vivre.
  const personal = detectSchema(last, 1) === "vecu";
  const speaks = (x: Theme | undefined) => !!x && !!positionOf(p.slug, x.id) && !used(turns, positionOf(p.slug, x.id)!);
  if (personal) {
    const kind = (x: Theme | undefined) => speaks(x) && gentle(firstTwo(positionOf(p.slug, x!.id)!), last);
    t = [...felt(last), ...["souffrance", "emotions", "autrui", "soi", "bonheur", "sens", "desir"].map((id) => theme(id))].find(kind) ?? t;
  }
  const parts: string[] = [];
  let motifs: string[] = t?.motifs.slice(0, 2) ?? ["lumiere"];

  if (intent === "detresse") {
    return scene(["aube", "lumiere"]) + HELP;
  }

  if (intent === "merci") {
    const reading = p.works[0];
    return (
      scene(["aube", "joie"]) +
      `C'est moi qui te remercie : on ne pense bien qu'à deux. Garde ta question avec toi, elle travaillera pendant que tu dors.${reading ? ` Et si tu veux me retrouver, ouvre *${reading.replace(/\s*\(.*\)$/, "")}*.` : ""}\n\nReviens quand tu veux : ${uncap(r.pick(p.starters))}`
    );
  }

  if (intent === "salut" || intent === "identite") {
    const lines = [
      `${intent === "salut" ? "Salut à toi, voyageur. " : ""}Je suis ${p.name} (${p.dates}). Ma vie s'est tenue là : ${p.place}. On me range dans ce courant : ${p.school}.`,
      `Si je devais tenir ma pensée en une phrase : ${uncap(p.tagline)}`,
      `Ce que je tiens pour essentiel : ${uncap(p.ideas[0])}`,
    ];
    parts.push(lines.join(" "));
    parts.push(`Mais je préfère t'entendre. Pose-moi ce qui te travaille, ou commence par ceci : **${r.pick(p.starters)}**`);
    return scene(["aube", "lumiere"]) + parts.join("\n\n");
  }

  if (intent === "lecture") {
    const works = p.works.slice(0, 3).map((w) => `- *${w}*`);
    parts.push(`Si tu veux me lire, commence par là :\n${works.join("\n")}`);
    parts.push(`Lis lentement, un crayon à la main, et arrête-toi chaque fois qu'une phrase te résiste : c'est là que tu commences à penser. Ce que tu y chercheras d'abord, c'est ceci : ${uncap(p.ideas[0])}`);
    parts.push(`Et dis-moi : qu'espères-tu trouver dans un livre de philosophie ?`);
    return scene(["lumiere", "aube"]) + parts.join("\n\n");
  }

  // Le cœur de la réponse : position sur le thème, sinon l'idée la plus proche.
  const pos = t ? positionOf(p.slug, t.id) : undefined;
  const ideas = ideasFor(p, last).filter((i) => !used(turns, i));
  const asked = mentionedPhilosopher(last, p.slug);

  if (asked) {
    const otherPos = t ? positionOf(asked.slug, t.id) : undefined;
    parts.push(`Tu me parles de ${asked.name}. ${otherPos ? `Sur ${t!.label}, voici, en substance, ce qu'il soutient : ${uncap(firstSentence(otherPos, 260))}` : `Sa pensée tient en une ligne : ${uncap(asked.tagline)}`}`);
    parts.push(pos && !used(turns, pos) ? `Pour ma part : ${uncap(pos)}` : `Pour ma part, je pars ailleurs : ${uncap(ideas[0] ?? p.tagline)}`);
    parts.push(`Entre nous deux, il te revient de juger. Qu'est-ce qui, chez l'un ou chez l'autre, te paraît le plus solide ?`);
    return scene(motifs) + parts.join("\n\n");
  }

  const isStatement = !last.includes("?") && last.split(/\s+/).length >= 4;
  if (intent === "explique" || intent === "exemple") {
    const ex = t ? r.pick(t.examples) : undefined;
    const dist = t ? r.pick(t.distinctions) : undefined;
    const concept = conceptsFor(p, t)[0];
    parts.push(intent === "exemple" ? `Prenons un exemple.` : `Je reprends plus simplement.`);
    if (ex) parts.push(ex);
    if (dist) parts.push(`Tout tient dans une distinction : ${dist}. Tant qu'on les confond, on tourne en rond.`);
    if (concept) parts.push(`Retiens ce mot : **${concept.name}**. ${concept.short}`);
    if (!ex && !dist) parts.push(`Ce que je veux dire, c'est ceci : ${uncap(ideas[0] ?? p.tagline)}`);
    parts.push(`À toi : ${closingQuestion(t, p, r, turns)}`);
    return scene(motifs) + parts.join("\n\n");
  }

  if (intent === "moderne") {
    motifs = ["brume", "etoiles"];
    parts.push(
      `Tu me parles d'un monde que je n'ai pas connu. Décris-le-moi mieux, et je te dirai ce que mes principes en pensent ; mais sache que j'extrapole.`,
    );
    const tech = positionOf(p.slug, "technique");
    if (tech) parts.push(uncap(tech).replace(/^./, (c) => c.toUpperCase()));
    else parts.push(`Ce que je sais, c'est que les outils changent plus vite que les hommes. Ma pensée tient en ceci : ${uncap(ideas[0] ?? p.tagline)} Je doute que tes machines aient changé cela.`);
    parts.push(`Alors dis-moi : cette nouveauté t'aide-t-elle à mieux vivre, ou seulement à vivre plus vite ?`);
    return scene(motifs) + parts.join("\n\n");
  }

  // Une confidence au fil de l'échange : on ne dissèque pas ses mots, on l'aide.
  const replying = turns.filter((x) => x.role === "user").length > 1;
  const before = turns.filter((x) => x.role === "user").slice(-2)[0]?.content ?? "";
  const stillPersonal = !personal && detectSchema(before, 1) === "vecu" && moveOf(last) === "affirmation" && formOf(last).kind === "simple" && !(detectThemes(last)[0]?.score >= 2.5);
  // « Et je fais quoi ? » après une confidence demande de l'aide, pas une théorie du comment.
  const asksHelp = detectSchema(before, 1) === "vecu" && words(last).length <= 3 && detectSchema(last, 1) === "moyen";
  if (replying && intent === "question" && (asksHelp || (!last.includes("?") && (personal || stillPersonal)))) return scene(motifs) + confidence(p, turns, last, t, r);

  // Dès le deuxième échange, une phrase de l'élève se discute mot à mot.
  const move = moveOf(last);
  const isReply = turns.filter((x) => x.role === "user").length > 1;
  if (move !== "question" && (isReply || (isStatement && detectSchema(last, 1) !== "vecu")) && intent !== "citation") {
    // On reste sur le sujet ouvert par l'élève, même si sa phrase en effleure un autre.
    // Sauf s'il ouvre franchement un nouveau sujet.
    const open = isReply ? openSubject(turns) : undefined;
    const here = detectThemes(last);
    const shift = move === "affirmation" && here[0]?.score >= 2.5 && !here.some((x) => x.theme.id === open?.id);
    const subject = shift ? here[0].theme : (open ?? t);
    return scene(subject?.motifs.slice(0, 2) ?? motifs) + relance(p, turns, last, move, subject, r);
  }

  // Le schéma de la question décide de la démarche ; le thème fournit la matière.
  const found = distinctThemes(last).map((x) => x.theme);
  const t2 = found.find((x) => x.id !== t?.id);
  const schemaId = detectSchema(last, t && t2 ? 2 : t ? 1 : 0);
  const sc = schemas[schemaId];
  const la = t?.label ?? "ta question";
  const lb = t2?.label;
  const lensUsed = turns.some((x) => x.role === "assistant" && sc.lens && x.content.includes(sc.lens.slice(0, 40)));

  // Ouverture
  if (sc.openers.length && (schemaId !== "these" || r.next() < 0.5)) parts.push(cap(r.pick(sc.openers)(la, lb)));
  else if (isStatement) parts.push(r.pick(STATEMENT_OPENERS)(echo(last, 120)));
  else if (t && pos && !used(turns, pos)) parts.push(r.pick(OPENERS)(t.label));

  // La forme de la question, dite une fois : c'est elle qui apprend à penser.
  if (sc.lens && !lensUsed && schemaId !== "vecu") parts.push(`Remarque la forme de ta question : c'est ${sc.label}. ${sc.lens}`);

  if (pos && !used(turns, pos)) {
    parts.push(schemaId === "relation" || schemaId === "vecu" ? firstTwo(pos) : pos);
  } else if (ideas.length && t && overlap(words(last), words(ideas[0])) === 0) {
    // Pas de position connue sur ce thème : le dire, puis partir de sa pensée et passer la parole.
    const near = positionsNear(p, `${last} ${t.label}`).find((x) => !used(turns, x.text));
    const exact = passageFor(p, last, [t.id], (x) => used(turns, x));
    if (exact) parts.push(`Sur ${t.label}, je te donne mes mots plutôt qu'un résumé :\n\n${quoteBlock(exact)}`);
    else if (pos) parts.push(`Sur ${t.label}, je t'ai dit ma pensée. Je la relie à ceci : ${uncap(near?.text ?? ideas[0])}`);
    else parts.push(`Sur ${t.label}, je ne veux pas te prêter une doctrine que je n'ai pas clairement défendue. Voici d'où je partirais : ${uncap(near?.text ?? ideas[0])}`);
    const vis = contradictorOn(p, t.id, hash(last));
    if (vis && positionOf(vis.who.slug, t.id) && !used(turns, vis.text)) {
      parts.push(`Si tu veux une réponse plus directe, interroge ${vis.who.name}, qui en a parlé. En substance : ${uncap(firstSentence(vis.text, 260))}`);
      parts.push(schemaQuestion(sc, la, lb, r) ?? closingQuestion(t, p, r, turns));
      return scene(motifs) + parts.join("\n\n");
    }
  } else if (ideas.length) {
    const [a, b] = ideas;
    parts.push(
      `${r.pick(["Voici ce que je tiens pour vrai", "Je partirais de ceci", "Ma réponse commence ailleurs que tu ne crois"])} : ${uncap(a)}${b && r.next() < 0.5 ? ` Et j'ajoute : ${uncap(b)}` : ""}`,
    );
  } else {
    // Tout a déjà été dit : on approfondit plutôt que de se répéter.
    const otherTheme = themesOf(p.slug).find((x) => x.id !== t?.id && !used(turns, positionOf(p.slug, x.id)!));
    if (otherTheme) parts.push(`Laisse-moi déplacer la question vers ${otherTheme.label}, car tout se tient : ${positionOf(p.slug, otherTheme.id)}`);
    else parts.push(`Je t'ai dit l'essentiel de ce que je pense. Maintenant, c'est ta pensée qui m'intéresse.`);
  }

  // Deux notions en rapport : la seconde a aussi droit à sa réponse.
  if (schemaId === "relation" && t2) {
    const pos2 = positionOf(p.slug, t2.id);
    if (pos2 && !used(turns, pos2)) parts.push(`Et sur ${t2.label} : ${uncap(firstTwo(pos2))} Tiens les deux ensemble, et le lien apparaît.`);
    else {
      const v2 = contradictorOn(p, t2.id, hash(last) + 1);
      if (v2 && !used(turns, v2.text)) parts.push(`Sur ${t2.label}, c'est ${v2.who.name} qu'il faudrait entendre. En substance : ${uncap(firstSentence(v2.text, 220))}`);
    }
  }

  // Une citation attestée, une fois de temps en temps et jamais deux fois.
  const said = normalize(parts.join(" "));
  const fresh = (x: string) => !used(turns, x) && !said.includes(normalize(x).slice(0, 30));
  const passage = passageFor(p, last, [t, ...found].filter((x) => !!x).map((x) => x!.id), (x) => !fresh(x) || (personal && !gentle(x, last)));
  const q = passage ?? quotesFor(p, last).find((x) => fresh(x.text) && (!personal || intent === "citation"));
  const long = parts.join(" ").split(/\s+/).length > 150;
  if (passage && (!long || intent === "citation")) parts.push(`${leadIn(p, r)}\n\n${quoteBlock(passage)}`);
  else if (q && (intent === "citation" || (!long && r.next() < 0.45))) parts.push(quoteBlock(q));

  // Chemin ou vie personnelle : un exercice concret.
  const practice = t ? exercices[t.id]?.find((x) => !used(turns, x)) : undefined;
  if ((schemaId === "moyen" || schemaId === "vecu") && practice) {
    parts.push(`**Un exercice pour cette semaine** : ${practice}`);
    parts.push(schemaQuestion(sc, la, lb, r) ?? closingQuestion(t, p, r, turns));
    return scene(motifs) + parts.join("\n\n");
  }

  // Un vis-à-vis, ou une distinction, ou une expérience de pensée (sauf si la réponse est déjà dense).
  const roll = r.next();
  const vis = contradictorOn(p, t?.id, hash(last));
  if (long || schemaId === "relation") {
    // assez dit
  } else if (vis && roll < 0.35 && !used(turns, vis.text)) {
    parts.push(
      `${r.pick(["Écoute aussi", "Mets en regard la voix de", "Confronte-moi à"])} ${vis.who.name}. En substance : ${uncap(firstSentence(vis.text, 240))} ${r.pick(["Je te laisse arbitrer.", "À toi de peser nos deux voix.", "Garde nos deux réponses en tête."])}`,
    );
  } else if (t && roll < 0.7 && lensUsed) {
    parts.push(`Fais une distinction : ${r.pick(t.distinctions)}.`);
  } else if (t && roll >= 0.7) {
    parts.push(`Une expérience de pensée : ${uncap(r.pick(t.examples))}`);
    return scene(motifs) + parts.join("\n\n");
  } else if (!pos && !t) {
    const c = conceptsFor(p)[0];
    if (c) parts.push(`Si tu veux aller plus loin, regarde ce que j'appelle **${c.name}** : ${uncap(c.short)}`);
  }

  if (!t && !ideas.length) parts.push(`Je ne suis pas sûr d'avoir saisi ce que tu cherches. Reformule, ou demande-moi par exemple : « ${r.pick(p.starters)} »`);
  else parts.push((r.next() < 0.6 ? schemaQuestion(sc, la, lb, r) : undefined) ?? closingQuestion(t, p, r, turns));

  return scene(motifs) + parts.join("\n\n");
}

function schemaQuestion(sc: Schema, a: string, b: string | undefined, r: ReturnType<typeof rng>): string | undefined {
  return sc.questions.length ? r.pick(sc.questions)(a, b) : undefined;
}

/** Maïeutique : aucune thèse, une question à la fois. */
function maieutique(p: Philosopher, turns: Turn[]): string {
  const users = turns.filter((t) => t.role === "user");
  const last = users[users.length - 1].content;
  const n = users.length;
  const r = rng(`${p.slug}|m|${n}|${last}`);
  const t = themeOfConversation(turns, /\b(sais pas|aucune idee)\b/.test(normalize(last)));
  if (intentOf(last) === "detresse") return voyage(p, turns);

  if (n > 1 && n % 4 === 0 && users.slice(-4, -1).filter((u) => moveOf(u.content) !== "ignorance").length > 1) {
    const said = users.slice(-4, -1).filter((u) => moveOf(u.content) !== "ignorance").map((u) => `« ${echo(u.content, 90)} »`);
    return (
      scene(["aube", "lumiere"]) +
      `Arrêtons-nous un instant et regarde le chemin parcouru, car c'est toi qui l'as fait. Tu as d'abord dit ${said[0]}, puis ${said.slice(1).join(", puis ")}. Et maintenant : « ${echo(last, 90)} ».\n\nTu vois que ta pensée a bougé. Qu'est-ce qui, dans ce que tu dis maintenant, contredit ce que tu disais au début ?`
    );
  }

  const asked = (q: string) => turns.some((x) => x.role === "assistant" && x.content.includes(q));
  const dunno = /\b(je ne sais pas|aucune idee|sais pas|je sais pas)\b/.test(normalize(last));
  if (dunno) {
    const before = users[n - 2]?.content;
    return (
      scene(["aube"]) +
      `Voilà une parole précieuse : savoir qu'on ne sait pas, c'est déjà commencer à chercher.${before ? ` Reprenons plus simplement ce que tu disais : « ${echo(before, 100)} ».` : ""}\n\n**${t ? t.questions[n % t.questions.length] : "Par quel mot commencerais-tu, si tu devais tout reprendre depuis le début ?"}**`
    );
  }

  const core = coreOf(last) || last;
  const isQuestion = moveOf(last) === "question";
  const exam = r.shuffle(examine(formOf(last, t?.stems))).find((x) => !asked(x.question));
  // Une question de l'élève ne s'examine pas comme une thèse : on lui demande d'abord ce qu'elle suppose.
  const own = [
    `Avant de chercher la réponse : qu'est-ce que ta question suppose déjà, sans le dire ?`,
    `Que répondrais-tu toi-même, si tu devais parier maintenant ? Une réponse maladroite nous suffira.`,
  ];
  const general = [
    `Peux-tu me donner un exemple, un seul, tiré de ta propre vie ?`,
    `Et peux-tu imaginer un cas où ce que tu dis serait faux ?`,
    `Si ce que tu dis est vrai, qu'est-ce qui en découle ? Accepterais-tu cette conséquence ?`,
    ...(t?.questions ?? []),
  ];
  // Un tour sur trois, on sort de la phrase pour revenir au cas vécu ou au fond du sujet.
  const broad = general.find((x) => !asked(x));
  const e = echo(core, 110);
  const intro = r.pick([`Tu dis : « ${e} ».`, `Je t'ai bien entendu : « ${e} ».`, `« ${e} » : je ne sais pas si c'est vrai, et toi non plus peut-être.`, `Bien. Tu avances : « ${e} ».`]);
  let body: string;
  const mine = own.find((x) => !asked(x));
  if (isQuestion && mine) body = `Tu demandes : « ${e.replace(/\s*\?+$/, "")} ? »\n\n**${mine}**`;
  else if (!isQuestion && exam && (n % 3 !== 0 || !broad)) body = `${exam.remark}\n\n**${exam.question}**`;
  else body = `${isQuestion ? `Tu demandes : « ${e.replace(/\s*\?+$/, "")} ? »` : intro}\n\n**${broad ?? general[n % general.length]}**`;
  return scene(t?.motifs.slice(0, 1) ?? ["lumiere"]) + body;
}

const reasonsIn = (nl: string) => /\b(parce que|parce qu'|car|puisque|donc|en effet|par exemple|ainsi|c'est pourquoi)/.test(nl);

/** Contradiction : il reformule ta thèse, l'attaque, et te lance un défi. */
function contradiction(p: Philosopher, turns: Turn[]): string {
  const users = turns.filter((t) => t.role === "user");
  const last = users[users.length - 1].content;
  const thesis = users[0].content;
  const n = users.length;
  const r = rng(`${p.slug}|c|${n}|${last}`);
  const t = themeOfConversation(turns);
  const nl = normalize(last);
  if (intentOf(last) === "detresse") return voyage(p, turns);

  // « Non, je maintiens » n'apporte rien de neuf ; toute autre phrase est examinée pour elle-même.
  const fresh = words(last).filter((w) => !/^(non|oui|maintien|maintenir|persist|repet|accord|faux|tort|raison)/.test(w) && !words(thesis).includes(w));
  const insists = n > 1 && !reasonsIn(nl) && !fresh.length;

  const parts: string[] = [];
  if (n === 1) parts.push(`Ta thèse, si je la comprends bien : « ${echo(thesis, 160)} ». C'est elle que j'attaque.`);
  else {
    parts.push(
      reasonsIn(nl)
        ? r.pick([`Tu donnes enfin une raison, et je la prends au sérieux : « ${echo(last, 110)} ». Mais elle ne suffit pas encore.`, `Voilà un argument : « ${echo(last, 110)} ». Je le reconnais, et il m'oblige à préciser mon objection.`])
        : insists
          ? r.pick([`Tu répètes ta thèse, mais tu ne la défends pas. Une affirmation n'est pas un argument.`, `Tu tiens bon, et je respecte cela. Mais tenir bon n'est pas encore prouver.`])
          : r.pick([`Tu avances autre chose : « ${echo(last, 110)} ». Voyons si cela sauve ta thèse de départ, « ${echo(thesis, 90)} ».`, `« ${echo(last, 110)} » : c'est une nouvelle affirmation, et elle doit être défendue à son tour.`]),
    );
  }

  const flaws: string[] = [];
  const target = insists ? thesis : last;
  const form = formOf(target, t?.stems);
  // D'abord ce que la forme même de la phrase laisse voir, puis les sophismes reconnaissables.
  if (/\b(natur\w*|normal\w*)\b/.test(nl)) flaws.push("un **appel à la nature** : que quelque chose soit naturel ne prouve pas qu'il soit bon");
  if (/\b(tout le monde (?:le )?(?:sait|dit|pense|fait)|la plupart|on dit|les gens (?:disent|pensent))\b/.test(nl)) flaws.push("un **appel au nombre** : une opinion partagée n'est pas pour autant vraie");
  if (/\b(scientifique|prouve|la science)\b/.test(nl)) flaws.push("un **appel à l'autorité** : dis-moi quelle preuve, et ce qu'elle prouve exactement");
  if (/\b(alors bientot|finira par)\b/.test(nl)) flaws.push("une **pente glissante** : chaque étape de ta chaîne doit être prouvée");
  switch (form.kind) {
    case "universel":
      flaws.push(`une **généralisation** : tu écris « ${form.word} », et un seul contre-exemple suffit à la ruiner`);
      break;
    case "definition":
      flaws.push(`une **définition trop rapide** : tu égales « ${form.a} » et « ${form.b} », comme si l'un n'allait jamais sans l'autre`);
      break;
    case "raison":
      flaws.push(form.claim ? `un **saut** : même si « ${form.reason} » est vrai, il ne s'ensuit pas encore que « ${form.claim} »` : `une **raison sans appui** : « ${form.reason} » demande elle-même à être prouvé`);
      break;
    case "condition":
      flaws.push(`un **lien non prouvé** : rien ne montre encore que « ${form.if} » entraîne « ${form.then} »`);
      break;
    case "opposition":
      flaws.push(`une **tension non résolue** : tu affirmes « ${form.a} » et aussitôt « ${form.b} », sans dire lequel l'emporte`);
      break;
    case "norme":
      flaws.push(`une **règle sans fondement** : tu dis « ${form.word} », mais pas au nom de quoi`);
      break;
    default:
      flaws.push(form.word ? `un **terme flou** : tu n'as pas défini « ${form.word} », et tout ton raisonnement en dépend` : "un **saut** : tu passes de ce que tu constates à ce que tu affirmes sans dire pourquoi");
  }

  const pos = t ? positionOf(p.slug, t.id) : undefined;
  const ideas = ideasFor(p, last).filter((i) => !used(turns, i) && related(target, i));
  if (pos && !used(turns, pos)) parts.push(`Voici ce que ma pensée t'oppose. ${pos}`);
  else if (ideas[0]) parts.push(`Voici ce que ma pensée t'oppose : ${uncap(ideas[0])}`);
  else {
    const vis = contradictorOn(p, t?.id, n);
    if (vis && !used(turns, vis.text)) parts.push(`Je vais même appeler un renfort. ${vis.who.name} t'objecterait, en substance : ${uncap(firstSentence(vis.text, 240))}`);
  }
  const flaw = flaws.find((f) => !used(turns, f));
  if (flaw) parts.push(`${target === last ? "La faille principale de ce que tu viens d'écrire" : "La faille de ta thèse"} : ${flaw}.`);
  else parts.push(`La faille que je t'ai montrée est toujours ouverte : tu n'y as pas répondu.`);
  const challenge =
    r.shuffle(examine(form).map((x) => x.question)).find((x) => !used(turns, x)) ??
    (t ? r.shuffle(t.questions).find((x) => !used(turns, x)) : undefined) ??
    `Si ta thèse est vraie, comment expliques-tu ce que je viens de dire ?`;
  parts.push(`**Réponds à cette objection : ${challenge}**`);
  return scene(["tempete", ...(t?.motifs.slice(0, 1) ?? ["feu"])]) + parts.join("\n\n");
}

/** Les passages à commenter : ceux qui touchent à la demande, puis les plus célèbres, puis les citations de la fiche. */
function textsFor(p: Philosopher, text: string): { text: string; source: string }[] {
  const asked = detectThemes(text).map((x) => x.theme.id);
  const near = asked.length ? searchPassages(text, { slug: p.slug, themes: asked }).filter((f) => f.item.themes.includes(asked[0]) && f.item.text.length >= 80).slice(0, 4).map((f) => f.item) : [];
  const famous = passagesOf(p.slug).filter((x) => x.famous && x.text.length >= 60);
  const r = rng(`${p.slug}|textes|${text}`);
  const own = quotesFor(p, text);
  const list = [...near, ...r.shuffle(famous)].map(cite);
  return [...list, ...own].filter((x, i, a) => a.findIndex((y) => normalize(y.text).slice(0, 40) === normalize(x.text).slice(0, 40)) === i);
}

/** Lecture commentée : un passage attesté, puis l'explication pas à pas. */
function texte(p: Philosopher, turns: Turn[]): string {
  const users = turns.filter((t) => t.role === "user");
  const last = users[users.length - 1].content;
  const n = users.length;
  const quotes = textsFor(p, users[0].content);
  if (!quotes.length) {
    return scene(["lumiere"]) + `Aucune de mes phrases ne nous est parvenue mot pour mot avec assez de certitude pour que je te la donne à expliquer. Lis plutôt *${p.works[0]}* et rapporte-m'en un passage : nous l'expliquerons ensemble.\n\nEn attendant, voici une thèse que tu peux commenter : « ${p.ideas[0]} » Quel en est le mot le plus important ?`;
  }
  const q = quotes[0];
  const step = n - 1;
  const kw = words(q.text);
  const hit = overlap(words(last), kw);
  const praise = hit >= 2 ? "Tu t'appuies sur les mots du texte : c'est exactement la méthode." : n > 1 ? "Reviens au texte : appuie-toi sur ses mots exacts, pas sur ce que tu en as retenu." : "";
  const steps = [
    `Voici un passage à expliquer :\n\n${quoteBlock(q)}\n\nPremière étape : **quel est le mot le plus important de ce passage, et pourquoi celui-là ?**`,
    `${praise}\n\nDeuxième étape : **reformule la thèse en une phrase à toi**, sans reprendre les mots du texte. Ce que j'affirme ici, c'est quoi ?`,
    `${praise}\n\nPour t'aider, voici l'idée qui éclaire ce passage : ${uncap(ideasFor(p, q.text)[0])}\n\nTroisième étape : **comment l'argument avance-t-il ?** Repère un connecteur, une opposition, une image.`,
    `${praise}\n\nQuatrième étape, l'enjeu : **qu'est-ce qui changerait dans ta vie si ce texte disait vrai ?**`,
    (() => {
      const vis = contradictorOn(p, undefined, n);
      return `${praise}\n\nDernière étape : l'objection. ${vis ? `${vis.who.name} me répondrait : ${uncap(vis.text)}` : ""}\n\n**Qui a raison, selon toi, et à quelle condition ?** Ensuite, si tu le veux, je te propose un autre passage.`;
    })(),
  ];
  if (step < steps.length) return scene(["lumiere", "aube"]) + steps[step];
  const next = quotes[(step - steps.length + 1) % quotes.length];
  return scene(["lumiere"]) + `Tu as fait le tour du premier passage. En voici un autre :\n\n${quoteBlock(next)}\n\n**Quel est le mot le plus important, et pourquoi ?**`;
}

/** Oral : cinq questions sur la pensée du philosophe, une correction, une note. */
const de = (name: string) => (/^[AEIOUYÉÈÊÀÂÎÔÛH]/i.test(name) && !/^(Ha|He|Hy)/.test(name) ? `d'${name}` : `de ${name}`);

function oralQuestions(p: Philosopher): { q: string; expected: string; model: string }[] {
  const concept = conceptsFor(p).find(Boolean);
  const vis = contradictorOn(p, undefined, 0);
  const idea2 = p.ideas[1] ?? p.ideas[0];
  return [
    { q: `Quelle idée résume le mieux ma pensée ? Dis-la avec tes mots.`, expected: `${p.tagline} ${p.ideas.join(" ")}`, model: p.tagline },
    concept
      ? { q: `Que veut dire, chez moi, la notion de « ${concept.name} » ?`, expected: `${concept.short} ${concept.body}`, model: `${concept.short} ${firstSentence(concept.body, 220)}` }
      : { q: `Explique cette thèse : *${idea2}*`, expected: idea2, model: idea2 },
    { q: `Explique cette thèse : *${p.ideas[0]}*`, expected: p.ideas[0], model: p.ideas[0] },
    {
      q: `Cite une de mes œuvres, et dis en une phrase de quoi elle parle.`,
      expected: `${p.works.join(" ")} ${p.bio} ${p.ideas.join(" ")}`,
      model: `par exemple *${p.works[0]}*${p.works[1] ? ` ou *${p.works[1]}*` : ""}, où l'on trouve cette idée : ${uncap(p.ideas[0])}`,
    },
    vis
      ? {
          q: `En quoi ma pensée s'oppose-t-elle à celle ${de(vis.who.name)} ?`,
          expected: `${vis.who.tagline} ${p.tagline} ${vis.who.ideas.join(" ")} ${vis.who.name}`,
          model: `pour moi, ${uncap(p.tagline)} Pour ${vis.who.name}, ${uncap(vis.who.tagline)}`,
        }
      : { q: `Quelle objection pourrait-on me faire ?`, expected: p.ideas.join(" "), model: p.ideas[2] ?? p.ideas[0] },
  ];
}

function oral(p: Philosopher, turns: Turn[]): string {
  const users = turns.filter((t) => t.role === "user");
  const qs = oralQuestions(p);
  const answered = users.length - 1; // le premier message lance l'examen
  const scores: number[] = [];
  for (let i = 1; i < users.length && i <= qs.length; i++) {
    const ans = users[i].content;
    const hits = overlap(words(ans), words(qs[i - 1].expected));
    const len = words(ans).length;
    scores.push(Math.min(4, (len >= 3 ? 1 : 0) + hits * 0.8 + (len >= 12 ? 1 : 0) + (len >= 30 ? 0.5 : 0)));
  }
  const parts: string[] = [];
  if (answered >= 1 && answered <= qs.length) {
    const s = scores[answered - 1];
    const prev = qs[answered - 1];
    parts.push(
      s >= 3
        ? `Bien. Tu as saisi l'essentiel, et tu l'as dit avec tes mots.`
        : s >= 1.5
          ? `C'est un début juste, mais incomplet.`
          : `Ta réponse passe à côté, ou reste trop vague. Ce n'est pas grave : c'est pour cela qu'on s'exerce.`,
    );
    parts.push(`${s >= 3 ? "Pour compléter" : "Ce qu'il fallait dire, au moins"} : ${prev.model}`);
  }
  if (answered < qs.length) {
    if (answered === 0) parts.push(`Fort bien, commençons. Réponds simplement, avec tes mots : je préfère une pensée maladroite à une récitation.`);
    parts.push(`**Question ${answered + 1}/5** : ${qs[answered].q}`);
    return scene(["lumiere"]) + parts.join("\n\n");
  }
  const total = Math.round((scores.reduce((a, b) => a + b, 0) / (qs.length * 4)) * 20);
  const best = scores.map((s, i) => ({ s, i })).sort((a, b) => b.s - a.s);
  parts.push(
    `Voici mon appréciation : **${total}/20**.`,
    `- Points forts : la question ${best[0].i + 1}${best[1] ? ` et la question ${best[1].i + 1}` : ""}.\n- À retravailler : la question ${best[best.length - 1].i + 1}${best.length > 2 ? ` et la question ${best[best.length - 2].i + 1}` : ""}.`,
    `Pour progresser, lis *${p.works[0]}*. Et reviens me voir : on ne passe jamais qu'un oral provisoire.`,
  );
  return scene(["aube", "joie"]) + parts.join("\n\n");
}

export function offlineDialogue(slug: string, turns: Turn[], mode: DialogueMode = "voyage"): string {
  const p = philosopherBySlug[slug];
  // Une détresse interrompt le jeu, quel que soit le mode.
  if (inDistress(turns[turns.length - 1]?.content ?? "")) return scene(["aube", "lumiere"]) + HELP;
  turns = turns.map((t) => (t.role === "user" ? { ...t, content: plain(t.content) } : t));
  switch (mode) {
    case "maieutique":
      return maieutique(p, turns);
    case "contradiction":
      return contradiction(p, turns);
    case "texte":
      return texte(p, turns);
    case "oral":
      return oral(p, turns);
    default:
      return voyage(p, turns);
  }
}

/** Le Cercle, premier tour : une réponse brève, au cœur de la pensée. */
export function offlineCircle(slug: string, raw: string): string {
  if (inDistress(raw)) return scene(["aube", "lumiere"]) + HELP;
  const asked = plain(raw);
  const p = philosopherBySlug[slug];
  const r = rng(`${slug}|cercle|${asked}`);
  const found = detectThemes(asked).map((x) => x.theme);
  const t = found.find((x) => positionOf(slug, x.id)) ?? found[0];
  const pos = t ? positionOf(slug, t.id) : undefined;
  const opener = r.pick(["Ta phrase me touche.", "Je l'entends à ma manière.", "Voici comment je la lis.", "Je ne l'aurais pas dite ainsi."]);
  const core = pos ? firstTwo(pos) : `${r.pick(["Pour moi, tout part de là", "Ma réponse tient en ceci", "Je la ramène à ce qui fait le cœur de ma pensée"])} : ${uncap(ideasFor(p, asked)[0] ?? p.tagline)}`;
  const q = t ? r.pick(t.questions) : r.pick(p.starters);
  const motifs = t?.motifs.slice(0, 2) ?? ["lumiere"];
  const passage = passageFor(p, asked, found.slice(0, 2).map((x) => x.id), (x) => normalize(core).includes(normalize(x).slice(0, 30)));
  return scene(motifs) + `${opener} ${core}\n\n${passage && passage.text.length < 260 ? `${quoteBlock(passage)}\n\n` : ""}${q}`;
}

function firstTwo(text: string): string {
  const s = text.match(/[^.!?…]+[.!?…]+/g) ?? [text];
  return s.slice(0, 2).join("").trim();
}

/** Le Cercle, second tour : il répond nommément à un autre. */
export function offlineCircleReply(slug: string, raw: string, answers: { slug: string; text: string }[]): string {
  if (inDistress(raw)) return scene(["aube", "lumiere"]) + HELP;
  const asked = plain(raw);
  const p = philosopherBySlug[slug];
  const r = rng(`${slug}|tour2|${asked}`);
  const others = answers.filter((a) => a.slug !== slug && philosopherBySlug[a.slug]);
  // Chacun répond au suivant dans le cercle : personne n'est oublié, personne n'est pris à partie par tous.
  const me = answers.findIndex((a) => a.slug === slug);
  const target = [...answers.slice(me + 1), ...answers.slice(0, Math.max(0, me))].find((a) => others.includes(a));
  const t = detectThemes(asked)[0]?.theme;
  if (!target) return offlineCircle(slug, asked);
  const o = philosopherBySlug[target.slug];
  const body = target.text.replace(/^\s*\[\[[^\]]*\]\]\s*/, "").replace(/^>.*$/gm, "").split(/\n{2,}/)[0].replace(/^(?:Ta phrase me touche|Je l'entends à ma manière|Voici comment je la lis|Je ne l'aurais pas dite ainsi)\.\s*/, "");
  const said = thesisOf(body, 170).replace(/[«»]/g, "").trim();
  const agree = distance(p, o) < 2;
  const firstAnswer = answers.find((a) => a.slug === slug)?.text ?? "";
  const fresh = (x: string) => !firstAnswer.includes(x.slice(0, 40));
  const myPos = detectThemes(asked)
    .map((x) => positionOf(slug, x.theme.id))
    .filter((x): x is string => !!x);
  // La suite de sa position, à partir d'une phrase qui se comprend seule ; sinon une autre position, sinon une idée liée.
  const tails = myPos.map((x) => {
    const list = sentencesOf(x);
    const k = list.findIndex((y, n) => n >= 2 && y.length > 24 && standsAlone(y));
    return k < 0 ? "" : list.slice(k, k + 2).join(" ");
  });
  const more = myPos.map((x) => sentencesOf(x).slice(2, 4).join(" ")).find((x) => x && fresh(x));
  const mine =
    tails.find((x) => x && fresh(x)) ??
    myPos.filter(fresh).map(firstTwo)[0] ??
    (more && `J'ai commencé à le dire, et je poursuis. ${more}`) ??
    (myPos.length ? undefined : positionsNear(p, asked).map((x) => firstTwo(x.text)).find(fresh)) ??
    `Je reviens toujours à ceci : ${uncap(ideasFor(p, asked).find(fresh) ?? p.tagline)}`;
  const name = callName(o);
  const parts = [
    `${name}, tu dis : « ${said} »`,
    agree
      ? `${r.pick(["Je t'accorde l'essentiel, mais je ne m'arrête pas là.", "Nous sommes proches, et c'est pourquoi la nuance compte."])} ${mine}`
      : `${r.pick(["Je ne pars pas du même endroit.", "Je vois la chose autrement.", "Ta réponse est belle, mais elle laisse quelque chose de côté."])} ${mine}`,
    `${name}, ${uncap(t ? r.pick(t.questions) : "que réponds-tu à cela ?")}`,
  ];
  return scene(t?.motifs.slice(0, 2) ?? ["vent"]) + parts.join("\n\n");
}

function distance(a: Philosopher, b: Philosopher): number {
  let d = 0;
  if (a.tradition !== b.tradition) d += 2;
  if (a.era !== b.era) d += 1;
  if (a.school !== b.school) d += 1;
  return d;
}

/** La carte du cercle : familles, fracture, accord inattendu, question, lectures. */
export function offlineCircleMap(raw: string, slugs: string[]): string {
  if (inDistress(raw)) return HELP;
  const asked = plain(raw);
  const ps = slugs.map((s) => philosopherBySlug[s]).filter(Boolean);
  const r = rng(`carte|${asked}|${slugs.join()}`);
  const t = detectThemes(asked)[0]?.theme;
  const groups = new Map<string, Philosopher[]>();
  for (const p of ps) {
    const key = groupOf(p);
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }
  const families = [...groups.entries()].map(([k, list]) => `- **${k}** : ${list.map((p) => p.name).join(", ")}`).join("\n");
  let far: [Philosopher, Philosopher] | null = null;
  let best = -1;
  for (const a of ps)
    for (const b of ps)
      if (a !== b && distance(a, b) > best) {
        best = distance(a, b);
        far = [a, b];
      }
  let near: [Philosopher, Philosopher] | null = null;
  for (const a of ps)
    for (const b of ps)
      if (!near && a !== b && a.tradition !== b.tradition && a.concepts.some((c) => b.concepts.includes(c))) near = [a, b];
  const sc = schemas[detectSchema(asked, detectThemes(asked).length >= 2 ? 2 : 1)];
  const exam = asked.includes("?") ? undefined : examine(formOf(asked, t?.stems))[0];
  const line = (p: Philosopher) => {
    const pos = detectThemes(asked).map((x) => positionOf(p.slug, x.theme.id)).find(Boolean);
    return pos ? thesisOf(pos, 220) : p.tagline;
  };
  const lines = [
    exam ? `**La forme de ta phrase** : ${uncap(exam.remark)} ${exam.question}` : sc.lens ? `**La forme de ta phrase** : c'est ${sc.label}. ${firstSentence(sc.lens, 240)}` : "",
    `**Les familles de réponses**\n${families}`,
    far ? `**La ligne de fracture** : entre ${callName(far[0])} et ${callName(far[1])}.\n- ${callName(far[0])} : ${uncap(line(far[0]))}\n- ${callName(far[1])} : ${uncap(line(far[1]))}` : "",
    near ? `**Un accord inattendu** : ${near[0].name} et ${near[1].name}, que tout sépare, se retrouvent sur la notion de **${conceptBySlug[near[0].concepts.find((c) => near![1].concepts.includes(c))!]?.name ?? "l'essentiel"}**.` : "",
    `**Ta question** : ${t ? r.pick(t.questions) : "après les avoir entendus, que changerais-tu à ta phrase ?"} Reprends ta phrase de départ et réécris-la à la lumière de ce que tu viens d'entendre.`,
    `**Trois lectures**\n${ps.slice(0, 3).map((p) => `- ${p.name} : *${p.works[0]}*`).join("\n")}`,
  ];
  return lines.filter(Boolean).join("\n\n");
}

function groupOf(p: Philosopher): string {
  if (p.tradition === "orient") return "Les sagesses d'Asie";
  if (p.tradition === "islam") return "Les philosophes de l'Islam";
  if (p.tradition === "afrique") return "Les voix d'Afrique et de sa diaspora";
  return eraById[p.era].name;
}
