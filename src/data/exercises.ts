import type { QuizQuestion } from "@/lib/types";

/* ───────────────────────── Sophismes ───────────────────────── */

export interface Fallacy {
  slug: string;
  name: string;
  definition: string;
}

export const fallacies: Fallacy[] = [
  { slug: "ad-hominem", name: "Attaque personnelle (ad hominem)", definition: "Discréditer la personne au lieu de répondre à son argument." },
  { slug: "homme-de-paille", name: "Homme de paille", definition: "Déformer la thèse adverse pour la réfuter plus facilement." },
  { slug: "fausse-alternative", name: "Fausse alternative", definition: "Présenter deux options comme les seules possibles alors qu'il en existe d'autres." },
  { slug: "pente-glissante", name: "Pente glissante", definition: "Affirmer sans preuve qu'un premier pas entraînera fatalement une suite de catastrophes." },
  { slug: "autorite", name: "Argument d'autorité", definition: "Tenir une thèse pour vraie parce qu'une personne prestigieuse l'affirme, hors de sa compétence ou sans raisons." },
  { slug: "generalisation", name: "Généralisation hâtive", definition: "Tirer une loi générale de quelques cas particuliers." },
  { slug: "post-hoc", name: "Post hoc (cause et succession)", definition: "Conclure que A cause B parce que B est venu après A." },
  { slug: "nature", name: "Appel à la nature", definition: "Juger qu'une chose est bonne parce qu'elle est naturelle, ou mauvaise parce qu'elle ne l'est pas." },
  { slug: "majorite", name: "Appel à la majorité", definition: "Tenir une thèse pour vraie parce que beaucoup de gens y croient." },
  { slug: "petition", name: "Pétition de principe", definition: "Supposer dans les prémisses ce qu'on prétend démontrer." },
  { slug: "tu-quoque", name: "Toi aussi (tu quoque)", definition: "Rejeter une critique en accusant l'autre de faire la même chose." },
];

export interface FallacyCase {
  text: string;
  answer: string;
  explanation: string;
}

/** Situations inventées pour l'exercice : aucun propos attribué à une personne réelle. */
export const fallacyCases: FallacyCase[] = [
  {
    text: "« Tu veux réduire la viande à la cantine ? Tu veux donc obliger tout le monde à devenir végane ! »",
    answer: "homme-de-paille",
    explanation: "La proposition (réduire) est caricaturée en une thèse extrême (obliger tout le monde) plus facile à attaquer.",
  },
  {
    text: "« Ton raisonnement sur l'économie ne vaut rien : tu n'as même pas fini tes études. »",
    answer: "ad-hominem",
    explanation: "On ne discute pas l'argument, on vise la personne qui le soutient.",
  },
  {
    text: "« Soit tu es avec nous, soit tu es contre nous. »",
    answer: "fausse-alternative",
    explanation: "On peut être partiellement d'accord, neutre, ou défendre une troisième voie.",
  },
  {
    text: "« Si on autorise les téléphones à la récréation, bientôt ils seront en classe, puis plus personne n'écoutera, et l'école s'effondrera. »",
    answer: "pente-glissante",
    explanation: "Chaque étape est présentée comme inévitable, sans aucune preuve qu'elle découle de la précédente.",
  },
  {
    text: "« Ce célèbre footballeur dit que ce complément alimentaire guérit l'anxiété : c'est donc prouvé. »",
    answer: "autorite",
    explanation: "Le prestige d'un sportif ne fait pas de lui une autorité médicale, et une affirmation n'est pas une preuve.",
  },
  {
    text: "« J'ai rencontré deux Parisiens désagréables : les Parisiens sont désagréables. »",
    answer: "generalisation",
    explanation: "Deux cas ne suffisent pas à établir une vérité sur des millions de personnes.",
  },
  {
    text: "« J'ai porté ma chemise porte-bonheur et nous avons gagné : c'est grâce à elle. »",
    answer: "post-hoc",
    explanation: "Que la victoire vienne après ne prouve pas que la chemise en soit la cause.",
  },
  {
    text: "« Ce remède est forcément sans danger : il est 100 % naturel. »",
    answer: "nature",
    explanation: "Bien des poisons sont naturels ; « naturel » ne veut dire ni « bon » ni « sûr ».",
  },
  {
    text: "« Des millions de gens lisent leur horoscope chaque matin : l'astrologie doit bien marcher. »",
    answer: "majorite",
    explanation: "Le nombre de croyants ne dit rien de la vérité d'une croyance.",
  },
  {
    text: "« Ce livre dit la vérité, car il est écrit dans ce livre qu'il ne ment jamais. »",
    answer: "petition",
    explanation: "La conclusion (le livre dit vrai) est déjà supposée dans la prémisse : le raisonnement tourne en rond.",
  },
  {
    text: "« Tu me reproches d'être en retard ? Toi aussi, tu l'étais la semaine dernière ! »",
    answer: "tu-quoque",
    explanation: "Le fait que l'autre ait le même défaut ne rend pas la critique fausse.",
  },
  {
    text: "« Les écrans rendent les jeunes violents : depuis qu'il y a des écrans, on parle beaucoup plus de violence chez les jeunes. »",
    answer: "post-hoc",
    explanation: "Une coïncidence dans le temps (et dans les discours) ne prouve pas une relation de cause à effet.",
  },
];

