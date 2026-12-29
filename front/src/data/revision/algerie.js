/** Chapitre rédigé : Algérie (1830 – 2020). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'prise',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'La prise d’Alger',
      body:
        "En 1830, l'armée française débarque et prend Alger, l'actuelle capitale, alors sous la souveraineté de l'Empire ottoman. C'est le début d'une conquête longue et violente.",
      highlight: { value: '1830', label: 'prise d’Alger' },
    },
    {
      id: 'abd-el-kader',
      tier: 1,
      type: 'person',
      nom: 'Abd el-Kader',
      role: 'Émir',
      dates: '1808 – 1883',
      description:
        "Proclamé émir en 1832, il organise un État et mène pendant quinze ans la résistance à la conquête française. Il se rend en 1847.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’Algérie',
      years: [1880, 1960],
      caption: 'Compare : la colonisation s’étend vers le sud ; l’Algérie indépendante inclut une immense partie du Sahara : c’est aujourd’hui le plus grand pays d’Afrique.',
    },
    {
      id: 'colonie',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Une colonie de peuplement',
      body:
        "Des colons européens s'installent sur une grande partie des meilleures terres. Vers 1954, environ un million d'Européens vivent en Algérie, aux côtés d'environ 8,5 millions d'Algériens musulmans, qui n'ont pas les mêmes droits.",
    },
    {
      id: 'setif',
      tier: 1,
      type: 'text',
      kicker: 'Histoire',
      title: 'Sétif et Guelma',
      body:
        "Le 8 mai 1945, des manifestations nationalistes tournent à l'émeute et une centaine d'Européens sont tués. La répression fait plusieurs milliers de morts algériens, un nombre toujours débattu.",
    },
    {
      id: 'guerre',
      tier: 1,
      type: 'war',
      nom: 'Guerre d’Algérie',
      annee: 1954,
      adversaires: ['France'],
      allies: ['Front de libération nationale (FLN) et son armée, l’ALN'],
      vainqueur: 'Indépendance de l’Algérie',
      consequences:
        "Attentats, combats, torture pratiquée par l'armée française : la guerre est très violente. Après les accords d'Évian (mars 1962), l'Algérie devient indépendante le 5 juillet 1962.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'L’Algérie en dates',
      items: [
        { year: 1830, label: 'Prise d’Alger' },
        { year: 1847, label: 'Reddition d’Abd el-Kader' },
        { year: 1945, label: 'Sétif et Guelma' },
        { year: 1954, label: 'Début de la guerre d’Algérie' },
        { year: 1962, label: 'Indépendance' },
        { year: 2019, label: 'Hirak' },
      ],
    },
    {
      id: 'depart',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Pieds-noirs et harkis',
      body:
        "En 1962, près d'un million de pieds-noirs, les Européens d'Algérie, partent pour la France. Des milliers, voire des dizaines de milliers selon les estimations, de harkis, Algériens engagés comme auxiliaires de l'armée française, sont tués ; d'autres se réfugient en France.",
    },
    {
      id: 'independante',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'L’Algérie indépendante',
      body:
        "Le FLN gouverne en parti unique jusqu'en 1989. Dans les années 1990, une guerre civile entre l'armée et des groupes islamistes armés fait entre 100 000 et 200 000 morts selon les estimations.",
    },

    // ── Niveau 2 ──
    {
      id: 'morts',
      tier: 2,
      type: 'text',
      kicker: 'Mémoire',
      title: 'Combien de morts ?',
      body:
        "Les historiens estiment que la guerre a tué entre 250 000 et 400 000 Algériens ; l'Algérie retient officiellement le chiffre de 1,5 million. Environ 25 000 soldats français sont morts.",
    },
    {
      id: 'cremieux',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Citoyens et sujets',
      body:
        "En 1870, le décret Crémieux fait des Juifs d'Algérie des citoyens français. Les Algériens musulmans, eux, restent des « sujets » soumis au code de l'indigénat jusqu'aux années 1940.",
    },
    {
      id: 'nucleaire',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Pétrole et essais nucléaires',
      body:
        "En 1956, d'importants gisements de pétrole et de gaz sont découverts dans le Sahara. De 1960 à 1966, la France y réalise 17 essais nucléaires.",
    },
    {
      id: 'hirak',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le Hirak',
      body:
        "En 2019, chaque vendredi, des manifestations pacifiques rassemblent des foules immenses. Elles poussent le président Bouteflika, au pouvoir depuis 1999, à démissionner.",
    },
    {
      id: 'damas',
      tier: 2,
      type: 'text',
      kicker: 'Récit',
      title: 'Abd el-Kader à Damas',
      body:
        "Libéré en 1852, Abd el-Kader s'installe à Damas. En 1860, il y protège des milliers de chrétiens menacés par des massacres.",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'prise', type: 'mcq', prompt: 'Quelle est la capitale de l’Algérie ?', options: ['Alger', 'Oran', 'Constantine', 'Tunis'], answer: 0 },
    { id: 'conquete', carte: 'prise', type: 'mcq', prompt: 'En quelle année l’armée française prend-elle Alger ?', options: ['1830', '1798', '1815', '1848'], answer: 0 },
    { id: 'ottoman', carte: 'prise', type: 'tf', prompt: 'Quand l’armée française prend Alger, la ville est sous la souveraineté de l’Empire ottoman.', answer: true },
    { id: 'emir', carte: 'abd-el-kader', type: 'mcq', prompt: 'Quel chef, proclamé émir en 1832, mène la résistance à la conquête française ?', options: ['Abd el-Kader', 'Méhémet Ali', 'Imam Chamil', 'Hussein Dey'], answer: 0 },
    { id: 'reddition', carte: 'abd-el-kader', type: 'mcq', prompt: 'En quelle année l’émir qui résiste à la conquête française se rend-il ?', options: ['1847', '1837', '1857', '1871'], answer: 0 },
    { id: 'peuplement', carte: 'colonie', type: 'mcq', prompt: 'Combien d’Européens vivent en Algérie vers 1954 ?', options: ['Environ un million', 'Environ 3 millions', 'Environ 300 000', 'Environ 100 000'], answer: 0 },
    { id: 'setif', carte: 'setif', type: 'mcq', prompt: 'Dans quelles villes des émeutes et une répression sanglante ont-elles lieu en mai 1945 ?', options: ['Sétif et Guelma', 'Ouargla et Ghardaïa', 'Laghouat et Adrar', 'Mascara et Tiaret'], answer: 0 },
    { id: 'fln', carte: 'guerre', type: 'mcq', prompt: 'Quel mouvement combat la France en Algérie à partir de 1954 pour l’indépendance ?', options: ['Le FLN', 'L’UDMA', 'L’Istiqlal', 'Le Néo-Destour'], answer: 0 },
    { id: 'evian', carte: 'guerre', type: 'mcq', prompt: 'Quel texte met fin à la guerre d’Algérie en 1962 ?', options: ['Les accords d’Évian', 'Le pacte de Bagdad', 'Le traité de Paris', 'Le traité de Rome'], answer: 0 },
    { id: 'independance', carte: 'guerre', type: 'mcq', prompt: 'Quel jour l’Algérie devient-elle indépendante ?', options: ['Le 5 juillet 1962', 'Le 1er novembre 1954', 'Le 18 mars 1962', 'Le 8 mai 1945'], answer: 0 },
    { id: 'pieds-noirs', carte: 'depart', type: 'mcq', prompt: 'Comment appelle-t-on les Européens d’Algérie ?', options: ['Les pieds-noirs', 'Les métropolitains', 'Les Levantins', 'Les harkis'], answer: 0 },
    { id: 'effet-independance', carte: 'depart', type: 'mcq', prompt: 'Quelle conséquence l’indépendance a-t-elle pour les Européens d’Algérie ?', options: ['Un départ massif vers la France', 'Un regroupement à Alger et à Oran', 'Une installation en plein Sahara', 'Une attribution de nouvelles terres'], answer: 0 },
    { id: 'harkis', carte: 'depart', type: 'mcq', prompt: 'Qui sont les harkis ?', options: ['Des Algériens auxiliaires de l’armée française', 'Des Algériens ayant combattu pour l’indépendance', 'Des soldats français opposés à la guerre d’Algérie', 'Des Européens restés en Algérie après 1962'], answer: 0 },
    { id: 'parti', carte: 'independante', type: 'tf', prompt: 'De l’indépendance à 1989, plusieurs partis gouvernent l’Algérie tour à tour.', answer: false, explanation: 'Un parti unique gouverne : celui qui a mené la guerre d’indépendance.' },
    { id: 'annees90', carte: 'independante', type: 'mcq', prompt: 'Qui s’affronte dans la guerre civile des années 1990 ?', options: ['L’armée et des groupes islamistes armés', 'L’armée et des séparatistes du Sahara', 'Deux partis rivaux soutenus par l’étranger', 'Des royalistes et des républicains'], answer: 0 },
    { id: 'superficie', carte: 'carte', type: 'mcq', prompt: 'Quelle particularité a l’Algérie en Afrique ?', options: ['C’est le pays le plus étendu', 'C’est le pays le plus peuplé', 'C’est le pays le plus à l’ouest', 'C’est le pays le plus au sud'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'independante'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Prise d’Alger', 'Début de la guerre d’Algérie', 'Indépendance de l’Algérie', 'Décennie de guerre civile', 'Manifestations du Hirak'] },
  ],

  recap: [
    '1830 : prise d’Alger ; Abd el-Kader résiste jusqu’en 1847',
    'Une colonie de peuplement où Européens et Algériens musulmans n’ont pas les mêmes droits',
    'Guerre d’Algérie (1954-1962) ; indépendance le 5 juillet 1962',
    'Parti unique, guerre civile des années 1990, Hirak de 2019',
  ],
}
