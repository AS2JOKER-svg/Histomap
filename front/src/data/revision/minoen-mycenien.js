/** Chapitre rédigé : Minoens et Mycéniens (≈ 3000 – 1100 av. J.-C.). */
export default {
  readingTime: 5,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'crete',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Les Minoens, en Crète',
      body:
        "Sur l'île de Crète naît, à l'âge du bronze, la première grande civilisation d'Europe. On l'appelle « minoenne », du nom de Minos, roi légendaire de l'île. Vers 1900 av. J.-C., les Crétois bâtissent de grands palais : Knossos, Phaistos, Malia.",
      highlight: { value: '≈ 1900 av. J.-C.', label: 'construction des premiers palais crétois' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'La Crète au cœur de la mer Égée',
      years: [-2000],
      caption: "Placée entre la Grèce, l'Anatolie et l'Égypte, la Crète est un carrefour du commerce en Méditerranée orientale.",
    },
    {
      id: 'knossos',
      tier: 1,
      type: 'text',
      kicker: "Âge d'or",
      title: 'Le palais de Knossos',
      body:
        "Knossos compte des centaines de pièces sur plusieurs étages, des réserves pleines de grandes jarres, des fresques colorées et des canalisations pour l'eau. Ce plan compliqué a peut-être inspiré le mythe du Labyrinthe et du Minotaure.",
    },
    {
      id: 'taureau',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le taureau et la déesse',
      body:
        "Les fresques montrent de jeunes acrobates qui sautent par-dessus un taureau. Les statuettes de « déesses aux serpents » laissent penser que des divinités féminines tenaient une grande place dans la religion minoenne.",
    },
    {
      id: 'mycenes',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Les Mycéniens, des rois guerriers',
      body:
        "Vers 1600 av. J.-C., sur le continent grec, s'affirment des royaumes guerriers : Mycènes, Pylos, Tirynthe… Chacun est dirigé par un roi, le wanax, depuis un palais protégé par d'énormes murailles. Les Mycéniens parlent déjà une forme de grec.",
    },
    {
      id: 'cyclopeens',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Culture',
      value: 'Plusieurs tonnes',
      label: 'pour certains blocs des murailles de Mycènes',
      caption: "Les Grecs plus tardifs pensaient que seuls des géants, les Cyclopes, avaient pu soulever de telles pierres : on parle encore de murs « cyclopéens ». On entre à Mycènes par la célèbre porte des Lionnes.",
    },
    {
      id: 'conquete',
      tier: 1,
      type: 'dates',
      kicker: 'Fluctuations',
      title: 'Des Minoens aux Mycéniens',
      items: [
        { year: -1900, label: 'Premiers palais crétois (Knossos, Phaistos)' },
        { year: -1600, label: 'Essor de Mycènes sur le continent' },
        { year: -1450, label: 'Les Mycéniens prennent le contrôle de Knossos' },
        { year: -1200, label: 'Destruction de nombreux palais mycéniens' },
      ],
    },
    {
      id: 'troie',
      tier: 1,
      type: 'war',
      nom: 'Guerre de Troie (légende)',
      annee: -1200,
      adversaires: ['Troie (en Anatolie)'],
      allies: ['Coalition des Achéens (Grecs mycéniens)'],
      vainqueur: 'Les Achéens, selon la légende',
      consequences: "Racontée par Homère dans l'Iliade, plusieurs siècles plus tard, cette guerre mêle légende et souvenirs réels. La ville de Troie a bien existé et a été détruite vers 1180 av. J.-C., mais on ignore si une expédition grecque en est responsable.",
    },
    {
      id: 'effondrement',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: "L'effondrement",
      body:
        "Entre 1200 et 1100 av. J.-C., les palais mycéniens sont détruits ou abandonnés. Les causes restent débattues : guerres, révoltes, séismes, famines, invasions. L'écriture disparaît de Grèce pendant plusieurs siècles.",
      highlight: { value: '≈ 1200 – 1100 av. J.-C.', label: 'fin des palais mycéniens' },
    },

    // ── Niveau 2 ──
    {
      id: 'ecritures',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Linéaire A et linéaire B',
      body:
        "Les Minoens écrivent en linéaire A, que personne n'a encore réussi à déchiffrer. Les Mycéniens utilisent le linéaire B, déchiffré en 1952 par Michael Ventris : c'est du grec ! Les tablettes d'argile citent déjà Zeus, Héra et Poséidon.",
    },
    {
      id: 'thera',
      tier: 2,
      type: 'text',
      kicker: 'Crise',
      title: "L'éruption de Théra",
      body:
        "Au XVIIe ou au XVIe siècle av. J.-C. (la date exacte est discutée), le volcan de l'île de Théra (Santorin) explose. La ville d'Akrotiri est ensevelie sous les cendres, ce qui a conservé ses maisons et ses fresques. Le rôle de cette catastrophe dans le déclin minoen reste discuté.",
    },
    {
      id: 'schliemann',
      tier: 2,
      type: 'person',
      nom: 'Heinrich Schliemann',
      role: 'Archéologue allemand',
      dates: '1822 – 1890',
      description: "Passionné par Homère, il fouille la colline d'Hisarlik, en Turquie, où il identifie Troie, puis Mycènes en 1876. Il y découvre un masque en or qu'il appelle « masque d'Agamemnon », bien qu'il soit en réalité plus ancien que l'époque supposée de la guerre de Troie.",
    },
    {
      id: 'evans',
      tier: 2,
      type: 'person',
      nom: 'Arthur Evans',
      role: 'Archéologue britannique',
      dates: '1851 – 1941',
      description: "À partir de 1900, il fouille le palais de Knossos et donne le nom de « minoenne » à la civilisation crétoise. Il fait reconstruire certaines parties du palais, ce que les archéologues critiquent aujourd'hui.",
    },
    {
      id: 'heritage',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Aux sources des mythes grecs',
      body:
        "Les Grecs de l'époque classique gardent le souvenir de ce monde disparu à travers leurs mythes : Minos et le Minotaure, Agamemnon roi de Mycènes, Achille et la guerre de Troie. L'Iliade et l'Odyssée, attribuées à Homère, sont mises par écrit vers le VIIIe siècle av. J.-C.",
    },
  ],

  quiz: [
    { id: 'ile', carte: 'crete', type: 'mcq', prompt: 'Sur quelle île vivent les Minoens ?', options: ['La Crète', 'La Sicile', 'Chypre', 'La Sardaigne'], answer: 0 },
    { id: 'nom', carte: 'crete', type: 'mcq', prompt: 'D’où vient le nom de « civilisation minoenne » ?', options: ['De Minos, un roi légendaire', 'D’un port appelé Minoa', 'Du mot grec pour « palais »', 'Du mot égyptien pour « marins »'], answer: 0 },
    { id: 'palais', carte: 'crete', type: 'mcq', prompt: 'Lequel de ces palais a été bâti par les Minoens ?', options: ['Knossos', 'Pylos', 'Tirynthe', 'Mycènes'], answer: 0 },
    { id: 'labyrinthe', carte: 'knossos', type: 'mcq', prompt: 'Quel mythe grec le plan compliqué d’un palais minoen a-t-il peut-être inspiré ?', options: ['Le Labyrinthe du Minotaure', 'La boîte de Pandore', 'Le combat de Persée contre Méduse', 'Le voyage de Jason et des Argonautes'], answer: 0 },
    { id: 'taureau', carte: 'taureau', type: 'mcq', prompt: 'Au-dessus de quel animal sautent les acrobates des fresques minoennes ?', options: ['Un taureau', 'Un lion', 'Un cheval', 'Un sanglier'], answer: 0 },
    { id: 'pourquoi-deesses', carte: 'taureau', type: 'mcq', prompt: 'Pourquoi pense-t-on que des divinités féminines comptaient beaucoup pour les Minoens ?', options: ['Des statuettes les montrent avec des serpents', 'Un poète grec a décrit leurs fêtes', 'Leurs palais portent tous un nom de déesse', 'Un texte égyptien raconte toute leur mythologie'], answer: 0 },
    { id: 'lineaire-a', carte: 'ecritures', type: 'tf', prompt: 'Le linéaire A, l’écriture des Minoens, a été déchiffré.', answer: false, explanation: 'Personne n’y est encore arrivé. C’est une autre écriture, le linéaire B, qui a été déchiffrée en 1952.' },
    { id: 'lineaire-b', carte: 'ecritures', type: 'mcq', prompt: 'Quelle langue note le linéaire B, déchiffré en 1952 ?', options: ['Le grec ancien', 'Le latin', 'Le phénicien', 'L’égyptien ancien'], answer: 0 },
    { id: 'ventris', carte: 'ecritures', type: 'mcq', prompt: 'Qui a déchiffré le linéaire B ?', options: ['Michael Ventris', 'Howard Carter', 'Arthur Evans', 'Heinrich Schliemann'], answer: 0 },
    { id: 'wanax', carte: 'mycenes', type: 'mcq', prompt: 'Comment s’appelle le roi d’un royaume mycénien ?', options: ['Le wanax', 'Le lugal', 'Le pharaon', 'Le consul'], answer: 0 },
    { id: 'cyclopeens', carte: 'cyclopeens', type: 'mcq', prompt: 'Comment appelle-t-on les murailles de Mycènes faites d’énormes blocs ?', options: ['Des murs cyclopéens', 'Des murs doriques', 'Des murs titanesques', 'Des murs pharaoniques'], answer: 0 },
    { id: 'porte', carte: 'cyclopeens', type: 'mcq', prompt: 'Par quelle porte célèbre entre-t-on dans la citadelle de Mycènes ?', options: ['La porte des Lionnes', 'La porte d’Ishtar', 'La porte du Soleil', 'La porte de Toutes les Nations'], answer: 0 },
    { id: 'thera', carte: 'thera', type: 'mcq', prompt: 'Quelle île volcanique entre en éruption à l’âge du bronze et ensevelit la ville d’Akrotiri ?', options: ['Théra', 'Naxos', 'Rhodes', 'Ithaque'], answer: 0, explanation: 'On l’appelle aussi Santorin.' },
    { id: 'knossos-myc', carte: 'conquete', type: 'tf', prompt: 'Vers 1450 av. J.-C., les Mycéniens s’imposent chez les Minoens.', answer: true },
    { id: 'homere', carte: 'troie', type: 'mcq', prompt: 'Quel poème d’Homère raconte un épisode de la guerre de Troie ?', options: ["L'Iliade", "L'Énéide", 'Les Métamorphoses', 'La Théogonie'], answer: 0 },
    { id: 'schliemann', carte: 'schliemann', type: 'mcq', prompt: 'Quel archéologue a fouillé Troie et Mycènes au XIXe siècle ?', options: ['Heinrich Schliemann', 'Howard Carter', 'Arthur Evans', 'Jean-François Champollion'], answer: 0 },
    { id: 'masque', carte: 'schliemann', type: 'tf', prompt: 'Le « masque d’Agamemnon » appartient de façon certaine au roi de la guerre de Troie.', answer: false, explanation: 'Il est en réalité plus ancien que l’époque supposée de la guerre de Troie.' },
    { id: 'ordre', carte: ['conquete', 'heritage'], type: 'order', prompt: 'Remets ces événements dans l’ordre chronologique.', items: ['Premiers palais minoens', 'Essor de Mycènes', 'Destruction des palais mycéniens', 'Mise par écrit des poèmes d’Homère'] },
    { id: 'dieux', carte: 'ecritures', type: 'tf', prompt: 'Des tablettes mycéniennes citent déjà Zeus et Poséidon.', answer: true },
    { id: 'ecriture-perdue', carte: 'effondrement', type: 'mcq', prompt: 'Qu’est-ce qui disparaît de Grèce pendant plusieurs siècles après la fin des palais mycéniens ?', options: ['L’écriture', 'L’élevage', 'L’agriculture', 'La navigation'], answer: 0 },
  ],

  recap: [
    '≈ 1900 av. J.-C. : palais minoens de Crète (Knossos)',
    '≈ 1600 av. J.-C. : royaumes guerriers mycéniens en Grèce',
    'Linéaire A non déchiffré, linéaire B = grec ancien',
    '≈ 1200 – 1100 av. J.-C. : effondrement des palais',
  ],
}