/* ─────────────────── Construire et évaluer un argument ─────────────────── */

export const argumentQuestions: QuizQuestion[] = [
  {
    q: "« Tous les hommes sont mortels. Socrate est un homme. Donc Socrate est mortel. » Quel type de raisonnement est-ce ?",
    options: ["Une induction", "Un syllogisme (déduction)", "Une analogie", "Un argument d'autorité"],
    answer: 1,
    explanation: "C'est le syllogisme classique d'Aristote : si les prémisses sont vraies, la conclusion l'est nécessairement.",
  },
  {
    q: "« Le soleil s'est levé chaque jour depuis que les hommes l'observent ; il se lèvera donc demain. » Quel type de raisonnement est-ce ?",
    options: ["Une déduction", "Une induction", "Un raisonnement par l'absurde", "Une pétition de principe"],
    answer: 1,
    explanation: "On passe de cas observés à une généralisation : c'est l'induction dont Hume a montré la fragilité.",
  },
  {
    q: "« Il faut interdire ce pesticide, car il est dangereux. » Quelle prémisse cachée faut-il admettre pour que l'argument tienne ?",
    options: [
      "Tout ce qui est chimique est mauvais",
      "Ce qui est dangereux doit être interdit",
      "Les agriculteurs sont imprudents",
      "Les pesticides sont récents",
    ],
    answer: 1,
    explanation: "Un argument implicite repose souvent sur une prémisse générale non dite ; c'est elle qu'on peut discuter.",
  },
  {
    q: "Un argument est valide lorsque…",
    options: [
      "ses prémisses sont vraies",
      "sa conclusion est vraie",
      "la conclusion découle nécessairement des prémisses",
      "tout le monde l'accepte",
    ],
    answer: 2,
    explanation: "La validité concerne la forme : un argument valide peut avoir des prémisses fausses. S'il est valide et ses prémisses vraies, il est dit solide.",
  },
  {
    q: "« Si l'on supposait qu'il existe un plus grand nombre entier N, alors N + 1 serait plus grand, ce qui est contradictoire. » Quelle est cette méthode ?",
    options: ["Le raisonnement par l'absurde", "L'induction", "L'analogie", "La généralisation"],
    answer: 0,
    explanation: "On suppose la thèse inverse et on montre qu'elle mène à une contradiction.",
  },
  {
    q: "Thèse : « Le bonheur consiste à satisfaire tous ses désirs. » Quelle objection est la plus forte ?",
    options: [
      "Beaucoup de gens le pensent",
      "Les désirs sont illimités et renaissent sans cesse : les satisfaire tous est impossible",
      "Les philosophes sont rarement heureux",
      "C'est une idée moderne",
    ],
    answer: 1,
    explanation: "C'est l'objection qu'on trouve chez Épicure, les stoïciens ou Schopenhauer : elle attaque le contenu de la thèse, pas sa popularité.",
  },
  {
    q: "« Le cœur est une pompe, donc on peut le remplacer par une machine. » De quel raisonnement s'agit-il, et quelle est sa limite ?",
    options: [
      "Une déduction infaillible",
      "Une analogie, qui vaut tant que les deux choses se ressemblent sur le point considéré",
      "Un argument d'autorité",
      "Une tautologie",
    ],
    answer: 1,
    explanation: "L'analogie est féconde mais fragile : elle suppose que la ressemblance porte sur ce qui compte.",
  },
  {
    q: "Dans une dissertation, à quoi sert une concession (« certes… mais… ») ?",
    options: [
      "À changer de sujet",
      "À reconnaître la part de vérité de la thèse adverse avant de la dépasser",
      "À allonger la copie",
      "À montrer qu'on n'a pas d'avis",
    ],
    answer: 1,
    explanation: "Concéder renforce l'argumentation : on montre qu'on a compris l'objection avant d'y répondre.",
  },
];

