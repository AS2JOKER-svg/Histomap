/** Chapitre rédigé : Royaume de Bohême (vers 870 – 1526). Pas de carte : la Bohême n’a pas de territoire propre sur les cartes (elle y est comprise dans le Saint-Empire). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'premyslides',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Les Přemyslides',
      body:
        "Vers 870, le duc Bořivoj Ier, de la dynastie des Přemyslides, unit les tribus tchèques autour de Prague et se convertit au christianisme. La Bohême devient un duché, puis un royaume.",
      highlight: { value: 'vers 870', label: 'premier duc historique' },
    },
    {
      id: 'venceslas',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Saint Venceslas',
      body:
        "Le duc Venceslas, assassiné par son frère en 935, devient le saint patron des Tchèques. Sa statue domine aujourd'hui la grande place de Prague qui porte son nom.",
    },
    {
      id: 'empire',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un royaume du Saint-Empire',
      body:
        "La Bohême fait partie du Saint-Empire. Elle devient un royaume héréditaire en 1198, et son roi est l'un des sept princes qui élisent l'empereur.",
    },
    {
      id: 'argent',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'L’argent de Kutná Hora',
      body:
        "Les mines d'argent de Kutná Hora font de la Bohême l'une des régions les plus riches d'Europe. À partir de 1300, on y frappe une pièce célèbre, le gros de Prague.",
    },
    {
      id: 'charles',
      tier: 1,
      type: 'person',
      nom: 'Charles IV',
      role: 'Roi de Bohême et empereur',
      dates: '1316 – 1378',
      description:
        "Roi de Bohême et empereur, il fait de Prague sa capitale et le cœur du Saint-Empire. Il y fonde en 1348 la première université d'Europe centrale et fait construire le célèbre pont Charles.",
    },
    {
      id: 'hus',
      tier: 1,
      type: 'person',
      nom: 'Jan Hus',
      role: 'Réformateur religieux',
      dates: 'vers 1370 – 1415',
      description:
        "Ce prêtre prêche en tchèque et critique la richesse de l'Église. Convoqué au concile de Constance, il est condamné et brûlé en 1415, un siècle avant la Réforme de Luther.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'La Bohême en dates',
      items: [
        { year: 935, label: 'Mort de saint Venceslas' },
        { year: 1198, label: 'Royaume héréditaire' },
        { year: 1348, label: 'Université de Prague' },
        { year: 1415, label: 'Mort de Jan Hus' },
        { year: 1526, label: 'La couronne passe aux Habsbourg' },
      ],
    },
    {
      id: 'hussites',
      tier: 1,
      type: 'war',
      nom: 'Croisades hussites',
      annee: 1420,
      adversaires: ['Croisés du Saint-Empire (roi Sigismond)'],
      allies: ['Hussites de Bohême (Jan Žižka)'],
      vainqueur: 'Les hussites repoussent cinq croisades',
      consequences:
        "Les partisans de Jan Hus battent cinq croisades lancées contre eux. En 1436, ils obtiennent le droit de communier avec le pain et le vin : une première brèche dans l'unité de l'Église.",
    },
    {
      id: 'habsbourg',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Les Habsbourg',
      body:
        "En 1526, le roi Louis II meurt à la bataille de Mohács. La couronne de Bohême passe à Ferdinand de Habsbourg ; la Bohême restera aux Habsbourg jusqu'en 1918.",
    },

    // ── Niveau 2 ──
    {
      id: 'zizka',
      tier: 2,
      type: 'text',
      kicker: 'Armée',
      title: 'Les chariots de Žižka',
      body:
        "Le chef hussite Jan Žižka, borgne puis aveugle, invente une tactique : des chariots de guerre reliés entre eux et armés de canons forment une forteresse mobile.",
    },
    {
      id: 'horloge',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'L’horloge astronomique',
      body:
        "Installée en 1410, l'horloge astronomique de Prague fonctionne toujours : chaque heure, des figurines d'apôtres défilent devant les passants.",
    },
    {
      id: 'ottokar',
      tier: 2,
      type: 'war',
      nom: 'Bataille de Marchfeld',
      annee: 1278,
      adversaires: ['Rodolphe de Habsbourg et la Hongrie'],
      allies: ['Bohême (Ottokar II)'],
      vainqueur: 'Rodolphe de Habsbourg',
      consequences: "Le roi Ottokar II, le « roi de fer et d'or », est tué. Les Habsbourg s'emparent de l'Autriche, qui devient le cœur de leur puissance.",
    },
    {
      id: 'podebrady',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Un projet de paix européenne',
      body:
        "En 1464, le roi hussite Georges de Poděbrady propose une alliance pacifique des princes chrétiens, parfois vue comme une lointaine idée d'Europe unie.",
    },
    {
      id: 'pont',
      tier: 2,
      type: 'text',
      kicker: 'Légende',
      title: 'Le pont Charles',
      body:
        "Selon une tradition, la première pierre du pont Charles aurait été posée le 9 juillet 1357 à 5 h 31, pour former la suite de chiffres 1-3-5-7-9-7-5-3-1.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'premyslides', type: 'mcq', prompt: 'Dans quel pays actuel se trouve la Bohême ?', options: ['La Tchéquie', 'La Pologne', 'La Hongrie', 'L’Autriche'], answer: 0 },
    { id: 'capitale', carte: 'charles', type: 'mcq', prompt: 'Quelle est la capitale de la Bohême ?', options: ['Prague', 'Vienne', 'Buda', 'Cracovie'], answer: 0 },
    { id: 'dynastie', carte: 'premyslides', type: 'mcq', prompt: 'Quelle dynastie gouverne la Bohême à ses débuts, vers 870 ?', options: ['Les Přemyslides', 'Les Hohenstaufen', 'Les Luxembourg', 'Les Piast'], answer: 0 },
    { id: 'venceslas', carte: 'venceslas', type: 'mcq', prompt: 'Quel saint est le patron de la Bohême ?', options: ['Saint Venceslas', 'Saint Stanislas', 'Saint Étienne', 'Saint Alexandre Nevski'], answer: 0 },
    { id: 'empire', carte: 'empire', type: 'mcq', prompt: 'De quel ensemble la Bohême fait-elle partie ?', options: ['Le Saint-Empire', 'L’Empire byzantin', 'L’Empire ottoman', 'L’Empire mongol'], answer: 0 },
    { id: 'electeur', carte: 'empire', type: 'tf', prompt: 'Le roi de Bohême est l’un des sept princes-électeurs.', answer: true },
    { id: 'argent', carte: 'argent', type: 'mcq', prompt: 'Quel métal des mines de Kutná Hora enrichit la Bohême ?', options: ['L’argent', 'L’étain', 'Le mercure', 'Le fer'], answer: 0 },
    { id: 'charles', carte: 'charles', type: 'mcq', prompt: 'Quel roi de Bohême, aussi empereur, fonde une université dans sa capitale ?', options: ['Charles IV', 'Otton Ier', 'Ottokar II', 'Frédéric Barberousse'], answer: 0 },
    { id: 'universite', carte: 'charles', type: 'mcq', prompt: 'En quelle année est fondée la première université d’Europe centrale ?', options: ['1348', '1248', '1298', '1448'], answer: 0 },
    { id: 'hus', carte: 'hus', type: 'mcq', prompt: 'Quel prêtre critique l’Église et meurt brûlé en 1415 ?', options: ['Jan Hus', 'Érasme', 'John Wyclif', 'Martin Luther'], answer: 0 },
    { id: 'pourquoi-critique-eglise', carte: 'hus', type: 'mcq', prompt: 'Pourquoi le réformateur brûlé en 1415 s’en prend-il à l’Église ?', options: ['Il la trouve trop riche', 'Il veut devenir lui-même pape', 'Il veut la rattacher à Byzance', 'Il veut partir en croisade'], answer: 0, explanation: 'Ce prêtre critique la richesse de l’Église.' },
    { id: 'langue', carte: 'hus', type: 'mcq', prompt: 'En quelle langue prêche le réformateur condamné à Constance ?', options: ['En tchèque', 'En allemand', 'En polonais', 'En grec'], answer: 0 },
    { id: 'croisades', carte: 'hussites', type: 'mcq', prompt: 'Combien de croisades la Bohême repousse-t-elle à partir de 1420 ?', options: ['Cinq', 'Deux', 'Huit', 'Douze'], answer: 0 },
    { id: 'zizka', carte: 'zizka', type: 'mcq', prompt: 'Sur quoi repose la tactique du chef de guerre Jan Žižka ?', options: ['Des chariots reliés entre eux', 'Des archers montés à cheval', 'Des tranchées profondes', 'Des tours roulantes en bois'], answer: 0, explanation: 'Armés de canons, ces chariots forment une forteresse mobile.' },
    { id: 'horloge', carte: 'horloge', type: 'tf', prompt: 'L’horloge astronomique installée en 1410 dans la capitale de la Bohême fonctionne toujours.', answer: true },
    { id: 'habsbourg', carte: 'chronologie', type: 'mcq', prompt: 'À quelle dynastie passe la couronne de Bohême en 1526 ?', options: ['Les Habsbourg', 'Les Jagellon', 'Les Luxembourg', 'Les Valois'], answer: 0 },
    { id: 'ordre', carte: ['venceslas', 'empire', 'charles', 'hus'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire de la Bohême.', items: ['Un duc est assassiné par son frère', 'Le duché devient un royaume héréditaire', 'Première université d’Europe centrale', 'Un réformateur est brûlé à Constance'] },
    { id: 'louis-ii', carte: 'habsbourg', type: 'mcq', prompt: 'Quel roi de Bohême meurt à la bataille de Mohács en 1526 ?', options: ['Louis II', 'Charles IV', 'Ottokar II', 'Jean l’Aveugle'], answer: 0 },
  ],

  recap: [
    'Vers 870, les Přemyslides fondent l’État tchèque autour de Prague',
    'Un royaume riche de son argent, au sein du Saint-Empire',
    'Charles IV fait de Prague sa résidence et le cœur de l’Empire ; université (1348)',
    'Jan Hus et les guerres hussites ; en 1526, la couronne passe aux Habsbourg',
  ],
}
