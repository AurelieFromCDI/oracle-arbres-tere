/* Le mur des légendes.
   Chaque légende est un objet :
   { title, text, sig, tree, date, fondatrice }
   Les entrées "fondatrice" sont des exemples posés par l'équipe du projet.
*/
var LEGENDS = [
  {
    title: "L'année où le cerisier qui ne donne plus de cerises a changé",
    text: "On raconte qu'autre fois, There n'était encore qu'un champ, ou un seul cerisier errait. La légende rapporte qu'il ne donnait plus de cerise à cause de l'hiver glaciale qu'il a du passer. Et surtout qu'un homme confia que ce cerisier avait pointer son ombre du mauvais sens. Suite a ça il ne donna plus jamais de cerise.\n\nMais un beau jour un homme arriva devant et le regarda en le saluant comme pour habitude qu'il avait. Les jours qui suivent, les habitants autour de ce champs, remarquèrent l'apparition de quelque cerise.",
    sig: "Lilou et Manon",
    date: "2026-11-26"
  },
  {
    title: "Un arbre magique",
    text: "Il paraît qu'au début de l'hiver, il y avait une tradition : raconter une histoire vraie au tilleul qui se situe a cotée de la maison du maire. Cet arbre nous permet que si nous racontons une histoire vraie nous permettra de vivre un hiver protéger, mais s'il ne répéta pas exactement notre phrase dite avec notre voix la prophétie n'aurais pas lieux.",
    sig: "Noan et Simon L.",
    date: "2026-11-26"
  },
  {
    title: "L'année où l'érable coupé la veille de la fête du lycée a changé",
    text: "On raconte qu'autrefois, ou There n'était encore qu'un champ, ou la légende raconte qu'une année un érable a été coupé pile a la veille de la fête du lycée ce qui a changer la fête traditionnel du lycée.",
    sig: "Anonyme",
    date: "2026-11-26"
  },
  {
    title: "L'année où le poirier planté par un inconnu, avant la première pierre a changé",
    text: "On raconte qu'autrefois, du temps ou there venait de decouvrir un poirier planté par un inconnu.\n\nPersonne ne cest qui s'est, peut etre un élève, un professeur.. personne ne le saura, cela restera pour toujours le mystère du lycée de there",
    sig: "Élève anonyme",
    date: "2026-11-26"
  },
  {
    title: "Ce que l'érable coupé la veille de la fête du lycée cache depuis cent ans",
    text: "On raconte qu'autre fois, un érable était le pilier du lycée thère. La veille de la fête du lycée les élèves avaient prévu de le couper sauf qu'il cache des secrets que nulle ne doit réveller! On y a retrouver une empreinte dans son écorce ce qui a alerté les élèves car une de leur camarade avait disparue la veille. Il y a cent ans on a retrouvé une mains sortir de ses racines. Apparemment il ne piège dans ses racines que les élèves malsains de cette établissement comme un protecteur des élèves maltraités.",
    sig: "Anonyme",
    date: "2026-11-26"
  },
  {
    title: "L'interdit qui protège les trois arbres plantés en ligne, par trois promotions différentes",
    text: "On raconte qu'autrefois dans le temps où There n'étais encore qu'un champ ces arbres planté par lignes de trois, et qui avaient des feuilles rouges meme en hiver était appelé les veilleurs pourpre du a leur couleur de feuilles et a leur position ils veillait sur le champs et encore apres sur les eleves dans la cours, on raconte aussi que chaque arbre retient un eleves en particulier.\n\nCelui qui parlait le plus, celui qui pleurait le plus et celui qui rigolait le plus. Du a sa un interdit a été posé : « Ne donne jamais ton vrai prénom à cet arbre », car il pourrait ce rappeler de toi et faire de ton futur a There un enfer.",
    sig: "Une élève anonyme",
    date: "2026-11-26"
  },
  {
    title: "Le tilleul qui fleurit en plein janvier et la promesse de Thère",
    text: "On raconte qu'autrefois, du temps où There n'était encore un champ ou des animaux nommé des vaches y vivaient. En plein milieu de ce champ ce situer un grand château, qui au fur et a mesure du temps c'est transformé en un énorme lycée agricole ou étudie des jeunes élèves qui veulent être dans le domaine de l'agricole.\n\nOn raconte qu'autrefois dans ce château vivaient des nobles qui avaient des chevaux et c est chevaux sont rester pendant un long moment, mais a l'heure d'aujourd'hui ils ont étaient remplacé par des animaux nommés les vaches qui font les bonheur du lycée, ce magnifique châteaux qui ses transformé en un endroit pour étudier, un endroit plein de bien vivre.",
    sig: "Anonyme",
    tree: "N2",
    date: "2026-11-26"
  },
  {
    title: "Ce que le noyer sème en pleurant",
    text: "On dit qu'il y a longtemps un enfant déçu par ses parents, brisé par la trahison, alla planter une coquille dont il ne connaissait pas le nom. Il savait seulement qu'en son coeur se cachait la promesse d'un fidèle compagnon.\n\nLa croissance lente de ce noyer planté ne permit pas à son jeune propriétaire d'en apprécier les fruits. Mais le noyer réputé solide, fiable et intègre devint alors le refuge des voeux des élèves qui s'installaient à son pied. Et en guise de preuve d'une promesse tenue, le Noyer dépose ses fruits que personne ne ramasse sous peine de voir le vœu perdu à jamais. Seule trace d'un visiteur bienveillant, l'empreinte de la main de l'enfant qui avait, jadis, planté ce compagnon.\n\nOn dit que son esprit est devenu le gardien des voeux du lycée de Thère.",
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
