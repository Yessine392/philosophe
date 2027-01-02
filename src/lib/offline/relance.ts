/**
 * La relance : lire la phrase exacte de l'élève (sa forme, ses mots, son geste) pour y répondre,
 * au lieu de dérouler une réponse générale. Aucun sens n'est deviné : on travaille sur ce qui est écrit.
 */
import { root } from "./search";
import { normalize, uncap, words } from "./text";

/** Ce que l'élève fait en parlant. */
export type Move = "accord" | "desaccord" | "objection" | "hypothese" | "exemple" | "ignorance" | "retour" | "affirmation" | "question";

/** La forme logique de sa phrase, avec ses morceaux mot pour mot. */
export type Form =
  | { kind: "definition"; a: string; b: string }
  | { kind: "raison"; claim: string; reason: string }
  | { kind: "condition"; if: string; then: string }
  | { kind: "opposition"; a: string; b: string }
  | { kind: "norme"; word: string }
  | { kind: "universel"; word: string }
  | { kind: "simple"; word?: string };

const clean = (s: string) => s.replace(/\s+/g, " ").trim().replace(/^[«"“\s,;:]+|[»"”\s.,;:!?…]+$/g, "");

const clip = (s: string, max: number) => (s.length > max ? s.slice(0, max).replace(/\s+\S*$/, "") + "…" : s);

