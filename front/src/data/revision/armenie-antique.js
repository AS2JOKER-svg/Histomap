/** Chapitre rédigé : Royaume d'Arménie (331 av. J.-C. – 428). */
export default {
  readingTime: 5,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'origines',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Un royaume des hauts plateaux',
      body:
        "Après la chute de l'Empire perse face à Alexandre le Grand, des gouverneurs de la famille des Orontides règnent sur l'Arménie, un pays de hauts plateaux entre la mer Noire et la Caspienne. En 189 av. J.-C., Artaxias Ier fonde un royaume indépendant.",
      highlight: { value: '189 av. J.-C.', label: 'royaume indépendant' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’Arménie dans le temps',
      years: [-300, -1, 300],
      caption: 'Compare : coincée entre de grands empires, l’Arménie garde son cœur autour du mont Ararat.',
    },
    {
      id: 'tigrane',
      tier: 1,
      type: 'person',
      nom: 'Tigrane le Grand',
      role: 'Roi d’Arménie, « roi des rois »',
      dates: 'règne 95 – 55 av. J.-C.',
      description:
        "Il conquiert la Syrie, la Phénicie et une partie de la Mésopotamie et fonde une nouvelle capitale, Tigranocerte. Pendant quelques années, l'Arménie est la première puissance d'Orient.",
    },
    {
      id: 'lucullus',
      tier: 1,
      type: 'war',
      nom: 'Bataille de Tigranocerte',
      annee: -69,
      adversaires: ['République romaine (Lucullus)'],
      allies: ['Arménie (Tigrane)'],
      vainqueur: 'République romaine',
      consequences:
        "Avec une armée bien plus petite, le général romain Lucullus bat Tigrane et prend sa capitale. En 66 av. J.-C., Tigrane se soumet à Pompée et devient l'allié de Rome.",
    },
    {
      id: 'entre-deux',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Entre Rome et la Perse',
      body:
        "Pendant des siècles, Rome et les Parthes, puis les Perses sassanides, se disputent l'Arménie. En 66, un compromis est trouvé : un prince parthe, Tiridate Ier, règne sur l'Arménie, mais reçoit sa couronne des mains de l'empereur Néron, à Rome.",
    },
    {
      id: 'conversion',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le premier État chrétien',
      body:
        "Selon la tradition, vers 301, le roi Tiridate III est converti par Grégoire l'Illuminateur et fait du christianisme la religion officielle de son royaume. L'Arménie devient ainsi le premier État chrétien, avant même l'Empire romain.",
      highlight: { value: '≈ 301', label: 'date traditionnelle de la conversion' },
    },
    {
      id: 'alphabet',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Un alphabet pour une langue',
      body:
        "En 405, le moine Mesrop Machtots crée un alphabet de 36 lettres qui note précisément les sons de l'arménien. On traduit aussitôt la Bible. Cet alphabet est toujours celui de l'Arménie aujourd'hui.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Sept siècles de royaume',
      items: [
        { year: -189, label: 'Artaxias Ier fonde le royaume' },
        { year: -95, label: 'Avènement de Tigrane le Grand' },
        { year: -66, label: 'Soumission à Pompée' },
        { year: 66, label: 'Tiridate Ier couronné à Rome' },
        { year: 301, label: 'Conversion au christianisme' },
        { year: 405, label: 'Création de l’alphabet' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Partage et fin de la royauté',
      body:
        "En 387, Rome et la Perse se partagent l'Arménie. En 428, les Perses sassanides déposent le dernier roi et nomment un gouverneur. Mais la langue, l'alphabet et l'Église arménienne permettent au peuple de garder son identité.",
    },

    // ── Niveau 2 ──
    {
      id: 'gregoire',
      tier: 2,
      type: 'person',
      nom: 'Grégoire l’Illuminateur',
      role: 'Évangélisateur de l’Arménie',
      dates: 'vers 257 – vers 331',
      description:
        "Selon la tradition, il est jeté dans une fosse pendant treize ans pour sa foi, puis guérit le roi Tiridate, qui se convertit. Le monastère de Khor Virap, au pied du mont Ararat, s'élève sur le lieu de sa prison.",
    },
    {
      id: 'artavazde',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Un roi qui écrit des tragédies',
      body:
        "Fils de Tigrane, le roi Artavazde II écrit des tragédies en grec, selon l'historien Plutarque. Capturé par le Romain Marc Antoine, il est exécuté en Égypte en 31 av. J.-C.",
    },
    {
      id: 'garni',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Le temple de Garni',
      body:
        "Au Ier siècle, un temple de style gréco-romain est construit à Garni, près d'Erevan. C'est l'un des rares temples païens conservés en Arménie : il a été restauré au XXe siècle.",
    },
    {
      id: 'nakharars',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Les grandes familles nobles',
      body:
        "La société arménienne est dominée par de grandes familles, les nakharars, qui possèdent les terres et commandent leurs propres troupes. Le roi doit compter avec elles.",
    },
    {
      id: 'rhandeia',
      tier: 2,
      type: 'war',
      nom: 'Guerre romano-parthe pour l’Arménie',
      annee: 58,
      adversaires: ['Empire romain (Corbulon)'],
      allies: ['Arménie', 'Empire parthe'],
      vainqueur: 'Compromis',
      consequences: "Après la reddition d'une armée romaine à Rhandeia (62), Rome accepte que le prince parthe Tiridate règne sur l'Arménie, à condition d'être couronné par Néron.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'origines', type: 'mcq', prompt: 'Entre quelles mers se trouve l’Arménie ?', options: ['La mer Noire et la Caspienne', 'La Baltique et la mer du Nord', 'La mer Rouge et le golfe Persique', 'L’Adriatique et la mer Égée'], answer: 0 },
    { id: 'independance', carte: 'origines', type: 'mcq', prompt: 'Qui fonde le royaume indépendant d’Arménie en 189 av. J.-C. ?', options: ['Artaxias Ier', 'Tiridate III', 'Artavazde II', 'Alexandre le Grand'], answer: 0 },
    { id: 'tigrane', carte: 'tigrane', type: 'mcq', prompt: 'Quel roi fait de l’Arménie la première puissance d’Orient ?', options: ['Tigrane', 'Artavazde', 'Tiridate', 'Artaxias'], answer: 0 },
    { id: 'titre', carte: 'tigrane', type: 'mcq', prompt: 'Quel titre porte le plus puissant des rois d’Arménie ?', options: ['Roi des rois', 'Pharaon', 'Consul', 'Empereur des Romains'], answer: 0 },
    { id: 'lucullus', carte: 'lucullus', type: 'mcq', prompt: 'Quel général romain prend la capitale de l’Arménie en 69 av. J.-C. ?', options: ['Lucullus', 'Sylla', 'Scipion', 'Crassus'], answer: 0 },
    { id: 'pompee', carte: 'lucullus', type: 'tf', prompt: 'En 66 av. J.-C., le roi d’Arménie se soumet à Pompée et devient l’allié de Rome.', answer: true },
    { id: 'neron', carte: 'entre-deux', type: 'mcq', prompt: 'Quel empereur romain couronne Tiridate Ier en 66 ?', options: ['Néron', 'Auguste', 'Constantin', 'Hadrien'], answer: 0 },
    { id: 'rivaux', carte: 'entre-deux', type: 'mcq', prompt: 'Quelles puissances se disputent l’Arménie pendant des siècles ?', options: ['Rome et la Perse', 'Athènes et Sparte', 'L’Égypte et Carthage', 'La Chine et l’Inde'], answer: 0 },
    { id: 'chretien', carte: 'conversion', type: 'mcq', prompt: 'Selon la tradition, quel est le premier État officiellement chrétien ?', options: ['L’Arménie', 'L’Empire romain', 'L’Éthiopie', 'La Géorgie'], answer: 0 },
    { id: 'gregoire', carte: 'conversion', type: 'mcq', prompt: 'Qui convertit le roi Tiridate III, selon la tradition ?', options: ['Grégoire l’Illuminateur', 'Le moine Mesrop Machtots', 'L’empereur Constantin', 'L’apôtre Paul'], answer: 0 },
    { id: 'alphabet', carte: 'alphabet', type: 'mcq', prompt: 'Qui crée l’alphabet arménien en 405 ?', options: ['Mesrop Machtots', 'Grégoire l’Illuminateur', 'Saint Jérôme', 'Jean Chrysostome'], answer: 0 },
    { id: 'lettres', carte: 'alphabet', type: 'mcq', prompt: 'Combien de lettres compte l’alphabet arménien à l’origine ?', options: ['36', '26', '12', '100'], answer: 0 },
    { id: 'toujours', carte: 'alphabet', type: 'tf', prompt: 'L’Arménie a depuis longtemps remplacé son alphabet antique par l’alphabet latin.', answer: false, explanation: 'L’alphabet créé en 405 est toujours celui de l’Arménie aujourd’hui.' },
    { id: 'partage', carte: 'fin', type: 'mcq', prompt: 'Que devient l’Arménie en 387 ?', options: ['Elle est partagée en deux', 'Elle conquiert la Syrie', 'Elle s’allie aux Huns', 'Elle adopte le latin'], answer: 0 },
    { id: 'fin', carte: 'fin', type: 'mcq', prompt: 'Qui supprime la royauté arménienne en 428 ?', options: ['Les Perses', 'Les Romains', 'Les Huns', 'Les Arabes'], answer: 0 },
    { id: 'pourquoi-identite', carte: 'fin', type: 'mcq', prompt: 'Après la fin du royaume, grâce à quoi le peuple arménien garde-t-il son identité ?', options: ['Sa langue et son Église', 'Son armée et ses forteresses', 'Ses ports et sa flotte', 'L’or de ses mines'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'fin'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation du royaume indépendant', 'Un roi d’Arménie couronné à Rome', 'Création de l’alphabet arménien', 'Fin de la royauté'] },
  ],

  recap: [
    '189 av. J.-C. : royaume indépendant ; Tigrane le Grand, « roi des rois »',
    'Disputée entre Rome et la Perse pendant des siècles',
    'Vers 301 : premier État chrétien selon la tradition',
    '405 : l’alphabet de Mesrop Machtots ; 428 : fin de la royauté',
  ],
}
