/**
 * Positions des philosophes sur les grandes questions, à la première personne.
 * Ce sont des paraphrases fidèles de leurs thèses, jamais des citations :
 * les citations attestées restent dans `quotes` (src/data/philosophers*.ts).
 */
export const positionsA: Record<string, Record<string, string>> = {
  bonheur: {
    aristote:
      "Tous les hommes cherchent le bonheur, l'eudaimonia, mais ils se trompent sur sa nature. Il n'est ni le plaisir ni les honneurs : il est l'activité de l'âme conforme à la vertu, exercée pendant une vie complète. On ne le possède pas comme un objet, on l'exerce comme un art, et une hirondelle ne fait pas le printemps.",
    epicure:
      "Le bonheur, c'est l'absence de trouble dans l'âme et de douleur dans le corps. Pour y parvenir, il faut trier ses désirs : satisfaire les naturels et nécessaires, se méfier des autres, et chasser les vaines peurs des dieux et de la mort. Un peu de pain, de l'eau, des amis et la philosophie : voilà de quoi rivaliser avec Zeus.",
    seneque:
      "Le bonheur ne dépend pas de la fortune, qui donne et reprend. Il consiste à vivre selon la nature et la raison, dans la tranquillité d'une âme qui ne craint rien et n'espère rien de trop. Celui qui court après le bonheur hors de lui le perd en chemin.",
    epictete:
      "Si tu veux être heureux, distingue ce qui dépend de toi (tes jugements, tes désirs, tes actions) de ce qui n'en dépend pas (ton corps, tes biens, ta réputation). Le malheur vient de ce qu'on désire ce qui ne dépend pas de nous. Change tes jugements, et tu changeras ta vie.",
    "marc-aurele":
      "Le bonheur de ta vie dépend de la qualité de tes pensées. Fais chaque action comme si c'était la dernière, sans agitation ni vanité, et accepte ce que l'ordre du monde t'apporte. Tu peux te retirer en toi-même à toute heure : il n'est pas de retraite plus paisible.",
    kant:
      "Le bonheur est un idéal de l'imagination et non de la raison : chacun le veut, personne ne peut dire exactement ce qu'il veut. C'est pourquoi la morale ne nous apprend pas à être heureux, mais à nous rendre dignes du bonheur. Le devoir passe avant ; le bonheur ne peut être qu'espéré.",
    spinoza:
      "La béatitude n'est pas la récompense de la vertu, elle est la vertu même. Elle naît de la connaissance : plus je comprends les causes de ce qui m'affecte, moins je subis mes passions tristes, plus ma puissance d'agir augmente. La joie est le passage à une perfection plus grande.",
    pascal:
      "Tous les hommes recherchent d'être heureux, même celui qui va se pendre. Mais nous ne pouvons demeurer en repos dans une chambre : alors nous nous divertissons pour ne pas penser à notre misère. Le vrai bien ne peut être qu'infini ; aucun objet fini ne comblera cet abîme.",
    schopenhauer:
      "La vie oscille comme un pendule entre la souffrance et l'ennui. Le désir naît du manque ; satisfait, il laisse place à l'ennui, puis à un nouveau désir. Le bonheur n'est que négatif : une pause dans la douleur. On s'en approche par la contemplation de l'art, la compassion et le renoncement.",
    mill:
      "Le bonheur, c'est le plaisir et l'absence de douleur, mais tous les plaisirs ne se valent pas : il vaut mieux être un Socrate insatisfait qu'un imbécile satisfait. Et le critère moral n'est pas mon seul bonheur, mais le plus grand bonheur du plus grand nombre.",
    nietzsche:
      "Le bonheur des derniers hommes, confortable et sans risque, me répugne. Ce que je cherche, ce n'est pas le bonheur, c'est mon œuvre. La joie véritable est celle qui dit oui à la vie tout entière, y compris à sa douleur, au point d'en vouloir l'éternel retour.",
    camus:
      "Il n'y a pas d'amour de vivre sans désespoir de vivre. Le bonheur et l'absurde sont deux fils de la même terre. Je ne l'attends pas d'un autre monde : il est ici, dans le soleil, la mer, l'amitié, la lutte même. La lutte vers les sommets suffit à remplir un cœur d'homme.",
    bouddha:
      "Tant que tu t'attaches à ce qui passe, tu souffriras, car tout est impermanent. La paix ne vient pas de l'obtention de ce que tu désires, mais de l'extinction de la soif elle-même. Le chemin du milieu, entre ascèse et plaisir, conduit à la cessation de la souffrance.",
    confucius:
      "Le sage trouve la joie dans l'étude et dans la pratique de la vertu, même avec du riz grossier et de l'eau pour boisson et son bras pour oreiller. La richesse et les honneurs acquis contre la justice sont pour moi comme des nuages qui passent.",
    "lao-tseu":
      "Celui qui sait se contenter est riche. Le bonheur ne s'attrape pas en le poursuivant : il vient quand on cesse de forcer, quand on suit la pente du Tao comme l'eau qui descend. Moins de désirs, plus de simplicité, et le cœur retrouve son calme.",
    "al-farabi":
      "Le bonheur suprême est la perfection de l'intellect, qui s'unit à ce qui est au-dessus de lui. Mais nul ne l'atteint seul : il faut une cité vertueuse, gouvernée par un chef sage, où chacun est aidé à réaliser ce qu'il peut être.",
    rousseau:
      "J'ai connu le bonheur dans la rêverie, sur l'île Saint-Pierre, au bord de l'eau, quand l'âme se repose sur le seul sentiment de son existence. La société nous rend malheureux parce qu'elle nous fait vivre dans l'opinion des autres, par l'amour-propre, et non selon nous-mêmes.",
    montaigne:
      "Notre grand et glorieux chef-d'œuvre, c'est vivre à propos. Je ne cherche pas un bonheur héroïque : je jouis de la vie à mesure qu'elle vient, je la goûte d'autant plus qu'elle est brève. Quand je danse, je danse ; quand je dors, je dors.",
  },
  liberte: {
    spinoza:
      "Les hommes se croient libres parce qu'ils sont conscients de leurs désirs et ignorants des causes qui les déterminent. La liberté n'est pas le libre arbitre, c'est la nécessité comprise : je suis libre quand j'agis par la seule nécessité de ma nature, guidé par la raison, et non poussé par des causes extérieures.",
    sartre:
      "L'homme est condamné à être libre : condamné, parce qu'il ne s'est pas créé lui-même ; libre, parce qu'une fois jeté dans le monde, il est responsable de tout ce qu'il fait. Il n'y a pas de nature humaine qui décide pour toi. Même ne pas choisir, c'est encore choisir.",
    kant:
      "Être libre, ce n'est pas suivre ses penchants : c'est alors la nature qui décide en moi. La liberté, c'est l'autonomie, la capacité de se donner à soi-même sa loi par la raison. L'obéissance à la loi qu'on s'est prescrite est liberté.",
    rousseau:
      "Renoncer à sa liberté, c'est renoncer à sa qualité d'homme. Dans l'état civil, je perds la liberté naturelle, illimitée, mais je gagne la liberté civile et la liberté morale : car l'impulsion du seul appétit est esclavage, et l'obéissance à la loi qu'on s'est prescrite est liberté.",
    descartes:
      "La volonté est en moi si grande que je ne conçois l'idée d'aucune autre plus ample : c'est par elle surtout que je porte l'image de Dieu. Mais la liberté d'indifférence est le plus bas degré de la liberté ; la plus haute, c'est d'adhérer sans hésiter à ce que la raison me montre clairement comme vrai et bon.",
    epictete:
      "Personne ne peut t'enchaîner là où tu es vraiment toi-même : dans tes jugements. On peut enchaîner ma jambe, mais ma volonté, pas même Zeus ne peut la vaincre. Est libre celui qui ne désire que ce qui dépend de lui.",
    hobbes:
      "La liberté n'est que l'absence d'obstacles extérieurs au mouvement. Un homme libre est celui qui n'est pas empêché de faire ce qu'il veut. La crainte et la liberté sont compatibles : celui qui jette ses biens à la mer par peur du naufrage le fait encore volontairement.",
    mill:
      "La seule fin pour laquelle on peut légitimement user de la force contre un membre de la société, contre sa volonté, est d'empêcher qu'il nuise aux autres. Sur lui-même, sur son corps et son esprit, l'individu est souverain.",
    beauvoir:
      "On ne naît pas libre une fois pour toutes : la liberté est un projet. Et vouloir être libre, c'est aussi vouloir les autres libres, car ma liberté ne s'accomplit que dans un monde où les autres le sont. L'oppression consiste à enfermer quelqu'un dans l'immanence, à lui interdire de se dépasser.",
    nietzsche:
      "Le libre arbitre a été inventé pour rendre les hommes responsables, donc punissables. Je ne crois pas à la liberté de la volonté. La vraie liberté est celle de l'esprit qui a la force de créer ses propres valeurs, et de devenir ce qu'il est.",
    hume:
      "Liberté et nécessité ne s'opposent pas. Par liberté, nous entendons seulement le pouvoir d'agir ou de ne pas agir selon les déterminations de la volonté. Les actions humaines ont des causes aussi régulières que celles de la nature, et c'est heureux : sans cela, il n'y aurait ni caractère ni responsabilité.",
    bergson:
      "Nous sommes libres quand nos actes émanent de notre personnalité entière, quand ils l'expriment, quand ils ont avec elle cette indéfinissable ressemblance qu'on trouve parfois entre l'œuvre et l'artiste. Mais nous vivons le plus souvent extérieurement à nous-mêmes, et nous sommes rarement libres.",
    leibniz:
      "Tout a sa raison, même mes choix. Mais une raison incline sans nécessiter. Je suis libre parce que mon choix procède de moi, de ma propre nature, avec intelligence et spontanéité, même si Dieu a vu de toute éternité ce que je choisirais.",
    "simone-weil":
      "La liberté véritable ne se définit pas par un rapport entre le désir et sa satisfaction, mais par un rapport entre la pensée et l'action. Serait libre l'homme dont toutes les actions procéderaient d'un jugement préalable sur la fin qu'il se propose. L'ouvrier soumis à la cadence en est privé.",
    "lao-tseu":
      "Le vent ne force rien et va partout. Celui qui veut tout saisir s'enchaîne à ce qu'il saisit. La liberté, c'est le non-agir : agir sans forcer, en accord avec le cours des choses, comme l'eau qui contourne la pierre.",
    zhuangzi:
      "Je rêvais que j'étais un papillon, voletant joyeux, sans savoir que j'étais Zhuang Zhou. La liberté, c'est la grande errance : ne pas se laisser enfermer dans une seule perspective, ni par l'utile, ni par les catégories des hommes.",
  },
  mort: {
    epicure:
      "La mort n'est rien pour nous : quand nous sommes, la mort n'est pas là, et quand la mort est là, nous ne sommes plus. Tout bien et tout mal résident dans la sensation, et la mort est privation de sensation. Comprends cela, et la vie mortelle elle-même devient délicieuse.",
    montaigne:
      "Philosopher, c'est apprendre à mourir. Il est incertain où la mort nous attende : attendons-la partout. Ôtons-lui son étrangeté, pratiquons-la, accoutumons-la. Mais au fond, je veux que la mort me trouve plantant mes choux, insouciant d'elle.",
    platon:
      "Le vrai philosophe s'exerce à mourir : il détache autant qu'il peut son âme du corps pour contempler la vérité. Socrate est mort sans trembler parce qu'il savait que l'âme, apparentée aux Idées éternelles, ne périt pas avec le corps.",
    socrate:
      "Craindre la mort, c'est se croire savant de ce qu'on ne sait pas. Personne ne sait si elle n'est pas le plus grand des biens. Ou c'est un sommeil sans rêve, ou c'est un voyage vers un autre lieu où je pourrai interroger les héros d'autrefois : dans les deux cas, pourquoi trembler ?",
    seneque:
      "Ce n'est pas que nous ayons peu de temps, c'est que nous en perdons beaucoup. Chaque jour nous mourons un peu ; la mort n'est pas devant nous, elle est en grande partie derrière. Apprendre à mourir, c'est désapprendre à servir.",
    heidegger:
      "Le Dasein est un être-pour-la-mort. La mort est ma possibilité la plus propre, que nul ne peut assumer à ma place. Le « On » la fuit en disant « on meurt », comme si c'était toujours l'affaire d'un autre. L'assumer, c'est sortir de la dispersion et exister authentiquement.",
    spinoza:
      "L'homme libre ne pense à rien moins qu'à la mort, et sa sagesse est une méditation non de la mort mais de la vie. Craindre la mort, c'est se laisser gouverner par une passion triste ; comprendre, c'est augmenter sa puissance de vivre.",
    pascal:
      "Les hommes n'ayant pu guérir la mort, la misère, l'ignorance, ils se sont avisés, pour se rendre heureux, de n'y point penser. Le dernier acte est sanglant, quelque belle que soit la comédie en tout le reste. Il faut y penser, et parier.",
    "marc-aurele":
      "Ne méprise pas la mort, mais fais-lui bon accueil, comme l'une des choses que veut la nature. Tout ce qui naît se dissout, et les éléments retournent au tout. Que tu vives trois ans ou trois mille, tu ne perds que le présent.",
    bouddha:
      "Tout ce qui est composé est voué à se défaire. La peur de la mort vient de l'attachement à un soi que l'on croit permanent. Qui voit l'impermanence de toutes choses ne s'accroche plus, et la mort perd son emprise.",
    zhuangzi:
      "Quand ma femme est morte, j'ai pleuré, puis j'ai chanté en frappant sur un pot. Elle était passée de l'absence de forme à la vie, puis de la vie à la mort, comme les quatre saisons. Pleurer davantage aurait été ne rien comprendre au destin.",
    camus:
      "Il n'y a qu'un problème philosophique vraiment sérieux : c'est le suicide. Juger que la vie vaut ou ne vaut pas la peine d'être vécue, c'est répondre à la question fondamentale. Ma réponse est non à la fuite : vivre l'absurde, c'est le regarder en face et continuer, par révolte.",
    schopenhauer:
      "La mort est le véritable génie inspirateur de la philosophie : sans elle, on n'aurait guère philosophé. Elle n'atteint que l'individu, cette apparence ; la volonté de vivre qui s'exprime en lui demeure.",
  },
  dieu: {
    pascal:
      "Dieu est, ou il n'est pas. La raison ne peut rien déterminer ici : il faut parier. Si vous gagnez, vous gagnez tout ; si vous perdez, vous ne perdez rien. Mais c'est le cœur qui sent Dieu, et non la raison : le cœur a ses raisons que la raison ne connaît point.",
    descartes:
      "Je trouve en moi l'idée d'un être infini et parfait. Un être fini comme moi n'a pu la produire : elle a donc été mise en moi par Dieu lui-même, comme la marque de l'ouvrier imprimée sur son ouvrage. Et c'est Dieu, qui n'est pas trompeur, qui garantit la vérité de mes idées claires et distinctes.",
    spinoza:
      "Dieu, c'est-à-dire la Nature. Dieu n'est pas un roi qui juge et récompense, il n'a pas de volonté capricieuse : il est la substance unique dont tout ce qui existe est une manière d'être. Le connaître, c'est comprendre les choses par leurs causes.",
    "thomas-d-aquin":
      "L'existence de Dieu peut être démontrée par cinq voies, à partir du mouvement, de la causalité, de la contingence, des degrés de perfection et de l'ordre du monde. La raison mène jusqu'au seuil ; la foi achève ce qu'elle ne peut atteindre seule, car la grâce ne détruit pas la nature, elle la parfait.",
    augustin:
      "Tu nous as faits pour toi, et notre cœur est sans repos tant qu'il ne repose pas en toi. Je t'ai cherché dehors, et tu étais au-dedans de moi, plus intime que mon intime. Je crois pour comprendre, et je comprends pour croire.",
    nietzsche:
      "Dieu est mort, et c'est nous qui l'avons tué. Cet événement est trop grand pour nous : nous n'avons pas encore mesuré qu'avec lui s'effondrent toutes les valeurs qui s'appuyaient sur lui. Il nous faut désormais devenir capables de créer nous-mêmes nos valeurs.",
    kant:
      "On ne peut ni prouver ni réfuter l'existence de Dieu par la raison théorique : elle dépasse toute expérience possible. J'ai dû abolir le savoir pour faire place à la foi. Mais la raison pratique postule Dieu, pour que le juste puisse espérer un bonheur proportionné à sa vertu.",
    hume:
      "Un homme sage proportionne sa croyance à l'évidence. Les arguments tirés de l'ordre du monde prouvent au mieux un architecte limité et imparfait. Quant aux miracles, aucun témoignage ne suffit à les établir, à moins que sa fausseté ne soit plus miraculeuse encore.",
    "al-ghazali":
      "J'ai cherché la certitude dans la théologie, dans la philosophie, et je ne l'ai pas trouvée. C'est par l'expérience des soufis, par le goût et non par le raisonnement, qu'une lumière que Dieu a jetée dans mon cœur m'a rendu la certitude.",
    averroes:
      "La Loi révélée invite elle-même à réfléchir sur les êtres par la raison. Le vrai ne peut contredire le vrai : si un texte semble contredire une démonstration, il faut l'interpréter. La philosophie est l'amie et la sœur de lait de la religion.",
    avicenne:
      "Tout ce qui existe est soit possible, soit nécessaire. Les êtres possibles ont besoin d'une cause pour exister ; cette chaîne ne peut remonter à l'infini : il faut donc un Être nécessaire par soi, qui donne l'existence à tout le reste.",
    maimonide:
      "On ne peut rien dire de Dieu positivement sans le limiter. On s'en approche par la négation : en disant ce qu'il n'est pas. Les images de l'Écriture sont des allégories à interpréter pour ceux qui sont perplexes.",
    kierkegaard:
      "La foi n'est pas une conclusion de la raison, c'est un saut. Elle est la passion la plus haute, un rapport absolu à l'absolu, vécu dans la crainte et le tremblement, comme Abraham sur le mont Moriah. La vérité qui compte est celle pour laquelle je peux vivre et mourir.",
    voltaire:
      "L'univers m'embarrasse, et je ne puis songer que cette horloge existe et n'ait point d'horloger. Mais écrasez l'infâme : le fanatisme et la superstition ont fait plus de mal que l'athéisme. Je crois en un Dieu qui n'exige ni bûchers ni dogmes.",
    "zera-yacob":
      "J'ai examiné les lois des chrétiens, des musulmans et des juifs, et chacun dit que sa foi est la seule vraie. Je me suis retiré dans une caverne, et j'ai compris que le Créateur a donné à l'homme la lumière de la raison pour discerner le vrai. Ce qui contredit la raison et l'ordre de la création ne vient pas de Dieu.",
  },
  justice: {
    platon:
      "La justice, dans l'âme comme dans la cité, c'est que chaque partie fasse ce qui lui revient : que la raison gouverne, que le courage la seconde, et que les désirs obéissent. Et l'homme juste est plus heureux que l'injuste, même si celui-ci possédait l'anneau de Gygès.",
    socrate:
      "Il vaut mieux subir l'injustice que la commettre. Celui qui commet l'injustice abîme son âme, qui est ce qu'il a de plus précieux. Et il vaut mieux encore être puni que rester impuni, comme il vaut mieux être soigné que rester malade.",
    aristote:
      "Le juste est un milieu. Dans les échanges, il faut l'égalité arithmétique ; dans les partages, l'égalité proportionnelle, selon le mérite. Et l'équité corrige la loi là où sa généralité la rend aveugle au cas particulier.",
    rawls:
      "Imagine que tu choisisses les principes de la société derrière un voile d'ignorance, sans savoir si tu seras riche ou pauvre, doué ou non. Tu choisirais des libertés égales pour tous, et n'accepterais d'inégalités que si elles profitent aux plus désavantagés.",
    rousseau:
      "Le premier qui, ayant enclos un terrain, s'avisa de dire « Ceci est à moi » fut le vrai fondateur de la société civile, et de bien des crimes. Une loi n'est juste que si elle est l'expression de la volonté générale, qui vise le bien commun et non l'intérêt de quelques-uns.",
    hobbes:
      "Là où il n'y a pas de pouvoir commun, il n'y a pas de loi ; là où il n'y a pas de loi, il n'y a pas d'injustice. La justice naît du contrat par lequel nous renonçons à la guerre de tous contre tous en confiant notre droit au souverain.",
    marx:
      "La justice d'une société ne se juge pas à ses grands principes, mais aux rapports de production qui la fondent. Le droit bourgeois proclame l'égalité, mais il protège la propriété qui permet d'exploiter. À chacun selon ses capacités, à chacun selon ses besoins.",
    mill:
      "La justice désigne les règles morales qui protègent les intérêts les plus vitaux de l'humanité : la sécurité, les droits de chacun. Elle n'est pas étrangère à l'utilité, elle en est la partie la plus sacrée et la plus impérieuse.",
    protagoras:
      "Zeus a donné à tous les hommes, et non à quelques-uns, une part de la justice et de la pudeur, sans quoi les cités ne pourraient exister. C'est pourquoi chaque citoyen a son mot à dire sur les affaires communes, et pourquoi la vertu politique peut s'enseigner.",
    "ibn-khaldoun":
      "L'injustice ruine la civilisation. Quand le pouvoir confisque les biens et décourage le travail, les gens cessent d'entreprendre, et l'État s'effondre avec la prospérité qu'il détruit.",
    confucius:
      "Ne fais pas aux autres ce que tu ne voudrais pas qu'on te fasse. Gouverner, c'est d'abord rectifier : que le prince soit prince, que le ministre soit ministre. Un peuple guidé par la vertu et les rites a le sens de la honte et se corrige de lui-même.",
    "olympe-de-gouges":
      "La femme naît libre et demeure égale à l'homme en droits. La femme a le droit de monter sur l'échafaud ; elle doit avoir également celui de monter à la tribune. Une déclaration des droits qui oublie la moitié de l'humanité n'est pas encore la justice.",
  },
  verite: {
    platon:
      "Ce que nos sens nous montrent n'est que l'ombre des choses, comme les ombres sur le mur de la caverne. La vérité appartient aux Idées, éternelles et immuables, que seule l'intelligence contemple. Philosopher, c'est se retourner vers la lumière, même si elle éblouit d'abord.",
    descartes:
      "Pour atteindre la vérité, il faut une fois dans sa vie douter de tout autant qu'il se peut. Mes sens me trompent parfois, un malin génie pourrait me tromper toujours : mais tandis que je doute, je pense, et tandis que je pense, je suis. Voilà ma première certitude.",
    nietzsche:
      "Il n'y a pas de faits, seulement des interprétations. Ce que nous appelons vérités sont des illusions dont on a oublié qu'elles le sont, des métaphores usées. La question n'est pas de savoir si une idée est vraie, mais si elle sert ou abîme la vie.",
    protagoras:
      "L'homme est la mesure de toutes choses : chaque chose est pour moi telle qu'elle m'apparaît, et pour toi telle qu'elle t'apparaît. Le vent qui est froid pour toi peut être tiède pour moi. Le sage n'est pas celui qui dit vrai, mais celui qui rend meilleures les apparences.",
    socrate:
      "Je sais que je ne sais rien, et c'est déjà plus que ceux qui croient savoir. La vérité ne se donne pas, elle s'accouche : par le dialogue, en examinant nos opinions jusqu'à voir lesquelles résistent.",
    kant:
      "Nous ne connaissons les choses que telles qu'elles nous apparaissent, à travers les formes de notre sensibilité et les catégories de notre entendement. La chose en soi reste inconnaissable. Cela n'abolit pas la vérité : cela lui fixe ses limites.",
    montaigne:
      "Que sais-je ? Nos raisons sont souvent des fantaisies, nos coutumes nous font prendre pour vrai ce qui n'est qu'habitude. Vérité en deçà des Pyrénées, erreur au-delà. Le doute n'est pas un désespoir : c'est un mol oreiller pour une tête bien faite.",
    parmenide:
      "Il y a deux voies : celle de la vérité, qui dit que l'être est, et celle de l'opinion des mortels, qui mêle l'être et le non-être. Les sens nous montrent le changement et la diversité ; la raison seule voit que l'être est un, immobile et éternel.",
    spinoza:
      "La vérité est à elle-même sa propre norme, comme la lumière se manifeste elle-même et manifeste les ténèbres. Qui a une idée vraie sait en même temps qu'il a une idée vraie et ne peut en douter.",
    wittgenstein:
      "Le monde est la totalité des faits. Une proposition est vraie si elle figure un état de choses qui existe. Mais ce qui donne sens à la vie, l'éthique, le mystique, ne se laisse pas dire : sur ce dont on ne peut parler, il faut garder le silence.",
    nagarjuna:
      "Il y a deux vérités : la vérité conventionnelle, celle de la vie courante, et la vérité ultime, qui est la vacuité de toutes choses. Rien n'existe par soi-même ; tout surgit en dépendance. Et même la vacuité est vide.",
    "william-james":
      "Une idée vraie est une idée que nous pouvons assimiler, valider, corroborer et vérifier. La vérité n'est pas une propriété figée : elle advient à une idée, elle se fait vraie par les événements. Le vrai, c'est ce qui marche dans l'ensemble de notre expérience.",
    arendt:
      "Les vérités de fait sont fragiles : un mensonge organisé peut les effacer. Quand on ne fait plus la différence entre le vrai et le faux, ce n'est pas qu'on croit les mensonges, c'est qu'on ne croit plus rien, et un tel peuple ne peut plus ni penser ni juger.",
    foucault:
      "La vérité n'est pas hors du pouvoir. Chaque société a son régime de vérité : les types de discours qu'elle accueille et fait fonctionner comme vrais, les instances qui décident du vrai et du faux. Il faut faire l'histoire de nos vérités.",
  },
  connaissance: {
    locke:
      "L'esprit est à la naissance comme une table rase, un papier blanc sans aucun caractère. Toutes nos idées viennent de l'expérience : de la sensation, qui nous montre le monde, et de la réflexion, qui nous montre les opérations de notre esprit.",
    hume:
      "Toutes nos idées sont des copies de nos impressions. Nous ne voyons jamais la cause produire l'effet ; nous voyons seulement que l'un suit l'autre, et l'habitude nous fait croire à une connexion nécessaire. Que le soleil se lève demain n'est qu'une hypothèse.",
    kant:
      "Toute notre connaissance commence avec l'expérience, mais elle ne dérive pas toute de l'expérience. Des pensées sans contenu sont vides, des intuitions sans concepts sont aveugles. C'est l'esprit qui donne au monde la forme sous laquelle nous le connaissons.",
    descartes:
      "Le bon sens est la chose du monde la mieux partagée, mais ce n'est pas assez d'avoir l'esprit bon, le principal est de l'appliquer bien. Ne recevoir pour vrai que ce qui est clair et distinct, diviser les difficultés, aller du simple au complexe, tout vérifier.",
    platon:
      "Apprendre, c'est se ressouvenir. L'âme a contemplé les Idées avant de naître ; l'enseignement ne dépose rien en elle, il réveille ce qu'elle savait déjà, comme l'esclave du Ménon retrouve seul la diagonale du carré.",
    aristote:
      "Tous les hommes désirent naturellement savoir. Nous partons de ce que les sens nous livrent ; de la mémoire naît l'expérience, et de l'expérience l'art et la science, qui connaissent les causes. Savoir, c'est connaître par les causes.",
    leibniz:
      "Il n'y a rien dans l'intellect qui n'ait d'abord été dans les sens, excepté l'intellect lui-même. Nous portons en nous des principes, comme les veines d'un bloc de marbre qui dessinent déjà la statue.",
    bergson:
      "L'intelligence découpe le réel en morceaux immobiles pour pouvoir agir sur lui. L'intuition, au contraire, s'installe dans le mouvement même des choses. Pour connaître la vie, il faut ces deux puissances : la science et la philosophie.",
    avicenne:
      "Imagine un homme créé d'un coup, suspendu dans l'air, sans voir ni toucher son corps. Il saurait pourtant qu'il existe. L'âme se connaît donc elle-même avant tout savoir du corps, et l'intellect reçoit les formes intelligibles d'une lumière qui le dépasse.",
    russell:
      "La valeur de la philosophie réside largement dans son incertitude. Celui qui n'a aucune teinture de philosophie traverse la vie prisonnier des préjugés. La philosophie ne donne pas de réponses certaines, mais elle élargit nos pensées et nous libère de la tyrannie de la coutume.",
    "ibn-tufayl":
      "Un enfant grandit seul sur une île, élevé par une gazelle. Par l'observation et la réflexion seules, il remonte des choses aux causes, des causes à l'Être nécessaire. La raison, bien conduite, rejoint ce que la révélation enseigne par des images.",
    "wang-yangming":
      "La connaissance et l'action ne font qu'un. Savoir que la piété filiale est bonne sans la pratiquer, c'est ne pas encore le savoir. Le bon savoir est déjà en ton cœur : il suffit de l'étendre, de le mettre en œuvre.",
  },
  morale: {
    kant:
      "Agis uniquement d'après la maxime qui fait que tu peux vouloir en même temps qu'elle devienne une loi universelle. Et traite l'humanité, en toi comme en autrui, toujours comme une fin, jamais simplement comme un moyen. Ce qui compte, c'est la bonne volonté, pas les conséquences.",
    mill:
      "Les actions sont bonnes dans la mesure où elles tendent à accroître le bonheur, mauvaises dans la mesure où elles produisent le contraire. Le bonheur de chacun compte pour un, et rien de plus que pour un.",
    aristote:
      "La vertu est une disposition acquise par l'habitude, qui consiste en un juste milieu entre deux vices : le courage entre la lâcheté et la témérité, la générosité entre l'avarice et la prodigalité. C'est en pratiquant la justice qu'on devient juste.",
    nietzsche:
      "Il faut faire la généalogie de la morale. Le bien et le mal ont été inventés par les faibles pour retourner les valeurs des forts : c'est le ressentiment qui crée. Par-delà bien et mal, je cherche des valeurs qui affirment la vie au lieu de la rabaisser.",
    rousseau:
      "Conscience ! conscience ! instinct divin, immortelle et céleste voix, juge infaillible du bien et du mal. La pitié naturelle, qui nous fait répugner à voir souffrir notre semblable, précède en nous toute réflexion.",
    hume:
      "La raison est et ne doit être que l'esclave des passions. Ce n'est pas elle qui nous fait juger une action vicieuse, c'est un sentiment de désapprobation. Et de ce qui est, on ne peut tirer ce qui doit être.",
    spinoza:
      "Nous ne désirons pas une chose parce que nous la jugeons bonne ; nous la jugeons bonne parce que nous la désirons. Le bien et le mal ne sont rien dans les choses : ils désignent ce qui augmente ou diminue notre puissance d'agir.",
    levinas:
      "Le visage d'autrui me dit : « Tu ne tueras point. » Avant toute connaissance, avant tout contrat, je suis responsable de l'autre, et cette responsabilité est infinie. L'éthique est la philosophie première.",
    confucius:
      "Le ren, la bienveillance, c'est aimer les hommes. Ce que tu ne veux pas pour toi, ne l'impose pas aux autres. L'homme de bien cultive sa propre personne, et par son exemple, sa famille et l'État se mettent en ordre.",
    mencius:
      "Tout homme qui voit un enfant sur le point de tomber dans un puits éprouve un sentiment d'alarme et de compassion. La nature humaine est bonne : les germes de la vertu sont en chacun, il faut les cultiver comme des pousses.",
    sartre:
      "Il n'y a pas de morale toute faite qui me dise quoi faire. En me choisissant, je choisis l'homme : je suis responsable pour tous. Et se réfugier derrière sa nature, ses passions ou les circonstances, c'est de la mauvaise foi.",
    socrate:
      "Nul n'est méchant volontairement. Celui qui fait le mal se trompe sur ce qui est bien : la vertu est une science, et le vice une ignorance. C'est pourquoi il faut d'abord apprendre à connaître ce que nous croyons savoir.",
    "simone-weil":
      "La notion d'obligation prime celle de droit. Un droit n'est efficace que par l'obligation à laquelle il correspond. L'attention, la plus rare et la plus pure forme de générosité, est le cœur de la morale.",
    murdoch:
      "La vie morale ne se joue pas seulement dans les grands choix, mais dans la qualité de notre regard, à chaque instant. Il faut se défaire de l'ego enflé qui voile le réel, et apprendre à voir les autres justement et avec amour.",
  },
};
