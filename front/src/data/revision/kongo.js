/** Chapitre rédigé : Royaume du Kongo, de sa fondation (fin du XIVe siècle) à 1492 (la suite fait l'objet du chapitre kongo-mod). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Un royaume né au sud du fleuve Congo',
      body:
        "Selon la tradition, le royaume du Kongo est fondé à la fin du XIVe siècle par Lukeni lua Nimi. Venu de la rive nord du fleuve Congo, il conquiert le plateau de Mbanza Kongo et s'allie aux chefs locaux. Les dates sont incertaines : on parle souvent des environs de 1390.",
      highlight: { value: '≈ 1390', label: 'fondation selon la tradition' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: "Le Kongo à l'arrivée des Portugais",
      years: [1492],
      caption: "Vers 1492, le royaume s'étend au sud de l'embouchure du fleuve Congo, sur le nord de l'actuel Angola et l'ouest de l'actuelle République démocratique du Congo.",
    },
    {
      id: 'capitale',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Mbanza Kongo, la ville du roi',
      body:
        "La capitale, Mbanza Kongo, est bâtie sur une colline, dans le nord de l'actuel Angola. Le roi, appelé mwene Kongo (« manikongo » pour les Portugais), y vit dans une grande enceinte. Le site est inscrit au patrimoine mondial de l'UNESCO depuis 2017.",
      highlight: { value: 'Mbanza Kongo', label: 'capitale, dans le nord de l’Angola actuel' },
    },
    {
      id: 'provinces',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un royaume organisé en provinces',
      body:
        "Le royaume est divisé en provinces, comme Soyo sur la côte, Mbata ou Nsundi. Le roi y nomme des gouverneurs, souvent ses proches, qui lèvent l'impôt et lui envoient des tributs. Le roi n'est pas désigné automatiquement : il est choisi parmi les descendants du fondateur, ce qui provoque souvent des rivalités.",
    },
    {
      id: 'nzimbu',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Société',
      value: 'Nzimbu',
      label: 'des petits coquillages qui servent de monnaie',
      caption: "Les nzimbu sont ramassés près de l'île de Luanda, qui appartient au roi. En contrôlant leur récolte, le roi contrôle la monnaie. Des pièces de tissu en raphia servent aussi de moyen d'échange.",
    },
    {
      id: 'societe',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Paysans, tisserands et forgerons',
      body:
        "La plupart des habitants sont des paysans qui cultivent le mil, le sorgho et l'igname, et élèvent du petit bétail. Les artisans tissent de fines étoffes en fibres de raphia et travaillent le fer et le cuivre. Selon la tradition, le roi fondateur était lui-même forgeron.",
    },
    {
      id: 'croyances',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les ancêtres et les esprits',
      body:
        "Avant l'arrivée des Portugais, les Kongo honorent les ancêtres, qui veillent sur les vivants, et des esprits de la nature. Des objets rituels, les nkisi, sont censés contenir des forces capables de protéger ou de guérir. Le roi a aussi un rôle religieux.",
    },
    {
      id: 'contact',
      tier: 1,
      type: 'dates',
      kicker: 'Monde',
      title: 'La rencontre avec le Portugal',
      items: [
        { year: 1482, label: "Le navigateur Diogo Cão atteint l'embouchure du fleuve Congo" },
        { year: 1485, label: 'Vers 1485, des Kongo emmenés à Lisbonne reviennent au pays' },
        { year: 1491, label: 'Une expédition portugaise arrive à Mbanza Kongo' },
        { year: 1491, label: 'Le roi Nzinga a Nkuwu est baptisé' },
      ],
    },
    {
      id: 'nzinga',
      tier: 1,
      type: 'person',
      nom: 'Nzinga a Nkuwu (João Ier)',
      role: 'Roi du Kongo',
      dates: 'règne vers 1470 – 1509',
      description: "C'est sous son règne que les Portugais arrivent. Le 3 mai 1491, il se fait baptiser et prend le nom de João, comme le roi du Portugal. Pour lui, cette nouvelle religion apporte des alliés puissants, des savoir-faire et un prestige nouveau.",
    },

    // ── Niveau 2 ──
    {
      id: 'diogo-cao',
      tier: 2,
      type: 'person',
      nom: 'Diogo Cão',
      role: 'Navigateur portugais',
      dates: 'XVe siècle',
      description: "Chargé par le roi Jean II d'explorer la côte africaine, il atteint l'embouchure du fleuve Congo en 1482. Il y dresse un padrão, une colonne de pierre surmontée d'une croix, pour marquer le passage des Portugais. Il emmène aussi à Lisbonne quelques Kongo, qui reviennent plus tard.",
    },
    {
      id: 'ambassade',
      tier: 2,
      type: 'text',
      kicker: 'Monde',
      title: 'Des Kongo à Lisbonne',
      body:
        "Les Kongo emmenés au Portugal apprennent le portugais et découvrent la cour de Lisbonne. À leur retour, ils racontent ce qu'ils ont vu. Le roi du Kongo envoie à son tour une ambassade au Portugal et demande des prêtres et des artisans.",
    },
    {
      id: 'bapteme',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les baptêmes de 1491',
      body:
        "En 1491, le gouverneur de la province côtière de Soyo est baptisé le premier. Quelques semaines plus tard, c'est le tour du roi, puis de son épouse et de son fils Mvemba a Nzinga, qui devient Afonso. Une première église est construite à Mbanza Kongo.",
    },
    {
      id: 'sources',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Comment connaît-on le Kongo ancien ?',
      body:
        "Le Kongo n'a pas d'écriture avant l'arrivée des Portugais. Son histoire ancienne est connue par des traditions orales, notées plus tard par des missionnaires et des Kongo lettrés, et par l'archéologie. C'est pourquoi les débuts du royaume restent mal datés.",
    },
    {
      id: 'suite',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Un tournant',
      body:
        "En 1492, le Kongo est un royaume puissant qui traite avec le Portugal presque d'égal à égal. Ces relations vont transformer le royaume au XVIe siècle, pour le meilleur comme pour le pire : c'est l'objet du chapitre suivant.",
    },
  ],

  quiz: [
    { id: 'fleuve', carte: 'fondation', type: 'mcq', prompt: 'Selon la tradition, où le royaume du Kongo est-il né ?', options: ['Au sud du fleuve Congo', 'Au nord du fleuve Congo', 'Sur une île du Congo', 'À la source du Congo'], answer: 0 },
    { id: 'capitale', carte: 'capitale', type: 'mcq', prompt: 'Où est bâtie Mbanza Kongo, la capitale du royaume ?', options: ['Sur une colline', 'Au bord de la mer', 'Dans un marais', 'Sur une île'], answer: 0 },
    { id: 'pays', carte: 'capitale', type: 'mcq', prompt: 'Dans quel pays actuel se trouve Mbanza Kongo ?', options: ['L’Angola', 'Le Gabon', 'Le Rwanda', 'Le Cameroun'], answer: 0 },
    { id: 'fondateur', carte: 'fondation', type: 'mcq', prompt: 'Qui fonde le royaume du Kongo selon la tradition ?', options: ['Lukeni lua Nimi', 'Nyatsimba Mutota', 'Soundiata Keïta', 'Sonni Ali Ber'], answer: 0 },
    { id: 'date', carte: 'sources', type: 'tf', prompt: 'L’année de fondation du royaume du Kongo est connue avec précision.', answer: false, explanation: 'Les débuts du royaume restent mal datés : on parle souvent des environs de 1390.' },
    { id: 'titre', carte: 'capitale', type: 'mcq', prompt: 'Quel titre porte le roi du Kongo ?', options: ['Mwene Kongo', 'Mansa Kongo', 'Négus Kongo', 'Oba Kongo'], answer: 0 },
    { id: 'nzimbu', carte: 'nzimbu', type: 'mcq', prompt: 'Qu’utilise-t-on comme monnaie au Kongo ?', options: ['Des coquillages', 'Des pièces d’or', 'Des lingots d’argent', 'Des plumes d’autruche'], answer: 0 },
    { id: 'luanda', carte: 'nzimbu', type: 'mcq', prompt: 'Près de quelle île, qui appartient au roi, ramasse-t-on les nzimbu ?', options: ['L’île de Luanda', 'L’île de Gorée', 'L’île de Kilwa', 'L’île de Zanzibar'], answer: 0 },
    { id: 'raphia', carte: 'societe', type: 'mcq', prompt: 'Avec quelle fibre les Kongo tissent-ils de fines étoffes ?', options: ['Le raphia', 'Le chanvre', 'La laine', 'Le lin'], answer: 0 },
    { id: 'provinces', carte: 'provinces', type: 'tf', prompt: 'Au Kongo, les habitants de chaque province élisent leur gouverneur.', answer: false, explanation: 'C’est le roi qui nomme les gouverneurs, souvent parmi ses proches.' },
    { id: 'nkisi', carte: 'croyances', type: 'mcq', prompt: 'Comment appelle-t-on les objets rituels censés contenir des forces protectrices ?', options: ['Les nkisi', 'Les totems', 'Les icônes', 'Les manilles'], answer: 0 },
    { id: 'cao', carte: 'contact', type: 'mcq', prompt: 'Quel navigateur portugais atteint l’embouchure du fleuve Congo en 1482 ?', options: ['Diogo Cão', 'Gil Eanes', 'Vasco de Gama', 'Bartolomeu Dias'], answer: 0 },
    { id: 'padrao', carte: 'diogo-cao', type: 'mcq', prompt: 'Qu’est-ce qu’un padrão ?', options: ['Une colonne de pierre', 'Un navire à trois mâts', 'Un comptoir fortifié', 'Une carte marine'], answer: 0 },
    { id: 'bapteme', carte: 'contact', type: 'mcq', prompt: 'En quelle année le roi Nzinga a Nkuwu est-il baptisé ?', options: ['1491', '1460', '1475', '1515'], answer: 0 },
    { id: 'nom', carte: 'nzinga', type: 'mcq', prompt: 'Quel nom chrétien prend le roi Nzinga a Nkuwu ?', options: ['João', 'Pedro', 'Duarte', 'Manuel'], answer: 0 },
    { id: 'soyo', carte: 'bapteme', type: 'tf', prompt: 'Le gouverneur de Soyo est baptisé avant le roi.', answer: true },
    { id: 'ecriture', carte: 'sources', type: 'tf', prompt: 'Des Kongo lettrés ont participé à la mise par écrit des traditions orales du royaume.', answer: true },
    { id: 'ordre', carte: ['fondation', 'contact'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation du royaume', 'Arrivée d’un navigateur portugais au fleuve Congo', 'Retour des Kongo emmenés à Lisbonne', 'Baptême du roi'] },
    { id: 'roi-choisi', carte: 'provinces', type: 'mcq', prompt: 'Parmi qui le roi du Kongo est-il choisi ?', options: ['Les descendants du fondateur', 'Les marchands les plus riches', 'Les prêtres des ancêtres', 'Les anciens des villages'], answer: 0 },
    { id: 'pourquoi-bapteme', carte: 'nzinga', type: 'mcq', prompt: 'Pourquoi le roi Nzinga a Nkuwu se fait-il baptiser ?', options: ['Pour gagner des alliés', 'Pour partir à Lisbonne', 'Pour rembourser une dette', 'Pour épouser une princesse'], answer: 0 },
  ],

  recap: [
    'Fin du XIVe siècle : fondation du Kongo autour de Mbanza Kongo',
    'Un royaume centralisé, divisé en provinces dirigées par des gouverneurs',
    'Coquillages nzimbu, tissus de raphia et travail du fer',
    "1482 : arrivée de Diogo Cão ; 1491 : baptême du roi Nzinga a Nkuwu",
  ],
}
