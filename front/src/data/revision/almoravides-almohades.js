/** Chapitre rédigé : Almoravides et Almohades (1040 – 1269). */
export default {
  readingTime: 5,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'almoravides',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des moines-guerriers du Sahara',
      body:
        "Vers 1040, un prédicateur, Abdallah ibn Yasin, fonde chez des Berbères du Sahara un mouvement religieux rigoureux. Ses partisans, les Almoravides, partent à la conquête du Maghreb. Leurs guerriers portent un voile sur le visage, comme les Touaregs aujourd'hui.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Deux empires successifs',
      years: [1100, 1200],
      caption: 'Compare : l’empire almoravide vers 1100, puis l’empire almohade, du Portugal à la Libye, vers 1200.',
    },
    {
      id: 'youssef',
      tier: 1,
      type: 'person',
      nom: 'Youssef ibn Tachfine',
      role: 'Émir almoravide',
      dates: 'vers 1009 – 1106',
      description:
        "Il fonde Marrakech vers 1070, selon la tradition, et unifie le Maghreb occidental. Appelé à l'aide par les rois musulmans d'Espagne, il bat le roi de Castille à Zallaqa (1086), puis annexe al-Andalus.",
    },
    {
      id: 'marrakech',
      tier: 1,
      type: 'text',
      kicker: 'Villes',
      title: 'Marrakech, la ville rouge',
      body:
        "Fondée par les Almoravides au pied de l'Atlas, Marrakech devient la capitale des deux empires. Ses remparts de terre rouge lui donnent son surnom de « ville rouge ». Des galeries souterraines, les khettaras, irriguent ses jardins.",
      highlight: { value: '≈ 1070', label: 'fondation de Marrakech' },
    },
    {
      id: 'almohades',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'La révolution almohade',
      body:
        "Au XIIe siècle, un prédicateur berbère de l'Atlas, Ibn Tumart, se proclame Mahdi et appelle à la révolte contre les Almoravides. Son disciple Abd al-Mumin prend Marrakech en 1147 et unifie tout le Maghreb : c'est l'empire almohade.",
    },
    {
      id: 'arts',
      tier: 1,
      type: 'text',
      kicker: 'Arts',
      title: 'La Koutoubia et la Giralda',
      body:
        "Les Almohades bâtissent de grandes mosquées aux minarets majestueux : la Koutoubia à Marrakech et la Giralda à Séville, devenue le clocher de la cathédrale. Ils protègent des savants comme le philosophe Averroès.",
    },
    {
      id: 'navas',
      tier: 1,
      type: 'war',
      nom: 'Bataille de Las Navas de Tolosa',
      annee: 1212,
      adversaires: ['Coalition chrétienne (Castille, Aragon, Navarre)'],
      allies: ['Califat almohade'],
      vainqueur: 'Coalition chrétienne',
      consequences:
        "Les royaumes chrétiens d'Espagne écrasent l'armée almohade. Cordoue (1236) et Séville (1248) tombent aux mains des chrétiens ; la puissance almohade s'effondre. En 1269, les Mérinides, une autre dynastie berbère, prennent Marrakech.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Deux empires berbères',
      items: [
        { year: 1040, label: 'Débuts du mouvement almoravide' },
        { year: 1070, label: 'Fondation de Marrakech' },
        { year: 1086, label: 'Victoire de Zallaqa' },
        { year: 1147, label: 'Les Almohades prennent Marrakech' },
        { year: 1212, label: 'Défaite de Las Navas de Tolosa' },
        { year: 1269, label: 'Fin des Almohades' },
      ],
    },
    {
      id: 'intolerance',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Un islam imposé',
      body:
        "Les Almohades imposent leur doctrine religieuse. Ils forcent juifs et chrétiens à se convertir ou à partir : beaucoup s'exilent, comme la famille du philosophe juif Maïmonide, qui quitte Cordoue et s'installe finalement en Égypte.",
    },

    // ── Niveau 2 ──
    {
      id: 'averroes',
      tier: 2,
      type: 'person',
      nom: 'Averroès',
      role: 'Philosophe et médecin',
      dates: '1126 – 1198',
      description: "Juge à Séville et à Cordoue, médecin des califes almohades, il commente les œuvres d'Aristote. Ses écrits influencent profondément les penseurs chrétiens d'Europe.",
    },
    {
      id: 'zallaqa',
      tier: 2,
      type: 'war',
      nom: 'Bataille de Zallaqa',
      annee: 1086,
      adversaires: ['Royaume de Castille (Alphonse VI)'],
      allies: ['Almoravides', 'Royaumes de taïfas'],
      vainqueur: 'Almoravides',
      consequences: "Un an après la prise de Tolède par la Castille, l'avancée chrétienne est stoppée ; les Almoravides annexent ensuite les royaumes musulmans d'Espagne.",
    },
    {
      id: 'ghana',
      tier: 2,
      type: 'text',
      kicker: 'Débats',
      title: 'La conquête du Ghana ?',
      body:
        "Des sources arabes plus tardives racontent que les Almoravides ont pris en 1076 la capitale de l'empire du Ghana, en Afrique de l'Ouest. Beaucoup d'historiens pensent aujourd'hui qu'il ne s'agissait pas d'une véritable conquête.",
    },
    {
      id: 'marabotin',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Une monnaie d’or célèbre',
      body:
        "Grâce à l'or du Sahara, les Almoravides frappent un dinar d'or très réputé. Les chrétiens l'appellent « marabotin » et les rois de Castille l'imitent pour leurs propres pièces.",
    },
    {
      id: 'mots',
      tier: 2,
      type: 'text',
      kicker: 'Mots',
      title: 'Marabout et almohade',
      body:
        "« Almoravide » vient de l'arabe « al-murabitun », qui a aussi donné le mot « marabout ». « Almohade » vient de « al-muwahhidun », « ceux qui proclament l'unicité de Dieu ».",
    },
  ],

  quiz: [
    { id: 'peuple', carte: 'chronologie', type: 'mcq', prompt: 'De quel peuple sont issus les Almoravides et les Almohades ?', options: ['Les Berbères', 'Les Turcs', 'Les Perses', 'Les Andalous'], answer: 0 },
    { id: 'capitale', carte: 'marrakech', type: 'mcq', prompt: 'Où les Almoravides fondent-ils Marrakech ?', options: ['Au pied de l’Atlas', 'Au bord de la mer', 'Au milieu du Sahara', 'Sur les rives du Nil'], answer: 0 },
    { id: 'surnom', carte: 'marrakech', type: 'mcq', prompt: 'Quel surnom Marrakech, capitale des deux empires, doit-elle à ses remparts ?', options: ['La ville rouge', 'La ville bleue', 'La ville d’or', 'La ville blanche'], answer: 0 },
    { id: 'youssef', carte: 'youssef', type: 'mcq', prompt: 'Selon la tradition, quel émir fonde Marrakech ?', options: ['Youssef ibn Tachfine', 'Tariq ibn Ziyad', 'Idris ibn Abdallah', 'Abd al-Mumin ibn Ali'], answer: 0 },
    { id: 'pourquoi-espagne', carte: 'youssef', type: 'mcq', prompt: 'Pourquoi les Almoravides passent-ils en Espagne en 1086 ?', options: ['Des rois musulmans les appellent', 'Ils fuient une épidémie de peste', 'Ils poursuivent les Almohades', 'Le calife de Bagdad le leur ordonne'], answer: 0, explanation: 'Ces rois se sentent menacés par l’avancée des chrétiens.' },
    { id: 'zallaqa', carte: 'youssef', type: 'mcq', prompt: 'Quel souverain les Almoravides battent-ils à Zallaqa en 1086 ?', options: ['Le roi de Castille', 'Le roi de France', 'Le roi du Ghana', 'Le comte de Barcelone'], answer: 0 },
    { id: 'voile', carte: 'almoravides', type: 'tf', prompt: 'Les guerriers almoravides portent un voile sur le visage.', answer: true },
    { id: 'ibn-tumart', carte: 'almohades', type: 'mcq', prompt: 'Quel prédicateur est à l’origine du mouvement almohade ?', options: ['Ibn Tumart', 'Ibn Sina', 'Ibn Yasin', 'Ibn Hazm'], answer: 0 },
    { id: 'koutoubia', carte: 'arts', type: 'mcq', prompt: 'Quelle grande mosquée les Almohades bâtissent-ils à Marrakech ?', options: ['La Koutoubia', 'Al-Azhar', 'La Zitouna', 'La Qarawiyyine'], answer: 0 },
    { id: 'giralda', carte: 'arts', type: 'mcq', prompt: 'Dans quelle ville se trouve la Giralda, ancien minaret almohade ?', options: ['Séville', 'Cordoue', 'Grenade', 'Marrakech'], answer: 0 },
    { id: 'averroes', carte: 'averroes', type: 'mcq', prompt: 'Quel philosophe est le médecin des califes almohades ?', options: ['Averroès', 'Avicenne', 'Al-Farabi', 'Al-Ghazali'], answer: 0 },
    { id: 'maimonide', carte: 'intolerance', type: 'tf', prompt: 'Les Almohades laissent juifs et chrétiens pratiquer librement leur religion.', answer: false, explanation: 'Ils les forcent à se convertir ou à partir. La famille du philosophe juif Maïmonide s’exile.' },
    { id: 'navas', carte: 'navas', type: 'mcq', prompt: 'Qui bat les Almohades à Las Navas de Tolosa en 1212 ?', options: ['Une coalition de rois chrétiens', 'Une révolte de tribus du Sahara', 'Une armée venue du Caire', 'Une flotte de Venise et de Gênes'], answer: 0 },
    { id: 'fin', carte: 'navas', type: 'mcq', prompt: 'Quelle dynastie prend Marrakech aux Almohades en 1269 ?', options: ['Les Mérinides', 'Les Nasrides', 'Les Fatimides', 'Les Idrissides'], answer: 0 },
    { id: 'marabout', carte: 'mots', type: 'mcq', prompt: 'Quel mot français vient du même mot arabe qu’« almoravide » ?', options: ['Marabout', 'Vizir', 'Minaret', 'Caravane'], answer: 0 },
    { id: 'or', carte: 'marabotin', type: 'mcq', prompt: 'Quelle monnaie des Almoravides les chrétiens d’Espagne imitent-ils ?', options: ['Le dinar d’or', 'Le ducat d’or', 'Le florin d’or', 'Le denier d’argent'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'zallaqa', 'navas'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire des deux empires.', items: ['Fondation de Marrakech', 'Bataille de Zallaqa', 'Prise de Marrakech par les Almohades', 'Bataille de Las Navas de Tolosa'] },
  ],

  recap: [
    'Almoravides : mouvement religieux berbère du Sahara ; Marrakech vers 1070',
    'Youssef ibn Tachfine bat la Castille (1086) et annexe al-Andalus',
    'Almohades : du Portugal à la Libye ; Koutoubia, Giralda, Averroès',
    'Doctrine imposée aux juifs et chrétiens ; défaite de Las Navas de Tolosa (1212)',
  ],
}
