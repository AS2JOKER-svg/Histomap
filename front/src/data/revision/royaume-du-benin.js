/** Chapitre rédigé : Royaume du Bénin (vers 1180 – 1897). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'oba',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le royaume de l’oba',
      body:
        "Dans le sud de l'actuel Nigeria, le peuple edo forme un royaume dirigé par un roi sacré, l'oba. Selon la tradition, la dynastie est fondée vers la fin du XIIe siècle. Attention : ce royaume n'a rien à voir avec l'actuel pays du Bénin, situé plus à l'ouest.",
      highlight: { value: '≈ 1180', label: 'fondation de la dynastie selon la tradition' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le royaume du Bénin dans le temps',
      years: [1300, 1500, 1880],
      caption: 'Compare : le royaume s’agrandit au XVe siècle, puis recule face à ses voisins et aux Européens.',
    },
    {
      id: 'ewuare',
      tier: 1,
      type: 'person',
      nom: 'Ewuare le Grand',
      role: 'Oba du Bénin',
      dates: 'règne vers 1440 – 1473',
      description:
        "Il agrandit le royaume par la guerre et reconstruit la capitale, Benin City, entourée de fossés et de remparts de terre. Il organise les corporations d'artisans au service de la cour.",
    },
    {
      id: 'portugais',
      tier: 1,
      type: 'text',
      kicker: 'Commerce',
      title: 'L’arrivée des Portugais',
      body:
        "Après avoir longé la côte dès les années 1470, des navigateurs portugais arrivent à Benin City en 1485 ou 1486. Le royaume leur vend du poivre, de l'ivoire et des tissus, et achète des bracelets de cuivre et de laiton, les manilles, que les artistes fondent pour créer leurs œuvres. L'oba contrôle strictement ce commerce.",
    },
    {
      id: 'bronzes',
      tier: 1,
      type: 'text',
      kicker: 'Arts',
      title: 'Les bronzes du Bénin',
      body:
        "Les fondeurs de la cour coulent en laiton et en bronze des têtes, des statues et des centaines de plaques qui décoraient le palais. Elles représentent l'oba, ses guerriers, ses chefs et même des marchands portugais. Ce sont des chefs-d'œuvre de l'art africain.",
    },
    {
      id: 'idia',
      tier: 1,
      type: 'person',
      nom: 'Idia',
      role: 'Reine mère',
      dates: 'XVe – XVIe siècles',
      description:
        "Mère de l'oba Esigie, elle l'aide à prendre le pouvoir et combat à ses côtés contre le royaume igala. Elle devient la première reine mère, avec son propre palais. Son visage figure sur un célèbre masque en ivoire.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le royaume du Bénin en dates',
      items: [
        { year: 1180, label: 'Eweka Ier, premier oba (tradition)' },
        { year: 1440, label: 'Règne d’Ewuare le Grand' },
        { year: 1486, label: 'Les Portugais à Benin City, en 1485 ou 1486' },
        { year: 1515, label: 'Guerre d’Idah' },
        { year: 1897, label: 'Expédition punitive britannique' },
      ],
    },
    {
      id: 'expedition',
      tier: 1,
      type: 'war',
      nom: 'Expédition punitive de 1897',
      annee: 1897,
      adversaires: ['Royaume-Uni'],
      allies: ['Royaume du Bénin (Ovonramwen)'],
      vainqueur: 'Royaume-Uni',
      consequences:
        "Après la mort de membres d'une délégation britannique, une armée prend et incendie Benin City. L'oba Ovonramwen est exilé ; des milliers d'œuvres d'art sont emportées en Europe.",
    },
    {
      id: 'restitutions',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le retour des bronzes',
      body:
        "Dispersés dans les musées du monde, les bronzes du Bénin sont réclamés par le Nigeria. Au début des années 2020, l'Allemagne et plusieurs musées britanniques et américains ont commencé à en restituer. Un oba porte toujours le titre royal, comme autorité traditionnelle.",
    },

    // ── Niveau 2 ──
    {
      id: 'cire',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'La cire perdue',
      body:
        "Le fondeur sculpte un modèle en cire sur un noyau d'argile, le recouvre d'argile, puis chauffe : la cire fond et s'écoule. On verse alors le métal liquide à sa place. Une fois refroidi, on brise le moule : chaque œuvre est unique.",
    },
    {
      id: 'murs',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'Des remparts de terre',
      body:
        "Autour de Benin City et des villages du royaume, les Edo ont creusé des fossés et élevé des remparts de terre qui, mis bout à bout, mesureraient des milliers de kilomètres.",
    },
    {
      id: 'captifs',
      tier: 2,
      type: 'text',
      kicker: 'Commerce',
      title: 'Un oba qui contrôle la traite',
      body:
        "À la différence d'autres royaumes de la côte, l'oba du Bénin interdit pendant longtemps la vente d'hommes captifs aux Européens. Le royaume participe toutefois à la traite, surtout à partir du XVIIIe siècle.",
    },
    {
      id: 'festac',
      tier: 2,
      type: 'keyfigure',
      kicker: 'Héritage',
      value: '1977',
      label: 'le masque d’Idia devient l’emblème du FESTAC',
      caption: "Le masque en ivoire de la reine Idia a servi d'emblème au grand festival panafricain des arts et de la culture organisé à Lagos.",
    },
    {
      id: 'ovonramwen',
      tier: 2,
      type: 'person',
      nom: 'Ovonramwen',
      role: 'Dernier oba indépendant',
      dates: 'vers 1857 – 1914',
      description: "Oba de 1888 à 1897, il tente de limiter l'influence britannique sur le commerce. Après l'expédition punitive, il est exilé à Calabar, où il meurt en 1914.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'oba', type: 'mcq', prompt: 'Dans quel pays actuel se trouvait le royaume du Bénin ?', options: ['Le Nigeria', 'Le Bénin', 'Le Cameroun', 'Le Ghana'], answer: 0 },
    { id: 'piege', carte: 'oba', type: 'tf', prompt: 'Dans le royaume du Bénin, le roi est considéré comme sacré.', answer: true },
    { id: 'roi', carte: 'restitutions', type: 'mcq', prompt: 'Quel titre porte le roi du Bénin ?', options: ['Oba', 'Mai', 'Mansa', 'Kabaka'], answer: 0 },
    { id: 'peuple', carte: 'oba', type: 'mcq', prompt: 'Quel peuple forme le royaume du Bénin ?', options: ['Les Edo', 'Les Peuls', 'Les Mossis', 'Les Haoussas'], answer: 0 },
    { id: 'ewuare', carte: 'ewuare', type: 'mcq', prompt: 'Quel roi reconstruit Benin City au XVe siècle ?', options: ['Ewuare', 'Eweka', 'Esigie', 'Akenzua'], answer: 0 },
    { id: 'portugais', carte: 'portugais', type: 'mcq', prompt: 'Quels Européens arrivent à Benin City à la fin du XVe siècle ?', options: ['Les Portugais', 'Les Hollandais', 'Les Français', 'Les Anglais'], answer: 0 },
    { id: 'manilles', carte: 'portugais', type: 'mcq', prompt: 'Que sont les manilles ?', options: ['Des bracelets de cuivre', 'Des lingots d’argent', 'Des épées de fer', 'Des pièces d’or frappées'], answer: 0 },
    { id: 'bronzes', carte: 'bronzes', type: 'mcq', prompt: 'Quel bâtiment les plaques de bronze du Bénin décoraient-elles ?', options: ['Le palais royal', 'La grande mosquée', 'Le marché couvert', 'La forteresse'], answer: 0 },
    { id: 'technique', carte: 'cire', type: 'mcq', prompt: 'Avec quelle technique les fondeurs du Bénin fabriquent-ils leurs statues de métal ?', options: ['La cire perdue', 'Le moulage au sable', 'Le martelage', 'Le rivetage'], answer: 0 },
    { id: 'idia', carte: 'idia', type: 'mcq', prompt: 'Qui est représentée sur un célèbre masque en ivoire du Bénin ?', options: ['La reine mère Idia', 'Une déesse de la mer', 'Une danseuse du palais', 'Une épouse du premier roi'], answer: 0 },
    { id: 'expedition', carte: 'expedition', type: 'mcq', prompt: 'Quel pays incendie Benin City en 1897 ?', options: ['Le Royaume-Uni', 'La France', 'L’Allemagne', 'Les Pays-Bas'], answer: 0 },
    { id: 'pillage', carte: 'restitutions', type: 'tf', prompt: 'Les œuvres d’art prises à Benin City en 1897 sont toutes conservées dans le même musée.', answer: false, explanation: 'Elles ont été dispersées dans les musées du monde.' },
    { id: 'restitution', carte: 'restitutions', type: 'tf', prompt: 'Au début des années 2020, des bronzes du Bénin ont commencé à être rendus.', answer: true },
    { id: 'ovonramwen', carte: 'expedition', type: 'mcq', prompt: 'Quel roi du Bénin est exilé après l’expédition de 1897 ?', options: ['Ovonramwen', 'Osemwende', 'Akengbuda', 'Esigie'], answer: 0 },
    { id: 'murs', carte: 'murs', type: 'mcq', prompt: 'Qu’ont élevé les habitants autour de Benin City ?', options: ['Des remparts de terre', 'Des murs de brique cuite', 'Des tours de pierre', 'Des murs de pierre taillée'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'ewuare', 'expedition'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de la dynastie royale', 'Reconstruction de Benin City', 'Arrivée de navigateurs européens', 'Incendie de Benin City'] },
    { id: 'pourquoi-manilles', carte: 'portugais', type: 'mcq', prompt: 'Pourquoi les artisans du Bénin fondent-ils les manilles ?', options: ['Pour créer des œuvres', 'Pour ferrer des chevaux', 'Pour frapper des pièces', 'Pour réparer des navires'], answer: 0 },
  ],

  recap: [
    'Le royaume des Edo, dans le sud du Nigeria, dirigé par un roi sacré, l’oba',
    'Ewuare le Grand reconstruit Benin City au XVe siècle',
    'Les bronzes de la cour, chefs-d’œuvre de l’art africain',
    '1897 : expédition britannique, pillage ; restitutions depuis les années 2020',
  ],
}
