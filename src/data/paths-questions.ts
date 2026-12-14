import type { Path } from "@/lib/types";

/**
 * Parcours thématiques : les grandes questions de la philosophie,
 * traversées en convoquant des penseurs de plusieurs siècles.
 */
export const questionPaths: Path[] = [
  {
    slug: "agir-moralement",
    kind: "question",
    title: "Bien agir",
    subtitle: "Devoir, bonheur, jugement",
    description:
      "Que dois-je faire ? Faut-il obéir à une règle, viser les meilleures conséquences, ou simplement penser avant d'agir ? Trois réponses qui structurent encore nos débats moraux.",
    hue: 152,
    icon: "Scale",
    lessons: [
      {
        slug: "le-devoir",
        title: "Kant : agir par devoir",
        minutes: 9,
        philosophers: ["kant"],
        concepts: ["imperatif-categorique", "bonne-volonte", "liberte"],
        intro:
          "Un commerçant qui rend la monnaie exacte à un enfant agit-il moralement ? Peut-être pas, répond Kant, s'il le fait seulement pour garder sa clientèle. La morale ne se juge pas aux résultats, mais à l'intention.",
        sections: [
          {
            title: "La bonne volonté",
            body: "Les Fondements de la métaphysique des mœurs (1785) s'ouvrent sur une thèse radicale : rien au monde n'est bon sans restriction, sinon une bonne volonté. L'intelligence, le courage ou la richesse peuvent servir le pire. Une action a une valeur morale quand elle est faite par devoir, et non seulement conformément au devoir : le commerçant honnête par intérêt fait ce qu'il faut, mais pas pour la bonne raison.",
          },
          {
            title: "L'impératif catégorique",
            body: "Comment savoir ce qu'est le devoir ? Kant propose un test : « Agis uniquement d'après la maxime grâce à laquelle tu peux vouloir en même temps qu'elle devienne une loi universelle. » Si je fais une fausse promesse pour me tirer d'affaire, et que tout le monde en faisait autant, plus personne ne croirait aux promesses : ma maxime se détruit elle-même. Une autre formule exige de traiter l'humanité, en moi comme en autrui, toujours en même temps comme une fin et jamais simplement comme un moyen.",
          },
          {
            title: "Autonomie et dignité",
            body: "L'impératif est catégorique : il ne dépend d'aucun désir (« si tu veux être aimé, sois honnête » n'est qu'un impératif hypothétique). En obéissant à la loi que ma raison se donne, je suis autonome, donc libre. C'est pourquoi les personnes ont une dignité et non un prix. La rigueur de Kant choque parfois : face à Benjamin Constant, il refuse même le mensonge pour sauver un ami poursuivi par un assassin.",
          },
        ],
        keyIdeas: [
          "La valeur morale d'un acte tient à l'intention : agir par devoir, non par intérêt.",
          "Le test de l'universalisation : ma règle d'action pourrait-elle valoir pour tous ?",
          "La personne est une fin en soi : elle a une dignité, pas un prix.",
        ],
        meditation:
          "Pense à une bonne action que tu as faite récemment. L'aurais-tu faite si personne ne pouvait jamais le savoir ?",
        quiz: [
          {
            q: "Selon Kant, qu'est-ce qui est bon sans restriction ?",
            options: ["Le bonheur", "L'intelligence", "La bonne volonté", "Le plaisir partagé"],
            answer: 2,
            explanation: "Talents et biens peuvent être mal utilisés ; seule la bonne volonté est bonne en elle-même.",
          },
          {
            q: "Pourquoi la fausse promesse est-elle condamnée par l'impératif catégorique ?",
            options: [
              "Parce qu'elle nuit à la réputation",
              "Parce qu'universalisée, elle rendrait toute promesse impossible",
              "Parce que la loi civile l'interdit",
              "Parce qu'elle rend malheureux",
            ],
            answer: 1,
            explanation: "Une maxime qui se contredit dès qu'on l'universalise ne peut pas être morale.",
          },
          {
            q: "« Si tu veux réussir, travaille » est, pour Kant, un impératif…",
            options: ["catégorique", "hypothétique", "esthétique", "moral"],
            answer: 1,
            explanation: "Il dépend d'une fin désirée (réussir) : il est conditionnel, donc hypothétique.",
          },
        ],
      },
      {
        slug: "le-plus-grand-bonheur",
        title: "Mill : le plus grand bonheur",
        minutes: 8,
        philosophers: ["mill"],
        concepts: ["utilitarisme", "bonheur", "plaisir"],
        intro:
          "Et si la morale consistait simplement à rendre le monde un peu plus heureux ? L'utilitarisme, porté par Jeremy Bentham puis John Stuart Mill, juge les actes à leurs conséquences pour tous les êtres concernés.",
        sections: [
          {
            title: "Le principe d'utilité",
            body: "Pour l'utilitarisme, une action est bonne dans la mesure où elle tend à produire le bonheur, et mauvaise si elle produit le contraire. Le bonheur de chacun compte, et compte autant : « chacun pour un, personne pour plus d'un », disait Bentham. C'est une morale réformatrice : elle a inspiré des combats contre la cruauté envers les animaux, pour l'éducation ou la réforme des prisons.",
          },
          {
            title: "Des plaisirs plus élevés",
            body: "On reprochait à Bentham de mettre tous les plaisirs sur le même plan. Mill répond dans L'Utilitarisme (1861) qu'il existe des plaisirs de qualité supérieure, ceux de l'intelligence, de la sensibilité, de l'imagination : « Il vaut mieux être un être humain insatisfait qu'un porc satisfait ; il vaut mieux être Socrate insatisfait qu'un imbécile satisfait. » Seul celui qui a connu les deux peut en juger.",
          },
          {
            title: "Les objections",
            body: "Si seul compte le total de bonheur, peut-on sacrifier un innocent pour le bien du plus grand nombre ? Les critiques de l'utilitarisme, de Kant à John Rawls, rappellent que les personnes ne sont pas de simples réceptacles de bien-être. Mill tente d'y répondre en montrant que le respect des droits et de la justice est lui-même la condition la plus sûre du bonheur collectif.",
          },
        ],
        keyIdeas: [
          "Une action se juge à ses conséquences sur le bonheur de tous.",
          "Mill distingue la qualité des plaisirs, pas seulement leur quantité.",
          "Objection majeure : le calcul du bonheur global peut sembler sacrifier les individus.",
        ],
        meditation:
          "Face à une décision difficile, regardes-tu plutôt les règles à respecter ou les conséquences à prévoir ? Cherche un exemple où les deux s'opposent.",
        quiz: [
          {
            q: "Sur quoi l'utilitarisme juge-t-il une action ?",
            options: ["Sur l'intention de l'agent", "Sur ses conséquences pour le bonheur", "Sur la tradition", "Sur la volonté divine"],
            answer: 1,
            explanation: "C'est une morale conséquentialiste : seul compte l'effet sur le bonheur des personnes concernées.",
          },
          {
            q: "Qu'ajoute Mill à l'utilitarisme de Bentham ?",
            options: [
              "L'idée d'une hiérarchie qualitative des plaisirs",
              "Le refus de tout plaisir",
              "L'impératif catégorique",
              "Le retour à la religion",
            ],
            answer: 0,
            explanation: "« Mieux vaut être Socrate insatisfait qu'un imbécile satisfait. »",
          },
          {
            q: "Quelle est l'objection classique adressée à l'utilitarisme ?",
            options: [
              "Il ignore le bonheur",
              "Il pourrait justifier le sacrifice d'un innocent",
              "Il interdit toute réforme",
              "Il ne s'applique qu'aux rois",
            ],
            answer: 1,
            explanation: "Si seul compte le total, rien ne protège en principe l'individu sacrifié.",
          },
        ],
      },
      {
        slug: "penser-pour-ne-pas-faire-le-mal",
        title: "Arendt et Weil : penser pour ne pas faire le mal",
        minutes: 9,
        philosophers: ["arendt", "simone-weil"],
        concepts: ["banalite-du-mal", "attention", "responsabilite"],
        intro:
          "Le mal le plus terrible est-il l'œuvre de monstres ? En observant le procès d'un bureaucrate nazi, Hannah Arendt découvre une réponse plus inquiétante : il peut naître de l'absence de pensée.",
        sections: [
          {
            title: "La banalité du mal",
            body: "En 1961, Arendt assiste à Jérusalem au procès d'Adolf Eichmann, organisateur des déportations. Elle s'attend à un monstre ; elle trouve un homme ordinaire, carriériste, qui parle par clichés administratifs. Dans Eichmann à Jérusalem (1963), elle forge l'expression « banalité du mal » : non que le crime soit banal, mais son auteur ne pensait pas, il ne se mettait jamais à la place d'autrui.",
          },
          {
            title: "Le dialogue avec soi-même",
            body: "Arendt retrouve alors Socrate : penser, c'est dialoguer avec soi-même, et celui qui pense ne peut pas faire n'importe quoi, car il devra ensuite vivre avec lui-même. La pensée ne produit pas de règles, mais elle interrompt l'automatisme. Juger, c'est savoir dire « non » quand tout le monde dit « oui ».",
          },
          {
            title: "Simone Weil : l'attention",
            body: "Simone Weil, ouvrière à l'usine en 1934-1935 pour comprendre le malheur des travailleurs, place au cœur de la morale l'attention : la capacité de suspendre sa pensée pour voir vraiment l'autre. « Les malheureux n'ont pas besoin d'autre chose en ce monde que d'hommes capables de faire attention à eux. » Dans L'Enracinement, elle affirme que la notion d'obligation prime celle de droit.",
          },
        ],
        keyIdeas: [
          "Le mal peut naître de l'absence de pensée plutôt que d'une intention diabolique.",
          "Penser, c'est dialoguer avec soi-même et pouvoir refuser d'obéir.",
          "Pour Simone Weil, l'attention à autrui est le cœur de la vie morale.",
        ],
        meditation:
          "T'est-il arrivé de suivre le mouvement sans réfléchir ? Qu'aurais-tu vu si tu t'étais arrêté pour penser ?",
        quiz: [
          {
            q: "Au procès de quel homme Arendt forge-t-elle l'expression « banalité du mal » ?",
            options: ["Adolf Eichmann", "Robespierre", "Napoléon", "Machiavel"],
            answer: 0,
            explanation: "Eichmann à Jérusalem paraît en 1963, après le procès de 1961.",
          },
          {
            q: "Pour Arendt, qu'est-ce que penser ?",
            options: ["Calculer vite", "Obéir aux ordres", "Dialoguer avec soi-même", "Mémoriser des règles"],
            answer: 2,
            explanation: "Elle reprend l'image socratique du dialogue silencieux de l'âme avec elle-même.",
          },
          {
            q: "Quelle faculté Simone Weil place-t-elle au cœur de l'amour du prochain ?",
            options: ["La volonté", "L'attention", "L'imagination", "La mémoire"],
            answer: 1,
            explanation: "L'attention est une attente ouverte qui permet de voir vraiment celui qui souffre.",
          },
        ],
      },
    ],
  },
  {
    slug: "la-cite-juste",
    kind: "question",
    title: "La cité juste",
    subtitle: "Pouvoir, contrat, libertés",
    description:
      "Pourquoi obéir ? D'où vient le pouvoir légitime ? Jusqu'où l'État peut-il limiter ma liberté ? De Machiavel à Mill et Wollstonecraft, la naissance de la pensée politique moderne.",
    hue: 4,
    icon: "Landmark",
    lessons: [
      {
        slug: "machiavel",
        title: "Machiavel : le pouvoir tel qu'il est",
        minutes: 8,
        philosophers: ["machiavel"],
        concepts: ["virtu", "pouvoir"],
        intro:
          "Florence, 1513. Écarté du pouvoir après le retour des Médicis, un ancien secrétaire de la République écrit un petit livre qui va scandaliser l'Europe : Le Prince.",
        sections: [
          {
            title: "La vérité effective des choses",
            body: "Machiavel rompt avec les « miroirs des princes » qui décrivaient le souverain idéal. Il veut suivre « la vérité effective de la chose » plutôt que l'imagination qu'on s'en fait. Les hommes étant ce qu'ils sont, un prince qui voudrait être bon en tout se perdrait parmi tant de gens qui ne le sont pas. La politique devient un domaine autonome, avec ses propres règles.",
          },
          {
            title: "Virtù et fortune",
            body: "L'histoire est gouvernée pour moitié par la fortune, ce fleuve qui déborde, et pour moitié par notre action. La virtù n'est pas la vertu morale : c'est l'énergie, l'intelligence de l'occasion, l'art de construire des digues avant la crue. Le prince doit savoir être renard pour éviter les pièges et lion pour effrayer les loups ; et s'il ne peut être à la fois aimé et craint, mieux vaut être craint.",
          },
          {
            title: "Un républicain ?",
            body: "On a fait de Machiavel le maître du cynisme : le « machiavélisme ». Mais ses Discours sur la première décade de Tite-Live célèbrent la république romaine, où le conflit entre le peuple et les grands produit de bonnes lois et la liberté. Rousseau ira jusqu'à dire qu'en feignant de donner des leçons aux rois, il en a donné de grandes aux peuples.",
          },
        ],
        keyIdeas: [
          "La politique est pensée à partir de ce que les hommes font, non de ce qu'ils devraient faire.",
          "La virtù est la capacité d'agir face à la fortune.",
          "Machiavel est aussi un penseur de la liberté républicaine.",
        ],
        meditation:
          "Un bon dirigeant doit-il parfois mentir ? Où placerais-tu la limite entre habileté et trahison ?",
        quiz: [
          {
            q: "Que désigne la virtù chez Machiavel ?",
            options: ["La sainteté", "L'énergie et l'habileté d'agir face aux circonstances", "La pitié", "La pauvreté volontaire"],
            answer: 1,
            explanation: "La virtù n'est pas la vertu morale, mais la puissance d'action politique.",
          },
          {
            q: "S'il ne peut être les deux, le prince doit préférer être…",
            options: ["aimé", "craint", "ignoré", "haï"],
            answer: 1,
            explanation: "La crainte tient par la peur du châtiment ; l'amour se rompt au gré de l'intérêt. Mais il doit éviter d'être haï.",
          },
          {
            q: "Quelle œuvre montre le Machiavel républicain ?",
            options: ["Le Léviathan", "Les Discours sur Tite-Live", "L'Utopie", "La République"],
            answer: 1,
            explanation: "Les Discours font l'éloge de la république romaine et des conflits qui produisent la liberté.",
          },
        ],
      },
      {
        slug: "le-contrat-social",
        title: "Hobbes, Locke, Rousseau : le contrat",
        minutes: 11,
        philosophers: ["hobbes", "locke", "rousseau"],
        concepts: ["etat-de-nature", "contrat-social", "volonte-generale"],
        intro:
          "Imaginons les hommes avant toute société. Que se passerait-il ? Cette expérience de pensée, l'état de nature, permet de comprendre pourquoi nous acceptons de vivre sous des lois.",
        sections: [
          {
            title: "Hobbes : la peur et le Léviathan",
            body: "Pour Hobbes, qui écrit pendant la guerre civile anglaise, l'état de nature est une guerre de chacun contre chacun, où la vie est « solitaire, misérable, dangereuse, animale et brève ». Par peur de la mort violente, les hommes transfèrent leur droit à un souverain absolu, le Léviathan (1651). Mieux vaut un pouvoir fort que le chaos : la sécurité est le premier bien.",
          },
          {
            title: "Locke : protéger les droits",
            body: "Locke, dans le Second Traité du gouvernement civil (1690), voit l'état de nature régi par une loi naturelle : chacun a droit à sa vie, sa liberté et ses biens. On fonde l'État pour mieux protéger ces droits. Si le gouvernement les viole, le peuple peut lui résister. Cette idée inspirera les révolutions américaine et française.",
          },
          {
            title: "Rousseau : la volonté générale",
            body: "« L'homme est né libre, et partout il est dans les fers. » Pour Rousseau, Du contrat social (1762) doit trouver une association où chacun, s'unissant à tous, n'obéit pourtant qu'à lui-même. C'est la volonté générale, qui vise l'intérêt commun et non la somme des intérêts particuliers. Le peuple est souverain, et « l'obéissance à la loi qu'on s'est prescrite est liberté ».",
          },
        ],
        keyIdeas: [
          "L'état de nature est une hypothèse pour penser la légitimité du pouvoir.",
          "Hobbes fonde l'État sur la sécurité, Locke sur les droits, Rousseau sur la liberté du peuple souverain.",
          "La volonté générale vise l'intérêt commun, pas la somme des intérêts privés.",
        ],
        meditation:
          "Si tu devais renoncer à une part de ta liberté pour vivre en société, laquelle accepterais-tu de céder, et laquelle jamais ?",
        quiz: [
          {
            q: "Comment Hobbes décrit-il l'état de nature ?",
            options: ["Un paradis paisible", "Une guerre de chacun contre chacun", "Une démocratie directe", "Une société de commerce"],
            answer: 1,
            explanation: "Sans pouvoir commun, la méfiance et la rivalité mènent à la guerre de tous contre tous.",
          },
          {
            q: "Pour Locke, que doit protéger le gouvernement ?",
            options: ["La gloire du roi", "La vie, la liberté et les biens", "La religion d'État", "L'égalité des fortunes"],
            answer: 1,
            explanation: "Ce sont les droits naturels ; s'il les viole, le peuple peut résister.",
          },
          {
            q: "Chez Rousseau, la volonté générale est…",
            options: [
              "la volonté du plus fort",
              "la somme des intérêts particuliers",
              "la volonté orientée vers l'intérêt commun",
              "la volonté du roi",
            ],
            answer: 2,
            explanation: "Rousseau distingue volonté générale et « volonté de tous », simple addition d'intérêts privés.",
          },
        ],
      },
      {
        slug: "liberte-et-egalite",
        title: "Mill et Wollstonecraft : libertés et égalité",
        minutes: 9,
        philosophers: ["mill", "wollstonecraft"],
        concepts: ["non-nuisance", "egalite-des-sexes", "liberte"],
        intro:
          "Une fois l'État fondé, une autre question surgit : que peut-il exiger de moi ? Et que vaut une liberté dont la moitié de l'humanité est exclue ?",
        sections: [
          {
            title: "Le principe de non-nuisance",
            body: "Dans De la liberté (1859), Mill pose un principe simple : la seule raison légitime d'exercer un pouvoir sur quelqu'un contre sa volonté est d'empêcher qu'il nuise à autrui. Sur lui-même, sur son corps et son esprit, l'individu est souverain. Mill craint moins le tyran que la « tyrannie de la majorité » et la pression du conformisme social.",
          },
          {
            title: "La liberté d'expression",
            body: "Il faut laisser s'exprimer même les opinions que nous croyons fausses : si elles sont vraies, nous perdons une vérité ; si elles sont fausses, la contradiction ravive notre compréhension de la vérité, qui sinon devient un « dogme mort ». Ce raisonnement fonde encore nos débats sur la censure.",
          },
          {
            title: "Wollstonecraft : l'éducation des femmes",
            body: "En 1792, Mary Wollstonecraft publie la Défense des droits de la femme. Elle répond à Rousseau, qui voulait dans l'Émile éduquer les filles pour plaire aux hommes. Si les femmes paraissent frivoles, c'est qu'on leur refuse l'éducation de la raison. Les droits de l'homme doivent valoir pour tous les êtres raisonnables. Mill, avec Harriet Taylor, prolongera ce combat dans L'Asservissement des femmes (1869).",
          },
        ],
        keyIdeas: [
          "Le pouvoir ne peut limiter ma liberté que pour empêcher une nuisance à autrui.",
          "La libre discussion est nécessaire à la vitalité de la vérité.",
          "Wollstonecraft étend les droits de la raison et de l'éducation aux femmes.",
        ],
        meditation:
          "Y a-t-il une opinion que tu aimerais voir interdite ? Que perdrait-on, selon Mill, si elle l'était ?",
        quiz: [
          {
            q: "Selon Mill, quand peut-on légitimement limiter la liberté d'un individu ?",
            options: ["Quand il déplaît à la majorité", "Pour l'empêcher de nuire à autrui", "Pour son propre bien", "Jamais"],
            answer: 1,
            explanation: "C'est le principe de non-nuisance : sur lui-même, l'individu est souverain.",
          },
          {
            q: "Pourquoi faut-il laisser parler une opinion fausse, selon Mill ?",
            options: [
              "Parce que toutes les opinions se valent",
              "Parce que la contradiction garde la vérité vivante",
              "Pour éviter les procès",
              "Parce que le roi le veut",
            ],
            answer: 1,
            explanation: "Sans débat, même une vérité devient un « dogme mort ».",
          },
          {
            q: "À quel philosophe Wollstonecraft répond-elle sur l'éducation des filles ?",
            options: ["Rousseau", "Hobbes", "Machiavel", "Kant"],
            answer: 0,
            explanation: "Dans l'Émile, Rousseau voulait éduquer Sophie pour plaire à l'homme.",
          },
        ],
      },
    ],
  },
  {
    slug: "connaitre-le-vrai",
    kind: "question",
    title: "Connaître le vrai",
    subtitle: "Expérience, raison, vérité",
    description:
      "D'où viennent nos idées ? Jusqu'où la raison peut-elle aller ? La vérité a-t-elle une histoire ? Un parcours pour apprendre à savoir ce que l'on sait.",
    hue: 196,
    icon: "Eye",
    lessons: [
      {
        slug: "experience-ou-raison",
        title: "Expérience ou raison ?",
        minutes: 9,
        philosophers: ["locke", "leibniz", "hume"],
        concepts: ["empirisme", "tabula-rasa", "induction"],
        intro:
          "Naissons-nous avec des idées, ou tout vient-il des sens ? La querelle entre empiristes et rationalistes traverse l'âge classique et fonde nos théories de la connaissance.",
        sections: [
          {
            title: "Locke : la page blanche",
            body: "Dans l'Essai sur l'entendement humain (1690), Locke conteste les idées innées. L'esprit est d'abord comme une feuille blanche : toutes nos idées viennent de l'expérience, soit des sens (sensation), soit de l'observation de nos propres opérations mentales (réflexion). Les idées complexes, comme celle de substance, sont des combinaisons d'idées simples.",
          },
          {
            title: "Leibniz : le marbre veiné",
            body: "Leibniz répond dans les Nouveaux Essais. Il reprend l'adage « rien n'est dans l'intellect qui n'ait d'abord été dans les sens » et ajoute : « excepté l'intellect lui-même ». L'esprit ressemble plutôt à un bloc de marbre veiné, dont les veines dessinent déjà la statue que le travail fera apparaître. Les vérités nécessaires, comme celles des mathématiques, ne peuvent venir de l'expérience, qui ne montre que des cas particuliers.",
          },
          {
            title: "Hume : le problème de l'induction",
            body: "Hume pousse l'empirisme jusqu'au bout. Nous voyons une boule en frapper une autre, puis la seconde bouger ; mais nous ne voyons jamais la connexion nécessaire. Nous croyons que le soleil se lèvera demain par habitude, non par raisonnement. Rien ne garantit logiquement que l'avenir ressemblera au passé : c'est le problème de l'induction, qui réveillera Kant de son « sommeil dogmatique ».",
          },
        ],
        keyIdeas: [
          "L'empirisme fait venir toutes les idées de l'expérience.",
          "Le rationalisme soutient que la raison possède des principes qui ne viennent pas des sens.",
          "Hume montre que l'induction et la causalité reposent sur l'habitude.",
        ],
        meditation:
          "Choisis une chose dont tu es certain. Est-ce que tu la sais par l'expérience, par le raisonnement, ou par habitude ?",
        quiz: [
          {
            q: "À quoi Locke compare-t-il l'esprit à la naissance ?",
            options: ["Un miroir", "Une feuille blanche", "Un marbre veiné", "Une caverne"],
            answer: 1,
            explanation: "Sans idées innées, l'esprit reçoit tout de l'expérience.",
          },
          {
            q: "Qu'ajoute Leibniz à « rien n'est dans l'intellect qui n'ait été dans les sens » ?",
            options: ["« sauf Dieu »", "« excepté l'intellect lui-même »", "« sauf les rêves »", "« sauf les nombres pairs »"],
            answer: 1,
            explanation: "L'esprit apporte ses propres principes, comme les veines d'un marbre.",
          },
          {
            q: "Sur quoi repose, pour Hume, notre croyance que le soleil se lèvera demain ?",
            options: ["Une démonstration", "L'habitude", "La révélation", "Une idée innée"],
            answer: 1,
            explanation: "Aucun raisonnement ne garantit l'avenir : c'est l'habitude qui nous fait l'attendre.",
          },
        ],
      },
      {
        slug: "les-limites-de-la-raison",
        title: "Les limites de la raison",
        minutes: 10,
        philosophers: ["al-ghazali", "kant"],
        concepts: ["causalite", "phenomene", "foi-raison"],
        intro:
          "La raison peut-elle tout connaître, jusqu'à Dieu et l'origine du monde ? À sept siècles d'intervalle, Al-Ghazâlî et Kant répondent non, chacun à sa manière.",
        sections: [
          {
            title: "Al-Ghazâlî : la crise du doute",
            body: "Professeur célèbre à Bagdad, Al-Ghazâlî traverse vers 1095 une crise : il doute de tout ce qu'il sait, quitte sa chaire et part sur les routes. Dans Erreur et délivrance, il raconte que la certitude lui est revenue non par une démonstration, mais par une lumière que Dieu a projetée dans son cœur. La raison est précieuse, mais elle ne se fonde pas elle-même.",
          },
          {
            title: "L'Incohérence des philosophes",
            body: "Dans son Incohérence des philosophes, Al-Ghazâlî attaque les falâsifa, comme Avicenne, sur leur prétention à démontrer l'éternité du monde. Il remarque aussi que nous voyons le coton brûler au contact du feu, mais jamais une connexion nécessaire entre les deux : nous ne constatons qu'une succession habituelle. Averroès lui répondra par L'Incohérence de l'Incohérence.",
          },
          {
            title: "Kant : la critique",
            body: "Kant, dans la Critique de la raison pure (1781), fait un tribunal de la raison. Nous ne connaissons que les phénomènes, les choses telles qu'elles nous apparaissent à travers l'espace, le temps et nos catégories, jamais les choses en soi. Dès que la raison veut connaître l'âme, le monde comme totalité ou Dieu, elle tombe dans des contradictions, les antinomies. Il a dû, écrit-il, « abolir le savoir pour faire place à la croyance ».",
          },
        ],
        keyIdeas: [
          "Al-Ghazâlî montre que la raison ne fonde pas seule la certitude.",
          "La causalité ne s'observe pas : on ne voit que des successions.",
          "Pour Kant, nous connaissons les phénomènes, non les choses en soi.",
        ],
        meditation:
          "Y a-t-il des questions que tu crois sans réponse possible ? Est-ce une raison pour cesser de les poser ?",
        quiz: [
          {
            q: "Quel exemple Al-Ghazâlî utilise-t-il pour interroger la causalité ?",
            options: ["La boule de billard", "Le feu et le coton", "La pomme qui tombe", "Le cogito"],
            answer: 1,
            explanation: "On voit le coton brûler au contact du feu, sans voir de lien nécessaire.",
          },
          {
            q: "Qui répond à Al-Ghazâlî par L'Incohérence de l'Incohérence ?",
            options: ["Avicenne", "Averroès", "Maïmonide", "Ibn Khaldoun"],
            answer: 1,
            explanation: "Averroès défend la philosophie contre les attaques d'Al-Ghazâlî.",
          },
          {
            q: "Selon Kant, que pouvons-nous connaître ?",
            options: ["Les choses en soi", "Les phénomènes", "L'essence de Dieu", "L'âme immortelle"],
            answer: 1,
            explanation: "Nous connaissons les choses telles qu'elles nous apparaissent, à travers nos formes de connaissance.",
          },
        ],
      },
      {
        slug: "la-verite-a-t-elle-une-histoire",
        title: "La vérité a-t-elle une histoire ?",
        minutes: 9,
        philosophers: ["nietzsche", "foucault"],
        concepts: ["verite", "perspectivisme", "episteme"],
        intro:
          "Nous pensons volontiers que la vérité est éternelle. Et si nos vérités avaient une origine, des intérêts, une histoire ? Nietzsche et Foucault mènent l'enquête.",
        sections: [
          {
            title: "Des métaphores oubliées",
            body: "Dans un texte de jeunesse, Vérité et mensonge au sens extra-moral (1873), Nietzsche définit la vérité comme « une armée mobile de métaphores » dont on a oublié qu'elles en étaient. Nos concepts sont des images usées, comme des pièces de monnaie dont l'effigie s'est effacée. Le besoin de vérité est d'abord un besoin social de stabilité.",
          },
          {
            title: "Le perspectivisme",
            body: "Pour Nietzsche, il n'y a pas de regard de nulle part : toute connaissance est une perspective, l'interprétation d'un vivant qui évalue. Cela ne veut pas dire que tout se vaut, mais qu'il faut multiplier les regards pour mieux voir. La question devient : qui veut cette vérité, et pourquoi ? On parle de généalogie.",
          },
          {
            title: "Foucault : savoir et pouvoir",
            body: "Foucault applique cette généalogie à l'histoire. Dans Les Mots et les Choses (1966), il montre que chaque époque possède une épistémè, un socle invisible qui détermine ce qui peut être dit vrai. Dans Surveiller et punir (1975), il étudie comment la prison, l'école ou l'hôpital produisent des savoirs sur les individus qui sont aussi des moyens de les gouverner. Savoir et pouvoir s'entrelacent.",
          },
        ],
        keyIdeas: [
          "Pour Nietzsche, nos concepts sont des métaphores figées.",
          "Le perspectivisme affirme que toute connaissance est une interprétation située.",
          "Foucault montre que chaque époque a ses conditions du vrai et que savoir et pouvoir sont liés.",
        ],
        meditation:
          "Quelle « évidence » de notre époque pourrait sembler étrange aux gens d'un autre siècle ?",
        quiz: [
          {
            q: "Comment Nietzsche définit-il la vérité dans Vérité et mensonge au sens extra-moral ?",
            options: [
              "Une idée éternelle",
              "Une armée mobile de métaphores",
              "L'accord de la pensée et de Dieu",
              "Une démonstration géométrique",
            ],
            answer: 1,
            explanation: "Nos vérités sont des métaphores dont nous avons oublié qu'elles en étaient.",
          },
          {
            q: "Que désigne l'épistémè chez Foucault ?",
            options: [
              "Une méthode de méditation",
              "Le socle de pensée qui définit ce qui peut être dit vrai à une époque",
              "Une vertu morale",
              "Une forme de gouvernement",
            ],
            answer: 1,
            explanation: "Chaque époque a son ordre du savoir, invisible pour ceux qui y vivent.",
          },
          {
            q: "Quel livre de Foucault étudie la naissance de la prison ?",
            options: ["Les Mots et les Choses", "Surveiller et punir", "L'Être et le Néant", "Ainsi parlait Zarathoustra"],
            answer: 1,
            explanation: "Surveiller et punir (1975) analyse la société disciplinaire.",
          },
        ],
      },
    ],
  },
  {
    slug: "vivre-et-mourir",
    kind: "question",
    title: "Le temps, la mort, le sens",
    subtitle: "Apprendre à vivre",
    description:
      "Nous savons que nous mourrons, et le temps nous file entre les doigts. Que faire de cette condition ? Épicure, Sénèque, Montaigne, Augustin, Bergson et Pascal répondent.",
    hue: 262,
    icon: "Hourglass",
    lessons: [
      {
        slug: "apprendre-a-mourir",
        title: "Philosopher, c'est apprendre à mourir",
        minutes: 9,
        philosophers: ["epicure", "seneque", "montaigne"],
        concepts: ["mort", "ataraxie", "stoicisme"],
        intro:
          "La pensée de la mort gâche-t-elle la vie, ou peut-elle l'éclairer ? Trois sages, à travers les siècles, ont fait de cette question le cœur de la philosophie.",
        sections: [
          {
            title: "Épicure : la mort n'est rien pour nous",
            body: "Dans la Lettre à Ménécée, Épicure propose un raisonnement libérateur : tout bien et tout mal résident dans la sensation ; or la mort est privation de sensation. « Quand nous sommes, la mort n'est pas là, et quand la mort est là, nous ne sommes plus. » Craindre la mort, c'est souffrir pour rien d'une chose qui ne nous touchera jamais.",
          },
          {
            title: "Sénèque : la brièveté de la vie",
            body: "Pour Sénèque, le problème n'est pas que la vie soit courte : « Ce n'est pas que nous ayons peu de temps, c'est que nous en perdons beaucoup. » Nous gaspillons nos jours en occupations, en ambitions, en attentes. La première de ses Lettres à Lucilius commence ainsi : revendique-toi pour toi-même, et recueille ce temps qu'on t'enlevait.",
          },
          {
            title: "Montaigne : s'apprivoiser",
            body: "Montaigne intitule un de ses Essais « Que philosopher, c'est apprendre à mourir », reprenant Cicéron. Jeune, il veut s'habituer à la mort en y pensant sans cesse ; plus tard, après une chute de cheval où il a frôlé la mort, il découvre qu'elle n'a pas le visage terrible qu'on imagine. Il conclut qu'il faut surtout apprendre à vivre : « Je veux que la mort me trouve plantant mes choux. »",
          },
        ],
        keyIdeas: [
          "Pour Épicure, la mort n'étant qu'absence de sensation, elle n'est rien pour nous.",
          "Pour Sénèque, la vie n'est pas courte : nous la perdons.",
          "Montaigne passe de la méditation de la mort à l'art de bien vivre.",
        ],
        meditation:
          "Si tu savais qu'il te reste un an à vivre, qu'arrêterais-tu demain, et que commencerais-tu ?",
        quiz: [
          {
            q: "Dans quel texte Épicure affirme-t-il que la mort n'est rien pour nous ?",
            options: ["Les Essais", "La Lettre à Ménécée", "Le Phédon", "Les Pensées"],
            answer: 1,
            explanation: "La Lettre à Ménécée résume l'éthique épicurienne, dont le « quadruple remède ».",
          },
          {
            q: "Selon Sénèque, pourquoi la vie paraît-elle courte ?",
            options: ["Parce que les dieux le veulent", "Parce que nous en perdons beaucoup", "Parce que nous dormons trop", "Parce que le temps n'existe pas"],
            answer: 1,
            explanation: "Ce n'est pas que nous ayons peu de temps : nous le gaspillons.",
          },
          {
            q: "Quelle expérience change le regard de Montaigne sur la mort ?",
            options: ["Un naufrage", "Une chute de cheval", "Une guerre", "Un rêve"],
            answer: 1,
            explanation: "Il raconte dans « De l'exercitation » comment, évanoui, il a approché la mort sans terreur.",
          },
        ],
      },
      {
        slug: "le-temps-vecu",
        title: "Qu'est-ce que le temps ?",
        minutes: 8,
        philosophers: ["augustin", "bergson"],
        concepts: ["temps", "duree"],
        intro:
          "Nous vivons dans le temps comme un poisson dans l'eau, sans le voir. Mais dès qu'on essaie de le définir, il nous échappe.",
        sections: [
          {
            title: "Le paradoxe d'Augustin",
            body: "« Qu'est-ce donc que le temps ? Si personne ne me le demande, je le sais ; si je veux l'expliquer à qui me le demande, je ne le sais plus. » Au livre XI des Confessions, Augustin remarque que le passé n'est plus, que l'avenir n'est pas encore, et que le présent, s'il restait présent, ne serait plus du temps. Comment mesurer ce qui n'est pas ?",
          },
          {
            title: "La distension de l'âme",
            body: "La solution d'Augustin : le temps est dans l'âme. Il y a un présent du passé, la mémoire ; un présent du présent, l'attention ; un présent de l'avenir, l'attente. Quand je récite un psaume, mon attention fait passer les vers de l'attente à la mémoire. Le temps est une « distension de l'âme ».",
          },
          {
            title: "Bergson : la durée",
            body: "Pour Bergson, la science mesure un temps spatialisé, fait d'instants juxtaposés comme les points d'une ligne. Mais le temps vécu est une durée : une mélodie où chaque note se fond dans la suivante, une conscience qui se gonfle de tout son passé. « Si je veux me préparer un verre d'eau sucrée, j'ai beau faire, je dois attendre que le sucre fonde » : cette attente a une épaisseur que l'horloge ne saisit pas.",
          },
        ],
        keyIdeas: [
          "Augustin montre le paradoxe du temps : passé et avenir ne sont pas, le présent fuit.",
          "Le temps vit dans l'âme comme mémoire, attention et attente.",
          "Bergson oppose le temps mesuré de la science à la durée vécue.",
        ],
        meditation:
          "Pense à une heure qui t'a paru une minute, et à une minute qui t'a paru une heure. Qu'est-ce qui faisait la différence ?",
        quiz: [
          {
            q: "Dans quelle œuvre Augustin s'interroge-t-il sur le temps ?",
            options: ["La Cité de Dieu", "Les Confessions", "La Somme théologique", "Le Banquet"],
            answer: 1,
            explanation: "Le livre XI des Confessions est une méditation célèbre sur le temps.",
          },
          {
            q: "Pour Augustin, la mémoire est…",
            options: ["le présent du passé", "le passé du futur", "une illusion", "un don des anges"],
            answer: 0,
            explanation: "Mémoire, attention et attente sont les trois présents de l'âme.",
          },
          {
            q: "Quel exemple Bergson donne-t-il pour la durée vécue ?",
            options: ["Le sablier", "Le sucre qui fond dans l'eau", "La tortue et Achille", "La flèche"],
            answer: 1,
            explanation: "On doit attendre que le sucre fonde : cette attente est vécue, non calculée.",
          },
        ],
      },
      {
        slug: "pascal",
        title: "Pascal : misère et grandeur",
        minutes: 9,
        philosophers: ["pascal"],
        concepts: ["divertissement", "roseau-pensant", "pari"],
        intro:
          "Mathématicien prodige, inventeur d'une machine à calculer, Blaise Pascal a laissé à sa mort des liasses de notes pour une apologie du christianisme. Publiées sous le titre de Pensées, elles sont l'un des plus grands textes sur la condition humaine.",
        sections: [
          {
            title: "Un roseau pensant",
            body: "« L'homme n'est qu'un roseau, le plus faible de la nature ; mais c'est un roseau pensant. » Une vapeur, une goutte d'eau suffit à le tuer ; mais il sait qu'il meurt, et l'univers n'en sait rien. Toute notre dignité consiste donc en la pensée. L'homme est un milieu entre rien et tout, perdu entre deux infinis, l'infiniment grand et l'infiniment petit.",
          },
          {
            title: "Le divertissement",
            body: "Pourquoi les hommes s'agitent-ils sans cesse, à la chasse, au jeu, à la guerre ? « Tout le malheur des hommes vient d'une seule chose, qui est de ne savoir pas demeurer en repos dans une chambre. » Le divertissement nous détourne de penser à notre condition mortelle. Le chasseur ne veut pas le lièvre, il veut la chasse.",
          },
          {
            title: "Le cœur et le pari",
            body: "La raison ne peut démontrer l'existence de Dieu. Mais il faut parier, car nous sommes « embarqués ». Si Dieu existe et que je crois, je gagne une vie infiniment heureuse ; s'il n'existe pas, je perds peu. Au-delà du calcul, Pascal affirme que « le cœur a ses raisons que la raison ne connaît point » : il distingue l'esprit de géométrie, qui démontre, et l'esprit de finesse, qui saisit d'un coup d'œil.",
          },
        ],
        keyIdeas: [
          "L'homme est misérable par sa fragilité et grand par sa pensée.",
          "Le divertissement nous détourne de la conscience de notre condition.",
          "Le pari et le cœur montrent les limites d'une raison purement démonstrative.",
        ],
        meditation:
          "Essaie de rester dix minutes sans rien faire, sans écran. Qu'est-ce qui surgit en toi ? Pascal avait-il raison ?",
        quiz: [
          {
            q: "Comment Pascal définit-il l'homme ?",
            options: ["Un animal politique", "Un roseau pensant", "Un loup pour l'homme", "Une chose qui doute"],
            answer: 1,
            explanation: "Fragile comme un roseau, mais grand parce qu'il pense.",
          },
          {
            q: "D'où vient tout le malheur des hommes, selon Pascal ?",
            options: [
              "De la pauvreté",
              "De ne pas savoir demeurer en repos dans une chambre",
              "Du péché d'orgueil des rois",
              "De l'ignorance des mathématiques",
            ],
            answer: 1,
            explanation: "Le divertissement fuit l'ennui qui nous mettrait face à notre condition.",
          },
          {
            q: "Que veut dire « nous sommes embarqués » dans le pari ?",
            options: [
              "Nous partons en voyage",
              "Nous ne pouvons pas nous abstenir de parier",
              "Nous devons fuir le monde",
              "Le monde est un navire",
            ],
            answer: 1,
            explanation: "Ne pas choisir, c'est déjà choisir : on ne peut rester neutre.",
          },
        ],
      },
    ],
  },
  {
    slug: "penseurs-des-carrefours",
    kind: "question",
    title: "Penseurs des carrefours",
    subtitle: "Alexandrie, Tunis, Kyoto",
    description:
      "La philosophie naît aussi aux croisements des mondes. Une mathématicienne d'Alexandrie, un historien du Maghreb et un penseur japonais nourri de Zen et de philosophie allemande.",
    hue: 24,
    icon: "Globe",
    lessons: [
      {
        slug: "hypatie",
        title: "Hypatie d'Alexandrie",
        minutes: 7,
        philosophers: ["hypatie"],
        concepts: ["idees", "logos"],
        intro:
          "Au IVe siècle, Alexandrie est encore la capitale du savoir. Une femme y enseigne les mathématiques, l'astronomie et la philosophie de Platon : Hypatie.",
        sections: [
          {
            title: "Une maîtresse de sagesse",
            body: "Fille du mathématicien Théon, Hypatie enseigne à Alexandrie la philosophie néoplatonicienne et les sciences. Ses élèves, païens comme chrétiens, viennent de loin ; l'un d'eux, Synésios de Cyrène, devenu évêque, lui écrit des lettres pleines d'admiration et l'appelle sa « mère, sœur, maîtresse ». Pour elle, les mathématiques sont un chemin vers l'intelligible, comme chez Platon.",
          },
          {
            title: "Une œuvre perdue",
            body: "Aucun de ses écrits ne nous est parvenu avec certitude. Les sources anciennes lui attribuent des commentaires sur l'Arithmétique de Diophante et les Coniques d'Apollonius, et elle a sans doute participé à l'édition par son père des travaux de Ptolémée. Son rôle fut celui d'une passeuse : transmettre et clarifier le savoir mathématique et astronomique.",
          },
          {
            title: "Une mort devenue symbole",
            body: "En 415, dans une Alexandrie déchirée par les rivalités entre le préfet Oreste et l'évêque Cyrille, Hypatie est assassinée par une foule de chrétiens. Sa mort a fait d'elle, des Lumières à aujourd'hui, un symbole : celui de la raison libre face au fanatisme, et des femmes savantes effacées de l'histoire. Les historiens rappellent que le contexte était d'abord politique.",
          },
        ],
        keyIdeas: [
          "Hypatie enseigne le néoplatonisme et les sciences dans l'Alexandrie tardive.",
          "Son œuvre, faite de commentaires mathématiques, est perdue.",
          "Sa mort en 415 en a fait un symbole de la raison face à la violence.",
        ],
        meditation:
          "Quels savoirs as-tu reçus de quelqu'un dont on ne retiendra peut-être jamais le nom ? Que voudrais-tu transmettre à ton tour ?",
        quiz: [
          {
            q: "Dans quelle ville Hypatie enseignait-elle ?",
            options: ["Athènes", "Rome", "Alexandrie", "Byzance"],
            answer: 2,
            explanation: "Alexandrie, en Égypte, était l'un des grands centres du savoir antique.",
          },
          {
            q: "Quelle école philosophique Hypatie enseignait-elle ?",
            options: ["Le stoïcisme", "Le néoplatonisme", "L'épicurisme", "Le scepticisme"],
            answer: 1,
            explanation: "Elle s'inscrit dans la tradition de Plotin et de Platon.",
          },
          {
            q: "Lequel de ses élèves devint évêque et lui écrivit des lettres ?",
            options: ["Augustin", "Synésios de Cyrène", "Cyrille", "Boèce"],
            answer: 1,
            explanation: "Les lettres de Synésios sont l'un de nos principaux témoignages sur elle.",
          },
        ],
      },
      {
        slug: "ibn-khaldoun",
        title: "Ibn Khaldoun : la science de l'histoire",
        minutes: 9,
        philosophers: ["ibn-khaldoun"],
        concepts: ["asabiyya", "histoire"],
        intro:
          "En 1377, retiré dans une forteresse de l'actuelle Algérie, un diplomate né à Tunis rédige l'introduction d'une histoire universelle. Cette Muqaddima invente une science nouvelle : celle des sociétés humaines.",
        sections: [
          {
            title: "Critiquer les historiens",
            body: "Ibn Khaldoun constate que les chroniqueurs rapportent des récits invraisemblables : des armées de centaines de milliers d'hommes, des fortunes fabuleuses. Pour trier le vrai du faux, il ne suffit pas de vérifier la chaîne des témoins ; il faut connaître la nature de la civilisation, le 'umrân, et se demander si un fait est possible dans telle société. L'histoire devient une science critique.",
          },
          {
            title: "L'asabiyya",
            body: "Le moteur de l'histoire est l'asabiyya, la cohésion du groupe, l'esprit de corps et de solidarité. Les peuples nomades du désert, endurcis et solidaires, la possèdent intensément : c'est pourquoi ils conquièrent les villes. Une fois installés dans le confort urbain, ils perdent peu à peu cette cohésion, jusqu'à ce qu'un groupe plus soudé les remplace.",
          },
          {
            title: "Le cycle des dynasties",
            body: "Ibn Khaldoun décrit ainsi un cycle : une dynastie dure environ trois ou quatre générations, de la conquête au luxe puis au déclin. Il analyse aussi le rôle de l'économie, du travail comme source de la valeur, et des impôts qui, trop lourds, découragent l'activité. On voit en lui un précurseur de la sociologie et de l'économie politique.",
          },
        ],
        keyIdeas: [
          "La Muqaddima fonde une science critique de l'histoire et des sociétés.",
          "L'asabiyya, cohésion du groupe, explique l'essor et le déclin des pouvoirs.",
          "Les dynasties suivent un cycle de quelques générations.",
        ],
        meditation:
          "Quels groupes dans ta vie (famille, amis, équipe) ont une forte cohésion ? Qu'est-ce qui la fait naître, et qu'est-ce qui l'use ?",
        quiz: [
          {
            q: "Que désigne l'asabiyya ?",
            options: ["La loi divine", "La cohésion et la solidarité d'un groupe", "Le commerce maritime", "Un traité de logique"],
            answer: 1,
            explanation: "C'est l'esprit de corps qui permet à un groupe de conquérir et de gouverner.",
          },
          {
            q: "Comment s'appelle l'œuvre maîtresse d'Ibn Khaldoun ?",
            options: ["Le Livre de la guérison", "La Muqaddima", "L'Incohérence des philosophes", "Le Guide des égarés"],
            answer: 1,
            explanation: "La Muqaddima est l'introduction de son histoire universelle.",
          },
          {
            q: "Selon Ibn Khaldoun, pourquoi une dynastie décline-t-elle ?",
            options: [
              "Par la colère des astres",
              "Parce que le luxe urbain affaiblit sa cohésion",
              "Parce qu'elle devient trop pauvre dès le début",
              "Par hasard",
            ],
            answer: 1,
            explanation: "Le confort sédentaire use l'asabiyya qui avait permis la conquête.",
          },
        ],
      },
      {
        slug: "nishida",
        title: "Nishida : l'expérience pure",
        minutes: 8,
        philosophers: ["nishida"],
        concepts: ["experience-pure", "neant-absolu"],
        intro:
          "Au début du XXe siècle, au Japon, Kitarō Nishida médite le Zen le matin et lit William James, Hegel et Bergson le soir. De cette rencontre naît la première grande philosophie japonaise moderne.",
        sections: [
          {
            title: "Avant le sujet et l'objet",
            body: "Dans Étude sur le bien (1911), Nishida part de l'expérience pure : le moment où, écoutant une musique, on est tout entier dans le son, avant de se dire « j'entends une musique ». Il n'y a pas encore de sujet face à un objet. Cette unité première n'est pas une confusion, mais la réalité même, dont les distinctions de la pensée sont tirées après coup.",
          },
          {
            title: "La logique du lieu",
            body: "Plus tard, Nishida cherche ce dans quoi apparaissent toutes choses : le basho, le « lieu ». Le lieu ultime n'est pas un être, mais un néant absolu qui accueille tout, comme l'espace accueille les objets sans être lui-même un objet. Il veut ainsi penser philosophiquement des intuitions venues du bouddhisme, en dialogue avec la logique occidentale.",
          },
          {
            title: "L'École de Kyoto",
            body: "Professeur à l'université impériale de Kyoto, Nishida forme une génération de penseurs, comme Tanabe Hajime ou Nishitani Keiji, qu'on appellera l'École de Kyoto. Leur projet : faire dialoguer la philosophie occidentale et la pensée de l'Asie orientale sans réduire l'une à l'autre. Une démarche toujours féconde à l'heure d'une philosophie mondiale.",
          },
        ],
        keyIdeas: [
          "L'expérience pure précède la séparation du sujet et de l'objet.",
          "Le basho, ou lieu, est le néant absolu où toutes choses apparaissent.",
          "Nishida fonde l'École de Kyoto, carrefour entre Orient et Occident.",
        ],
        meditation:
          "Souviens-toi d'un moment où tu étais si absorbé que tu t'es oublié toi-même. Qui était là, à ce moment ?",
        quiz: [
          {
            q: "Quel est le premier grand livre de Nishida ?",
            options: ["Être et Temps", "Étude sur le bien", "Le Livre du thé", "L'Évolution créatrice"],
            answer: 1,
            explanation: "Zen no kenkyū, Étude sur le bien, paraît en 1911.",
          },
          {
            q: "Qu'est-ce que l'expérience pure ?",
            options: [
              "Une expérience de laboratoire",
              "L'expérience vécue avant la séparation du sujet et de l'objet",
              "Une extase mystique réservée aux moines",
              "La perception des seuls sens",
            ],
            answer: 1,
            explanation: "Dans l'absorption, il n'y a pas encore de « moi » face au monde.",
          },
          {
            q: "Que signifie le basho ?",
            options: ["Le lieu", "Le temple", "Le maître", "La voie"],
            answer: 0,
            explanation: "C'est le « lieu » dans lequel tout apparaît, pensé comme néant absolu.",
          },
        ],
      },
    ],
  },
];
