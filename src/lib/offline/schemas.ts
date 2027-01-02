/**
 * Les schémas de pensée : la forme d'une question dit déjà comment y répondre.
 * « Peut-on… ? » n'appelle pas la même démarche que « Qu'est-ce que… ? » ou « Pourquoi… ? ».
 * C'est la méthode de la dissertation, appliquée au dialogue.
 */
import { normalize } from "./text";

export type SchemaId =
  | "definition"
  | "possibilite"
  | "devoir"
  | "valeur"
  | "alternative"
  | "relation"
  | "cause"
  | "finalite"
  | "moyen"
  | "existence"
  | "vecu"
  | "these"
  | "ouverte";

export interface Schema {
  id: SchemaId;
  /** Nom du type de question, pour l'élève. */
  label: string;
  /** Ce que ce type de question demande vraiment. */
  lens: string;
  /** Le piège habituel. */
  trap: string;
  /** Ouvertures ; a et b sont les notions repérées (b peut manquer). */
  openers: ((a: string, b?: string) => string)[];
  /** Questions de relance propres à ce schéma. */
  questions: ((a: string, b?: string) => string)[];
  /** Conseil de méthode pour une dissertation sur ce type de sujet. */
  method: string;
}

export const schemas: Record<SchemaId, Schema> = {
  definition: {
    id: "definition",
    label: "une question de définition",
    lens: "Définir, ce n'est pas donner un synonyme : c'est dire ce qui appartient à la chose et à elle seule, puis vérifier qu'aucun exemple ne s'en échappe.",
    trap: "répondre par un exemple au lieu d'une définition",
    openers: [
      (a) => `Tu demandes ce qu'est ${a}. C'est la question la plus simple en apparence, et la plus difficile.`,
      (a) => `Qu'est-ce que ${a} ? Méfie-toi des définitions qui viennent trop vite : elles cachent souvent un préjugé.`,
      (a) => `Définir ${a}, c'est tracer une ligne entre la chose et ce qui lui ressemble. Voici la mienne.`,
    ],
    questions: [
      (a) => `Ta définition de ${a} tient-elle devant un contre-exemple ? Cherche-en un.`,
      (a) => `Qu'est-ce qui ressemble le plus à ${a} sans en être ?`,
      (a) => `Si tu devais définir ${a} en une phrase, sans employer le mot lui-même, que dirais-tu ?`,
    ],
    method: "Pour un sujet « Qu'est-ce que… ? », ne fais pas un inventaire de définitions : montre qu'une première définition, évidente, se heurte à un contre-exemple, et construis-en une meilleure.",
  },
  possibilite: {
    id: "possibilite",
    label: "une question de possibilité (« Peut-on… ? »)",
    lens: "« Peut-on » pose deux questions à la fois : est-ce possible en fait (en sommes-nous capables ?) et est-ce permis en droit (est-ce légitime ?). Une chose peut être possible et interdite, ou permise et impossible.",
    trap: "confondre le fait et le droit",
    openers: [
      (a) => `Ta question commence par « peut-on ». Je l'entends de deux façons : en sommes-nous capables, et en avons-nous le droit ? Pour ${a}, les deux réponses ne coïncident pas forcément.`,
      (a) => `« Peut-on » : il faut d'abord savoir si tu me demandes une capacité ou une permission. Parlons de ${a} en distinguant les deux.`,
    ],
    questions: [
      () => `Me demandais-tu si c'est possible, ou si c'est permis ?`,
      (a) => `Que faudrait-il changer, en toi ou dans le monde, pour que la réponse sur ${a} devienne oui ?`,
      () => `Ce qui est possible est-il pour autant souhaitable ?`,
    ],
    method: "Pour un sujet « Peut-on… ? », distingue le fait (est-ce possible ?) et le droit (est-ce légitime ?) : c'est souvent là que se trouve le problème, et ton plan peut passer de l'un à l'autre.",
  },
  devoir: {
    id: "devoir",
    label: "une question de devoir (« Faut-il… ? », « Doit-on… ? »)",
    lens: "« Il faut » peut dire une nécessité (on ne peut pas faire autrement), un moyen (c'est nécessaire pour atteindre un but) ou un devoir (on le doit, même si l'on peut s'y soustraire). Avant de répondre, demande : il faut, mais pour quoi, et selon qui ?",
    trap: "répondre par « ça dépend » sans dire de quoi cela dépend",
    openers: [
      (a) => `« Faut-il » : voilà une question qui engage. Il faut, mais au nom de quoi ? De la nécessité, de l'utilité, ou du devoir ? Sur ${a}, je te donne ma réponse et mes raisons.`,
      (a) => `Tu me demandes ce qu'il faut faire au sujet de ${a}. Je ne te donnerai pas une règle à suivre aveuglément, mais une raison que tu pourras discuter.`,
    ],
    questions: [
      () => `Si personne ne t'y obligeait, le ferais-tu quand même ? Pourquoi ?`,
      () => `« Il faut », mais pour quel but ? Et ce but, faut-il le vouloir ?`,
      () => `Qui aurait le droit de te l'imposer ?`,
    ],
    method: "Pour un sujet « Faut-il… ? », dis au nom de quoi il faudrait (nécessité, utilité, morale) : chaque partie de ton plan peut examiner l'un de ces sens.",
  },
  valeur: {
    id: "valeur",
    label: "une question de valeur",
    lens: "Juger qu'une chose vaut mieux qu'une autre suppose un critère. Tant que le critère reste caché, la discussion tourne en rond : trouve-le d'abord.",
    trap: "comparer sans dire selon quel critère",
    openers: [
      (a) => `Tu me demandes de juger ${a}. Je le ferai, mais je te dirai selon quel critère : sans lui, un jugement n'est qu'une préférence.`,
      (a) => `Ce qui vaut, et ce qui ne vaut pas, en matière de ${a}… Tout dépend du critère, et c'est lui qu'il faut discuter.`,
    ],
    questions: [
      () => `Selon quel critère juges-tu ? Le plaisir, l'utilité, la justice, la vérité ?`,
      () => `Ce critère, d'où le tiens-tu ?`,
      () => `Une chose peut-elle avoir de la valeur sans être utile ?`,
    ],
    method: "Pour une question de valeur, explicite les critères possibles (utilité, plaisir, morale, vérité) : le plan peut confronter deux critères, puis chercher celui qui les fonde.",
  },
  alternative: {
    id: "alternative",
    label: "une alternative (« … ou … ? »)",
    lens: "Une alternative propose deux voies comme si elles étaient les seules. Avant de choisir, vérifie qu'elles s'excluent vraiment, et cherche si une troisième voie ne les dépasse pas.",
    trap: "choisir un camp sans examiner l'alternative elle-même",
    openers: [
      (a, b) => `Tu me places devant une alternative${b ? ` : ${a} ou ${b}` : ""}. Je ne choisirai pas tout de suite, car une alternative mal posée est un piège.`,
      () => `Deux voies, me dis-tu. Mais sont-elles vraiment les seules, et s'excluent-elles vraiment ?`,
    ],
    questions: [
      () => `Ces deux voies s'excluent-elles vraiment ? Peux-tu imaginer de tenir les deux ?`,
      () => `Existe-t-il une troisième voie que ta question laisse dans l'ombre ?`,
      () => `Qu'est-ce qui te pousse à vouloir choisir l'une plutôt que l'autre ?`,
    ],
    method: "Pour un sujet en alternative, examine chaque branche, puis interroge l'alternative elle-même : la troisième partie peut montrer qu'elle était mal posée.",
  },
  relation: {
    id: "relation",
    label: "une question de rapport entre deux notions",
    lens: "Quand deux notions sont mises en rapport, demande si l'une est la condition de l'autre, son obstacle, son effet, ou si elles sont simplement indépendantes. Le problème est dans le lien, pas dans chaque notion prise à part.",
    trap: "traiter les deux notions séparément sans penser leur lien",
    openers: [
      (a, b) => `Tu mets en rapport ${a} et ${b}. Toute la question est dans le lien : condition, obstacle ou conséquence ?`,
      (a, b) => `${a} et ${b} : deux mots que l'on associe vite. Je vais les tenir ensemble, puis voir s'ils se séparent.`,
    ],
    questions: [
      (a, b) => `Peut-on avoir ${a} sans ${b ?? "l'autre"} ? Et l'inverse ?`,
      (a, b) => `Entre ${a} et ${b ?? "l'autre"}, lequel rend l'autre possible, et lequel lui fait obstacle ?`,
      () => `Qu'est-ce qui, selon toi, relie vraiment ces deux notions ?`,
    ],
    method: "Pour un sujet qui met deux notions en rapport, le problème est dans le lien : l'une est-elle condition, obstacle ou conséquence de l'autre ? Ton plan peut parcourir ces trois rapports.",
  },
  cause: {
    id: "cause",
    label: "une question d'origine (« Pourquoi… ? »)",
    lens: "« Pourquoi » peut demander une cause (ce qui produit), une raison (ce qui justifie) ou une fin (ce en vue de quoi). La science répond à la première, la philosophie surtout aux deux autres.",
    trap: "confondre la cause d'un fait et sa justification",
    openers: [
      (a) => `Pourquoi ? Voilà le mot par lequel commence la philosophie. S'agissant de ${a}, cherches-tu la cause, la justification ou le but ?`,
      (a) => `Tu cherches l'origine. Pour ${a}, je distinguerai la cause, qui explique, et la raison, qui justifie.`,
    ],
    questions: [
      () => `Cherchais-tu une cause, une raison, ou un but ?`,
      () => `Expliquer une chose, est-ce la justifier ?`,
      () => `Et si la cause était en toi plutôt que dans les choses ?`,
    ],
    method: "Pour un sujet « Pourquoi… ? », distingue cause, raison et fin : expliquer n'est pas justifier, et le plan peut aller de l'une à l'autre.",
  },
  finalite: {
    id: "finalite",
    label: "une question de but (« À quoi sert… ? »)",
    lens: "Demander à quoi sert une chose, c'est supposer qu'elle doit servir. Or certaines choses valent par elles-mêmes, et c'est peut-être leur dignité de ne servir à rien.",
    trap: "réduire toute valeur à l'utilité",
    openers: [
      (a) => `À quoi sert ${a} ? Ta question suppose que tout doit servir. Je commencerai par répondre, puis je mettrai en doute cette supposition.`,
      (a) => `Tu demandes l'utilité de ${a}. Mais il y a des choses qu'on fait pour elles-mêmes, et ce sont souvent les plus précieuses.`,
    ],
    questions: [
      () => `Y a-t-il quelque chose dans ta vie que tu fais sans que cela serve à rien ? Qu'en penses-tu ?`,
      () => `Ce qui ne sert à rien est-il pour autant sans valeur ?`,
      () => `Utile pour qui, et pour quoi faire ?`,
    ],
    method: "Pour un sujet « À quoi sert… ? », réponds d'abord par les usages, puis interroge le présupposé utilitaire : certaines choses valent par elles-mêmes.",
  },
  moyen: {
    id: "moyen",
    label: "une question de chemin (« Comment… ? »)",
    lens: "Avant le comment, il faut savoir le pourquoi : un chemin ne vaut que par le lieu où il mène. Mais la philosophie antique était d'abord une pratique : elle donne aussi des exercices.",
    trap: "chercher une recette avant d'avoir compris le but",
    openers: [
      (a) => `Tu me demandes un chemin vers ${a}. Je t'en donnerai un, et même un exercice. Mais d'abord, voyons où il mène.`,
      (a) => `Comment ? Les Anciens répondaient par des exercices, pas par des formules. Pour ${a}, voici ma manière.`,
    ],
    questions: [
      () => `Qu'est-ce qui, concrètement, t'empêche d'y parvenir aujourd'hui ?`,
      () => `Par quel petit geste pourrais-tu commencer dès demain ?`,
      () => `Veux-tu vraiment le but, ou seulement l'idée du but ?`,
    ],
    method: "Pour un sujet « Comment… ? », ne livre pas une recette : examine d'abord la fin visée, puis discute les moyens selon cette fin.",
  },
  existence: {
    id: "existence",
    label: "une question d'existence (« … existe-t-il ? »)",
    lens: "Pour décider si une chose existe, il faut savoir quel genre de preuve on accepte : ce que l'on voit, ce que l'on démontre, ce que l'on éprouve. Chaque réponse dépend de ce critère.",
    trap: "exiger pour toute chose le même genre de preuve",
    openers: [
      (a) => `Tu demandes si ${a}, cela existe vraiment. Avant de répondre, demande-toi quelle preuve te suffirait.`,
      (a) => `Exister… Une pierre existe, un nombre existe, un amour existe : pas de la même façon. Pour ${a}, voici ce que j'en pense.`,
    ],
    questions: [
      () => `Quelle preuve te suffirait pour trancher ?`,
      () => `Une chose peut-elle exister sans qu'on puisse la voir ni la mesurer ?`,
      () => `Si cela n'existait pas, qu'est-ce qui changerait pour toi ?`,
    ],
    method: "Pour une question d'existence, précise le genre de preuve recevable (expérience, démonstration, témoignage, épreuve intérieure) : le plan peut confronter ces critères.",
  },
  vecu: {
    id: "vecu",
    label: "une question vécue",
    lens: "Tu ne me demandes pas une théorie : tu me parles de ta vie. La philosophie est née pour cela, comme une médecine de l'âme. Je te réponds donc avec ce qui aide, et avec un exercice.",
    trap: "rester dans l'abstraction quand il faut agir",
    openers: [
      () => `Ce que tu me confies compte plus qu'un problème d'école. Je te réponds simplement, comme on répond à un ami.`,
      () => `Tu me parles de toi, et c'est là que la philosophie commence vraiment : non dans les livres, mais dans la vie.`,
    ],
    questions: [
      () => `Dans ce que tu vis, qu'est-ce qui dépend de toi ?`,
      () => `Qu'aimerais-tu pouvoir te dire dans un mois, en repensant à aujourd'hui ?`,
      () => `Qu'est-ce qui t'aiderait le plus, maintenant : comprendre, ou agir ?`,
    ],
    method: "",
  },
  these: {
    id: "these",
    label: "une affirmation",
    lens: "Une affirmation n'est pas encore une pensée : il faut la mettre à l'épreuve, chercher ce qu'elle suppose et ce qui pourrait la contredire.",
    trap: "tenir une opinion pour une vérité parce qu'on y tient",
    openers: [
      () => `Tu affirmes quelque chose. Bien : mettons-le à l'épreuve, comme on éprouve l'or par le feu.`,
      () => `C'est une thèse, et une thèse se défend. Voyons si la tienne résiste.`,
    ],
    questions: [
      () => `Qu'est-ce qui te ferait changer d'avis ?`,
      () => `Quel est le meilleur argument contre ce que tu viens de dire ?`,
      () => `Ta phrase suppose quelque chose sans le dire : quoi ?`,
    ],
    method: "Pour un sujet qui est une affirmation, reformule-la en question, puis défends-la avant de la critiquer.",
  },
  ouverte: {
    id: "ouverte",
    label: "une question ouverte",
    lens: "",
    trap: "",
    openers: [],
    questions: [],
    method: "Commence par reformuler le sujet en une question précise, puis cherche les deux réponses plausibles qui s'opposent.",
  },
};