/* ───────────────────────── Dissertation ───────────────────────── */

export interface DissertationSubject {
  slug: string;
  subject: string;
  notion: string;
  /** Les termes à définir et à interroger. */
  terms: { term: string; hint: string }[];
  /** Une problématique possible (parmi d'autres). */
  problem: string;
  /** Un plan possible en trois temps. */
  plan: { title: string; ideas: string; philosophers: string[] }[];
}

export const dissertationSubjects: DissertationSubject[] = [
  {
    slug: "etre-libre-faire-ce-qu-on-veut",
    subject: "Être libre, est-ce faire ce que l'on veut ?",
    notion: "La liberté",
    terms: [
      { term: "Être libre", hint: "Un état, une capacité, ou une conquête ? Libre de quoi, libre pour quoi ?" },
      { term: "Faire", hint: "Agir dans le monde : la liberté se mesure-t-elle à l'action ou au choix intérieur ?" },
      { term: "Ce que l'on veut", hint: "Le désir du moment, ou la volonté réfléchie ? Ma volonté est-elle vraiment la mienne ?" },
    ],
    problem:
      "Si je fais ce que je veux, je semble libre ; mais si ce que je veux m'est dicté par des désirs, des causes ou une société que je ne choisis pas, faire ce que je veux peut être une servitude. La liberté est-elle l'absence d'obstacle, ou la maîtrise de sa propre volonté ?",
    plan: [
      {
        title: "La liberté comme absence de contrainte",
        ideas: "Spontanément, être libre, c'est ne pas être empêché. C'est aussi ce que Hobbes appelle liberté : l'absence d'obstacle extérieur au mouvement.",
        philosophers: ["hobbes"],
      },
      {
        title: "Faire ce que l'on veut peut être une servitude",
        ideas: "Spinoza : les hommes se croient libres parce qu'ils ignorent les causes qui les déterminent. Platon : le tyran, esclave de ses désirs. Rousseau : « l'impulsion du seul appétit est esclavage ».",
        philosophers: ["spinoza", "platon", "rousseau"],
      },
      {
        title: "La liberté comme autonomie et conquête",
        ideas: "Être libre, c'est se donner sa propre loi (Rousseau, Kant), comprendre la nécessité (Spinoza), ou s'engager en assumant ses choix (Sartre). La liberté n'est pas un donné, mais une tâche.",
        philosophers: ["kant", "spinoza", "sartre"],
      },
    ],
  },
  {
    slug: "le-bonheur-est-il-une-affaire-privee",
    subject: "Le bonheur est-il une affaire privée ?",
    notion: "Le bonheur",
    terms: [
      { term: "Le bonheur", hint: "Plaisir, satisfaction durable, ou accomplissement de soi ?" },
      { term: "Une affaire", hint: "Ce qui me regarde, dont je suis responsable." },
      { term: "Privée", hint: "Qui relève de l'individu seul, par opposition au public, au politique." },
    ],
    problem:
      "Chacun semble seul juge de ce qui le rend heureux ; pourtant, nul ne peut être heureux seul, ni dans une cité injuste. L'État doit-il se désintéresser du bonheur des citoyens, ou en a-t-il la charge ?",
    plan: [
      {
        title: "Le bonheur relève de chacun",
        ideas: "Le bonheur est indéterminé : chacun s'en fait une idée différente (Kant). Le libéralisme de Mill laisse chacun chercher son bien tant qu'il ne nuit pas à autrui.",
        philosophers: ["kant", "mill"],
      },
      {
        title: "Nul n'est heureux seul",
        ideas: "L'homme est un animal politique (Aristote) : le bonheur s'accomplit dans la cité et l'amitié. Épicure lui-même fait de l'amitié le plus grand des biens.",
        philosophers: ["aristote", "epicure"],
      },
      {
        title: "La politique doit rendre le bonheur possible, sans l'imposer",
        ideas: "Un État qui veut faire le bonheur des gens malgré eux devient despotique (Kant). Il lui revient de garantir les conditions (sécurité, justice, éducation) dans lesquelles chacun peut chercher le sien.",
        philosophers: ["kant", "rousseau", "arendt"],
      },
    ],
  },
  {
    slug: "peut-on-tout-demontrer",
    subject: "Peut-on tout démontrer ?",
    notion: "La raison et la vérité",
    terms: [
      { term: "Peut-on", hint: "Possibilité de fait, ou de droit ? Est-ce permis, ou est-ce réalisable ?" },
      { term: "Tout", hint: "Les vérités mathématiques, mais aussi les faits, les valeurs, Dieu, les premiers principes ?" },
      { term: "Démontrer", hint: "Établir une conclusion de manière nécessaire à partir de prémisses admises." },
    ],
    problem:
      "La démonstration est le modèle de la certitude ; mais toute démonstration part de principes qu'elle ne démontre pas. Si l'on ne peut tout démontrer, faut-il renoncer à la vérité, ou reconnaître d'autres manières de connaître ?",
    plan: [
      {
        title: "La puissance de la démonstration",
        ideas: "Les mathématiques et la logique d'Aristote montrent qu'on peut atteindre des vérités nécessaires. Descartes veut fonder tout le savoir sur l'évidence et l'enchaînement des raisons.",
        philosophers: ["aristote", "descartes"],
      },
      {
        title: "Les limites de la démonstration",
        ideas: "Toute démonstration repose sur des principes indémontrables (Aristote, Pascal). Hume montre que les faits et la causalité ne se démontrent pas. Kant : la raison s'égare quand elle veut démontrer Dieu ou l'âme.",
        philosophers: ["pascal", "hume", "kant"],
      },
      {
        title: "D'autres chemins vers le vrai",
        ideas: "Pascal distingue esprit de géométrie et esprit de finesse : « le cœur a ses raisons ». Bergson défend l'intuition. On peut aussi argumenter, justifier, convaincre, sans démontrer.",
        philosophers: ["pascal", "bergson"],
      },
    ],
  },
  {
    slug: "le-travail-nous-rend-il-humains",
    subject: "Le travail nous rend-il plus humains ?",
    notion: "Le travail",
    terms: [
      { term: "Le travail", hint: "Effort de transformation de la nature, emploi rémunéré, peine ?" },
      { term: "Rendre", hint: "Faire devenir : le travail transforme-t-il celui qui travaille ?" },
      { term: "Plus humains", hint: "Développer ce qui fait l'humanité : raison, liberté, lien aux autres." },
    ],
    problem:
      "Le travail semble une malédiction qui asservit à la nécessité ; mais c'est aussi par lui que l'homme transforme le monde et se transforme. Le travail est-il ce qui humanise ou ce qui aliène ?",
    plan: [
      {
        title: "Le travail comme contrainte",
        ideas: "Pour les Grecs, le travail relève de la nécessité, opposée au loisir libre. Arendt distingue le travail, cycle sans fin de la survie, de l'œuvre et de l'action.",
        philosophers: ["aristote", "arendt"],
      },
      {
        title: "Le travail humanise",
        ideas: "Hegel : par le travail, l'esclave transforme la nature et prend conscience de lui-même. Marx : le travail est l'activité par laquelle l'homme réalise son essence.",
        philosophers: ["hegel", "marx"],
      },
      {
        title: "Mais il peut aussi déshumaniser",
        ideas: "Marx décrit l'aliénation du travailleur dépossédé ; Simone Weil, ouvrière, décrit la cadence qui empêche de penser. La question devient celle des conditions du travail.",
        philosophers: ["marx", "simone-weil"],
      },
    ],
  },
  {
    slug: "faut-il-craindre-la-mort",
    subject: "Faut-il craindre la mort ?",
    notion: "Le temps et l'existence",
    terms: [
      { term: "Faut-il", hint: "Est-ce nécessaire, inévitable, ou est-ce souhaitable, raisonnable ?" },
      { term: "Craindre", hint: "Redouter un mal à venir. La crainte est-elle utile ou paralysante ?" },
      { term: "La mort", hint: "Ma mort, celle des autres ? L'instant de mourir ou le fait d'être mort ?" },
    ],
    problem:
      "La crainte de la mort semble naturelle et universelle ; pourtant, elle porte sur ce dont nous n'aurons jamais l'expérience. Cette crainte est-elle irrationnelle, ou peut-elle donner son sérieux à la vie ?",
    plan: [
      {
        title: "Une crainte naturelle",
        ideas: "Tout vivant fuit la mort : chez Spinoza, chaque chose s'efforce de persévérer dans son être (conatus). Hobbes fait de la peur de la mort violente l'origine de l'État.",
        philosophers: ["spinoza", "hobbes"],
      },
      {
        title: "Une crainte vaine",
        ideas: "Épicure : la mort n'est rien pour nous. Les stoïciens et Montaigne : méditer la mort pour s'en libérer. La crainte nous gâche une vie qui, elle, est réelle.",
        philosophers: ["epicure", "seneque", "montaigne"],
      },
      {
        title: "La conscience de la mort, condition d'une vie authentique",
        ideas: "Pascal : le divertissement fuit cette pensée. Heidegger : l'être-pour-la-mort arrache l'existence à la banalité. Non pas craindre, mais assumer sa finitude.",
        philosophers: ["pascal", "heidegger"],
      },
    ],
  },
  {
    slug: "la-technique-nous-libere-t-elle",
    subject: "La technique nous libère-t-elle ?",
    notion: "La technique",
    terms: [
      { term: "La technique", hint: "Ensemble des outils et des savoir-faire ; aujourd'hui, un système qui organise nos vies." },
      { term: "Libérer", hint: "Délivrer d'une contrainte : de la nature, de la peine, de l'ignorance ?" },
      { term: "Nous", hint: "L'humanité en général, ou certains seulement ?" },
    ],
    problem:
      "La technique libère l'homme de la peine et de la nature hostile ; mais elle crée de nouvelles dépendances et menace parfois ce qu'elle devait servir. Sommes-nous maîtres de nos techniques, ou devenons-nous les instruments de nos instruments ?",
    plan: [
      {
        title: "La technique comme puissance libératrice",
        ideas: "Descartes : se rendre « comme maîtres et possesseurs de la nature ». Bergson : l'homme est homo faber, l'intelligence est faculté de fabriquer des outils.",
        philosophers: ["descartes", "bergson"],
      },
      {
        title: "De nouvelles servitudes",
        ideas: "Marx : la machine, au lieu de soulager l'ouvrier, l'asservit à son rythme. Heidegger : la technique moderne fait du monde un simple stock de ressources disponibles.",
        philosophers: ["marx", "heidegger"],
      },
      {
        title: "Une liberté à conquérir par la pensée",
        ideas: "La technique n'est ni bonne ni mauvaise en soi : la question est politique et morale. Arendt rappelle que la capacité de penser et de juger doit accompagner la puissance de faire.",
        philosophers: ["arendt", "simone-weil"],
      },
    ],
  },
];

/** Les étapes de la méthode, affichées dans l'atelier de dissertation. */
export const dissertationMethod = [
  { title: "Analyser le sujet", text: "Définis chaque terme, cherche ses sens multiples, repère ce que le sujet présuppose." },
  { title: "Trouver le problème", text: "Montre pourquoi la question se pose : deux réponses plausibles qui s'opposent." },
  { title: "Construire le plan", text: "Trois moments qui progressent : chaque partie répond aux limites de la précédente." },
  { title: "Mobiliser les auteurs", text: "Un auteur n'est pas une autorité, mais un argument à expliquer et à discuter." },
];
