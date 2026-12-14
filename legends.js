/* Le mur des légendes.
   Chaque légende est un objet :
   { title, text, sig, tree, date, fondatrice }
   Les entrées "fondatrice" sont des exemples posés par l'équipe du projet.
   Les textes d'élèves sont relus pour l'orthographe et la ponctuation,
   mais leurs tournures et leur style sont conservés.
*/
var LEGENDS = [
  {
    title: "La souche à qui l'on doit toujours dire au revoir",
    text: "Au fond de la cour d'un ancien lycée se trouve un arbre assez particulier. Contrairement aux autres arbres de l'établissement, celui-ci ne possède plus de tronc imposant ni de grandes branches. Il ne reste aujourd'hui qu'une vieille souche, marquée par le temps et les années. Pourtant, cet arbre possède une particularité étrange : malgré les années qui passent, il refuse de disparaître. Chaque printemps, de petites pousses vertes apparaissent sur sa souche, comme s'il voulait reprendre vie. Les jardiniers du lycée ont beau les couper, elles finissent toujours par repousser.\n\nLes élèves racontent que cet arbre était autrefois immense et qu'il aurait été présent avant même la construction du lycée. Certains anciens professeurs affirment qu'il aurait été le témoin de plusieurs générations d'élèves, de leurs amitiés, de leurs disputes, de leurs premiers amours et de leurs souvenirs. Mais une chose rend cet arbre encore plus mystérieux : lorsqu'on s'en approche, une étrange odeur de fumée froide semble flotter dans l'air. Personne n'a jamais réussi à expliquer cette odeur. Pourtant, elle revient régulièrement, surtout lorsque la cour est vide et que les derniers élèves quittent l'établissement.\n\nUne ancienne histoire raconte qu'un élève aurait autrefois passé beaucoup de temps auprès de cet arbre. Il venait s'y asseoir pendant les récréations et après les cours. C'était son endroit préféré, loin du bruit des autres. Un jour, après un événement dont personne ne connaît réellement les détails, l'arbre aurait été gravement endommagé. Depuis, il ne serait jamais redevenu comme avant. Certains disent que l'arbre aurait conservé les souvenirs de tous ceux qui se sont assis à ses pieds. D'autres pensent qu'il attend simplement le retour de quelqu'un qui lui avait promis de ne jamais l'abandonner.\n\nDepuis cette époque, une règle étrange circule entre les élèves du lycée : il ne faut jamais quitter cet arbre sans lui avoir dit au revoir. Ceux qui connaissent la légende prennent toujours quelques secondes avant de partir. Certains lui adressent un simple mot, d'autres posent discrètement la main sur sa vieille souche. Les plus courageux racontent même que, lorsqu'on oublie de lui dire au revoir, on peut entendre un léger craquement derrière soi, comme si une branche invisible cherchait à attirer notre attention.\n\nAujourd'hui encore, personne ne connaît la véritable histoire de cet arbre. Les nouveaux élèves découvrent son existence grâce aux anciens, qui transmettent la légende chaque année. Et même si certains n'y croient pas, une chose reste certaine : chaque printemps, lorsque les premières pousses apparaissent, l'arbre rappelle à tous qu'il est toujours là",
    sig: "Anonyme",
    date: "2026-12-14"
  },
  {
    title: "L'année où le robinier venu d'Amérique par erreur a changé",
    text: "On raconte que du temps où Thère n'était encore qu'un champ, on voyait des arbres arriver d'on ne savait d'où ils venaient. On n'entendait pas le chant des oiseaux, mais on entendait des voix de notre propre passé, ou la voix d'une autre personne. Si tu dis la vérité, rien ne sert à te forger dessus, car tu sais bien que tu ne tiendras pas ta promesse : tu la trahiras à coup sûr.",
    sig: "Léo Poelaert",
    date: "2026-12-14"
  },
  {
    title: "La boîte à secrets",
    text: "On raconte qu'autrefois, du temps où Thère n'était encore qu'un champ, il y avait un arbre, un immense arbre, qui était planté au milieu du champ. Dans cet arbre il y avait une petite trappe ; la seule chose qui pouvait passer dans cette trappe, ce étaient des lettres. Deux amis, deux jeunes hommes : Arthur et Nathanaël. C'est eux qui ont découvert cette petite trappe dans l'arbre. Les parents de ces deux amis se détestaient. Pour éviter que leurs parents les voient ensemble, les jeunes hommes s'écrivaient des lettres et les déposaient dans la petite trappe de l'arbre.\n\nÀ leurs vingt et un ans, Arthur et Nathanaël décidèrent de partir tous les deux. Leurs parents n'étaient pas d'accord, mais les garçons, un soir de pleine lune, se retrouvèrent à l'immense arbre, puis ils partirent sans dire un mot à personne. Le voyage était assez long ; leur destination finale était la Bourgogne.\n\nLes deux amis créèrent un vignoble. C'était leur rêve d'enfance, et ils avaient réussi à le réaliser malgré la désapprobation de leurs parents.",
    sig: "Une élève anonyme",
    date: "2026-12-14"
  },
  {
    title: "100 ans et toujours le même secret pour le tilleul",
    text: "Le tilleul qui fleurit en plein janvier, bizarre ? Cela fait 100 ans qu'il pousse à ce mois-ci, et c'est le seul parmi tous ces tilleuls. Pourquoi celui-là et pas un autre ? Nous cache-t-il quelque chose ? De plus, tous les jours depuis 100 ans, à 12 h pile, une ombre pointe du mauvais sens.\n\nCet arbre est implanté dans un lycée, un lycée où tout le monde est soudé ; on voit souvent des histoires d'amour se créer en dessous des arbres, comme si c'était un coin de paix, de calme, où tout est plus facile à dire.\n\nSous ce tilleul du lycée de Thère, qui autrefois était un château, une grande promesse s'est faite.\n\nC'était un château gardé par de grandes personnes, des personnes importantes. Se sont-elles fait une grande promesse sous ce tilleul ?\n\nLa légende raconte que quiconque va sous cet arbre pour se faire une promesse, celle-ci sera tenue à vie, et pour le reste des siècles.",
    sig: "Poupette",
    date: "2026-12-14"
  },
  {
    title: "Pourquoi on ne touche pas au conifère planté pour un disparu du lycée",
    text: "Depuis toujours, au fond de la cour du lycée de Thère, se dresse un grand conifère que personne n'a jamais osé couper. Les anciens disent qu'il a été planté pour un élève disparu, il y a bien longtemps. Pourtant, personne ne connaît vraiment son histoire… ou presque.\n\nOn raconte qu'autrefois, un garçon nommé Élias fréquentait le lycée de Thère. Solitaire mais apprécié de tous, il avait l'habitude de passer ses récréations près du vieux portail, à raconter des histoires aux autres élèves. Un hiver, alors qu'une tempête de neige s'abattait sur le village, Élias disparut mystérieusement en rentrant chez lui. On ne retrouva jamais sa trace.\n\nQuelques jours après sa disparition, ses camarades décidèrent de planter un jeune conifère dans la cour, à l'endroit où il avait l'habitude de s'asseoir. Ils voulaient garder un souvenir de lui, car, disaient-ils, Élias avait promis de ne jamais les abandonner.\n\nMais un matin, une étrange découverte les bouleversa : sur l'écorce du jeune arbre apparaissait l'empreinte fraîche d'une main. Elle semblait appartenir à quelqu'un qui venait de toucher le tronc. Pourtant, personne n'était venu dans la cour pendant la nuit. Depuis ce jour, l'empreinte réapparaît chaque hiver, toujours au même endroit, sans que personne ne sache à qui elle appartient.\n\nC'est alors qu'une légende est née. Un soir, un élève perdu dans la forêt pendant une violente tempête aurait aperçu le conifère au loin. Terrifié et transi de froid, il s'était approché du tronc et avait raconté à voix haute une histoire vraie : celle de sa peur, de sa famille et de son meilleur ami. Soudain, le vent s'était calmé et une chaleur étrange l'avait enveloppé. Au matin, il avait retrouvé le chemin du lycée.\n\nDepuis, les élèves de Thère se transmettent le même avertissement : « Raconte-lui une histoire vraie et il te protégera tout un hiver. » Mais attention : il est interdit de lui raconter une histoire inventée. Élias détestait les mensonges, lui qui avait toujours voulu que les autres se disent la vérité. Ceux qui tentent de le tromper voient l'empreinte disparaître… et sont condamnés à passer l'hiver sans jamais retrouver le chemin de leur maison.\n\nAlors, si un jour vous croisez le conifère de Thère et que vous apercevez une main fraîchement imprimée sur son écorce, ne prenez pas peur. Approchez-vous doucement, racontez votre vérité et surtout, ne mentez jamais. Car certains élèves affirment qu'au cœur de l'arbre, quelqu'un écoute encore.",
    sig: "Anonyme",
    date: "2026-12-14"
  },
  {
    title: "Les trois frères arbres",
    text: "C'est l'histoire des trois arbres, chacun planté à un intervalle de temps d'une année. Le plus vieil arbre, avide de place, prenait la plus grande place du champ, laissant ainsi peu de place pour les deux autres. Mais cet arbre ne s'était pas bien situé : le soleil tapait dans ses yeux. Le deuxième arbre suivit son exemple, mais se trompa aussi et finit à contre-jour. Le troisième arbre, plus malin que les deux autres, se mit à l'ombre, là où on ne le voit pas au crépuscule : même le meilleur des appareils photo ne pouvait pas le voir.",
    sig: "Madame Mime",
    date: "2026-12-14"
  },
  {
    title: "Ce que le tilleul qui fleurit en plein janvier cache depuis cent ans",
    text: "Le tilleul qui fleurit en plein janvier est le seul de cette saison. Son écorce garde l'empreinte fraîche d'une main qu'on n'identifie pas. Cet arbre cache un secret que personne ne connaissait : celui qui voulait se confier à lui devait impérativement dire la vérité, sinon cet arbre mourrait.\n\nUn jour, une personne dont personne n'a encore identifié l'identité est venue se confier à ce tilleul, et a déposé son empreinte sur cet arbre. Il a menti sur ce qu'il venait de dire ; le tilleul s'est alors affaibli de jours en jours et est mort cent ans après. Il a caché ce mensonge à tous ceux qui venaient encore se confier à lui. Le château à côté de lui voyait que cet arbre se dégradait de plus en plus, puis un jour il est tombé, et est apparu un bâtiment à sa place : le lycée agricole de Saint-Lo-Thère.",
    sig: "Anonyme",
    tree: "le tilleul",
    date: "2026-12-14"
  },
  {
    title: "L'arbre et le disparu",
    text: "C'était un élève qui était toujours en retard en cours d'agronomie, car il oubliait toujours ses clefs de cadenas. Un jour, il arriva à l'heure au cours, et ce jour-là, c'était plantation d'arbre. Quelques mois après ce cours d'agronomie, il alla voir si l'arbre qu'il avait planté avait poussé, et depuis ce jour, personne ne l'a revu. Plus aucune trace de lui.",
    sig: "Léa",
    date: "2026-12-14"
  },
  {
    title: "L'année où le cerisier qui ne donne plus de cerises a changé",
    text: "On raconte qu'autrefois, There n'était encore qu'un champ, où un seul cerisier errait. La légende rapporte qu'il ne donnait plus de cerises à cause de l'hiver glacial qu'il a dû passer. Et surtout, qu'un homme confia que ce cerisier avait pointé son ombre du mauvais sens. Suite à ça, il ne donna plus jamais de cerises.\n\nMais un beau jour, un homme arriva devant et le regarda en le saluant, comme pour habitude qu'il avait. Les jours qui suivirent, les habitants autour de ce champ remarquèrent l'apparition de quelques cerises.",
    sig: "Lilou et Manon",
    date: "2026-11-26"
  },
  {
    title: "Un arbre magique",
    text: "Il paraît qu'au début de l'hiver, il y avait une tradition : raconter une histoire vraie au tilleul qui se situe à côté de la maison du maire. Cet arbre nous permet que, si nous racontons une histoire vraie, nous puissions vivre un hiver protégé ; mais s'il ne répète pas exactement notre phrase, dite avec notre voix, la prophétie n'aura pas lieu.",
    sig: "Noan et Simon L.",
    date: "2026-11-26"
  },
  {
    title: "L'année où l'érable coupé la veille de la fête du lycée a changé",
    text: "On raconte qu'autrefois, où There n'était encore qu'un champ — la légende raconte qu'une année, un érable a été coupé pile à la veille de la fête du lycée, ce qui a changé la fête traditionnelle du lycée.",
    sig: "Anonyme",
    date: "2026-11-26"
  },
  {
    title: "L'année où le poirier planté par un inconnu, avant la première pierre a changé",
    text: "On raconte qu'autrefois, du temps où There venait de découvrir un poirier planté par un inconnu.\n\nPersonne ne sait qui c'est : peut-être un élève, un professeur… Personne ne le saura, cela restera pour toujours le mystère du lycée de There.",
    sig: "Élève anonyme",
    date: "2026-11-26"
  },
  {
    title: "Ce que l'érable coupé la veille de la fête du lycée cache depuis cent ans",
    text: "On raconte qu'autrefois, un érable était le pilier du lycée de Thère. La veille de la fête du lycée, les élèves avaient prévu de le couper, sauf qu'il cache des secrets que nulle ne doit révéler ! On y a retrouvé une empreinte dans son écorce, ce qui a alerté les élèves, car une de leurs camarades avait disparu la veille. Il y a cent ans, on a retrouvé une main sortir de ses racines. Apparemment, il ne piège dans ses racines que les élèves malsains de cet établissement, comme un protecteur des élèves maltraités.",
    sig: "Anonyme",
    date: "2026-11-26"
  },
  {
    title: "L'interdit qui protège les trois arbres plantés en ligne, par trois promotions différentes",
    text: "On raconte qu'autrefois, dans le temps où There n'était encore qu'un champ, ces arbres plantés par lignes de trois, et qui avaient des feuilles rouges même en hiver, étaient appelés les veilleurs pourpres. Du à leur couleur de feuilles et à leur position, ils veillaient sur le champ, et encore après sur les élèves dans la cour. On raconte aussi que chaque arbre retient un élève en particulier.\n\nCelui qui parlait le plus, celui qui pleurait le plus et celui qui rigolait le plus. C'est pourquoi un interdit a été posé : « Ne donne jamais ton vrai prénom à cet arbre », car il pourrait se rappeler de toi et faire de ton futur à There un enfer.",
    sig: "Une élève anonyme",
    date: "2026-11-26"
  },
  {
    title: "Le tilleul qui fleurit en plein janvier et la promesse de Thère",
    text: "On raconte qu'autrefois, du temps où There n'était encore un champ où des animaux nommés vaches vivaient. En plein milieu de ce champ se situait un grand château, qui au fur et à mesure du temps s'est transformé en un énorme lycée agricole où étudient des jeunes élèves qui veulent être dans le domaine agricole.\n\nOn raconte qu'autrefois, dans ce château, vivaient des nobles qui avaient des chevaux, et ces chevaux sont restés pendant un long moment. Mais à l'heure d'aujourd'hui, ils ont été remplacés par des animaux nommés les vaches, qui font le bonheur du lycée. Ce magnifique château s'est transformé en un endroit pour étudier, un endroit plein de bien-vivre.",
    sig: "Anonyme",
    tree: "N2",
    date: "2026-11-26"
  },
  {
    title: "Ce que le noyer sème en pleurant",
    text: "On dit qu'il y a longtemps un enfant déçu par ses parents, brisé par la trahison, alla planter une coquille dont il ne connaissait pas le nom. Il savait seulement qu'en son cœur se cachait la promesse d'un fidèle compagnon.\n\nLa croissance lente de ce noyer planté ne permit pas à son jeune propriétaire d'en apprécier les fruits. Mais le noyer, réputé solide, fiable et intègre, devint alors le refuge des vœux des élèves qui s'installaient à son pied. Et en guise de preuve d'une promesse tenue, le Noyer dépose ses fruits que personne ne ramasse, sous peine de voir le vœu perdu à jamais. Seule trace d'un visiteur bienveillant, l'empreinte de la main de l'enfant qui avait, jadis, planté ce compagnon.\n\nOn dit que son esprit est devenu le gardien des vœux du lycée de Thère.",
    sig: "Aurélie from CDI",
    date: "2026-11-23"
  },
  {
    title: "Pourquoi le tilleul fleurit en plein janvier",
    text: "On raconte qu'un hiver, une élève oubliée de tous a passé ses récréations à parler au tilleul de la cour. Elle ne disait rien d'important : le nom de son chat, la pluie, un contrôle raté. Le tilleul, qui n'avait jamais reçu de visite en janvier, décida de la remercier. Depuis, chaque année, il fleurit au milieu du gel, juste le temps d'un parfum.\n\nOn dit que si tu lui parles à ton tour, il retiendra ton année entière. Et que le jour où plus personne ne lui parle, la cour deviendra silencieuse pour toujours.",
    sig: "L'Oracle",
    tree: "le tilleul de la cour d'honneur",
    date: "exemple",
    fondatrice: true
  },
  {
    title: "La souche qui repousse",
    text: "Ils l'avaient coupée en pensant affaiblir le souvenir. Mais à Thère, on l'a comprise autrement : une entaille n'affaiblit qu'un arbre, jamais une histoire.\n\nChaque printemps, des rejets remontent de la souche, et on raconte que chacun porte le début d'une histoire qu'on n'a pas encore osé écrire. L'administration a trois fois ordonné de les couper ; trois fois, le responsable a oublié. Le lycée croit que c'est de la négligence. Les arbres savent que c'est une promesse.",
    sig: "L'Oracle",
    date: "exemple",
    fondatrice: true
  }
];
