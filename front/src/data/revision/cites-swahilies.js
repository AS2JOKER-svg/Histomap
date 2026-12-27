/** Chapitre rédigé : Cités swahilies (vers 800 – 1505). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'cote',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Les villes de la côte',
      body:
        "Sur la côte de l'Afrique de l'Est, du sud de la Somalie au Mozambique, des villages de pêcheurs et d'agriculteurs bantous deviennent, à partir du VIIIe siècle, des ports de commerce. Chaque ville est un petit État indépendant : Kilwa, Mombasa, Malindi, Lamu, Zanzibar…",
      highlight: { value: '≈ 700 ans', label: 'de cités swahilies' },
    },
    {
      id: 'mousson',
      tier: 1,
      type: 'text',
      kicker: 'Commerce',
      title: 'Les vents de la mousson',
      body:
        "Les vents de mousson soufflent vers l'Afrique en hiver et vers l'Inde en été. Ils amènent sur la côte les marins arabes, persans et indiens. Les cités vendent l'or, l'ivoire et des esclaves, et achètent des tissus de l'Inde, des perles et de la porcelaine de Chine.",
    },
    {
      id: 'swahili',
      tier: 1,
      type: 'text',
      kicker: 'Langue',
      title: 'Une culture métissée',
      body:
        "De ces rencontres naît la culture swahilie : une langue bantoue enrichie de mots arabes, écrite en caractères arabes, l'islam et une architecture en pierre de corail. « Swahili » vient d'un mot arabe qui signifie « gens de la côte ».",
    },
    {
      id: 'kilwa',
      tier: 1,
      type: 'text',
      kicker: 'Villes',
      title: 'Kilwa, la ville de l’or',
      body:
        "Au XIVe siècle, Kilwa, sur une île de Tanzanie, contrôle le commerce de l'or venu du Zimbabwe. Ses sultans frappent leurs propres pièces de cuivre et bâtissent une grande mosquée à coupoles et un immense palais, Husuni Kubwa.",
    },
    {
      id: 'ibn-battuta',
      tier: 1,
      type: 'person',
      nom: 'Ibn Battuta',
      role: 'Voyageur marocain',
      dates: '1304 – vers 1369',
      description:
        "En 1331, il visite Mogadiscio, Mombasa et Kilwa. Il trouve Kilwa « parmi les plus belles villes du monde » et décrit la générosité de son sultan.",
    },
    {
      id: 'chine',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Une girafe pour l’empereur de Chine',
      body:
        "Au début du XVe siècle, les flottes chinoises de l'amiral Zheng He atteignent la côte. En 1415, une ambassade de Malindi offre une girafe à l'empereur de Chine, qui y voit un animal de bon augure.",
      highlight: { value: '1415', label: 'une girafe de Malindi en Chine' },
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les cités swahilies en dates',
      items: [
        { year: 800, label: 'Premières mosquées sur la côte' },
        { year: 1331, label: 'Visite d’Ibn Battuta' },
        { year: 1415, label: 'Une girafe de Malindi en Chine' },
        { year: 1498, label: 'Vasco de Gama à Malindi' },
        { year: 1505, label: 'Sac de Kilwa et de Mombasa' },
      ],
    },
    {
      id: 'portugais',
      tier: 1,
      type: 'war',
      nom: 'Sac de Kilwa et de Mombasa',
      annee: 1505,
      adversaires: ['Royaume de Portugal (Francisco de Almeida)'],
      allies: ['Kilwa et Mombasa'],
      vainqueur: 'Portugal',
      consequences:
        "En 1498, Vasco de Gama fait escale à Malindi, qui lui fournit un pilote pour gagner l'Inde. Sept ans plus tard, une flotte portugaise pille Kilwa et Mombasa pour contrôler le commerce de l'océan Indien : les cités déclinent.",
    },
    {
      id: 'heritage',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le swahili aujourd’hui',
      body:
        "Le swahili est devenu la grande langue commune de l'Afrique de l'Est, parlée par des dizaines de millions de personnes au Kenya, en Tanzanie, en Ouganda et au-delà. Les ruines de Kilwa et la vieille ville de Lamu sont inscrites au patrimoine mondial.",
    },

    // ── Niveau 2 ──
    {
      id: 'corail',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'Bâtir en corail',
      body:
        "Les Swahilis taillent des blocs de corail ou le réduisent en chaux pour construire mosquées, palais et maisons à plusieurs pièces. Les portes de bois sculpté des maisons de Lamu et de Zanzibar sont célèbres.",
    },
    {
      id: 'dhow',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'Les boutres',
      body:
        "Les marins de l'océan Indien naviguent sur des boutres, ou dhows, des voiliers en bois à voile triangulaire. Certains sont faits de planches cousues avec des cordes en fibre de coco.",
    },
    {
      id: 'husuni',
      tier: 2,
      type: 'keyfigure',
      kicker: 'Architecture',
      value: '> 100',
      label: 'pièces dans le palais de Husuni Kubwa, à Kilwa',
      caption: "Bâti au XIVe siècle au bord de la mer, ce palais avait des cours, des salles d'audience et une piscine taillée dans la roche.",
    },
    {
      id: 'rivalites',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Des cités rivales',
      body:
        "Les cités swahilies se font souvent concurrence. Malindi, rivale de Mombasa, choisit de s'allier aux Portugais, tandis que Mombasa leur résiste et est pillée à plusieurs reprises.",
    },
    {
      id: 'vasco',
      tier: 2,
      type: 'person',
      nom: 'Vasco de Gama',
      role: 'Navigateur portugais',
      dates: 'vers 1469 – 1524',
      description: "En 1497-1498, il contourne l'Afrique, remonte la côte swahilie et, grâce à un pilote obtenu à Malindi, atteint Calicut, en Inde : la route maritime vers l'Asie est ouverte.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'cote', type: 'mcq', prompt: 'Dans quelle partie de l’Afrique se trouvent les cités swahilies ?', options: ['L’Afrique de l’Est', 'L’Afrique de l’Ouest', 'L’Afrique centrale', 'L’Afrique du Nord'], answer: 0 },
    { id: 'ocean', carte: 'portugais', type: 'mcq', prompt: 'Sur quel océan commercent les cités swahilies ?', options: ['L’océan Indien', 'L’océan Atlantique', 'L’océan Pacifique', 'L’océan Austral'], answer: 0 },
    { id: 'mousson', carte: 'mousson', type: 'mcq', prompt: 'Quel vent amène les marins arabes et persans dans les cités swahilies ?', options: ['La mousson', 'Le mistral', 'Le sirocco', 'L’harmattan'], answer: 0 },
    { id: 'mot', carte: 'swahili', type: 'mcq', prompt: 'Que signifie le mot « swahili » ?', options: ['Gens de la côte', 'Hommes libres', 'Marchands d’ivoire', 'Fils du vent'], answer: 0 },
    { id: 'religion', carte: 'swahili', type: 'mcq', prompt: 'Quelle religion fait partie de la culture swahilie ?', options: ['L’islam', 'Le taoïsme', 'L’hindouisme', 'Le christianisme'], answer: 0 },
    { id: 'kilwa', carte: 'kilwa', type: 'mcq', prompt: 'Quelle cité swahilie contrôle le commerce de l’or au XIVe siècle ?', options: ['Kilwa', 'Lamu', 'Mombasa', 'Zanzibar'], answer: 0 },
    { id: 'or', carte: 'kilwa', type: 'mcq', prompt: 'D’où vient l’or vendu par les cités swahilies au XIVe siècle ?', options: ['Du Zimbabwe', 'D’Éthiopie', 'De l’Inde', 'D’Égypte'], answer: 0 },
    { id: 'corail', carte: 'swahili', type: 'mcq', prompt: 'Quel matériau est typique de l’architecture swahilie ?', options: ['La pierre de corail', 'La brique émaillée', 'Le bois de cèdre', 'Le marbre blanc'], answer: 0 },
    { id: 'battuta', carte: 'ibn-battuta', type: 'mcq', prompt: 'Quel voyageur marocain visite les cités swahilies en 1331 ?', options: ['Ibn Battuta', 'Nasir Khosrow', 'Al-Idrissi', 'Ibn Jubayr'], answer: 0 },
    { id: 'girafe', carte: 'chine', type: 'mcq', prompt: 'Quel animal Malindi offre-t-elle à l’empereur de Chine en 1415 ?', options: ['Une girafe', 'Une autruche', 'Un éléphant', 'Un rhinocéros'], answer: 0 },
    { id: 'gama', carte: 'portugais', type: 'mcq', prompt: 'Quel navigateur fait escale à Malindi en 1498 ?', options: ['Vasco de Gama', 'Bartolomeu Dias', 'Christophe Colomb', 'Magellan'], answer: 0 },
    { id: 'sac', carte: 'portugais', type: 'tf', prompt: 'Après les attaques portugaises de 1505, les cités swahilies s’enrichissent encore.', answer: false, explanation: 'Au contraire, elles déclinent.' },
    { id: 'malindi', carte: 'rivalites', type: 'tf', prompt: 'Toutes les cités swahilies s’unissent contre les Portugais.', answer: false, explanation: 'Malindi, rivale de Mombasa, s’allie aux Portugais.' },
    { id: 'langue', carte: 'swahili', type: 'mcq', prompt: 'À quelle famille appartient la langue swahilie ?', options: ['Les langues bantoues', 'Les langues berbères', 'Les langues sémitiques', 'Les langues turques'], answer: 0 },
    { id: 'dhow', carte: 'dhow', type: 'mcq', prompt: 'Sur quels voiliers en bois naviguent les marins de la région ?', options: ['Des boutres', 'Des jonques', 'Des galères', 'Des caravelles'], answer: 0 },
    { id: 'ordre', carte: ['cote', 'ibn-battuta', 'chine', 'portugais'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Naissance des premiers ports de commerce', 'Visite d’un voyageur marocain', 'Ambassade de Malindi en Chine', 'Pillage de deux cités par les Portugais'] },
    { id: 'langue-commune', carte: 'heritage', type: 'mcq', prompt: 'Qu’est devenu le swahili aujourd’hui ?', options: ['Une grande langue commune', 'Une langue de livres anciens', 'Une langue réservée aux prières', 'Un dialecte de pêcheurs'], answer: 0 },
    { id: 'pourquoi-attaque', carte: 'portugais', type: 'mcq', prompt: 'Pourquoi une flotte portugaise attaque-t-elle des cités swahilies en 1505 ?', options: ['Pour contrôler le commerce', 'Pour libérer des prisonniers', 'Pour venger un ambassadeur', 'Pour trouver de l’eau douce'], answer: 0 },
  ],

  recap: [
    'Des cités-États marchandes sur la côte de l’Afrique de l’Est',
    'Culture swahilie : langue bantoue, islam, maisons de corail',
    'Kilwa, ville de l’or ; visite d’Ibn Battuta (1331) ; girafe pour la Chine (1415)',
    'Les Portugais pillent Kilwa et Mombasa en 1505',
  ],
}