const EMOTION = /\b(peur|triste|tristesse|angoiss\w*|anxi\w*|seul|seule|deprim\w*|perdu|perdue|stress\w*|colere|mal a l'aise|souffr\w*|chagrin|ennui|m'ennuie|jalou\w*|honte|coupable|regret\w*|inquiet\w*|epuise\w*|fatigue\w*|procrastin\w*|insatisfait\w*|m'a quitte\w*|rupture|demotiv\w*|n'arrive pas|j'arrive pas|je n'y arrive)\b/;

/** Un proche, un lieu de sa vie, un état : l'élève ne parle pas en général. */
const PERSONAL =
  /\b((?:mes|mon|ma) (?:parents?|pere|mere|famille|frere|soeur|copain|copine|mec|meuf|ex|mari|femme|boss|patron\w*|chef|collegues?|potes?|amis?|amie|meilleure? amie?|prof|enfants?|fils|fille|chien|chat|grand[- ]mere|grand[- ]pere|couple|boulot|job|taf) .*(?:mort|morte|malade|comprenn?\w*|saoule\w*|soule\w*|enerve\w*|trompe\w*|quitte\w*|laisse\w*|menti|trahi\w*|veulent|veut|deteste\w*|ignore\w*|largue\w*|manque\w*|critique\w*|parle\w* plus)|(?:mes|mon|ma) .{2,30} m'(?:a|ont) |j'en ai (?:marre|assez|plein)|ras le bol|je me (?:trouve|sens|deteste|compare|demande si je)|personne ne? ?m'aime|je suis (?:amoureu\w*|nul|nulle|moche|laid\w*|rate\w*|trop stress\w*|a bout|creve\w*|malheureu\w*|decu\w*)|(?:pas|plus) (?:a |reussi a )?dormir|(?:pas|plus|aucun) d?'?amis?|(?:pas|plus) quoi faire|je galere\w*|je rate tout|m'angoisse\w*|me rend\w* (?:triste|fou|folle|malade|dingue))\b/;

/** Reconnaît le schéma d'une question. `notions` = nombre de thèmes repérés. */
export function detectSchema(text: string, notions: number): SchemaId {
  const n = ` ${normalize(text).replace(/\s+/g, " ")} `;
  const isQ = text.includes("?");
  const firstPerson = /\b(je|j'|moi|mon|ma|mes|me|m')\b/.test(n) || /\bj'/.test(n);
  if (firstPerson && EMOTION.test(n)) return "vecu";
  if (!/\b(faut-il|peut-on|doit-on|dois-je|puis-je)\b/.test(n) && PERSONAL.test(n)) return "vecu";
  if (/\b(qu'est-ce que|qu'est ce que|c'est quoi|que signifie|que veut dire|definition|qu'appelle-t-on|qu'est-ce qu'|qu'est ce qu')/.test(n) && !/\b(qu'est-ce qui|qu'est ce qui)\b/.test(n)) return "definition";
  if (/\b(a quoi (sert|servent|bon)|pour quoi faire|quel est le but|quelle est l'utilite|sert-il|sert-elle|servent-ils)\b/.test(n)) return "finalite";
  if (/\b(faut-il|faudrait-il|doit-on|dois-je|devons-nous|doit-il|doit-elle|a-t-on le droit|ai-je le droit|est-il legitime|est-ce legitime|est-il permis)\b/.test(n)) return "devoir";
  if (/\b(peut-on|pouvons-nous|puis-je|peut-il|peut-elle|est-il possible|est-ce possible|pourrait-on|peut-on vraiment)\b/.test(n)) return notions >= 2 ? "relation" : "possibilite";
  if (/\b(vaut-il mieux|vaut-il|est-il preferable|est-ce mieux|est-il bon|est-ce bien|est-ce mal|a-t-il de la valeur|est-ce grave)\b/.test(n)) return "valeur";
  if (/\b(je fais quoi|on fait quoi|quoi faire)\b/.test(n) || /^\s*(comment|que faire|que dois-je faire)\b/.test(n) || /\b(comment (faire|etre|devenir|vivre|trouver|ne plus|arreter|savoir))\b/.test(n)) return "moyen";
  if (/^\s*pourquoi\b/.test(n) || /\b(d'ou vient|d'ou viennent|qu'est-ce qui pousse|qu'est-ce qui fait que|quelle est la cause)\b/.test(n)) return "cause";
  if (/\b(existe-t-il|existe-t-elle|existent-ils|y a-t-il|est-ce reel|est-il reel|est-ce que .* existe)\b/.test(n)) return "existence";
  if (isQ && / ou (bien )?(au contraire )?[a-z]/.test(n) && n.split(" ou ").length === 2 && n.length < 160) return "alternative";
  if (notions >= 2 && (/ (et|sans|contre|ou) /.test(n) || / (rend|rendent)-?(il|elle|ils)? /.test(n))) return "relation";
  if (!isQ && n.trim().split(" ").length >= 4) return "these";
  return "ouverte";
}
