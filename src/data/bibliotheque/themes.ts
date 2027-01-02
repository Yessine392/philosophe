/**
 * Les grandes questions que le mode bibliothèque sait reconnaître.
 * Chaque thème porte ses mots-racines (sans accents), les motifs du tableau,
 * des distinctions, des expériences de pensée et des questions de relance.
 */
import type { Motif } from "@/data/tableaux";
import { themesPlus } from "./themes-plus";

export interface Theme {
  id: string;
  label: string;
  /** Racines de mots, en minuscules et sans accents. */
  stems: string[];
  motifs: Motif[];
  /** Notions du lexique liées. */
  concepts: string[];
  /** Une distinction classique qui aide à penser la question. */
  distinctions: string[];
  /** Exemples ou expériences de pensée. */
  examples: string[];
  /** Questions pour relancer l'élève. */
  questions: string[];
  /** Poids d'un thème précis face aux thèmes généraux (1 par défaut). */
  poids?: number;
}

/** Les thèmes généraux. */
const themesGeneraux: Theme[] = [
  {
    id: "bonheur",
    label: "le bonheur",
    stems: ["bonheur", "heureu", "malheur", "joie", "joyeu", "content", "epanou", "satisfa", "eudemon", "bien-etre", "beatitud", "serein", "serenit", "tranquil"],
    motifs: ["soleil", "joie", "lumiere"],
    concepts: ["bonheur", "plaisir", "ataraxie", "vertu", "desir"],
    distinctions: [
      "le plaisir, qui passe, et le bonheur, qui dure",
      "le bonheur comme état que l'on reçoit et le bonheur comme activité que l'on exerce",
      "être heureux et mériter de l'être",
    ],
    examples: [
      "Imagine une machine qui te ferait vivre, en rêve, la vie la plus agréable possible, pour toujours. Accepterais-tu d'y entrer ?",
      "Pense à un jour où tu as été heureux sans l'avoir cherché : qu'avait-il de particulier ?",
    ],
    questions: [
      "Le bonheur dépend-il de toi, ou des circonstances ?",
      "Si tu devais choisir entre une vie heureuse et une vie juste, laquelle prendrais-tu ?",
      "Que mettrais-tu en premier pour être heureux : avoir plus, ou désirer moins ?",
      "Un bonheur fondé sur une illusion vaut-il encore quelque chose ?",
    ],
  },
  {
    id: "liberte",
    label: "la liberté",
    stems: ["liber", "libre", "choix", "chois", "choisi", "determin", "destin", "fatal", "esclav", "contrain", "obei", "autonom", "servitud", "arbitre"],
    motifs: ["vent", "oiseaux", "aube"],
    concepts: ["liberte", "choix", "volonte", "responsabilite", "angoisse"],
    distinctions: [
      "faire ce que l'on veut et vouloir ce que l'on fait",
      "la liberté d'indifférence (choisir sans raison) et la liberté éclairée (choisir en connaissance de cause)",
      "être libre de quelque chose (sans contrainte) et être libre pour quelque chose (capable d'agir)",
    ],
    examples: [
      "Une pierre qui tombe, si elle pouvait penser, croirait-elle qu'elle tombe librement ?",
      "Un prisonnier enchaîné qui garde sa pensée intacte est-il moins libre qu'un homme riche esclave de ses désirs ?",
    ],
    questions: [
      "Peux-tu donner un exemple d'un acte que tu as accompli librement, et dire à quoi tu le reconnais ?",
      "Être libre, est-ce n'obéir à rien, ou obéir à la loi qu'on s'est donnée ?",
      "Si toutes tes décisions avaient des causes, cela suffirait-il à te rendre non libre ?",
      "La liberté est-elle un fait, ou une conquête ?",
    ],
  },
  {
    id: "mort",
    label: "la mort",
    stems: ["mort", "mourir", "meur", "mourr", "deces", "defunt", "immortel", "finitud", "eternit", "au-dela", "deuil", "la tombe", "tombeau", "vieilli"],
    motifs: ["ombres", "nuit", "mort"],
    concepts: ["mort", "ame", "ataraxie", "existence", "impermanence"],
    distinctions: [
      "la mort comme événement (ce qui arrivera) et la mortalité comme condition (ce qui donne sa forme à toute la vie)",
      "la peur de mourir et la peur d'être mort",
      "ma mort, que je ne vivrai jamais, et la mort de ceux que j'aime, que je vis",
    ],
    examples: [
      "Si tu étais immortel, remettrais-tu toujours tout à demain ?",
      "Personne ne s'afflige de ne pas avoir existé avant sa naissance : pourquoi s'affliger de ne plus exister après sa mort ?",
    ],
    questions: [
      "Est-ce la mort qui te fait peur, ou le fait de mourir ?",
      "Une vie infinie aurait-elle encore un sens ?",
      "Penser à la mort aide-t-il à vivre, ou empêche-t-il de vivre ?",
    ],
  },
  {
    id: "dieu",
    label: "Dieu",
    stems: ["dieu", "divin", "religi", "croyan", "croire", "foi", "athe", "priere", "prier", "sacre", "createur", "creation", "spiritu", "transcend", "providen", "theolog", "eglise", "coran", "bible"],
    motifs: ["lumiere", "etoiles", "soleil"],
    concepts: ["foi-raison", "pari", "mal", "ame", "etre"],
    distinctions: [
      "croire (adhérer sans preuve) et savoir (pouvoir démontrer)",
      "le Dieu des philosophes, principe ou cause première, et le Dieu de la foi, que l'on prie",
      "prouver l'existence de Dieu et éprouver sa présence",
    ],
    examples: [
      "Si l'on te prouvait que Dieu n'existe pas, que changerais-tu à ta manière de vivre ?",
      "Si un Dieu bon et tout-puissant existe, pourquoi un enfant souffre-t-il ?",
    ],
    questions: [
      "Que faudrait-il pour que tu tiennes une croyance pour raisonnable ?",
      "La morale a-t-elle besoin de Dieu pour tenir debout ?",
      "La foi et la raison se contredisent-elles, ou se complètent-elles ?",
    ],
  },
  {
    id: "justice",
    label: "la justice",
    stems: ["justic", "juste", "injust", "equit", "egalit", "inegal", "droit", "loi", "lois", "puni", "peine", "merite", "partag", "redistrib"],
    motifs: ["lumiere", "soleil"],
    concepts: ["justice", "contrat-social", "volonte-generale", "pouvoir", "vertu"],
    distinctions: [
      "le légal (ce que la loi prescrit) et le légitime (ce qui est juste)",
      "l'égalité arithmétique (à chacun la même part) et l'égalité proportionnelle (à chacun selon son mérite ou son besoin)",
      "la justice comme vertu d'une personne et la justice comme ordre d'une société",
    ],
    examples: [
      "Si tu possédais un anneau qui te rend invisible, resterais-tu juste ?",
      "Imagine que tu doives choisir les règles d'une société sans savoir quelle place tu y occuperas : lesquelles choisirais-tu ?",
    ],
    questions: [
      "Une loi peut-elle être injuste ? À quoi le reconnais-tu ?",
      "Est-il plus juste de donner à chacun la même chose, ou à chacun ce qui lui revient ?",
      "Vaut-il mieux subir l'injustice que la commettre ?",
    ],
  },
  {
    id: "verite",
    label: "la vérité",
    stems: ["verit", "vrai", "faux", "fausse", "mensong", "menteu", "illusion", "apparenc", "realit", "reel", "certitud", "certain", "doute", "douter", "relatif", "relativ", "objecti", "subjecti", "opinion"],
    motifs: ["lumiere", "aube", "brume"],
    concepts: ["verite", "doute", "caverne", "idees", "perspectivisme"],
    distinctions: [
      "l'opinion (ce qui me paraît) et la vérité (ce qui est, que cela me plaise ou non)",
      "la vérité de fait (qui aurait pu être autrement) et la vérité de raison (qui ne peut pas être autrement)",
      "être sincère (dire ce que l'on croit) et dire vrai (dire ce qui est)",
    ],
    examples: [
      "Des prisonniers n'ont jamais vu que des ombres sur un mur : comment sauraient-ils qu'il existe autre chose ?",
      "Si un malin génie te trompait sur tout, resterait-il au moins une chose dont tu sois certain ?",
    ],
    questions: [
      "Peux-tu citer une seule chose dont tu sois absolument certain ? Pourquoi celle-là ?",
      "« À chacun sa vérité » : cette phrase est-elle vraie pour tout le monde ?",
      "Vaut-il mieux une vérité qui fait mal ou une illusion qui console ?",
    ],
  },
  {
    id: "connaissance",
    label: "la connaissance",
    stems: ["connai", "connais", "savoir", "sais", "science", "scientif", "experien", "raison", "rationn", "percep", "prouv", "preuve", "apprend", "intellig", "comprend", "idee", "pensee", "penser"],
    motifs: ["lumiere", "etoiles", "aube"],
    concepts: ["empirisme", "tabula-rasa", "induction", "phenomene", "doute", "idees"],
    distinctions: [
      "ce qui vient de l'expérience et ce qui vient de la raison seule",
      "connaître les choses telles qu'elles nous apparaissent et telles qu'elles sont en elles-mêmes",
      "savoir que (une information) et savoir comment (un savoir-faire)",
    ],
    examples: [
      "Le soleil s'est levé chaque matin de ta vie : sais-tu qu'il se lèvera demain, ou le crois-tu seulement ?",
      "Un aveugle de naissance qui recouvre la vue reconnaîtrait-il au premier regard le cube qu'il connaissait par le toucher ?",
    ],
    questions: [
      "D'où vient ce que tu sais : de tes sens, de ta raison, ou des autres ?",
      "Qu'est-ce qui distingue un savoir d'une croyance bien installée ?",
      "Peut-on connaître quelque chose sans l'avoir vécu ?",
    ],
  },
  {
    id: "morale",
    label: "la morale",
    stems: ["moral", "bien", "mal", "devoir", "mentir", "mensong", "droit de", "dois-je", "ai-je le droit", "ethiq", "vertu", "vice", "conscienc", "culpab", "faute", "obligat", "valeur", "honn", "egois", "altrui", "mechan", "gentil", "bonte"],
    motifs: ["lumiere", "ombres"],
    concepts: ["imperatif-categorique", "bonne-volonte", "utilitarisme", "vertu", "mal", "juste-milieu"],
    distinctions: [
      "juger un acte par ses intentions et le juger par ses conséquences",
      "la morale (ce qui vaut pour tous) et l'éthique (l'art de bien vivre sa propre vie)",
      "agir conformément au devoir et agir par devoir",
    ],
    examples: [
      "Un assassin frappe à ta porte et te demande où se cache ton ami : as-tu le droit de mentir ?",
      "Un train fou va écraser cinq personnes ; en actionnant un levier, tu le détournes vers une seule. Le fais-tu ?",
    ],
    questions: [
      "Si personne ne pouvait jamais savoir ce que tu as fait, agirais-tu autrement ?",
      "Une bonne intention suffit-elle à rendre une action bonne ?",
      "Le bien est-il le même pour tous, ou varie-t-il selon les cultures ?",
    ],
  },
  {
    id: "politique",
    label: "le pouvoir et la cité",
    stems: ["politi", "pouvoir", "etat", "obeir aux lois", "les lois", "gouvern", "democrat", "tyran", "dictat", "souverain", "peuple", "citoyen", "cite", "societ", "revolut", "anarch", "republi", "vote", "nation", "autorit", "obeissan", "domina"],
    motifs: ["feu", "tempete", "soleil"],
    concepts: ["pouvoir", "contrat-social", "etat-de-nature", "volonte-generale", "virtu", "asabiyya"],
    distinctions: [
      "le pouvoir (la force de contraindre) et l'autorité (le droit d'être obéi)",
      "l'état de nature, avant toute loi, et l'état civil",
      "la démocratie comme règle de la majorité et la démocratie comme protection des minorités",
    ],
    examples: [
      "Imagine un monde sans aucun État ni police : à quoi ressemblerait ta journée ?",
      "Un prince doit-il tenir sa parole si la rompre sauve la cité ?",
    ],
    questions: [
      "Pourquoi obéis-tu aux lois : par peur, par habitude, ou parce que tu les approuves ?",
      "Un peuple peut-il se tromper ? Qui aurait alors le droit de le corriger ?",
      "La fin politique justifie-t-elle les moyens ?",
    ],
  },
  {
    id: "amour",
    label: "l'amour",
    stems: ["amour", "aimer", "aime", "amoureu", "passion", "couple", "eros", "desire", "tendress", "seduct", "mariage", "jalou"],
    motifs: ["joie", "lune", "aube"],
    concepts: ["desir", "autrui", "reconnaissance", "attention"],
    distinctions: [
      "aimer quelqu'un pour ses qualités et l'aimer pour lui-même",
      "l'amour qui manque (eros) et l'amour qui donne (agapè)",
      "la passion qui nous arrive et l'amour que l'on choisit de continuer",
    ],
    examples: [
      "Si la personne que tu aimes perdait toutes les qualités qui t'ont séduit, l'aimerais-tu encore ?",
      "Peut-on promettre d'aimer, alors qu'un sentiment ne se commande pas ?",
    ],
    questions: [
      "Aime-t-on une personne, ou l'idée qu'on s'en fait ?",
      "L'amour est-il un sentiment ou une décision ?",
      "Aimer, est-ce vouloir le bien de l'autre ou vouloir l'autre ?",
    ],
  },
  {
    id: "amitie",
    label: "l'amitié",
    stems: ["amie", "amies", "pote", "potes", "copine", "copines", "d'ami", "ami", "amis", "amitie", "copain", "camarad", "fidel", "confian"],
    motifs: ["joie", "soleil"],
    concepts: ["autrui", "vertu", "reconnaissance"],
    distinctions: [
      "l'amitié utile, l'amitié plaisante et l'amitié vertueuse",
      "avoir beaucoup de relations et avoir un ami",
    ],
    examples: ["Si ton ami commettait une faute grave, le défendrais-tu, ou dirais-tu la vérité ?"],
    questions: [
      "Qu'attends-tu d'un ami que tu n'attends de personne d'autre ?",
      "Peut-on être ami avec quelqu'un qui ne pense pas comme nous ?",
      "Une amitié qui ne sert à rien est-elle la plus précieuse ?",
    ],
  },
  {
    id: "temps",
    label: "le temps",
    stems: ["temps", "passe", "present", "avenir", "futur", "instant", "duree", "eternel", "memoir", "souvenir", "oubli", "attente", "vitesse", "changement", "impermanen"],
    motifs: ["aube", "brume", "etoiles"],
    concepts: ["temps", "duree", "devenir", "impermanence", "eternel-retour"],
    distinctions: [
      "le temps des horloges, mesurable, et la durée vécue, qui s'étire ou se contracte",
      "le passé qui n'est plus, l'avenir qui n'est pas encore, et le présent qui ne fait que passer",
    ],
    examples: [
      "Une heure d'attente et une heure de joie durent-elles vraiment le même temps ?",
      "Si tu devais revivre ta vie exactement à l'identique, une infinité de fois, t'en réjouirais-tu ?",
    ],
    questions: [
      "Qu'est-ce que le temps ? Essaie de le dire sans utiliser de mot qui le suppose déjà.",
      "Vis-tu plutôt dans le passé, le présent ou l'avenir ?",
      "Ce qui change peut-il rester le même ?",
    ],
  },
  {
    id: "soi",
    label: "le moi et la conscience",
    stems: ["moi", "soi", "soi-meme", "devenir soi", "conscien", "identit", "personn", "esprit", "ame", "inconscien", "sujet", "individu", "ego", "corps", "cerveau", "introspec", "connais-toi", "qui suis", "qui sommes"],
    motifs: ["lumiere", "ombres", "lune"],
    concepts: ["soi", "cogito", "ame", "conatus", "existence"],
    distinctions: [
      "le corps que j'ai et le corps que je suis",
      "la conscience (savoir que je pense) et la connaissance de soi (savoir qui je suis)",
      "l'identité qui reste la même et l'ipséité qui se maintient en tenant parole",
    ],
    examples: [
      "Si l'on remplaçait une à une toutes les planches d'un navire, serait-ce encore le même navire ? Et toi, après sept ans de cellules renouvelées ?",
      "Un homme flottant dans le vide, sans rien sentir de son corps, saurait-il encore qu'il existe ?",
    ],
    questions: [
      "Qu'est-ce qui fait que tu es toi, et pas un autre ?",
      "Te connais-tu mieux que les autres ne te connaissent ?",
      "Es-tu le même qu'il y a dix ans ? Qu'est-ce qui est resté ?",
    ],
  },
  {
    id: "autrui",
    label: "autrui",
    stems: ["les gens", "me compare", "autrui", "autre", "autres", "regard", "prochain", "relation", "solitud", "seul", "empath", "compassion", "pitie", "respect", "visage", "etrang"],
    motifs: ["joie", "lumiere"],
    concepts: ["autrui", "reconnaissance", "responsabilite", "attention", "ren"],
    distinctions: [
      "autrui comme un autre moi (semblable) et autrui comme l'absolument autre (irréductible)",
      "être seul (une situation) et se sentir seul (une souffrance)",
    ],
    examples: [
      "Tu regardes par le trou d'une serrure, et soudain tu entends des pas derrière toi : que se passe-t-il en toi ?",
      "Pourrais-tu devenir toi-même en grandissant totalement seul sur une île ?",
    ],
    questions: [
      "Avons-nous besoin des autres pour savoir qui nous sommes ?",
      "Que dois-tu à un inconnu ?",
      "Le regard des autres t'enferme-t-il ou te révèle-t-il ?",
    ],
  },
  {
    id: "travail",
    label: "le travail",
    stems: ["boss", "patron", "chef", "collegue", "taf", "job", "bosser", "travail", "metier", "emploi", "boulot", "salair", "argent", "riche", "pauvr", "capital", "economi", "product", "loisir", "oisiv", "paresse", "carriere", "entrepris"],
    motifs: ["soleil", "feu"],
    concepts: ["travail", "alienation", "technique", "action"],
    distinctions: [
      "le travail qui assure la survie, l'œuvre qui laisse une trace, et l'action qui se fait avec les autres",
      "gagner sa vie et réussir sa vie",
    ],
    examples: [
      "Si tu n'avais plus jamais besoin de gagner d'argent, que ferais-tu de tes journées ?",
      "Un ouvrier qui répète le même geste toute la journée se reconnaît-il dans ce qu'il produit ?",
    ],
    questions: [
      "Le travail te rend-il plus libre ou moins libre ?",
      "L'argent peut-il être une fin, ou n'est-il jamais qu'un moyen ?",
      "Qu'est-ce qui distingue un travail d'une passion ?",
    ],
  },
  {
    id: "art",
    label: "l'art et la beauté",
    stems: ["art", "artist", "beau", "beaute", "laid", "esthet", "musiq", "peintur", "poesi", "poete", "oeuvre", "litteratur", "roman", "cinema", "gout", "sublime", "creat"],
    motifs: ["lumiere", "aube", "lune"],
    concepts: ["idees", "volonte", "phenomene"],
    distinctions: [
      "l'agréable, qui plaît à mes sens, et le beau, qui prétend plaire à tous",
      "imiter la nature et créer une forme nouvelle",
    ],
    examples: [
      "Une tempête vue depuis un abri sûr peut être magnifique : pourquoi ce qui menace peut-il nous émouvoir ?",
      "Si une machine peignait un tableau bouleversant, serait-ce de l'art ?",
    ],
    questions: [
      "Les goûts et les couleurs se discutent-ils ?",
      "À quoi sert l'art, s'il ne sert à rien ?",
      "La beauté est-elle dans l'objet, ou dans le regard ?",
    ],
  },
  {
    id: "nature",
    label: "la nature",
    stems: ["nature", "naturel", "vivant", "vie", "ecolog", "planete", "environn", "monde", "univers", "cosmos", "foret", "arbre", "climat"],
    motifs: ["soleil", "vent", "mer"],
    concepts: ["nature", "tao", "wu-wei", "conatus", "causes"],
    distinctions: [
      "ce qui est naturel (inné) et ce qui est culturel (acquis)",
      "la nature comme ressource à maîtriser et la nature comme ordre dont nous faisons partie",
    ],
    examples: [
      "Un enfant élevé loin de tout humain parlerait-il, penserait-il, serait-il encore « humain » ?",
      "Si un animal souffre, cela te crée-t-il un devoir envers lui ?",
    ],
    questions: [
      "Ce qui est naturel est-il forcément bon ?",
      "L'homme fait-il partie de la nature, ou s'en est-il séparé ?",
      "Y a-t-il une nature humaine, la même partout ?",
    ],
  },
  {
    id: "langage",
    label: "le langage",
    stems: ["langag", "langue", "mot", "mots", "parole", "parler", "dire", "discour", "sens", "signif", "communiq", "silence", "nommer", "definit"],
    motifs: ["vent", "lumiere"],
    concepts: ["langage", "jeux-de-langage", "logos", "sophisme"],
    distinctions: [
      "le mot et la chose qu'il désigne",
      "dire quelque chose (informer) et faire quelque chose en le disant (promettre, juger)",
    ],
    examples: [
      "Essaie de penser à quelque chose sans aucun mot : qu'est-ce qui reste ?",
      "Quand tu dis « je te promets », décris-tu quelque chose, ou fais-tu quelque chose ?",
    ],
    questions: [
      "Pense-t-on avec des mots, ou les mots viennent-ils après la pensée ?",
      "Un mot a-t-il un sens en lui-même, ou seulement dans l'usage qu'on en fait ?",
      "Ce qu'on ne peut pas dire, peut-on encore le penser ?",
    ],
  },
  {
    id: "desir",
    label: "le désir",
    stems: ["desir", "envie", "volont", "vouloir", "veux", "besoin", "manque", "plaisir", "tentat", "addict", "ambition", "passion", "pulsion", "frustra", "satisfai"],
    motifs: ["feu", "lune"],
    concepts: ["desir", "plaisir", "conatus", "volonte", "ataraxie"],
    distinctions: [
      "les désirs naturels et nécessaires, les désirs naturels mais non nécessaires, et les désirs vains",
      "le besoin, qui se comble, et le désir, qui renaît",
    ],
    examples: [
      "Pense à la dernière chose que tu as vraiment désirée : une fois obtenue, le désir s'est-il éteint ou déplacé ?",
      "Désirons-nous une chose parce qu'elle est bonne, ou la jugeons-nous bonne parce que nous la désirons ?",
    ],
    questions: [
      "Faut-il maîtriser ses désirs, ou apprendre à les connaître ?",
      "Le désir est-il un manque ou une puissance ?",
      "Un être qui ne désirerait plus rien serait-il heureux ?",
    ],
  },
  {
    id: "souffrance",
    label: "la souffrance",
    stems: ["marre", "ras le bol", "galere", "saoule", "soule", "a bout", "souffr", "douleur", "triste", "tristess", "peine", "malheur", "angoiss", "anxi", "peur", "crainte", "stress", "deprim", "chagrin", "epreuve", "colere", "solitude"],
    motifs: ["pluie", "brume", "ombres"],
    concepts: ["stoicisme", "ataraxie", "angoisse", "impermanence", "mal"],
    distinctions: [
      "ce qui dépend de nous et ce qui n'en dépend pas",
      "la douleur (un fait du corps) et la souffrance (ce que nous en faisons)",
    ],
    examples: [
      "Ce qui te trouble, est-ce la chose elle-même, ou le jugement que tu portes sur elle ?",
      "Si tu pouvais effacer toutes tes souffrances passées, effacerais-tu aussi ce qu'elles t'ont appris ?",
    ],
    questions: [
      "Dans ce qui te pèse, qu'est-ce qui dépend de toi, et qu'est-ce qui n'en dépend pas ?",
      "La souffrance peut-elle avoir un sens ?",
      "Faut-il chercher à ne plus souffrir, ou à souffrir autrement ?",
    ],
  },
  {
    id: "sens",
    label: "le sens de la vie",
    stems: ["ma vie", "on vit", "vivons", "sens de la vie", "la vie a", "sens a", "absurd", "existenc", "existentiel", "vivre", "vie", "but", "neant", "nihil", "vide", "inutil", "destin", "vocation"],
    motifs: ["etoiles", "mer", "aube"],
    concepts: ["absurde", "existence", "nihilisme", "revolte", "choix"],
    distinctions: [
      "trouver un sens (qui existerait déjà) et donner un sens (qui n'existe que par nous)",
      "le sens comme direction et le sens comme signification",
    ],
    examples: [
      "Sisyphe pousse son rocher pour l'éternité : peut-on l'imaginer heureux ?",
      "Si tu apprenais que rien de ce que tu fais ne laissera de trace dans mille ans, que changerais-tu ?",
    ],
    questions: [
      "Une vie doit-elle avoir un but pour avoir un sens ?",
      "Si la vie n'a pas de sens donné d'avance, est-ce une mauvaise ou une bonne nouvelle ?",
      "Qu'est-ce qui, aujourd'hui, donne du poids à tes journées ?",
    ],
  },
  {
    id: "technique",
    label: "la technique et la science",
    stems: ["techni", "technolog", "machine", "robot", "intelligence artific", "ia", "ordinat", "internet", "reseau", "ecran", "telephon", "smartphone", "numeriq", "progres", "innov", "algorith", "virtuel"],
    motifs: ["lumiere", "etoiles", "brume"],
    concepts: ["technique", "lumieres", "episteme", "histoire"],
    distinctions: [
      "l'outil, qui prolonge la main, et la machine, qui la remplace",
      "le progrès technique et le progrès moral",
    ],
    examples: [
      "Si une machine pouvait répondre à toutes tes questions, aurais-tu encore besoin de penser ?",
      "Une technique est-elle neutre, comme un couteau qui peut soigner ou tuer ?",
    ],
    questions: [
      "La technique nous rend-elle plus libres ou plus dépendants ?",
      "Tout ce qui est techniquement possible est-il souhaitable ?",
      "Le progrès des sciences rend-il les hommes meilleurs ?",
    ],
  },
  {
    id: "education",
    label: "l'éducation",
    stems: ["lycee", "college", "le bac", "examen", "prof", "profs", "medecine", "orientation", "parcoursup", "sert l'ecole", "educat", "eleve", "ecole", "enseign", "maitre", "professeur", "apprent", "etudi", "enfant", "enfance", "culture", "lire", "lecture", "livre"],
    motifs: ["aube", "lumiere"],
    concepts: ["maieutique", "lumieres", "tabula-rasa", "vertu"],
    distinctions: [
      "instruire (transmettre des savoirs) et éduquer (former une personne)",
      "une tête bien pleine et une tête bien faite",
    ],
    examples: [
      "Un enfant à qui l'on n'aurait jamais rien interdit serait-il plus libre ?",
      "Peut-on apprendre à quelqu'un ce qu'il ne cherche pas ?",
    ],
    questions: [
      "Qui t'a le plus appris, et comment ?",
      "Le but de l'éducation est-il de rendre heureux, utile ou libre ?",
      "La vertu peut-elle s'enseigner ?",
    ],
  },
  {
    id: "violence",
    label: "la violence et la guerre",
    stems: ["violen", "guerre", "paix", "conflit", "tuer", "meurtr", "armee", "arme", "combat", "haine", "vengean", "pardon", "terror", "coloni", "oppress", "racis", "domin"],
    motifs: ["feu", "tempete", "ombres"],
    concepts: ["banalite-du-mal", "pouvoir", "mal", "non-nuisance", "etat-de-nature"],
    distinctions: [
      "la force (une puissance) et la violence (une force qui viole un droit)",
      "la paix comme absence de guerre et la paix comme ordre juste",
    ],
    examples: [
      "Un fonctionnaire qui signe des ordres sans se demander ce qu'ils produisent est-il coupable ?",
      "Si l'on te frappe, rendre le coup est-il justice ou vengeance ?",
    ],
    questions: [
      "La violence peut-elle être légitime ? À quelles conditions ?",
      "Pardonner, est-ce oublier ?",
      "D'où vient le mal que font les gens ordinaires ?",
    ],
  },
  {
    id: "femmes",
    label: "l'égalité entre les femmes et les hommes",
    stems: ["un homme", "etre un homme", "femme", "feminis", "genre", "sexe", "sexis", "homme et femme", "patriarc", "egalite des sexes", "mere", "fille"],
    motifs: ["aube", "lumiere"],
    concepts: ["egalite-des-sexes", "autrui", "existence"],
    distinctions: ["le sexe, donnée du corps, et le rôle social qu'on y attache", "l'égalité en droits et l'identité de situation"],
    examples: ["Si tu étais né d'un autre sexe, en quoi ta vie aurait-elle été différente dès l'enfance ?"],
    questions: [
      "Ce que l'on appelle « nature féminine » est-il naturel, ou appris ?",
      "Une égalité inscrite dans la loi suffit-elle à l'égalité réelle ?",
    ],
  },
  {
    id: "histoire",
    label: "l'histoire",
    stems: ["histoir", "historiq", "passe des", "progres", "civilisat", "epoque", "siecle", "decadenc", "revolution", "memoire collect", "tradition", "heritage", "avenir de l'humanite"],
    motifs: ["ombres", "aube", "tempete"],
    concepts: ["histoire", "dialectique", "asabiyya", "lumieres"],
    distinctions: [
      "l'histoire vécue par les hommes et l'histoire racontée par les historiens",
      "le progrès des techniques et le progrès des mœurs",
      "un sens de l'histoire comme direction et comme signification",
    ],
    examples: [
      "Si tu étais né mille ans plus tôt, penserais-tu ce que tu penses ? Qu'est-ce qui, en toi, vient de ton époque ?",
      "Les vainqueurs écrivent l'histoire : peut-on alors connaître le passé tel qu'il fut ?",
    ],
    questions: [
      "L'histoire a-t-elle un sens, ou n'est-elle qu'une suite d'accidents ?",
      "Les hommes font-ils l'histoire, ou l'histoire fait-elle les hommes ?",
      "Peut-on tirer des leçons de l'histoire ?",
    ],
  },
  {
    id: "corps",
    label: "le corps",
    stems: ["corps", "corporel", "sante", "malad", "physique", "chair", "sensation", "sexualit", "beaute physique", "sport", "nourritur", "manger", "vieillir", "handicap"],
    motifs: ["soleil", "lumiere"],
    concepts: ["ame", "phenomene", "conatus"],
    distinctions: [
      "le corps que j'ai, comme un objet, et le corps que je suis, comme un sujet",
      "le corps-machine, que la science explique, et le corps vécu, par lequel j'ai un monde",
    ],
    examples: [
      "Quand ta main droite touche ta main gauche, laquelle touche, laquelle est touchée ?",
      "Si l'on pouvait transférer ta mémoire dans un autre corps, serait-ce encore toi ?",
    ],
    questions: [
      "Ton corps est-il un instrument, ou est-il toi ?",
      "Le corps est-il un obstacle pour la pensée, ou sa condition ?",
      "Que sait ton corps que ta pensée ignore ?",
    ],
  },
  {
    id: "sagesse",
    label: "la sagesse et la philosophie",
    stems: ["sagesse", "sage", "philosoph", "philosophe", "penser", "reflechir", "reflexion", "mediter", "meditat", "contempl", "ignoranc", "curiosit", "etonn"],
    motifs: ["lumiere", "aube", "etoiles"],
    concepts: ["maieutique", "ironie", "doute", "logos", "vertu"],
    distinctions: [
      "le savoir, que l'on accumule, et la sagesse, qui sait ce qu'il faut en faire",
      "la philosophie comme théorie et la philosophie comme manière de vivre",
    ],
    examples: [
      "Imagine quelqu'un qui saurait tout ce qu'il y a dans les livres et ne serait pas plus heureux ni plus juste : serait-il sage ?",
      "Un enfant qui demande sans fin « pourquoi ? » fait-il de la philosophie ?",
    ],
    questions: [
      "Qu'est-ce qui distingue un sage d'un savant ?",
      "La philosophie doit-elle changer ta vie, ou seulement tes idées ?",
      "Faut-il s'étonner pour commencer à penser ?",
    ],
  },
  {
    id: "mal",
    label: "le mal",
    stems: ["le mal", "du mal", "mechancet", "mechant", "cruaut", "cruel", "crime", "criminel", "pervers", "diabl", "demon", "peche", "faute", "monstr", "barbar", "genocid", "theodic"],
    motifs: ["ombres", "nuit", "tempete"],
    concepts: ["mal", "banalite-du-mal", "volonte"],
    distinctions: [
      "le mal que l'on subit (la souffrance, le malheur) et le mal que l'on commet (la faute)",
      "le mal radical, voulu pour lui-même, et le mal banal, commis sans penser",
    ],
    examples: [
      "Un homme ordinaire signe des papiers qui envoient des milliers de gens à la mort, sans haine, par zèle : est-il méchant ?",
      "Si un Dieu bon a créé le monde, d'où vient le mal ?",
    ],
    questions: [
      "Peut-on faire le mal en le sachant et en le voulant ?",
      "Le mal vient-il d'une volonté mauvaise ou d'une pensée absente ?",
      "Comprendre le mal, est-ce déjà l'excuser ?",
    ],
  },
  {
    id: "emotions",
    label: "les émotions et les passions",
    stems: ["emotion", "passion", "colere", "jalous", "envie de", "haine", "honte", "orgueil", "fierte", "sentiment", "sensib", "affect", "pleurer", "rire", "enthousias", "nostalg"],
    motifs: ["feu", "pluie", "lune"],
    concepts: ["desir", "conatus", "stoicisme", "volonte"],
    distinctions: [
      "l'émotion, qui nous arrive, et le jugement qui la nourrit",
      "réprimer une passion et la comprendre",
    ],
    examples: [
      "Pense à ta dernière colère : quel jugement la portait (« il n'aurait pas dû… ») ?",
      "Une émotion peut-elle être juste ou fausse, comme une pensée ?",
    ],
    questions: [
      "Faut-il se méfier de ses émotions, ou leur faire confiance ?",
      "Une vie sans passion serait-elle plus sage, ou plus pauvre ?",
      "Sommes-nous responsables de ce que nous ressentons ?",
    ],
  },
  {
    id: "esperance",
    label: "l'espérance",
    stems: ["espoir", "esper", "desespoir", "desesper", "optimis", "pessimis", "attendre", "futur meilleur", "confian", "courage", "resign", "utopi"],
    motifs: ["aube", "etoiles", "lumiere"],
    concepts: ["absurde", "pari", "revolte"],
    distinctions: [
      "espérer (attendre ce qui ne dépend pas de nous) et vouloir (agir pour ce qui en dépend)",
      "l'optimisme, qui croit que tout ira bien, et l'espérance, qui tient malgré le pire",
    ],
    examples: [
      "Un prisonnier condamné peut-il encore espérer ? Que lui reste-t-il à espérer ?",
      "Si tu savais que ton combat est perdu d'avance, le mènerais-tu quand même ?",
    ],
    questions: [
      "L'espoir est-il une force, ou une manière de fuir le présent ?",
      "Peut-on vivre sans espérer ?",
      "Qu'est-ce que tu espères, toi, et qu'est-ce que tu fais pour cela ?",
    ],
  },
  {
    id: "culture",
    label: "la culture et les cultures",
    stems: ["culture", "culturel", "tradition", "coutume", "civilis", "barbare", "identite cultur", "religion des", "relativisme", "universel", "etranger", "racine", "langue matern", "metiss", "occident", "orient", "afrique"],
    motifs: ["soleil", "vent"],
    concepts: ["tolerance", "nature", "langage"],
    distinctions: [
      "la culture comme ce qui s'ajoute à la nature et les cultures comme manières différentes d'être humain",
      "l'universel, qui vaut pour tous, et le particulier, qui fait la richesse de chacun",
    ],
    examples: [
      "Chacun appelle barbarie ce qui n'est pas de son usage : qu'est-ce qui, dans tes habitudes, paraîtrait étrange ailleurs ?",
      "Si toutes les cultures se valent, l'excision se vaut-elle aussi ?",
    ],
    questions: [
      "Y a-t-il des valeurs universelles, au-delà des cultures ?",
      "Ta culture t'enferme-t-elle, ou te donne-t-elle des racines ?",
      "Peut-on juger une autre culture ?",
    ],
  },
  {
    id: "egalite",
    label: "l'égalité et la domination",
    stems: ["egalit", "egaux", "inegal", "inegaux", "racis", "discrimin", "esclavag", "domina", "oppress", "colonis", "privileg", "classe sociale", "pauvret", "exclu", "minorit", "dignit", "droits de l'homme"],
    motifs: ["feu", "aube"],
    concepts: ["egalite-des-sexes", "reconnaissance", "alienation", "justice"],
    distinctions: [
      "l'égalité en droit (devant la loi) et l'égalité de fait (dans les conditions de vie)",
      "l'égalité, qui est un principe, et l'identité, qui serait une uniformité",
    ],
    examples: [
      "Deux enfants naissent le même jour, l'un dans un palais, l'autre dans un bidonville : ont-ils les mêmes chances ?",
      "Celui qui domine sait-il qu'il domine ? Et celui qui est dominé ?",
    ],
    questions: [
      "Sommes-nous égaux par nature, ou faut-il construire l'égalité ?",
      "Qu'est-ce qui rend une inégalité injuste ?",
      "Peut-on être libre si l'on n'est pas reconnu comme égal ?",
    ],
  },
  {
    id: "argent",
    label: "l'argent et la richesse",
    stems: ["argent", "riche", "richess", "pauvr", "fortune", "salair", "luxe", "consomm", "acheter", "achat", "posseder", "possession", "propriet", "marchand", "commerce", "dette"],
    motifs: ["soleil", "feu"],
    concepts: ["travail", "alienation", "desir", "autarcie"],
    distinctions: [
      "la richesse naturelle (ce dont on a besoin) et la richesse sans limite (l'argent pour l'argent)",
      "posséder une chose et être possédé par elle",
    ],
    examples: [
      "Diogène jeta son écuelle en voyant un enfant boire dans le creux de sa main : de quoi pourrais-tu te passer ?",
      "Si tu gagnais demain une fortune, qu'est-ce qui changerait vraiment dans ta vie ?",
    ],
    questions: [
      "L'argent peut-il faire le bonheur ?",
      "Y a-t-il des choses qui ne devraient jamais s'acheter ?",
      "Est-on riche de ce qu'on a, ou de ce dont on peut se passer ?",
    ],
  },
  {
    id: "etre",
    label: "l'être et le néant",
    stems: ["l'etre", "neant", "le rien", "quelque chose plutot", "existence du monde", "univers", "infini", "origine du monde", "metaphysiq", "realite ultim", "substance", "absolu", "illusion du monde", "vide", "eternit"],
    motifs: ["etoiles", "nuit", "lumiere"],
    concepts: ["etre", "neant-absolu", "raison-suffisante", "idees", "phenomene"],
    distinctions: [
      "ce qui existe (les étants) et le fait même d'exister (l'être)",
      "le réel tel qu'il nous apparaît et le réel tel qu'il est",
    ],
    examples: [
      "Pourquoi y a-t-il quelque chose plutôt que rien ? Essaie de penser le rien absolu.",
      "Et si le monde n'était qu'un rêve cohérent : à quoi le verrais-tu ?",
    ],
    questions: [
      "Pourquoi y a-t-il quelque chose plutôt que rien ?",
      "Ce que tu vois est-il la réalité, ou une apparence ?",
      "Le néant peut-il seulement se penser ?",
    ],
  },
  {
    id: "raisonnement",
    label: "l'argumentation et le débat",
    stems: ["argument", "raisonn", "logiq", "debat", "debattre", "convaincre", "persuad", "rhetoriq", "sophis", "manipul", "opinion", "avoir raison", "tort", "contredi", "dialogue", "discussion", "esprit critique", "fake news", "complot"],
    motifs: ["vent", "lumiere"],
    concepts: ["sophisme", "dialectique", "logos", "maieutique", "doute"],
    distinctions: [
      "convaincre (par des raisons que l'autre peut examiner) et persuader (en agissant sur ses émotions)",
      "avoir raison et avoir le dernier mot",
    ],
    examples: [
      "Pense à la dernière fois que tu as changé d'avis : qu'est-ce qui t'a fait bouger, un argument ou une personne ?",
      "Un orateur habile peut-il faire passer le faux pour le vrai devant une foule ?",
    ],
    questions: [
      "Dans une discussion, cherches-tu à avoir raison, ou à trouver le vrai ?",
      "Qu'est-ce qu'un bon argument ?",
      "Peut-on discuter avec quelqu'un qui ne veut pas changer d'avis ?",
    ],
  },
  {
    id: "animal",
    label: "l'animal",
    stems: ["animal", "animaux", "bete", "betes", "chien", "chat", "oiseau", "vegan", "vegetar", "viande", "chasse", "elevage", "espece", "souffrance animale"],
    motifs: ["oiseaux", "soleil"],
    concepts: ["nature", "ame", "non-nuisance", "utilitarisme"],
    distinctions: [
      "l'animal-machine, qui réagit, et l'animal sensible, qui souffre",
      "ce que nous devons aux animaux et ce que nous leur faisons",
    ],
    examples: [
      "Ton chien rêve, a peur, se réjouit de te voir : que lui manque-t-il pour penser ?",
      "Si une espèce plus intelligente que nous nous traitait comme nous traitons les animaux d'élevage, qu'en dirions-nous ?",
    ],
    questions: [
      "La question est-elle de savoir si les animaux pensent, ou s'ils peuvent souffrir ?",
      "Qu'est-ce qui sépare l'homme de l'animal, s'il y a quelque chose ?",
      "Avons-nous des devoirs envers les animaux ?",
    ],
  },
];

/** Tous les thèmes : les précis d'abord, pour que les égalités leur reviennent. */
export const themes: Theme[] = [...themesPlus, ...themesGeneraux];

export const themeById = Object.fromEntries(themes.map((t) => [t.id, t])) as Record<string, Theme>;
