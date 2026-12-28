/** Chapitre rédigé : Sultanat de Malacca (vers 1400 – 1511). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'person',
      nom: 'Parameswara',
      role: 'Fondateur de Malacca',
      dates: 'vers 1344 – 1414',
      description:
        "Prince venu de Sumatra, chassé de plusieurs villes, il s'installe vers 1400 sur la côte de la péninsule malaise, dans l'actuelle Malaisie. Il y fonde Malacca et obtient la protection de la Chine des Ming.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le détroit de Malacca',
      years: [1500],
      caption: 'Malacca contrôle le détroit qui relie l’océan Indien à la mer de Chine.',
    },
    {
      id: 'detroit',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'La grande route des moussons',
      body:
        "La plupart des navires qui vont de l'océan Indien à la mer de Chine empruntent le détroit de Malacca, la route la plus courte. Ils attendent au port que les vents de la mousson tournent : Malacca devient le plus grand marché d'Asie du Sud-Est.",
      highlight: { value: '84', label: 'langues parlées au port, selon Tomé Pires' },
    },
    {
      id: 'chine',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'La protection de la Chine',
      body:
        "Les flottes de l'amiral chinois Zheng He font escale à Malacca. En 1411, Parameswara se rend à la cour de l'empereur Yongle avec plus de 500 personnes. Cette protection l'aide face à ses voisins.",
    },
    {
      id: 'islam',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Un centre de l’islam',
      body:
        "Au début du XVe siècle, les souverains de Malacca adoptent l'islam, apporté par des marchands venus d'Inde et d'Arabie. Malacca contribue à sa diffusion dans l'archipel.",
    },
    {
      id: 'malais',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'La langue du commerce',
      body:
        "Le malais parlé à Malacca devient la langue du commerce dans toute la région. Il est à l'origine des langues nationales de la Malaisie et de l'Indonésie.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Malacca en dates',
      items: [
        { year: 1400, label: 'Fondation (vers)' },
        { year: 1411, label: 'Voyage de Parameswara en Chine' },
        { year: 1459, label: 'Mansur Shah sultan' },
        { year: 1511, label: 'Prise de Malacca par les Portugais' },
      ],
    },
    {
      id: 'portugais',
      tier: 1,
      type: 'war',
      nom: 'Prise de Malacca (1511)',
      annee: 1511,
      adversaires: ['Royaume de Portugal (Afonso de Albuquerque)'],
      allies: ['Sultanat de Malacca'],
      vainqueur: 'Portugal',
      consequences:
        "Les Portugais, qui veulent contrôler le commerce des épices, prennent la ville et y bâtissent une forteresse. Le sultan part en exil, et l'un de ses fils fonde vers 1528 le sultanat de Johor, plus au sud.",
    },
    {
      id: 'venise',
      tier: 1,
      type: 'text',
      kicker: 'Sources',
      title: 'Tenir Venise à la gorge',
      body:
        "Le Portugais Tomé Pires écrit que celui qui est maître de Malacca tient Venise à la gorge, car les épices qui arrivent en Europe par Venise passent d'abord par ce port.",
    },

    // ── Niveau 2 ──
    {
      id: 'legende',
      tier: 2,
      type: 'text',
      kicker: 'Légende',
      title: 'Le chevrotain courageux',
      body:
        "Selon la légende, Parameswara choisit l'emplacement de la ville après avoir vu un petit chevrotain repousser ses chiens de chasse, au pied d'un arbre appelé melaka.",
    },
    {
      id: 'bendahara',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le bendahara',
      body:
        "Le sultan gouverne avec un Premier ministre, le bendahara. Le plus célèbre, Tun Perak, sert quatre sultans et mène Malacca à son apogée au milieu du XVe siècle.",
    },
    {
      id: 'hangtuah',
      tier: 2,
      type: 'text',
      kicker: 'Littérature',
      title: 'Hang Tuah',
      body:
        "Héros d'une épopée malaise, ce guerrier est un modèle de loyauté envers son sultan. On ne sait pas s'il a vraiment existé.",
    },
    {
      id: 'code',
      tier: 2,
      type: 'text',
      kicker: 'Droit',
      title: 'Un code maritime',
      body:
        "Le sultanat met par écrit les règles de la navigation et du commerce dans son port : c'est le code maritime de Malacca.",
    },
    {
      id: 'aujourdhui',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Malacca aujourd’hui',
      body:
        "La vieille ville de Malacca, marquée par ses différentes époques, est inscrite au patrimoine mondial de l'UNESCO depuis 2008.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'fondation', type: 'mcq', prompt: 'Où la ville de Malacca est-elle fondée, vers 1400 ?', options: ['Sur la péninsule malaise', 'Dans le delta du Mékong', 'Sur la côte de l’Inde', 'Sur l’île de Bornéo'], answer: 0, explanation: 'Cette côte fait aujourd’hui partie de la Malaisie.' },
    { id: 'fondateur', carte: 'fondation', type: 'mcq', prompt: 'Qui fonde Malacca, vers 1400 ?', options: ['Parameswara', 'Raden Wijaya', 'Gajah Mada', 'Tun Perak'], answer: 0 },
    { id: 'detroit', carte: 'carte', type: 'mcq', prompt: 'Que relie le détroit de Malacca ?', options: ['L’océan Indien et la mer de Chine', 'Le golfe Persique et l’océan Indien', 'La mer du Japon et la mer Jaune', 'La mer Rouge et la Méditerranée'], answer: 0 },
    { id: 'mousson', carte: 'detroit', type: 'mcq', prompt: 'Pourquoi les navires attendent-ils dans le port de Malacca ?', options: ['Les vents doivent tourner', 'Le sultan doit les recevoir', 'La marée est trop basse', 'Des pirates les bloquent'], answer: 0, explanation: 'Les vents de la mousson changent de sens selon les saisons.' },
    { id: 'chine', carte: 'fondation', type: 'mcq', prompt: 'Quelle puissance protège Malacca à ses débuts ?', options: ['La Chine des Ming', 'L’Empire ottoman', 'L’Empire khmer', 'Le sultanat de Delhi'], answer: 0 },
    { id: 'zhenghe', carte: 'chine', type: 'mcq', prompt: 'Au XVe siècle, quel amiral fait escale à Malacca avec ses flottes ?', options: ['Zheng He', 'Piri Reis', 'Yi Sun-sin', 'Barberousse'], answer: 0 },
    { id: 'religion', carte: 'islam', type: 'mcq', prompt: 'Au début du XVe siècle, quelle religion les souverains de Malacca adoptent-ils ?', options: ['L’islam', 'Le taoïsme', 'Le jaïnisme', 'Le christianisme'], answer: 0 },
    { id: 'langues', carte: 'detroit', type: 'mcq', prompt: 'Selon Tomé Pires, combien de langues parlait-on au port de Malacca ?', options: ['84', '12', '25', '150'], answer: 0 },
    { id: 'malais', carte: 'malais', type: 'tf', prompt: 'La langue parlée à Malacca devient celle du commerce dans toute la région.', answer: true },
    { id: 'portugais', carte: 'chronologie', type: 'mcq', prompt: 'Qui prend Malacca en 1511 ?', options: ['Les Portugais', 'Les Hollandais', 'Les Espagnols', 'Les Anglais'], answer: 0 },
    { id: 'albuquerque', carte: 'portugais', type: 'mcq', prompt: 'Quel chef s’empare de Malacca en 1511 ?', options: ['Albuquerque', 'Pizarro', 'Vasco de Gama', 'Cortés'], answer: 0 },
    { id: 'epices', carte: 'portugais', type: 'mcq', prompt: 'Quel commerce les conquérants de 1511 veulent-ils contrôler en prenant Malacca ?', options: ['Celui des épices', 'Celui de l’ivoire', 'Celui des tapis', 'Celui du thé'], answer: 0 },
    { id: 'venise', carte: 'venise', type: 'mcq', prompt: 'Selon Tomé Pires, quelle ville le maître de Malacca tient-il « à la gorge » ?', options: ['Venise', 'Gênes', 'Séville', 'Lisbonne'], answer: 0 },
    { id: 'bendahara', carte: 'bendahara', type: 'mcq', prompt: 'Comment s’appelle le Premier ministre du sultan de Malacca ?', options: ['Le bendahara', 'Le shōgun', 'Le mandarin', 'Le peshwa'], answer: 0 },
    { id: 'johor', carte: 'portugais', type: 'mcq', prompt: 'Après la chute de Malacca, quel sultanat un fils du dernier sultan fonde-t-il vers 1528 ?', options: ['Johor', 'Brunei', 'Aceh', 'Ternate'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de la ville', 'Voyage du souverain chez un empereur', 'Début du règne de Mansur Shah', 'Prise de la ville par une flotte étrangère'] },
  ],

  recap: [
    'Vers 1400, Parameswara fonde Malacca, sur le détroit qui relie deux océans',
    'Protégé par la Chine, Malacca devient le plus grand port d’Asie du Sud-Est',
    'L’islam et la langue malaise se diffusent dans l’archipel',
    '1511 : les Portugais prennent Malacca ; un fils du sultan fonde Johor vers 1528',
  ],
}
