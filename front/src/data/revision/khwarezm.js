/** Chapitre rédigé : Empire du Khwarezm (1077 – 1231). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'origines',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des gouverneurs devenus empereurs',
      body:
        "Le Khwarezm est une région d'oasis autour du delta de l'Amou-Daria, au sud de la mer d'Aral. En 1077, les Seldjoukides y nomment un gouverneur turc. Ses descendants, les Khwarezm-chahs, deviennent peu à peu indépendants.",
      highlight: { value: '1077', label: 'début de la dynastie' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'De la mer d’Aral au golfe Persique',
      years: [1200],
      caption: 'Étendu dans les années 1210 à l’Iran et à la Transoxiane, l’empire domine l’Asie centrale à la veille de l’invasion mongole (carte de l’an 1200).',
    },
    {
      id: 'expansion',
      tier: 1,
      type: 'text',
      kicker: 'Conquêtes',
      title: 'Un empire géant',
      body:
        "En 1194, le chah Tekish bat le dernier sultan seldjoukide. Son fils Muhammad II conquiert l'Iran et la Transoxiane, avec Boukhara et Samarcande. En quelques années, le Khwarezm devient la première puissance du monde musulman oriental.",
    },
    {
      id: 'otrar',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'L’incident d’Otrar',
      body:
        "En 1218, Gengis Khan envoie une caravane de marchands pour commercer avec le Khwarezm. Le gouverneur de la ville d'Otrar les fait tuer, les accusant d'espionnage, et le chah fait exécuter un ambassadeur mongol. Gengis Khan décide de se venger.",
      highlight: { value: '1218', label: 'massacre de la caravane' },
    },
    {
      id: 'invasion',
      tier: 1,
      type: 'war',
      nom: 'Invasion mongole du Khwarezm',
      annee: 1219,
      adversaires: ['Empire mongol (Gengis Khan)'],
      allies: ['Empire du Khwarezm'],
      vainqueur: 'Empire mongol',
      consequences:
        "En trois ans, les Mongols prennent Otrar, Boukhara, Samarcande, Gurganj, Merv et Nichapour. Les villes qui résistent sont détruites et leurs habitants massacrés : les destructions sont immenses.",
    },
    {
      id: 'jalal',
      tier: 1,
      type: 'person',
      nom: 'Jalal ad-Din',
      role: 'Dernier Khwarezm-chah',
      dates: 'mort en 1231',
      description:
        "Fils de Muhammad II, il combat les Mongols pendant dix ans. Battu par Gengis Khan sur l'Indus en 1221, il échappe à la capture en sautant avec son cheval dans le fleuve. Il meurt en fuite en 1231.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'L’empire du Khwarezm en dates',
      items: [
        { year: 1077, label: 'Un gouverneur turc au Khwarezm' },
        { year: 1194, label: 'Victoire sur les Seldjoukides' },
        { year: 1218, label: 'Incident d’Otrar' },
        { year: 1220, label: 'Chute de Boukhara et Samarcande' },
        { year: 1231, label: 'Mort de Jalal ad-Din' },
      ],
    },
    {
      id: 'savants',
      tier: 1,
      type: 'text',
      kicker: 'Savoirs',
      title: 'Une terre de savants',
      body:
        "Le Khwarezm a donné naissance à de grands savants, comme le mathématicien al-Khwarizmi au IXe siècle, dont le nom a donné le mot « algorithme », et le savant al-Biruni. Ses villes sont des centres de commerce et de culture.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'L’Asie centrale sous le choc mongol',
      body:
        "L'invasion du Khwarezm est l'une des premières grandes campagnes de Gengis Khan hors de l'Asie de l'Est, après la conquête des Qara Khitai (1218). L'Asie centrale passe sous domination mongole ; la région mettra des siècles à se relever.",
    },

    // ── Niveau 2 ──
    {
      id: 'muhammad',
      tier: 2,
      type: 'person',
      nom: 'Muhammad II',
      role: 'Khwarezm-chah',
      dates: 'règne 1200 – 1220',
      description:
        "Il bâtit un immense empire, mais entre en conflit avec le calife de Bagdad et provoque Gengis Khan. Fuyant devant les Mongols, il meurt en 1220 sur une île de la mer Caspienne.",
    },
    {
      id: 'parwan',
      tier: 2,
      type: 'text',
      kicker: 'Armée',
      title: 'Une rare victoire sur les Mongols',
      body:
        "En 1221, à Parwan, en Afghanistan, Jalal ad-Din bat une armée mongole : c'est l'une des rares défaites des Mongols à cette époque. Mais ses alliés se disputent le butin et l'abandonnent.",
    },
    {
      id: 'indus',
      tier: 2,
      type: 'war',
      nom: 'Bataille de l’Indus',
      annee: 1221,
      adversaires: ['Empire mongol (Gengis Khan)'],
      allies: ['Jalal ad-Din'],
      vainqueur: 'Empire mongol',
      consequences: "Jalal ad-Din s'échappe en sautant avec son cheval dans le fleuve et se réfugie en Inde.",
    },
    {
      id: 'kubra',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le maître soufi de Gurganj',
      body:
        "Najm al-Din Kubra, fondateur d'un ordre mystique soufi, refuse de quitter Gurganj quand les Mongols l'assiègent. Il meurt en défendant la ville en 1221.",
    },
    {
      id: 'ruines',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Kounia-Ourguentch',
      body:
        "Les ruines de Gurganj, l'ancienne capitale, se trouvent aujourd'hui au Turkménistan, sous le nom de Kounia-Ourguentch. Ses mausolées et son grand minaret sont inscrits au patrimoine mondial.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'origines', type: 'mcq', prompt: 'Près de quelle mer se trouve le Khwarezm ?', options: ['La mer d’Aral', 'La mer Noire', 'La mer Rouge', 'La mer Morte'], answer: 0 },
    { id: 'titre', carte: 'origines', type: 'mcq', prompt: 'Quel titre portent les souverains du Khwarezm ?', options: ['Chah', 'Tsar', 'Calife', 'Négus'], answer: 0 },
    { id: 'avant', carte: 'origines', type: 'mcq', prompt: 'Quelle dynastie nomme un gouverneur turc au Khwarezm en 1077 ?', options: ['Les Seldjoukides', 'Les Karakhanides', 'Les Abbassides', 'Les Fatimides'], answer: 0 },
    { id: 'seldjoukides', carte: 'expansion', type: 'mcq', prompt: 'Quel souverain du Khwarezm remporte la grande victoire de 1194 ?', options: ['Tekish', 'Atsiz', 'Muhammad II', 'Jalal ad-Din'], answer: 0 },
    { id: 'villes', carte: 'expansion', type: 'mcq', prompt: 'Quelles grandes villes Muhammad II ajoute-t-il à son empire ?', options: ['Boukhara et Samarcande', 'Constantinople et Nicée', 'Antioche et Trébizonde', 'Alexandrie et Le Caire'], answer: 0 },
    { id: 'otrar', carte: 'otrar', type: 'mcq', prompt: 'Pourquoi les Mongols envahissent-ils le Khwarezm en 1219 ?', options: ['Leurs marchands y ont été massacrés', 'Un prince a enlevé une de leurs reines', 'Une armée a brûlé leur capitale', 'Ils veulent convertir le pays'], answer: 0, explanation: 'Leur caravane avait été arrêtée à Otrar, l’année précédente.' },
    { id: 'gengis', carte: 'invasion', type: 'mcq', prompt: 'Quel souverain mongol envahit le Khwarezm en 1219 ?', options: ['Gengis Khan', 'Kubilaï Khan', 'Batu', 'Hulagu'], answer: 0 },
    { id: 'destructions', carte: 'invasion', type: 'tf', prompt: 'Les Mongols épargnent les villes du Khwarezm qui leur résistent.', answer: false, explanation: 'Elles sont détruites et leurs habitants massacrés.' },
    { id: 'jalal', carte: 'jalal', type: 'mcq', prompt: 'Quel prince du Khwarezm combat les Mongols pendant dix ans ?', options: ['Jalal ad-Din', 'Muhammad II', 'Tekish', 'Najm al-Din Kubra'], answer: 0 },
    { id: 'indus', carte: 'jalal', type: 'mcq', prompt: 'Comment le dernier souverain du Khwarezm échappe-t-il aux Mongols en 1221 ?', options: ['En sautant à cheval dans un fleuve', 'En se déguisant en moine soufi', 'En traversant un désert de nuit', 'En payant une énorme rançon'], answer: 0 },
    { id: 'parwan', carte: 'parwan', type: 'tf', prompt: 'En 1221, une armée mongole est battue à Parwan, en Afghanistan.', answer: true },
    { id: 'muhammad', carte: 'muhammad', type: 'mcq', prompt: 'Où meurt Muhammad II en 1220 ?', options: ['Sur une île de la Caspienne', 'Sur un navire de la mer Rouge', 'Dans une prison de l’Inde du Nord', 'Dans un monastère du Caucase'], answer: 0, explanation: 'Il fuyait devant les Mongols.' },
    { id: 'algorithme', carte: 'savants', type: 'mcq', prompt: 'Quel mot vient du nom du savant al-Khwarizmi ?', options: ['Algorithme', 'Arithmétique', 'Almanach', 'Alchimie'], answer: 0 },
    { id: 'capitale', carte: 'ruines', type: 'mcq', prompt: 'Quelle ville, aujourd’hui en ruines, est l’ancienne capitale du Khwarezm ?', options: ['Gurganj', 'Nichapour', 'Persépolis', 'Pétra'], answer: 0 },
    { id: 'premiere', carte: 'fin', type: 'tf', prompt: 'Avant d’attaquer le Khwarezm, les Mongols ont déjà conquis l’Europe de l’Est.', answer: false, explanation: 'L’invasion du Khwarezm est l’une de leurs premières grandes campagnes hors de l’Asie de l’Est.' },
    { id: 'ordre', carte: ['chronologie', 'expansion'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire du Khwarezm.', items: ['Nomination d’un gouverneur turc', 'Victoire sur un sultan rival', 'Incident d’Otrar', 'Mort du dernier souverain'] },
  ],

  recap: [
    'Des gouverneurs des Seldjoukides deviennent maîtres d’un immense empire',
    'Muhammad II domine l’Asie centrale et l’Iran dans les années 1210',
    '1218 : l’incident d’Otrar provoque la vengeance de Gengis Khan',
    '1219-1221 : invasion mongole ; Jalal ad-Din résiste jusqu’en 1231',
  ],
}