/** Retire ce qui n'est que du liant (« oui mais je pense que… ») pour garder l'idée. */
export function coreOf(text: string): string {
  let s = clean(text.replace(/’/g, "'"));
  const lead =
    /^(oui|non|ok|d'accord|bof|bah|ben|euh|hum|alors|donc|et|mais|enfin|bon|ouais|exactement|c'est vrai|tu as raison|tu as tort|je suis d'accord|je ne suis pas d'accord|pas d'accord|je (?:pense|crois|dirais|trouve|suppose|dis)(?: pas)?(?: que| qu')?|je (?:ne|n')? ?(?:pense|crois) pas(?: que| qu')?|moi|pour moi|selon moi|à mon avis|personnellement|en fait|justement|au contraire|parce que|parce qu')(?![a-zà-ÿ])[\s,.!:]*/i;
  for (let i = 0; i < 5; i++) {
    // « Je ne crois pas que… » : garder la négation, sinon on ferait dire à l'élève l'inverse.
    if (/^je (?:ne |n')?(?:pense|crois|dirais) pas/i.test(s)) break;
    const next = s.replace(lead, "");
    if (next === s) break;
    if (!words(next).length) return "";
    s = next;
  }
  return s;
}

export function moveOf(text: string): Move {
  const n = normalize(text).replace(/\s+/g, " ").trim();
  if (/^(et toi|et vous|toi tu|et selon toi)\b/.test(n)) return "retour";
  if (/\b(je (ne )?sais pas|aucune idee|j'hesite|je ne suis pas sur|je suis perdu|sais pas trop)\b/.test(n) && n.length < 90) return "ignorance";
  if (/^(mais )?(et si|imagin\w+|suppos\w+|admettons)\b/.test(n)) return "hypothese";
  if (/^(mais|pourtant|cependant|sauf que|oui mais|ok mais|d'accord mais)\b/.test(n)) return "objection";
  if (/\b(pas d'accord|tu as tort|c'est faux|je ne crois pas|je crois pas|je ne pense pas|je pense pas|au contraire|n'importe quoi|tu te trompes)\b/.test(n) || /^(non|bof|faux)\b/.test(n)) return "desaccord";
  if (/\b(par exemple|un jour|l'autre jour|la semaine derniere|hier|quand j'etais|ca m'est arrive|il m'est arrive|dans mon cas|mon (ami|frere|pere|copain|patron|prof|fils|mari|collegue)|ma (soeur|mere|copine|femme|fille|prof|collegue))\b/.test(n) && !text.includes("?")) return "exemple";
  if (text.includes("?")) return "question";
  if (/\b(d'accord|tu as raison|c'est vrai|exactement|tout a fait|bien vu|je comprends)\b/.test(n) || /^(oui|ok|ouais|effectivement|en effet)\b/.test(n)) return "accord";
  return "affirmation";
}

const COMMON = new Set("avoir etre faire dire aller vouloir pouvoir savoir falloir devoir penser croire toujours jamais souvent parfois vraiment beaucoup encore aussi plutot surtout simplement seulement autre autres meme certain certains gens truc trucs cela ceux celui celle quand parce alors bien mal peut doit".split(" "));

/** Le mot qui porte la phrase, tel que l'élève l'a écrit. */
export function keyWord(text: string, favour: string[] = []): string | undefined {
  const list = text
    .replace(/’/g, "'")
    .split(/[^a-zA-ZÀ-ÿœŒ-]+/)
    .filter((w) => w.length > 3 && !COMMON.has(normalize(w).trim()) && words(w).length);
  const fav = list.find((w) => favour.some((s) => normalize(w).trim().startsWith(s)));
  if (fav) return fav.toLowerCase();
  // Les noms abstraits d'abord : ce sont eux qu'il faut définir.
  const abstract = list.find((w) => /(té|tion|sion|ance|ence|esse|eur|isme|ment|ude|ice|heur|amour|mort|vie)$/i.test(w) && !/ment$/i.test(w));
  return (abstract ?? [...list].sort((a, b) => b.length - a.length)[0])?.toLowerCase();
}

export function formOf(text: string, favour: string[] = []): Form {
  const s = coreOf(text).replace(/\?$/, "").trim();
  let m: RegExpMatchArray | null;
  if ((m = s.match(/^(.{3,110}?),?\s+(?:parce que|parce qu'|car|puisque|puisqu'|vu que)\s*(.{4,160})$/i))) return { kind: "raison", claim: clean(m[1]), reason: clip(clean(m[2]), 120) };
  if (/^(parce que|parce qu'|car)/i.test(clean(text))) return { kind: "raison", claim: "", reason: clip(s, 120) };
  if ((m = s.match(/^(?:et )?si (.{4,110}?),\s*(?:alors )?(.{4,140})$/i))) return { kind: "condition", if: clean(m[1]), then: clip(clean(m[2]), 120) };
  if ((m = s.match(/^(.{2,48}?),?\s+(?:c'est|consiste à|signifie|veut dire)\s+(?!vrai|faux|bien|mal|normal|bizarre|dur|difficile|facile|pas|comme|plus|moins|trop|très|aussi)(?:surtout |avant tout |juste |seulement |simplement |d'abord |de |d')?(.{3,110})$/i)) && m[1].split(" ").length <= 6)
    return { kind: "definition", a: clean(m[1]), b: clip(clean(m[2]), 100) };
  if ((m = s.match(/^(.{6,110}?),?\s+(?:mais|pourtant|cependant)\s+(.{6,140})$/i))) return { kind: "opposition", a: clean(m[1]), b: clip(clean(m[2]), 110) };
  const u = s.match(/\b(toujours|jamais|tous|toutes|tout le monde|personne|aucun|aucune|chacun|rien)\b/i);
  if (u) return { kind: "universel", word: u[1].toLowerCase() };
  const norm = s.match(/\b(il faut|il faudrait|on doit|on devrait|doivent|devraient|il ne faut pas)\b/i);
  if (norm) return { kind: "norme", word: norm[1].toLowerCase() };
  return { kind: "simple", word: keyWord(s, favour) };
}

/** Le mot prudent qui correspond à chaque mot absolu. */
const SOFTER: Record<string, string> = { toujours: "souvent", jamais: "rarement", personne: "peu de gens", rien: "peu de choses", aucun: "peu de", aucune: "peu de" };

const q = (s: string) => `« ${s} »`;

/** L'examen de la phrase : une remarque et une question, tirées de sa forme. Plusieurs variantes, pour ne pas se répéter. */
export function examine(f: Form): { remark: string; question: string }[] {
  switch (f.kind) {
    case "definition":
      return [
        { remark: `Tu viens de donner une définition : ${q(f.a)}, ce serait ${q(f.b)}. Une définition s'éprouve dans les deux sens.`, question: `Peux-tu trouver un cas où il y a ${q(f.b)}, mais où personne ne parlerait de ${q(f.a)} ?` },
        { remark: `Tu ramènes ${q(f.a)} à ${q(f.b)}. C'est clair, et c'est donc discutable : voilà une bonne définition de travail.`, question: `Qu'est-ce que ${q(f.b)} laisse de côté, que tu reconnais pourtant dans ${q(f.a)} ?` },
      ];
    case "raison":
      return [
        {
          remark: f.claim ? `Tu ne te contentes pas d'affirmer, tu donnes une raison. Tu conclus ${q(f.claim)}, et tu t'appuies sur ceci : ${q(f.reason)}.` : `Voilà ta raison : ${q(f.reason)}. Regardons ce qu'elle porte.`,
          question: f.claim ? `Supposons que ${q(f.reason)} soit vrai : ta conclusion en découle-t-elle forcément, ou manque-t-il une étape ?` : `Cette raison vaudrait-elle dans tous les cas, ou seulement dans le tien ?`,
        },
        { remark: `Ton argument repose tout entier sur ${q(f.reason)}. S'il tombe, le reste tombe avec lui.`, question: `Comment sais-tu que ${q(f.reason)} ?` },
      ];
    case "condition":
      return [
        { remark: `Tu lies deux choses : si ${q(f.if)}, alors ${q(f.then)}. Le lien est plus important que les deux bouts.`, question: `Et sans cette condition, ${q(f.if)}, la suite pourrait-elle arriver quand même ?` },
        { remark: `Tout dépend, chez toi, de cette condition : ${q(f.if)}.`, question: `Cette condition, ${q(f.if)}, est-elle suffisante, ou seulement nécessaire ?` },
      ];
    case "opposition":
      return [
        { remark: `Tu tiens toi-même les deux bouts : d'un côté ${q(f.a)}, de l'autre ${q(f.b)}. C'est exactement ce qu'on appelle un problème.`, question: `Si tu devais sacrifier l'un des deux, lequel garderais-tu, et au nom de quoi ?` },
        { remark: `Ton « mais » est le mot le plus intéressant de ta phrase : il sépare ${q(f.a)} et ${q(f.b)}.`, question: `${q(f.a)} et ${q(f.b)} : est-ce vraiment contraire, ou vrai à des moments différents ?` },
      ];
    case "universel":
      return [
        { remark: `Tu écris ${q(f.word)}. C'est un mot qui ne laisse aucune porte ouverte : un seul contre-exemple le renverse.`, question: `Connais-tu un cas, un seul, où ce ne serait pas vrai ?` },
        { remark: `Avec ${q(f.word)}, tu passes de ce que tu as vu à ce que tu ne peux pas avoir vu.`, question: `Que deviendrait ta phrase si tu remplaçais ${q(f.word)} par ${q(SOFTER[f.word] ?? "la plupart")} ? Perdrait-elle quelque chose d'essentiel ?` },
      ];
    case "norme":
      return [
        { remark: `Tu dis ${q(f.word)}. Tu ne décris donc plus ce qui est : tu dis ce qui doit être.`, question: `Au nom de quoi ? De l'utilité, de la justice, ou d'une habitude reçue ?` },
        { remark: `${q(f.word)} : voilà une règle. Une règle vaut par ce qui la fonde, et par ceux à qui elle s'applique.`, question: `Accepterais-tu qu'on te l'applique aussi, le jour où elle te gênerait ?` },
      ];
    default:
      return f.word
        ? [
            { remark: `Je m'arrête sur un mot de ta phrase : ${q(f.word)}. Tout en dépend, et tu l'emploies comme s'il allait de soi.`, question: `Que mets-tu exactement derrière ${q(f.word)} ?` },
            { remark: `Ta phrase tient à ce mot : ${q(f.word)}.`, question: `Si quelqu'un l'entendait autrement que toi, serais-tu encore d'accord avec lui ?` },
          ]
        : [
            { remark: `Tu le dis en peu de mots, et chacun compte.`, question: `Qu'est-ce qui, dans ta vie, t'a conduit à penser cela ?` },
            { remark: `C'est dit franchement.`, question: `Quel serait le meilleur argument de quelqu'un qui pense le contraire ?` },
          ];
  }
}

/** Le premier mouvement de la réponse, selon ce que l'élève vient de faire. */
export function greet(move: Move, core: string): string[] {
  const e = q(clip(core, 130));
  switch (move) {
    case "accord":
      return [`Tu me suis, mais ne me suis pas trop vite : un accord n'instruit que s'il a été disputé.`, `Nous voilà d'accord. C'est le moment de se méfier : cherchons où l'accord pourrait se rompre.`];
    case "desaccord":
      return [`Tu me résistes : ${e}. Je préfère cela à un élève docile.`, `Tu refuses, et tu le dis : ${e}. Voyons qui de nous deux doit céder.`];
    case "objection":
      return [`Tu m'objectes : ${e}. L'objection est sérieuse, je ne vais pas la contourner.`, `${e} : c'est bien là que ma pensée doit se défendre.`];
    case "hypothese":
      return [`Tu me proposes une supposition : ${e}. Jouons-la jusqu'au bout.`, `Supposons, comme tu le demandes : ${e}.`];
    case "exemple":
      return [`Tu me donnes un cas, et un cas vaut mieux que dix généralités : ${e}.`, `Gardons ton exemple sous les yeux : ${e}.`];
    case "ignorance":
      return [`Ne pas savoir, et le dire, c'est déjà être sorti de la pire ignorance. Prenons la question par un côté plus simple.`, `Tu hésites : tant mieux, ceux qui n'hésitent jamais n'ont pas commencé à chercher.`];
    case "retour":
      return [`Tu me retournes la question, et c'est de bonne guerre.`];
    default:
      return [`Tu dis : ${e}.`, `Je retiens ta phrase : ${e}.`, `${e} : je pars de là.`];
  }
}

/** Vrai si une phrase parle de ce dont parle l'autre (au moins une racine de sens commune). */
export function related(a: string, b: string): boolean {
  const ra = new Set(words(a).map(root));
  return words(b).some((w) => ra.has(root(w)));
}

export { uncap };
