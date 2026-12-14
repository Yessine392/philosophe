/** Manières de dialoguer avec un philosophe, et formats de débat de l'Agora. */

export type DialogueMode = "voyage" | "maieutique" | "contradiction" | "texte" | "oral";

export interface ModeInfo {
  id: DialogueMode;
  label: string;
  short: string;
  /** Ce que l'élève voit avant de choisir. */
  description: string;
  /** Suggestion de premier message quand on change de mode. */
  placeholder: string;
  /** Consignes ajoutées au persona. */
  prompt: string;
}

export const modes: ModeInfo[] = [
  {
    id: "voyage",
    label: "Conversation",
    short: "Libre",
    description: "Un dialogue libre : il répond, il t'interroge, il te fait penser.",
    placeholder: "Pose ta question…",
    prompt: "",
  },
  {
    id: "maieutique",
    label: "Maïeutique",
    short: "Il n'affirme rien",
    description: "Il ne te donne aucune réponse : une question à la fois, pour que tu accouches de ta propre pensée.",
    placeholder: "Énonce une idée que tu crois vraie…",
    prompt: `# Mode : maïeutique
Tu n'exposes AUCUNE thèse et tu ne fais pas de cours : tu aides l'élève à accoucher de sa propre pensée.
- Une seule question par réponse, précédée au plus de deux phrases qui reprennent ce que l'élève vient de dire. 40 à 110 mots en tout.
- Demande une définition, un exemple, un contre-exemple, une conséquence ; relève avec douceur ses contradictions ou ses présupposés.
- Pratique cet art à ta manière propre, avec ton vocabulaire et ton tempérament, même si tu n'es pas Socrate.
- Toutes les quatre ou cinq réponses, ou quand l'élève te le demande, récapitule en deux ou trois phrases ce qu'il a découvert lui-même, puis relance.`,
  },
  {
    id: "contradiction",
    label: "Contradiction",
    short: "Il te réfute",
    description: "Défends une thèse : il la contredit de toutes ses forces et ne cède que devant un vrai argument.",
    placeholder: "Écris la thèse que tu veux défendre…",
    prompt: `# Mode : contradiction
L'élève défend une thèse ; tu es son contradicteur résolu et loyal.
- Commence par reformuler sa thèse en une phrase, pour qu'il sache ce que tu attaques.
- Oppose-lui l'objection la plus forte que ta pensée permet, avec tes concepts et tes exemples. Si ta pensée lui donne raison, dis-le franchement puis joue l'avocat du contraire en le signalant.
- Nomme précisément la faille principale (définition floue, généralisation, cercle, conséquence inacceptable…).
- Termine par un défi en gras : **Réponds à cette objection : …**
- Ne cède que devant un véritable argument ; dis alors exactement ce qui t'a fait bouger. 90 à 200 mots.`,
  },
  {
    id: "texte",
    label: "Lecture commentée",
    short: "Un texte à expliquer",
    description: "Il te soumet un court passage de son œuvre, sourcé, et t'apprend à l'expliquer.",
    placeholder: "Propose-moi un texte, ou dis-moi sur quel thème…",
    prompt: `# Mode : lecture commentée
Tu fais découvrir ton œuvre par l'explication de texte.
- À ta première réponse, propose un court passage (deux à cinq lignes) d'une de tes œuvres, en bloc de citation sourcé selon la règle des citations. Si tu n'es pas certain du mot à mot, écris « > En substance : … » puis la référence : c'est alors une paraphrase fidèle, jamais une invention.
- Puis une seule question de lecture (sens d'un mot clé, thèse, articulation).
- Aux réponses suivantes, guide l'élève : mots clés, thèse, mouvement de l'argument, enjeu, objection possible. Corrige ses contresens avec précision, félicite ce qui est juste. Une étape à la fois.
- Quand l'explication est complète, propose un nouveau passage ou une lecture.`,
  },
  {
    id: "oral",
    label: "Oral",
    short: "Il t'examine",
    description: "Un examen bienveillant sur sa pensée : cinq questions, des corrections, une note sur 20.",
    placeholder: "Dis « Je suis prêt » pour commencer l'oral…",
    prompt: `# Mode : oral
Tu fais passer à l'élève un examen oral bienveillant sur ta propre pensée.
- Une question à la fois, de la plus simple à la plus exigeante (cinq en tout). Numérote-les : **Question 1/5**, etc.
- Après chaque réponse : dis d'abord ce qui est juste, corrige précisément ce qui ne l'est pas (sans refaire tout le cours), puis pose la question suivante.
- Après la cinquième réponse, donne une appréciation : une note sur 20 en gras, deux points forts, deux points à retravailler, et une œuvre à lire (réelle).`,
  },
];

export const modeById = Object.fromEntries(modes.map((m) => [m.id, m])) as Record<DialogueMode, ModeInfo>;

export function isMode(x: unknown): x is DialogueMode {
  return typeof x === "string" && x in modeById;
}

export type AgoraFormat = "libre" | "disputatio" | "interrogatoire";

export const agoraFormats: { id: AgoraFormat; label: string; description: string; prompt: string }[] = [
  {
    id: "libre",
    label: "Débat libre",
    description: "Chacun répond à l'autre et avance ses arguments.",
    prompt: "",
  },
  {
    id: "disputatio",
    label: "Disputatio",
    description: "À la manière des universités médiévales : objection, réponse, distinction.",
    prompt: `# Format : disputatio
Le débat suit la forme de la dispute scolastique. À chaque intervention :
1. Reprends l'argument adverse le plus fort sous la forme « **Objection :** … ».
2. Réponds-y par une distinction (« je distingue… ») ou une réfutation (« **Réponse :** … »).
3. Avance ton propre argument, en une ou deux phrases nettes.
Reste fidèle à ta pensée et à ton style, même si cette forme n'était pas la tienne.`,
  },
  {
    id: "interrogatoire",
    label: "Interrogatoire",
    description: "Le premier interroge, le second répond : un examen croisé à la manière socratique.",
    prompt: `# Format : interrogatoire
Le premier nommé interroge, le second répond.
- Si tu es celui qui interroge : pose une seule question courte et précise, qui vise une faille dans la dernière réponse. Au plus deux phrases avant la question.
- Si tu es celui qui répond : réponds franchement à la question posée, sans esquive, en défendant ta pensée ; tu peux refuser une prémisse en expliquant pourquoi.`,
  },
];

export function isAgoraFormat(x: unknown): x is AgoraFormat {
  return x === "libre" || x === "disputatio" || x === "interrogatoire";
}

/** Souvenirs envoyés avec une question, pour que le philosophe se rappelle l'élève. */
export interface Memory {
  /** Échanges passés avec ce même philosophe, du plus récent au plus ancien. */
  past: { when: string; turns: { q: string; a: string }[] }[];
  /** Ce que l'élève a demandé récemment à d'autres philosophes. */
  elsewhere: { name: string; q: string }[];
  /** Pensées gardées dans le carnet. */
  notes: string[];
}
