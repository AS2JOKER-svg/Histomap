/** Chapitre rédigé : Argentine (1816 – 2020). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'independance',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'L’indépendance',
      body:
        "En mai 1810, Buenos Aires renvoie le vice-roi espagnol. Le 9 juillet 1816, à Tucumán, les Provinces-Unies du Río de la Plata proclament leur indépendance.",
      highlight: { value: '1816', label: 'indépendance' },
    },
    {
      id: 'san-martin',
      tier: 1,
      type: 'person',
      nom: 'José de San Martín',
      role: 'Libérateur',
      dates: '1778 – 1850',
      description:
        "En 1817, il franchit les Andes avec son armée et libère le Chili, puis le Pérou. Il est le héros national de l'Argentine.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’Argentine',
      years: [1878, 1960],
      caption: 'Compare : par la « conquête du désert », l’Argentine prend le contrôle de la Pampa et de la Patagonie.',
    },
    {
      id: 'desert',
      tier: 1,
      type: 'war',
      nom: 'Conquête du désert',
      annee: 1878,
      adversaires: ['Peuples autochtones de la Pampa et de la Patagonie'],
      allies: ['Argentine'],
      vainqueur: 'Argentine',
      consequences:
        "L'armée du général Roca soumet le Sud. Des milliers d'autochtones sont tués ou capturés, et leurs terres sont distribuées à de grands propriétaires.",
    },
    {
      id: 'age-or',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'L’âge d’or',
      body:
        "De 1880 à 1930, la viande et les céréales de la Pampa, exportées vers l'Europe, font de l'Argentine l'un des pays les plus riches du monde. Des millions d'Italiens et d'Espagnols viennent s'y installer. En 1930, un premier coup d'État militaire ouvre une période d'instabilité : jusqu'en 1976, l'armée renverse à plusieurs reprises les gouvernements.",
    },
    {
      id: 'peron',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Perón et Evita',
      body:
        "Élu en 1946, Juan Perón mène avec sa femme Eva, « Evita », une politique sociale très populaire, mais autoritaire. Il est renversé par l'armée en 1955.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'L’Argentine en dates',
      items: [
        { year: 1816, label: 'Indépendance' },
        { year: 1853, label: 'Constitution' },
        { year: 1946, label: 'Perón président' },
        { year: 1976, label: 'Dictature militaire' },
        { year: 1982, label: 'Guerre des Malouines' },
        { year: 1983, label: 'Retour de la démocratie' },
      ],
    },
    {
      id: 'dictature',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'La dictature et les disparus',
      body:
        "De 1976 à 1983, une junte militaire fait disparaître des milliers d'opposants : près de 9 000 cas recensés par une commission officielle, environ 30 000 selon les associations de défense des droits humains.",
    },
    {
      id: 'malouines',
      tier: 1,
      type: 'war',
      nom: 'Guerre des Malouines',
      annee: 1982,
      adversaires: ['Royaume-Uni'],
      allies: ['Argentine'],
      vainqueur: 'Royaume-Uni',
      consequences:
        "La junte envahit les îles Malouines, britanniques depuis 1833 et revendiquées par l'Argentine. Les Britanniques les reprennent ; la défaite entraîne la chute de la dictature et le retour de la démocratie en 1983.",
    },

    // ── Niveau 2 ──
    {
      id: 'meres',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Les Mères de la place de Mai',
      body:
        "Pendant la dictature, des mères de disparus manifestent chaque jeudi devant le palais présidentiel, à Buenos Aires, pour réclamer des nouvelles de leurs enfants.",
    },
    {
      id: 'tango',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Le tango',
      body:
        "Né à la fin du XIXe siècle dans les quartiers populaires de Buenos Aires et de Montevideo, le tango est dansé dans le monde entier.",
    },
    {
      id: 'empreintes',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Les empreintes digitales',
      body:
        "En 1891, le policier argentin Juan Vucetich met au point une méthode de classement des empreintes digitales, ensuite utilisée dans de nombreux pays.",
    },
    {
      id: 'pape',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Un pape argentin',
      body:
        "En 2013, l'archevêque de Buenos Aires, Jorge Mario Bergoglio, est élu pape sous le nom de François : c'est le premier pape venu d'Amérique.",
    },
    {
      id: 'borges',
      tier: 2,
      type: 'person',
      nom: 'Jorge Luis Borges',
      role: 'Écrivain',
      dates: '1899 – 1986',
      description: "Auteur de nouvelles fantastiques pleines de labyrinthes et de bibliothèques infinies, il est l'un des grands écrivains du XXe siècle.",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'meres', type: 'mcq', prompt: 'Dans quelle ville se trouve le palais présidentiel de l’Argentine ?', options: ['À Buenos Aires', 'À Montevideo', 'À Córdoba', 'À Bahía Blanca'], answer: 0 },
    { id: 'independance', carte: 'independance', type: 'mcq', prompt: 'En quelle année l’Argentine proclame-t-elle son indépendance ?', options: ['1816', '1810', '1853', '1946'], answer: 0 },
    { id: 'espagne', carte: 'independance', type: 'mcq', prompt: 'De quel pays l’Argentine devient-elle indépendante ?', options: ['De l’Espagne', 'Du Portugal', 'De la France', 'Du Royaume-Uni'], answer: 0 },
    { id: 'san-martin', carte: 'san-martin', type: 'mcq', prompt: 'Quel général franchit les Andes en 1817 pour libérer le Chili ?', options: ['José de San Martín', 'Antonio José de Sucre', 'Simón Bolívar', 'Manuel Belgrano'], answer: 0 },
    { id: 'desert', carte: 'desert', type: 'mcq', prompt: 'Contre qui l’armée argentine mène-t-elle la « conquête du désert », à partir de 1878 ?', options: ['Des peuples autochtones', 'Des troupes boliviennes', 'Des colons britanniques', 'Des soldats brésiliens'], answer: 0, explanation: 'Des milliers d’autochtones sont tués ou capturés, et leurs terres sont distribuées à de grands propriétaires.' },
    { id: 'immigrants', carte: 'age-or', type: 'mcq', prompt: 'D’où viennent surtout les immigrants arrivés en Argentine entre 1880 et 1930 ?', options: ['D’Italie et d’Espagne', 'D’Allemagne et de Russie', 'De Chine et du Japon', 'Du Brésil et du Pérou'], answer: 0 },
    { id: 'pampa', carte: 'age-or', type: 'mcq', prompt: 'Qu’exporte la Pampa vers l’Europe à partir de 1880 ?', options: ['De la viande et des céréales', 'Du coton et de la canne à sucre', 'De l’argent et du cuivre', 'Du café, du cacao et du thé'], answer: 0 },
    { id: 'evita', carte: 'peron', type: 'mcq', prompt: 'Quel est le surnom d’Eva Perón ?', options: ['Evita', 'Mafalda', 'La Pasionaria', 'La Argentinita'], answer: 0 },
    { id: 'coups', carte: 'age-or', type: 'tf', prompt: 'Le coup d’État de 1930 ouvre en Argentine une longue période de stabilité.', answer: false, explanation: 'Au contraire : jusqu’en 1976, l’armée renverse à plusieurs reprises les gouvernements.' },
    { id: 'disparus', carte: 'dictature', type: 'mcq', prompt: 'Comment appelle-t-on les opposants enlevés par la junte militaire arrivée au pouvoir en 1976 ?', options: ['Les disparus', 'Les exilés', 'Les réfugiés', 'Les descamisados'], answer: 0, explanation: 'Une commission officielle recense près de 9 000 cas ; les associations de défense des droits humains parlent d’environ 30 000.' },
    { id: 'meres', carte: 'meres', type: 'mcq', prompt: 'Pendant la dictature, qui manifeste chaque jeudi devant le palais présidentiel ?', options: ['Les Mères de la place de Mai', 'Les étudiants en médecine', 'Les ouvriers des abattoirs', 'Les anciens combattants'], answer: 0 },
    { id: 'malouines', carte: 'malouines', type: 'mcq', prompt: 'Contre quel pays l’Argentine perd-elle la guerre des Malouines en 1982 ?', options: ['Le Royaume-Uni', 'Le Chili', 'L’Afrique du Sud', 'Le Brésil'], answer: 0, explanation: 'Les deux pays revendiquent ces îles, appelées Falkland en anglais et Malvinas en espagnol.' },
    { id: 'effet-malouines', carte: 'malouines', type: 'mcq', prompt: 'Quelle est la conséquence de la défaite de 1982 pour l’Argentine ?', options: ['La junte militaire tombe', 'L’armée prend le pouvoir', 'Le pays perd la Patagonie', 'Juan Perón est renversé'], answer: 0 },
    { id: 'democratie', carte: 'chronologie', type: 'mcq', prompt: 'En quelle année la démocratie revient-elle en Argentine ?', options: ['1983', '1955', '1978', '2001'], answer: 0 },
    { id: 'tango', carte: 'tango', type: 'mcq', prompt: 'Quelle danse naît en Argentine et en Uruguay à la fin du XIXe siècle ?', options: ['Le tango', 'La salsa', 'La samba', 'Le flamenco'], answer: 0 },
    { id: 'pape', carte: 'pape', type: 'mcq', prompt: 'Quel nom prend l’archevêque argentin élu pape en 2013 ?', options: ['François', 'Benoît XVI', 'Jean-Paul II', 'Paul VI'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'desert'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Indépendance de l’Argentine', 'Conquête du désert', 'Première élection de Juan Perón', 'Guerre des Malouines'] },
  ],

  recap: [
    '1816 : indépendance ; San Martín libère le Chili et le Pérou',
    'Conquête du désert contre les autochtones ; âge d’or agricole et immigration (1880-1930)',
    'Perón et Evita (1946-1955) ; coups d’État militaires',
    'Dictature de 1976-1983 et ses disparus ; Malouines (1982) ; démocratie en 1983',
  ],
}
