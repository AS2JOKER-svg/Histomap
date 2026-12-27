/** Chapitre rédigé : Rapa Nui (vers 1200 – 1888). Pas de carte : l’île n’a pas de territoire propre sur les cartes avant 1900. */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'ile',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'L’île la plus isolée',
      body:
        "Entre 1150 et 1280 environ, des navigateurs polynésiens atteignent Rapa Nui, une petite île du Pacifique à plus de 2 000 km de toute autre terre habitée. Selon la tradition, ils sont menés par le chef Hotu Matuꞌa.",
      highlight: { value: '2 000 km', label: 'jusqu’à la terre habitée la plus proche' },
    },
    {
      id: 'moai',
      tier: 1,
      type: 'text',
      kicker: 'Art et religion',
      title: 'Les moaï',
      body:
        "Les clans sculptent près d'un millier de statues géantes, les moaï, qui représentent leurs ancêtres. Dressées sur des plateformes de pierre, la plupart regardent vers l'intérieur de l'île, vers les villages qu'elles protègent.",
      highlight: { value: '≈ 1 000', label: 'moaï sculptés' },
    },
    {
      id: 'carriere',
      tier: 1,
      type: 'text',
      kicker: 'Techniques',
      title: 'La carrière de Rano Raraku',
      body:
        "Les moaï sont taillés dans la roche volcanique du Rano Raraku avec des outils de basalte. Selon une hypothèse appuyée par des expériences, ils étaient déplacés debout, en les faisant basculer avec des cordes, comme s'ils « marchaient ».",
    },
    {
      id: 'forets',
      tier: 1,
      type: 'text',
      kicker: 'Environnement',
      title: 'Une île sans forêts',
      body:
        "L'île perd peu à peu ses grands palmiers, abattus par les humains et dont les graines sont mangées par les rats. Les chercheurs débattent encore de la gravité de la crise que cela a provoquée avant l'arrivée des Européens.",
    },
    {
      id: 'hommeoiseau',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le culte de l’homme-oiseau',
      body:
        "Chaque année, à Orongo, des concurrents nagent jusqu'à un îlot pour rapporter le premier œuf de sterne. Le chef du vainqueur devient l'homme-oiseau, sacré pendant un an.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Rapa Nui en dates',
      items: [
        { year: 1200, label: 'Arrivée des Polynésiens (vers)' },
        { year: 1722, label: 'Arrivée de Roggeveen' },
        { year: 1862, label: 'Raids esclavagistes' },
        { year: 1877, label: 'Il reste 111 habitants' },
        { year: 1888, label: 'Annexion par le Chili' },
      ],
    },
    {
      id: 'paques',
      tier: 1,
      type: 'text',
      kicker: 'Contacts',
      title: 'L’île de Pâques',
      body:
        "Le jour de Pâques 1722, le navigateur hollandais Jacob Roggeveen aborde l'île et lui donne ce nom. Dans les décennies suivantes, les visiteurs constatent que de nombreux moaï ont été renversés.",
    },
    {
      id: 'raids',
      tier: 1,
      type: 'text',
      kicker: 'Catastrophe',
      title: 'Les raids de 1862',
      body:
        "En 1862, des navires venus du Pérou enlèvent environ 1 500 habitants pour les faire travailler de force. Les survivants rapatriés rapportent la variole. En 1877, il ne reste que 111 Rapa Nui sur l'île.",
    },
    {
      id: 'aujourdhui',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Rapa Nui aujourd’hui',
      body:
        "Annexée par le Chili en 1888, l'île est aujourd'hui un parc national inscrit au patrimoine mondial de l'UNESCO. Les Rapa Nui parlent toujours leur langue et défendent leur culture.",
    },

    // ── Niveau 2 ──
    {
      id: 'rongorongo',
      tier: 2,
      type: 'text',
      kicker: 'Écriture',
      title: 'Le rongorongo',
      body:
        "Des signes gravés sur une vingtaine de tablettes de bois forment peut-être une écriture. Personne ne sait les lire : les derniers savants qui les comprenaient ont sans doute disparu lors des raids de 1862.",
    },
    {
      id: 'pukao',
      tier: 2,
      type: 'text',
      kicker: 'Art',
      title: 'Les chapeaux rouges',
      body:
        "Beaucoup de moaï portent sur la tête un cylindre de pierre rouge, le pukao, taillé dans une autre carrière. Le plus grand moaï dressé, Paro, mesurait environ 10 mètres.",
    },
    {
      id: 'jardins',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'Des jardins de pierres',
      body:
        "Pour protéger les patates douces du vent et de la sécheresse, les habitants entourent leurs cultures de murets et couvrent le sol de cailloux qui gardent l'humidité.",
    },
    {
      id: 'amerique',
      tier: 2,
      type: 'text',
      kicker: 'Voyages',
      title: 'Jusqu’à l’Amérique ?',
      body:
        "La patate douce, plante venue d'Amérique du Sud, était cultivée en Polynésie avant l'arrivée des Européens. C'est l'un des indices que des Polynésiens ont atteint l'Amérique.",
    },
    {
      id: 'tongariki',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Les moaï relevés',
      body:
        "Au XIXe siècle, tous les moaï dressés avaient été renversés. Au XXe siècle, plusieurs ont été relevés, comme les quinze statues d'Ahu Tongariki.",
    },
  ],

  quiz: [
    { id: 'nom', carte: 'paques', type: 'mcq', prompt: 'Quel est le nom européen de Rapa Nui ?', options: ['L’île de Pâques', 'L’île de l’Ascension', 'L’île de la Trinité', 'L’île de Noël'], answer: 0, explanation: 'Un navigateur l’aborde le jour de Pâques 1722.' },
    { id: 'ocean', carte: 'ile', type: 'mcq', prompt: 'Dans quel océan se trouve Rapa Nui ?', options: ['Le Pacifique', 'L’Atlantique', 'L’océan Indien', 'L’océan Arctique'], answer: 0 },
    { id: 'habitants', carte: 'chronologie', type: 'mcq', prompt: 'Qui sont les premiers habitants de Rapa Nui ?', options: ['Des Polynésiens', 'Des Micronésiens', 'Des Indonésiens', 'Des Japonais'], answer: 0 },
    { id: 'isolee', carte: 'ile', type: 'tf', prompt: 'La terre habitée la plus proche de Rapa Nui est à plus de 2 000 km.', answer: true },
    { id: 'moai', carte: 'moai', type: 'mcq', prompt: 'Que représentent les moaï de Rapa Nui ?', options: ['Des ancêtres', 'Des dieux marins', 'Des ennemis vaincus', 'Des animaux'], answer: 0 },
    { id: 'nombre', carte: 'moai', type: 'mcq', prompt: 'Combien de moaï environ ont été sculptés à Rapa Nui ?', options: ['Près de 1 000', 'Près de 100', 'Près de 10 000', 'Près de 20'], answer: 0 },
    { id: 'regard', carte: 'moai', type: 'mcq', prompt: 'Vers où la plupart des moaï regardent-ils ?', options: ['Vers les villages', 'Vers les îlots voisins', 'Vers le fond du cratère', 'Vers la mer'], answer: 0 },
    { id: 'carriere', carte: 'carriere', type: 'mcq', prompt: 'Dans la roche de quel volcan les moaï sont-ils taillés ?', options: ['Le Rano Raraku', 'Le Kilauea', 'Le Mauna Kea', 'Le Krakatoa'], answer: 0 },
    { id: 'oiseau', carte: 'hommeoiseau', type: 'mcq', prompt: 'Que doivent rapporter les concurrents du culte de l’homme-oiseau ?', options: ['Un œuf de sterne', 'Une plume de frégate', 'Un coquillage rouge', 'Une algue rare'], answer: 0 },
    { id: 'roggeveen', carte: 'paques', type: 'mcq', prompt: 'Quel navigateur donne à Rapa Nui son nom européen ?', options: ['Jacob Roggeveen', 'Samuel Wallis', 'Abel Tasman', 'James Cook'], answer: 0 },
    { id: 'rongorongo', carte: 'rongorongo', type: 'mcq', prompt: 'À Rapa Nui, qu’est-ce que le rongorongo ?', options: ['Des signes gravés sur bois', 'Un repas cuit sous la terre', 'Des danses de funérailles', 'Des jeux de ficelle'], answer: 0, explanation: 'On n’a jamais réussi à les lire.' },
    { id: 'raids', carte: 'raids', type: 'mcq', prompt: 'D’où viennent les navires qui enlèvent des habitants de Rapa Nui en 1862 ?', options: ['Du Pérou', 'Du Brésil', 'Du Mexique', 'D’Australie'], answer: 0 },
    { id: '111', carte: 'raids', type: 'mcq', prompt: 'Combien d’habitants rapanui reste-t-il sur l’île en 1877 ?', options: ['111', '240', '36', '1 500'], answer: 0 },
    { id: 'chili', carte: 'aujourdhui', type: 'mcq', prompt: 'Quel pays annexe Rapa Nui en 1888 ?', options: ['Le Chili', 'Le Pérou', 'La France', 'L’Argentine'], answer: 0 },
    { id: 'patate', carte: 'amerique', type: 'tf', prompt: 'En Polynésie, ce sont les Européens qui ont introduit la patate douce.', answer: false, explanation: 'Cette plante d’Amérique du Sud y était cultivée avant leur arrivée.' },
    { id: 'ordre', carte: ['chronologie', 'paques'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Arrivée des premiers habitants', 'Choix d’un nouveau nom par un navigateur', 'Raids esclavagistes', 'Annexion par un autre pays'] },
    { id: 'palmiers', carte: 'forets', type: 'mcq', prompt: 'Pourquoi Rapa Nui perd-elle peu à peu ses grands palmiers ?', options: ['À cause des humains et des rats', 'À cause d’une éruption volcanique', 'À cause d’un tremblement de terre', 'À cause d’un raz-de-marée'], answer: 0, explanation: 'Les humains les abattent et les rats mangent leurs graines. Les chercheurs débattent encore de la gravité de la crise qui a suivi.' },
  ],

  recap: [
    'Vers 1150-1280, des Polynésiens peuplent l’île la plus isolée du monde',
    'Près de mille moaï, statues des ancêtres, taillés au Rano Raraku',
    'Perte des forêts, culte de l’homme-oiseau, écriture rongorongo non déchiffrée',
    'Après 1722 : raids esclavagistes (1862), 111 habitants en 1877, annexion par le Chili (1888)',
  ],
}
