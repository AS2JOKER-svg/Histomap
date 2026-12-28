/** Chapitre rédigé : Brésil colonial (1500 – 1822). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'cabral',
      tier: 1,
      type: 'person',
      nom: 'Pedro Álvares Cabral',
      role: 'Navigateur portugais',
      dates: 'vers 1467 – vers 1520',
      description:
        "Parti pour l'Inde avec treize navires, il s'écarte vers l'ouest dans l'Atlantique et aborde la côte du Brésil le 22 avril 1500. Il en prend possession au nom du roi du Portugal.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le Brésil portugais',
      years: [1650, 1815],
      caption: 'Compare : la colonie, d’abord limitée à la côte, s’étend vers l’intérieur grâce aux explorateurs et aux chercheurs d’or.',
    },
    {
      id: 'nom',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le bois de braise',
      body:
        "Les Portugais exploitent d'abord le pau-brasil, un arbre au bois rouge comme la braise qui sert à teindre les tissus. C'est lui qui donne son nom au pays.",
    },
    {
      id: 'sucre',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le temps du sucre',
      body:
        "Au XVIe et au XVIIe siècle, le Nord-Est se couvre de plantations de canne à sucre. Le Brésil devient le premier producteur de sucre du monde, grâce au travail forcé des esclaves.",
    },
    {
      id: 'traite',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'La première destination de la traite',
      body:
        "Près de 5 millions d'Africains sont amenés de force au Brésil, plus que dans tout autre pays. Les peuples autochtones sont chassés de leurs terres, réduits en esclavage ou décimés par les épidémies.",
      highlight: { value: 'près de 5 millions', label: 'd’Africains réduits en esclavage amenés au Brésil' },
    },
    {
      id: 'or',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'La ruée vers l’or',
      body:
        "À la fin du XVIIe siècle, on découvre de l'or dans le Minas Gerais. Des centaines de milliers de colons et d'esclaves y affluent, et Rio de Janeiro devient la capitale en 1763.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le Brésil colonial en dates',
      items: [
        { year: 1500, label: 'Arrivée de Cabral' },
        { year: 1549, label: 'Fondation de Salvador' },
        { year: 1695, label: 'Mort de Zumbi' },
        { year: 1763, label: 'Rio de Janeiro capitale' },
        { year: 1808, label: 'La cour portugaise à Rio' },
        { year: 1822, label: 'Indépendance' },
      ],
    },
    {
      id: 'cour',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'La cour du Portugal à Rio',
      body:
        "En 1808, fuyant l'invasion de Napoléon, la famille royale portugaise s'installe à Rio de Janeiro. Pendant treize ans, Rio est la capitale de tout l'empire portugais.",
    },
    {
      id: 'independance',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'L’indépendance',
      body:
        "Le 7 septembre 1822, le prince Pierre, fils du roi du Portugal, proclame l'indépendance du Brésil. Il devient l'empereur Pierre Ier : le Brésil sera un empire jusqu'en 1889.",
    },

    // ── Niveau 2 ──
    {
      id: 'palmares',
      tier: 2,
      type: 'person',
      nom: 'Zumbi dos Palmares',
      role: 'Chef du quilombo de Palmares',
      dates: '1655 – 1695',
      description: "Dernier chef de Palmares, le plus grand refuge d'esclaves en fuite, il refuse toute soumission. Tué le 20 novembre 1695, il est un symbole de la lutte contre l'esclavage.",
    },
    {
      id: 'hollandais',
      tier: 2,
      type: 'war',
      nom: 'Batailles des Guararapes',
      annee: 1648,
      adversaires: ['Compagnie néerlandaise des Indes occidentales'],
      allies: ['Luso-Brésiliens'],
      vainqueur: 'Luso-Brésiliens',
      consequences: "Des troupes de colons, d'Africains et d'Autochtones battent les Hollandais, maîtres du Nord-Est depuis 1630, qui quittent le Brésil en 1654.",
    },
    {
      id: 'aleijadinho',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Aleijadinho',
      body:
        "Fils d'une esclave et d'un architecte portugais, Aleijadinho est le grand sculpteur du baroque brésilien. Ses œuvres ornent les églises couvertes d'or du Minas Gerais.",
    },
    {
      id: 'capoeira',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'La capoeira',
      body:
        "Mélange de lutte, de danse et de musique, la capoeira se développe parmi les Africains réduits en esclavage et leurs descendants.",
    },
    {
      id: 'tiradentes',
      tier: 2,
      type: 'text',
      kicker: 'Personnages',
      title: 'Tiradentes',
      body:
        "Membre d'un complot pour l'indépendance du Minas Gerais, il est exécuté en 1792. Il est aujourd'hui un héros national au Brésil.",
    },
  ],

  quiz: [
    { id: 'colonisateur', carte: ['carte', 'independance'], type: 'mcq', prompt: 'De quel pays le Brésil devient-il indépendant en 1822 ?', options: ['Du Portugal', 'De l’Espagne', 'De la France', 'Des Pays-Bas'], answer: 0 },
    { id: 'cabral', carte: 'cabral', type: 'mcq', prompt: 'Quel navigateur prend possession du Brésil en 1500 ?', options: ['Pedro Álvares Cabral', 'Ferdinand de Magellan', 'Christophe Colomb', 'Vasco de Gama'], answer: 0 },
    { id: 'nom', carte: 'nom', type: 'mcq', prompt: 'D’où vient le nom « Brésil » ?', options: ['D’un arbre au bois rouge', 'D’un grand fleuve d’Amazonie', 'D’un peuple de la côte', 'D’un chef autochtone'], answer: 0 },
    { id: 'sucre', carte: 'sucre', type: 'mcq', prompt: 'Quelle plante couvre les plantations du Nord-Est au XVIIe siècle ?', options: ['La canne à sucre', 'Le palmier à huile', 'Le cotonnier', 'Le caféier'], answer: 0 },
    { id: 'traite', carte: 'traite', type: 'tf', prompt: 'Le Brésil est le pays où le plus d’Africains réduits en esclavage ont été amenés de force.', answer: true },
    { id: 'quilombo', carte: 'palmares', type: 'mcq', prompt: 'Qu’est-ce qu’un quilombo ?', options: ['Un refuge d’esclaves en fuite', 'Un marché aux esclaves de la côte', 'Un navire de la traite', 'Un tambour venu d’Afrique'], answer: 0 },
    { id: 'zumbi', carte: 'palmares', type: 'mcq', prompt: 'Qui est le dernier chef de Palmares, tué en 1695 ?', options: ['Zumbi', 'Vieira', 'Tiradentes', 'Ganga Zumba'], answer: 0 },
    { id: 'or', carte: 'or', type: 'mcq', prompt: 'Dans quelle région découvre-t-on de l’or à la fin du XVIIe siècle ?', options: ['Le Minas Gerais', 'L’Amazonie', 'Le Pernambouc', 'Le Rio Grande do Sul'], answer: 0 },
    { id: 'capitale', carte: 'or', type: 'mcq', prompt: 'Quelle ville devient la capitale du Brésil en 1763 ?', options: ['Rio de Janeiro', 'Salvador de Bahia', 'Porto Alegre', 'Recife'], answer: 0 },
    { id: 'hollandais', carte: 'hollandais', type: 'mcq', prompt: 'Quels Européens occupent le Nord-Est du Brésil de 1630 à 1654 ?', options: ['Les Hollandais', 'Les Français', 'Les Anglais', 'Les Suédois'], answer: 0 },
    { id: 'cour', carte: 'cour', type: 'mcq', prompt: 'Pourquoi une famille royale vient-elle s’installer au Brésil en 1808 ?', options: ['Pour fuir l’invasion de Napoléon', 'Pour fuir une épidémie de peste', 'Pour mater une révolte d’esclaves', 'Pour contrôler les mines d’or'], answer: 0 },
    { id: 'independance', carte: 'independance', type: 'mcq', prompt: 'Qui proclame l’indépendance du Brésil en 1822 ?', options: ['Le prince Pierre', 'Le roi Jean VI', 'Miguel Hidalgo', 'Simón Bolívar'], answer: 0 },
    { id: 'empire', carte: 'independance', type: 'tf', prompt: 'Après son indépendance, le Brésil devient une république.', answer: false, explanation: 'Il devient un empire, jusqu’en 1889.' },
    { id: 'capoeira', carte: 'capoeira', type: 'mcq', prompt: 'Qu’est-ce que la capoeira ?', options: ['Une lutte dansée en musique', 'Une prière chantée en chœur', 'Un plat de haricots noirs', 'Une fête de la récolte'], answer: 0 },
    { id: 'aleijadinho', carte: 'aleijadinho', type: 'mcq', prompt: 'Qui est le grand sculpteur du baroque brésilien ?', options: ['Aleijadinho', 'Oscar Niemeyer', 'Tiradentes', 'Le Bernin'], answer: 0 },
    { id: 'ordre', carte: ['cabral', 'chronologie'], type: 'order', prompt: 'Remets dans l’ordre l’histoire du Brésil.', items: ['Prise de possession de la côte', 'Fondation de Salvador', 'Installation de la cour royale', 'Proclamation de l’indépendance'] },
  ],

  recap: [
    '1500 : Cabral aborde le Brésil, colonie portugaise',
    'Bois de braise, sucre, puis or, grâce au travail de près de 5 millions d’esclaves africains',
    'Résistances : le quilombo de Palmares et Zumbi',
    '1808 : la cour portugaise à Rio ; 1822 : indépendance du Brésil',
  ],
}
