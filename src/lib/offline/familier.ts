/**
 * Le français tel qu'on l'écrit sur un téléphone : abréviations, apostrophes oubliées, fautes courantes.
 * On ne corrige que des formes sûres ; dans le doute, la phrase reste telle quelle.
 */
import { normalize } from "./text";

const L = "(?<![\\p{L}\\d'-])";
const R = "(?![\\p{L}\\d'])";

/** Mots entiers, sans ambiguïté. */
const WORDS: [string, string][] = [
  ["j ?suis|chuis|chui|jsuis", "je suis"],
  ["jsais|chais|ché", "je sais"],
  ["jveux|jveu|jveut", "je veux"],
  ["jpeux|jpeu", "je peux"],
  ["jpense", "je pense"],
  ["jcrois", "je crois"],
  ["jfais", "je fais"],
  ["jme", "je me"],
  ["jte", "je te"],
  ["koi|kwa", "quoi"],
  ["pk|pq|pkoi|pourkoi|prk|prq", "pourquoi"],
  ["ke|qe", "que"],
  ["ki", "qui"],
  ["kan|qd", "quand"],
  ["tt", "tout"],
  ["ts", "tous"],
  ["tjs|tjrs|tjr|tj|toujour", "toujours"],
  ["tro", "trop"],
  ["bcp|bocou", "beaucoup"],
  ["pcq|pck|psk|pske|parceque|parske", "parce que"],
  ["ds", "dans"],
  ["ac|avc", "avec"],
  ["mtn|mnt", "maintenant"],
  ["qqn|qq1", "quelqu'un"],
  ["qqch|qqchose", "quelque chose"],
  ["jms", "jamais"],
  ["vrmt|vrmnt", "vraiment"],
  ["mm", "même"],
  ["pb", "problème"],
  ["ya|y'a", "il y a"],
  ["cest|cé|c'ets", "c'est"],
  ["cetait|c'etait", "c'était"],
  ["nest", "n'est"],
  ["sest", "s'est"],
  ["keske|kesk|qu'es ce que|quest ce que|quest-ce que|qu'est ce que|qu'est que|qu'est-ce-que", "qu'est-ce que"],
  ["c koi|c quoi|cquoi|ckoi|c'est koi|sé koi|cé koi", "c'est quoi"],
  ["est-ce-que|esque|eske", "est-ce que"],
  ["a quoi ca sert|à quoi ca sert|a quoi ça sert|a koi sa sert|à quoi sa sert|a quoi sa sert", "à quoi sert"],
  ["lecole", "l'école"],
  ["lamour", "l'amour"],
  ["lamitie|lamitié", "l'amitié"],
  ["largent", "l'argent"],
  ["lavenir", "l'avenir"],
  ["lunivers", "l'univers"],
  ["lhomme", "l'homme"],
  ["lhumanite|lhumanité", "l'humanité"],
  ["lart", "l'art"],
  ["lautre", "l'autre"],
  ["legalite|légalité des chances", "l'égalité"],
  ["lia", "l'IA"],
  ["dami", "d'ami"],
  ["damis", "d'amis"],
  ["damour", "d'amour"],
  ["dargent", "d'argent"],
  ["bonheure|boneur|bonneur", "bonheur"],
  ["libertée|libertés?é", "liberté"],
  ["véritée|veritée", "vérité"],
  ["t'es", "tu es"],
  ["t'as", "tu as"],
  ["tes qui|t ki|t qui", "tu es qui"],
];

