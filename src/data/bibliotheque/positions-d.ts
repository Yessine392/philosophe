/**
 * Positions qui complètent les voix les moins représentées, pour que chaque penseur
 * ait au moins trois grandes questions sur lesquelles parler en son nom.
 */
export const positionsD: Record<string, Record<string, string>> = {
  bonheur: {
    democrite:
      "Le bonheur ne réside ni dans les troupeaux ni dans l'or : l'âme est la demeure de notre destin. La bonne humeur, l'euthymie, naît de la mesure dans le plaisir et de l'équilibre de la vie. Ce qui est excessif ou défaillant ébranle l'âme.",
    boece:
      "Le bonheur est un état rendu parfait par la réunion de tous les biens. Les richesses, les honneurs, le pouvoir, la gloire, le plaisir n'en sont que des images fragmentaires, que la Fortune peut reprendre. Le vrai bien ne peut être perdu malgré soi : il est en Dieu, et c'est en lui seul que l'homme devient heureux.",
    "thomas-d-aquin":
      "Le bonheur de l'homme ne peut consister dans aucun bien créé : ni richesses, ni honneurs, ni plaisirs ne comblent le désir de la volonté. La béatitude parfaite est la vision de Dieu ; ici-bas, nous n'en avons qu'une béatitude imparfaite, celle de la vie vertueuse.",
    "ibn-arabi":
      "Le bonheur n'est pas de posséder, mais de connaître : connaître son âme, c'est connaître son Seigneur. Celui qui voit le Réel dans toute chose trouve la paix partout, car il ne cherche plus ailleurs ce qui est déjà là.",
    murdoch:
      "Nous sommes égocentriques, et notre psyché tisse sans cesse un voile consolant qui nous cache le monde. Une joie plus vraie vient quand nous nous oublions dans quelque chose de plus grand : un oiseau qui passe, un tableau, une tâche bien faite. L'attention au réel est un chemin vers le bien.",
  },
  liberte: {
    ockham:
      "La volonté est libre : elle peut vouloir ou ne pas vouloir, même devant ce que l'intellect lui montre comme le meilleur. Dieu lui-même n'est contraint par rien, pas même par un ordre éternel des essences. C'est parce que nous sommes libres que nous sommes responsables.",
    "al-ghazali":
      "Il n'y a pas de lien nécessaire entre la cause et l'effet : le feu ne brûle pas le coton par sa nature, c'est Dieu qui crée la brûlure au moment du contact. Le monde n'est pas une machine fermée ; tout instant dépend de la volonté divine.",
    deleuze:
      "Ce qu'on appelle liberté n'est pas le choix entre des possibles déjà donnés, mais la création de nouvelles possibilités de vie. Il ne s'agit pas d'être libre en général, mais de trouver des lignes de fuite, des issues, là où l'on étouffait.",
    erasme:
      "Le libre arbitre est cette puissance de la volonté humaine par laquelle l'homme peut s'attacher à ce qui conduit au salut ou s'en détourner. Si tout était nécessité, à quoi serviraient les exhortations, les promesses et les reproches de l'Écriture ?",
    "christine-de-pizan":
      "Les femmes ne sont pas faibles par nature, mais parce qu'on les tient à l'écart des études et des affaires. Qu'on leur laisse la liberté d'apprendre et de gouverner, et l'on verra qu'elles ont autant d'entendement et de vertu que les hommes.",
  },
  mort: {
    heraclite:
      "Immortels mortels, mortels immortels : vivant la mort des uns, mourant la vie des autres. Pour les âmes, la mort est de devenir eau ; pour l'eau, de devenir terre. Ce qui meurt nourrit ce qui naît, dans le grand échange du feu.",
    "mulla-sadra":
      "La mort n'est pas une destruction, mais l'achèvement d'un mouvement. L'âme naît corporelle et devient spirituelle en se perfectionnant : quand elle est assez mûre, elle quitte le corps comme le fruit mûr quitte la branche.",
    boece:
      "La Fortune peut tout prendre, jusqu'à la vie. Mais elle ne peut ôter à l'âme ce qui est son bien propre. Dans ma prison, attendant l'exécution, j'ai appris que ce qui est éternel ne nous est pas retiré par la mort.",
    plotin:
      "Quand l'âme quitte le corps, elle ne périt pas : elle retourne vers ce dont elle provient. Le philosophe s'y exerce dès cette vie, en se détachant du sensible pour s'unir à l'Intellect, et parfois, pour un instant, à l'Un.",
    shankara:
      "Ce qui naît et meurt, c'est le corps et l'individu apparent. Le soi véritable, l'atman, n'est pas né et ne mourra pas : il est le témoin qui voit passer la naissance et la mort comme des images sur un écran.",
  },
  dieu: {
    "ibn-arabi":
      "J'étais un trésor caché, et j'ai aimé être connu : alors j'ai créé le monde. Tout ce qui existe est une manifestation du Réel, qui se voit lui-même dans le miroir des créatures. Il n'y a qu'une seule existence, et ses formes sont innombrables.",
    plotin:
      "L'Un est au-delà de tout ce qu'on peut dire, au-delà même de l'être. On ne le connaît pas par la pensée qui divise, mais par une union où l'âme se dépouille de tout. Retranche tout.",
    "al-kindi":
      "Le monde n'est pas éternel : il a été créé de rien, dans le temps, par l'Un véritable. La philosophie première est la connaissance de la Cause première, et elle ne contredit pas la révélation : elle en est la servante éclairée.",
    ockham:
      "On ne peut démontrer par la raison seule que Dieu est unique, infini ou créateur : ces vérités sont tenues par la foi. La théologie n'est pas une science au sens strict, et c'est la vouloir telle qui la rend présomptueuse.",
    "mulla-sadra":
      "Dieu est l'existence pure, la lumière dont toutes les autres sont des degrés. Plus une chose existe intensément, plus elle est proche de lui. Le chemin de la connaissance et celui de l'élévation spirituelle ne font qu'un.",
    "william-james":
      "Les expériences religieuses ont une réalité pour ceux qui les vivent, et elles transforment des vies : c'est par leurs fruits, non par leurs racines, qu'il faut les juger. Sur ces questions où l'on ne peut attendre de preuve, nous avons le droit de croire.",
    bruno:
      "Dieu n'est pas un moteur hors du monde : il est l'âme infinie de l'univers infini, présente en toutes choses. Le monde infini est le seul miroir digne d'une puissance infinie.",
    heloise:
      "Je n'ai jamais redouté d'offenser Dieu, mais toi, Abélard. Dieu le sait : c'est par amour pour toi, non pour lui, que j'ai pris le voile. La religion sans l'intention droite n'est qu'un habit.",
  },
  justice: {
    machiavel:
      "Les bonnes lois naissent de la bonne éducation, la bonne éducation des bonnes lois, et les bonnes lois de ces tumultes que beaucoup condamnent inconsidérément. C'est le conflit entre les grands et le peuple qui a fait la liberté de Rome.",
    averroes:
      "La loi révélée vise le bien de tous, mais les hommes ne l'entendent pas tous de la même façon : les uns par la démonstration, d'autres par la dialectique, la plupart par la rhétorique. Une cité juste parle à chacun selon sa capacité, sans priver personne du vrai.",
    maimonide:
      "Il y a huit degrés dans la charité. Le plus haut est d'aider un homme à se suffire à lui-même : lui donner un travail, lui prêter, s'associer avec lui, pour qu'il n'ait plus besoin de personne. La justice vise l'autonomie, non la dépendance.",
    derrida:
      "Le droit est déconstructible, et c'est heureux : il peut être amélioré, critiqué, transformé. Mais la justice, elle, n'est pas déconstructible : elle est l'exigence infinie, toujours à venir, au nom de laquelle on critique le droit.",
    rawls:
      "La justice est la première vertu des institutions sociales, comme la vérité est celle des systèmes de pensée. Une loi, si efficace soit-elle, doit être réformée ou abolie si elle est injuste. Chaque personne possède une inviolabilité que même le bien-être de la société ne peut outrepasser.",
    mozi:
      "Le Ciel veut que les hommes s'aiment et s'entraident ; il ne veut pas que les grands oppriment les petits ni que les forts pillent les faibles. Il faut promouvoir les hommes de valeur, quelle que soit leur naissance.",
    ricoeur:
      "La visée éthique, c'est la visée de la vie bonne, avec et pour autrui, dans des institutions justes. La justice étend aux anonymes de la société ce que l'amitié donne au prochain.",
  },
  verite: {
    democrite:
      "En réalité, nous ne savons rien, car la vérité est au fond du puits. Le doux, l'amer, le chaud, le froid existent par convention ; en vérité, il n'y a que les atomes et le vide. Les sens nous donnent une connaissance bâtarde ; seule la raison donne la connaissance légitime.",
    husserl:
      "Retour aux choses mêmes ! Avant de construire des théories, il faut décrire ce qui se donne à la conscience, tel qu'il se donne. Je suspends mes jugements sur l'existence du monde, non pour en douter, mais pour voir comment le sens se constitue.",
    averroes:
      "Le vrai ne contredit pas le vrai, il s'accorde avec lui et témoigne en sa faveur. Si la démonstration conduit à une conclusion qui semble contraire à l'Écriture, c'est que l'Écriture doit être interprétée.",
    "al-kindi":
      "Il ne faut pas avoir honte de reconnaître la vérité et de l'acquérir, d'où qu'elle vienne. Celui qui cherche la vérité ne doit rien estimer au-dessus d'elle, ni mépriser ceux qui la lui transmettent.",
    hypatie:
      "Aucun de mes livres ne nous est parvenu : je suis connue par les lettres de mon élève Synésios et le récit de ma mort. Ce qu'on rapporte de mon enseignement, c'est l'exigence de la démonstration, en géométrie comme en astronomie : la vérité se montre, elle ne s'impose pas par la force.",
    derrida:
      "Il n'y a pas de hors-texte : on n'accède jamais à une présence pure, sans signes ni interprétation. Le sens est toujours différé, renvoyé d'un signe à l'autre. Cela ne veut pas dire que tout se vaut, mais que la vérité exige une lecture infinie.",
    nishida:
      "Dans l'expérience pure, avant que je pense « je vois une fleur », il y a seulement la couleur, le son, la présence. La séparation du sujet et de l'objet vient après. La vérité première est cette expérience indivise.",
  },
  connaissance: {
    husserl:
      "Toute conscience est conscience de quelque chose. Connaître, ce n'est pas avoir des images des choses dans la tête, c'est viser les choses elles-mêmes à travers des vécus. La phénoménologie décrit ces visées pour fonder toute science.",
    "william-james":
      "La conscience n'est pas une chaîne de morceaux : c'est un courant, un flux continu. Nos idées ne sont pas des copies du réel, mais des instruments pour nous y orienter : une idée vraie est une idée qui nous mène à bon port.",
    ockham:
      "La connaissance commence par l'intuition des choses singulières : je vois ce chêne, cet homme. Les idées générales ne sont pas des réalités cachées dans les choses, mais des signes que l'esprit forme pour les désigner.",
    "thomas-d-aquin":
      "Rien n'est dans l'intellect qui n'ait d'abord été dans les sens. L'intellect abstrait des choses sensibles leur forme intelligible. La vérité est l'adéquation de l'intellect et de la chose.",
    averroes:
      "Il faut étudier les livres des Anciens, et ce qui s'y trouve de conforme au vrai, l'accepter avec joie et reconnaissance. L'intellect humain atteint l'universel en s'unissant à l'intellect qui est commun à tous les hommes.",
    "wang-yangming":
      "Il n'y a pas de principe des choses hors du cœur. J'ai passé sept jours à scruter des bambous pour en découvrir le principe, et je suis tombé malade : c'est en moi que se trouve le savoir du bien. Connaître et agir ne font qu'un.",
  },
  morale: {
    "wang-yangming":
      "Chacun possède en son cœur la connaissance innée du bien, le liangzhi. Le voleur lui-même a honte d'être appelé voleur. Il ne s'agit pas d'apprendre la morale dans les livres, mais d'étendre cette connaissance innée à chaque action.",
    heloise:
      "Ce n'est pas l'acte qui fait la faute, c'est l'intention. On me loue pour ma chasteté, mais Dieu voit le cœur : il ne juge pas ce qui se fait, mais l'esprit dans lequel on le fait.",
    "thomas-d-aquin":
      "Le premier précepte de la loi naturelle est qu'il faut faire le bien et éviter le mal. Tout ce que la raison saisit naturellement comme bon pour l'homme, conserver sa vie, connaître la vérité, vivre en société, relève de cette loi.",
    murdoch:
      "La liberté n'est pas d'abord le choix au moment décisif : nos choix sont déjà préparés par la qualité de notre attention. Une belle-mère apprend à regarder sa belle-fille avec justesse et amour : rien ne change au-dehors, et pourtant tout a changé moralement.",
    levinas:
      "Avant même que je décide quoi que ce soit, autrui me regarde et m'oblige. La morale ne commence pas par mes principes, mais par la rencontre du visage nu, sans défense, qui me dit : tu ne tueras point.",
    ricoeur:
      "Entre l'éthique de la vie bonne et la morale du devoir, il y a la sagesse pratique : décider en situation, quand les règles entrent en conflit. Il faut savoir que la norme est universelle, et que le cas est singulier.",
    nagarjuna:
      "Rien n'existe par soi : celui qui le voit perd l'attachement qui nourrit l'égoïsme. La compassion naît de la vacuité comprise, car si je ne suis pas un soi séparé, la souffrance des autres n'est pas étrangère à la mienne.",
  },
  politique: {
    erasme:
      "Le prince chrétien doit gouverner pour le bien de son peuple, non pour sa gloire. Il est le père de la patrie, non son propriétaire. La guerre doit être le dernier recours, et la paix le premier souci.",
    "christine-de-pizan":
      "Le bon prince doit aimer le bien commun plus que son profit. Il doit écouter les trois états du royaume, protéger les pauvres et les veuves, et préférer la sagesse à la force.",
    "al-ghazali":
      "La religion et le pouvoir sont jumeaux : la religion est le fondement, le pouvoir le gardien. Ce qui n'a pas de fondement s'écroule ; ce qui n'a pas de gardien est perdu.",
    diderot:
      "Aucun homme n'a reçu de la nature le droit de commander aux autres. La liberté est un présent du ciel, et chaque individu de la même espèce a le droit d'en jouir aussitôt qu'il jouit de la raison.",
    wiredu:
      "Dans la tradition ashanti, les décisions étaient prises par consensus : on discutait jusqu'à ce que chacun puisse accepter la décision, sans qu'une majorité écrase une minorité. Une démocratie non partisane, fondée sur le consensus, est une ressource que l'Afrique peut offrir.",
    deleuze:
      "Nous entrons dans les sociétés de contrôle, qui ne fonctionnent plus par enfermement mais par contrôle continu et communication instantanée. On n'a plus besoin de murs : les codes, les mots de passe, les données suffisent.",
    "william-james":
      "Il faut trouver l'équivalent moral de la guerre : une cause qui exige le même courage, la même discipline et le même dévouement, mais au service de la vie et non de la destruction.",
  },
  autrui: {
    ricoeur:
      "Soi-même comme un autre : je ne me comprends qu'à travers l'autre, et je découvre en moi une part d'altérité. La reconnaissance mutuelle est un don, non une lutte.",
    murdoch:
      "L'amour est la perception extrêmement difficile que quelque chose d'autre que soi est réel. Aimer, c'est sortir de soi pour voir l'autre tel qu'il est, non tel que nos désirs le dessinent.",
    mencius:
      "Traite les vieillards de ta famille comme il convient, puis étends ce respect aux vieillards des autres familles. Prends soin de tes enfants, puis étends ce soin aux enfants des autres. Ainsi, le monde tiendra dans le creux de ta main.",
    mozi:
      "Si chacun aimait les autres comme lui-même, qui serait encore cruel ? Les désordres du monde viennent de ce qu'on aime sa famille et pas celle des autres, son pays et pas celui des autres.",
    "wang-yangming":
      "L'homme de grande humanité forme un seul corps avec le ciel, la terre et les dix mille êtres. Voir un enfant tomber dans un puits, entendre un oiseau crier de détresse, briser une tuile même : le cœur en est touché, car il ne fait qu'un avec tout.",
    derrida:
      "L'hospitalité inconditionnelle consiste à accueillir l'arrivant sans lui demander son nom, sans condition. Elle est impossible à réaliser entièrement, mais c'est elle qui doit inspirer nos lois, toujours conditionnelles, sur l'accueil des étrangers.",
  },
  amour: {
    plotin:
      "L'âme aime la beauté parce qu'elle y reconnaît quelque chose de son origine. Tout amour, même pour un corps, est un écho de l'amour pour l'Un : il faut remonter de la beauté qu'on voit à celle qu'on ne voit pas.",
    "christine-de-pizan":
      "On accuse les femmes d'inconstance et de tromperie en amour, mais ce sont les hommes qui écrivent les livres. Que les femmes écrivent à leur tour, et l'on verra qui trompe qui.",
  },
  temps: {
    "mulla-sadra":
      "Le temps n'est pas un cadre extérieur où les choses changeraient : il est la mesure du mouvement même de leur substance. Le monde se renouvelle à chaque instant ; rien ne reste identique d'un moment à l'autre.",
    husserl:
      "Le présent vécu n'est pas un point : il retient ce qui vient de passer et anticipe ce qui va venir. Quand j'écoute une mélodie, la note passée résonne encore, et la suivante est déjà attendue. C'est ainsi que la conscience fait l'unité du temps.",
    parmenide:
      "L'être n'était pas, il ne sera pas, puisqu'il est maintenant, tout entier ensemble, un et continu. Le passé et l'avenir ne sont que des noms donnés par les mortels à ce qu'ils croient changer.",
  },
  soi: {
    amo:
      "L'âme humaine est une substance purement active et immatérielle : elle comprend, elle veut, elle juge. Mais elle ne pâtit pas, elle ne sent pas. Ce que j'appelle moi, ce n'est pas un faisceau de sensations : c'est l'esprit qui agit par intention et par raison.",
    husserl:
      "Il faut revenir à l'ego transcendantal : le moi qui vit ses expériences et donne sens au monde. Pas le moi psychologique, objet parmi d'autres, mais la source même du sens.",
    "ibn-arabi":
      "Qui se connaît soi-même connaît son Seigneur. Le moi n'est pas une forteresse fermée : il est un miroir où le Réel se contemple. Plus on se connaît, moins on se croit séparé.",
    dogen:
      "Étudier la Voie, c'est s'étudier soi-même ; s'étudier soi-même, c'est s'oublier soi-même ; s'oublier soi-même, c'est être éveillé par les dix mille choses.",
    nagarjuna:
      "Le soi n'est ni identique aux agrégats ni différent d'eux. Cherche-le partout : tu ne trouveras aucun noyau fixe. Comprendre cela n'est pas une perte, c'est une délivrance.",
    wiredu:
      "En akan, l'okra, le sunsum et le corps ne correspondent pas à la distinction occidentale entre l'esprit et la matière. Avant de demander si l'esprit est distinct du corps, il faut vérifier que la question se pose dans notre propre langue.",
    deleuze:
      "Le moi n'est pas une unité stable : il est fait de multiplicités, de flux, de devenirs. Il ne s'agit pas de se trouver, mais de se défaire de l'identité fixe pour devenir autre.",
  },
  education: {
    hypatie:
      "À Alexandrie, j'enseignais la géométrie, l'astronomie et la philosophie de Platon et d'Aristote à qui voulait apprendre, chrétiens ou païens. Synésios, mon élève devenu évêque, m'appelait encore « mère, sœur, maîtresse ». Enseigner, c'était transmettre une méthode, non un camp.",
    "christine-de-pizan":
      "Si l'on avait coutume de mettre les petites filles à l'école et qu'on leur fît apprendre les sciences comme aux garçons, elles apprendraient aussi parfaitement et comprendraient les subtilités de tous les arts et de toutes les sciences.",
    "ibn-khaldoun":
      "La sévérité envers les élèves leur nuit : elle les rend fourbes et paresseux, et leur ôte l'énergie et l'esprit d'initiative. L'enseignement doit procéder par degrés, du simple au complexe, en revenant plusieurs fois sur la matière.",
    erasme:
      "Il faut rendre l'étude aimable : l'enfant apprend mieux par le jeu et l'affection que par les coups. Un maître brutal fait haïr les lettres pour toute la vie.",
    "al-farabi":
      "L'éducation doit former à la fois l'intelligence et les mœurs : on instruit par la démonstration ceux qui en sont capables, et par la persuasion et les images ceux qui ne le sont pas. Tout le monde doit pouvoir accéder au bonheur selon sa mesure.",
  },
  sagesse: {
    "al-farabi":
      "La philosophie est la science des êtres en tant qu'ils sont, et elle est mère de toutes les sciences. Elle conduit au bonheur suprême, mais elle doit aussi descendre dans la cité, sinon elle reste vaine.",
    zhuangzi:
      "La nasse sert à prendre le poisson : une fois le poisson pris, on oublie la nasse. Les mots servent à saisir le sens : une fois le sens saisi, on oublie les mots. Où trouverai-je un homme qui a oublié les mots, pour pouvoir parler avec lui ?",
    "zera-yacob":
      "Celui qui cherche la vérité doit tout examiner par lui-même, et non accepter ce que disent les prêtres ou les livres. Dieu nous a donné l'intelligence : c'est en l'utilisant que nous honorons le Créateur.",
    nishida:
      "Le savoir le plus haut n'est pas un regard extérieur sur les choses, mais l'éveil à soi qui est en même temps éveil au monde. Philosopher, c'est descendre jusqu'au fond où le moi et le monde ne font plus deux.",
    machiavel:
      "Le soir venu, je rentre chez moi et j'entre dans mon cabinet. Sur le seuil, je quitte mes habits de tous les jours, couverts de boue, et je revêts des habits de cour. Ainsi vêtu, j'entre dans les cours antiques des hommes de l'Antiquité, et je n'ai pas honte de parler avec eux.",
    deleuze:
      "La philosophie est l'art de former, d'inventer, de fabriquer des concepts. Un concept n'est pas une idée générale : il répond à un problème, et il change quand le problème change.",
  },
  langage: {
    ockham:
      "Les mots ne signifient pas des essences cachées, mais des choses singulières, par l'intermédiaire des concepts. Beaucoup de faux problèmes métaphysiques viennent de ce qu'on prend des noms pour des choses.",
    derrida:
      "On a toujours préféré la parole vivante à l'écriture, comme si la voix était plus proche de la pensée. Mais la parole est déjà une écriture : un jeu de différences, de traces, où le sens n'est jamais tout à fait présent.",
    heraclite:
      "Le maître dont l'oracle est à Delphes ne dit ni ne cache : il fait signe. Ce logos, bien qu'il soit commun, les hommes ne le comprennent pas, ni avant de l'avoir entendu ni après.",
    husserl:
      "Une expression a un sens même si son objet n'existe pas : « le cercle carré » signifie quelque chose, même si rien ne lui correspond. Il faut distinguer le vouloir-dire, qui vise, et le remplissement, qui donne la chose.",
  },
  nature: {
    bruno:
      "La nature n'est pas une machine morte, mais un être vivant, animé, infini. Chaque chose, même la plus petite, participe à l'âme du monde. Il n'y a pas un seul monde clos, mais des mondes innombrables.",
    mencius:
      "La montagne du Bœuf était autrefois couverte d'arbres magnifiques ; à force d'être coupée et broutée, elle est devenue chauve. Les gens croient qu'elle n'a jamais eu de forêts. Il en va de même de la nature humaine : sa bonté originelle a été abîmée, non absente.",
    dogen:
      "Les montagnes marchent, les eaux parlent le dharma. Les monts et les fleuves d'aujourd'hui sont la manifestation de la voie des anciens bouddhas. Il n'y a pas d'éveil hors de la nature.",
  },
  desir: {
    "ibn-arabi":
      "Le désir de l'amant pour l'aimé est le reflet du désir du Réel de se faire connaître. Nul ne désire autre chose que Dieu, même celui qui croit désirer une créature : il aime la beauté divine sous un voile.",
    deleuze:
      "Le désir n'est pas un manque, ni un plaisir à atteindre : il est production, agencement. On ne désire jamais quelque chose seul, on désire dans un ensemble. La psychanalyse a enfermé le désir dans le théâtre familial ; il faut lui rendre son usine.",
  },
  sens: {
    heloise:
      "Toute ma vie s'est jouée dans un amour que l'on a voulu me faire regretter. Je ne puis me repentir de ce que je n'ai pas cessé de vouloir. Il y a plus de sens dans une fidélité vraie que dans une pénitence feinte.",
    boece:
      "La Providence voit tout d'un seul regard éternel, comme d'un sommet on voit à la fois tout le chemin. Ce qui nous semble hasard aveugle a un ordre, même si nous ne le voyons pas d'en bas.",
    murdoch:
      "Le bien est quelque chose qui nous attire hors de nous, comme le soleil de la caverne de Platon. Il n'a pas de but, il ne sert à rien : c'est justement pourquoi il donne son sens à tout le reste.",
    "william-james":
      "Ces paroles mêmes : la vie vaut-elle d'être vécue ? la réponse dépend du vivant. Croyez que la vie vaut d'être vécue, et votre croyance aidera à faire que ce soit vrai.",
  },
  technique: {
    deleuze:
      "Les sociétés de contrôle opèrent par machines de troisième espèce, machines informatiques et ordinateurs. Nous ne sommes plus des individus mais des « dividuels », des données, des échantillons, des marchés.",
    russell:
      "La science peut nous donner le pouvoir ; elle ne peut pas nous dire quoi en faire. Elle a doublé notre puissance destructrice sans doubler notre sagesse. Il faut que la sagesse grandisse aussi vite que le savoir.",
  },
  violence: {
    "ibn-arabi":
      "Celui qui voit le Réel dans toute chose ne peut haïr la créature, car c'est le Créateur qu'il blesserait en elle. Mon cœur est devenu capable de toutes les formes : il n'y a pas de place pour la guerre des croyances.",
    machiavel:
      "Un prince doit savoir user de la bête et de l'homme. Les cruautés nécessaires doivent être commises d'un seul coup, au début, pour n'avoir pas à les renouveler ; les bienfaits, peu à peu, pour qu'on les savoure mieux.",
    levinas:
      "Le visage d'autrui est ce qui résiste au meurtre : il est nu, sans défense, et c'est cette nudité même qui me commande de ne pas tuer. La guerre suspend la morale ; la paix commence quand je réponds au visage.",
  },
  argent: {
    "thomas-d-aquin":
      "Prêter à intérêt, c'est vendre ce qui n'existe pas, ou vendre deux fois la même chose : c'est une injustice. L'argent a été inventé pour faciliter les échanges, non pour engendrer de l'argent.",
  },
  etre: {
    parmenide:
      "Il faut dire et penser que l'être est : car l'être est, et le néant n'est pas. Ne laisse pas l'habitude t'entraîner sur la voie de l'opinion, à suivre des yeux qui ne voient pas et des oreilles qui résonnent.",
    "thomas-d-aquin":
      "En toute créature, l'essence et l'existence sont distinctes : être homme n'implique pas d'exister. En Dieu seul, l'essence est l'existence même : il est l'Être subsistant par soi, « Celui qui est ».",
    democrite:
      "Rien ne naît de rien, et rien ne retourne au néant. Il n'existe que les atomes, indivisibles et éternels, et le vide où ils se meuvent. Les choses que nous voyons naître et périr ne sont que des assemblages et des séparations d'atomes.",
  },
  raisonnement: {
    hypatie:
      "On rapporte que je commentai les Coniques d'Apollonius et que j'aidai mon père Théon à éditer l'Almageste de Ptolémée. La démonstration mathématique était pour nous l'école de la pensée claire.",
    maimonide:
      "Ne crois pas une chose parce que tu l'as trouvée écrite dans un livre : les fous aussi écrivent des livres. L'homme ne doit croire que ce qu'il saisit par la raison, ce que ses sens perçoivent, ou ce qu'il reçoit d'une tradition digne de foi.",
    "al-farabi":
      "La logique est à la raison ce que la grammaire est au langage : elle donne les règles qui permettent de distinguer le vrai du faux, comme la grammaire distingue le correct de l'incorrect. Elle ne dépend d'aucune langue particulière.",
  },
  culture: {
    "al-kindi":
      "Nous ne devons pas rougir de prendre la vérité chez les Grecs, même s'ils sont d'un autre peuple et d'une autre foi. Ceux qui ont cherché le vrai avant nous sont nos parents et nos associés dans cette quête.",
    maimonide:
      "Écoute la vérité de celui qui l'a dite, quel qu'il soit. J'ai lu Aristote et les philosophes arabes, et j'en ai tiré de quoi guider les perplexes de mon peuple, sans renier ni la Loi ni la raison.",
  },
  egalite: {
    "christine-de-pizan":
      "J'ai vu tant de livres dire du mal des femmes que j'en suis venue à douter de mon sexe. Mais Raison, Droiture et Justice me sont apparues : elles m'ont montré que ces livres mentent, et m'ont aidée à bâtir une Cité des Dames où les femmes de valeur trouvent refuge.",
    murdoch:
      "La vraie humilité n'est pas de se rabaisser, mais de cesser de se croire le centre du monde. Voir qu'autrui est aussi réel que moi est la base de tout respect, et de toute égalité vécue.",
  },
  esperance: {
    erasme:
      "La folie elle-même fait vivre les hommes : sans un brin d'illusion, sans un peu d'espérance déraisonnable, qui se marierait, qui aurait des enfants, qui entreprendrait quoi que ce soit ? Mieux vaut sourire de notre folie que la condamner.",
    ricoeur:
      "L'espérance n'est pas un savoir sur l'avenir : c'est une manière de tenir face à ce qui menace. Malgré le mal, il y a toujours encore la possibilité de recommencer, de pardonner, de promettre.",
  },
  mal: {
    "mulla-sadra":
      "Le mal n'est pas une existence, mais un manque d'existence : la cécité est privation de la vue, l'ignorance privation de la connaissance. Plus une chose est, moins elle est mauvaise ; tout ce qui existe est bon en tant qu'il existe.",
    ricoeur:
      "Le mal est un scandale que la pensée ne peut entièrement résoudre. Ce qui reste possible, c'est d'agir contre lui, et de consoler. Avant d'être un problème, le mal est une plainte, et il faut d'abord l'entendre.",
  },
  emotions: {
    "william-james":
      "Nous ne pleurons pas parce que nous sommes tristes : nous sommes tristes parce que nous pleurons. L'émotion est la perception des changements de notre corps. Change ton attitude corporelle, et ton humeur suivra.",
  },
  histoire: {
    machiavel:
      "Qui veut prévoir l'avenir doit consulter le passé, car les événements de ce monde ont en tout temps une ressemblance avec ceux qui les ont précédés. Les hommes, animés des mêmes passions, produisent nécessairement les mêmes effets.",
  },
  corps: {
    husserl:
      "Mon corps propre, le Leib, n'est pas un corps parmi d'autres, le Körper que la physique étudie : il est l'organe de ma perception, le point zéro de mon orientation. Quand ma main touche l'autre, le corps se découvre à la fois touchant et touché.",
  },
};