const RULES: [RegExp, string | ((...m: string[]) => string)][] = [
  ...WORDS.map(([from, to]): [RegExp, string] => [new RegExp(`${L}(?:${from})${from.endsWith("'") ? "" : R}`, "giu"), to]),
  // En tête de phrase seulement : « le beau est ce qu'on désire » est correct.
  [/^((?:et |mais |alors )?)est ce (?=qu)/giu, "$1est-ce "],
  // « jai », « jarrive », « javais » : l'apostrophe oubliée.
  [new RegExp(`${L}j(?=(?:ai|aime|aimerais|adore|avais|aurai|aurais|arrive|arriverai|en|essaie|essaye|espere|espère|hesite|hésite|ecoute|écoute|etais|étais|ecris|écris|habite|ignore|imagine|oublie|ose|envie|existe|etouffe|étouffe|attends|accepte|apprends|étudie|etudie)${R})`, "giu"), "j'"],
  // « faut il », « existe t elle »
  [new RegExp(`${L}(faut|peut|doit|est|sont|existe|dois|peux|crois|penses|veut|suis|a|sert|vaut) ?-?(t )?-?(il|elle|on|ils|elles|je|tu)(?= ?(?:\\?|$|\\p{L}))`, "giu"), (m, v, _t, s) => inversion(m, v, s)],
  // « l amour », « j ai », « d argent » : une espace à la place de l'apostrophe.
  [new RegExp(`${L}([ljdnmts]) (?=[aeiouhéèêàâîô])`, "giu"), "$1'"],
  // « c nul », « c pas »
  [new RegExp(`${L}c (?=\\p{L})`, "giu"), "c'est "],
  // « ma copine ma trompé » : le participe trahit l'apostrophe.
  [new RegExp(`${L}(m|t)a (?=(?:trompé|trompée|quitté|quittée|laissé|laissée|menti|trahi|trahie|largué|larguée|volé|blessé|blessée|insulté|insultée|frappé|frappée|aidé|aidée|déçu|déçue|dit|rendu|rendue|abandonné|abandonnée)${R})`, "giu"), "$1'a "],
];

const SUBJECTS: Record<string, string[]> = {
  faut: ["il"],
  peut: ["on", "il", "elle"],
  doit: ["on", "il", "elle"],
  existe: ["il", "elle"],
  dois: ["je"],
  crois: ["tu"],
  penses: ["tu"],
  vaut: ["il"],
  sert: ["il", "elle"],
};

function inversion(m: string, verb: string, subject: string): string {
  if (!/\s/.test(m) || !SUBJECTS[verb.toLowerCase()]?.includes(subject.toLowerCase())) return m;
  return `${verb}-${/[ae]$/i.test(verb) ? "t-" : ""}${subject}`;
}

/** Une question sans point d'interrogation reste une question. */
const ASKS = /^\s*(?:et |mais |alors )?(?:pourquoi|comment|combien|qu'est-ce que?|est-ce que?|c'est quoi|a quoi|qui es[- ]tu|tu es qui|que faire|quel(?:le)?s? (?:est|sont)|a quoi|faut-il|peut-on|doit-on|dois-je|puis-je|vaut-il|ai-je|suis-je|crois-tu|penses-tu|ou est|qui suis-je)(?![a-z])|\b(?:je|on) (?:fais|fait|dois faire|doit faire) quoi\s*$|-(?:t-)?(?:il|elle|on|ils|elles)\s*$/;

/** La phrase remise en français courant, avec son point d'interrogation s'il manque. */
export function plain(text: string): string {
  let s = text.replace(/[’ʼ]/g, "'").replace(/\s+/g, " ").trim();
  for (const [re, to] of RULES) s = typeof to === "string" ? s.replace(re, to) : s.replace(re, to as (...a: string[]) => string);
  s = s.replace(/qu'est-ce que (?=[aeiouyéèêàâîô])/giu, "qu'est-ce qu'").replace(/que (?=(?:il|elle|on|ils|elles)(?!\p{L}))/giu, "qu'");
  if (!/[?.!…]$/.test(s) && ASKS.test(normalize(s).trim())) s += " ?";
  return s === text.trim() ? text : s;
}

/** Une détresse, même écrite vite : on préfère se tromper dans le sens de la prudence. */
const DISTRESS =
  /\b(suicid\w*|me tuer|en finir(?! avec)|envie de mourir|envie de crever|(?:veux|voudrais|aimerais|prefere|prefererais) (?:juste )?(?:mourir|crever|etre morte?)|plus envie de vivre|plus envie d'exister|(?:veux|peux) plus vivre|marre de vivre|marre de la vie|mettre fin a (?:mes jours|ma vie)|me foutre en l'air|me pendre|m'ouvrir les veines|me faire du mal|me mutil\w*|me scarifi\w*|disparaitre pour toujours|mieux sans moi|a quoi bon vivre)\b/;

export const inDistress = (text: string) => DISTRESS.test(normalize(text)) || DISTRESS.test(normalize(plain(text)));

/** La réponse quitte alors le jeu de rôle. */
export const HELP =
  "Je sors un instant de mon tableau pour te parler simplement. Ce que tu écris me semble lourd, et cela compte plus que toute philosophie. Parle-en dès maintenant à quelqu'un : un proche, un médecin, ou, en France, le **3114**, le numéro national de prévention du suicide, joignable jour et nuit, gratuitement. Ailleurs, les services d'urgence locaux peuvent t'aider. Tu n'as pas à porter cela seul. Je serai là quand tu voudras reprendre notre conversation.";
