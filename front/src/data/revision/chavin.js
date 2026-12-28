/** Chapitre rédigé : Chavín (≈ 900 – 200 av. J.-C.). */
export default {
  readingTime: 3,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'temple',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Un temple au cœur des Andes',
      body:
        "Vers 900 av. J.-C. (peut-être plus tôt selon les fouilles récentes), un grand temple de pierre est bâti à Chavín de Huántar, dans une vallée des Andes du Pérou, à environ 3 150 m d'altitude. Il est agrandi pendant des siècles.",
      highlight: { value: '≈ 900 av. J.-C.', label: 'construction du Vieux Temple' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: "L'influence de Chavín",
      years: [-400, -200],
      caption: "Chavín n'est pas un empire conquérant : la carte montre surtout la zone où son style et son culte se diffusent.",
    },
    {
      id: 'pelerinage',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Un grand centre de pèlerinage',
      body:
        "Chavín est avant tout un lieu sacré. Des pèlerins viennent de loin, de la côte comme de la forêt amazonienne, apporter des offrandes : coquillages marins, céramiques, objets précieux. On n'y a pas trouvé de traces d'une armée conquérante.",
    },
    {
      id: 'lanzon',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Croyances',
      value: '4,5 m',
      label: 'la hauteur du Lanzón, idole de granit',
      caption: "Cachée au croisement de galeries sombres du Vieux Temple, cette pierre sculptée en forme de lance représente une divinité aux crocs de félin et aux cheveux de serpents. Elle est toujours en place.",
    },
    {
      id: 'galeries',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Un labyrinthe dans le noir',
      body:
        "Le temple est percé de galeries souterraines étroites, sans lumière, et de canaux où l'eau circule. Selon les archéologues, ces lieux servaient à impressionner les fidèles : obscurité, bruit de l'eau, son des trompes en coquillage…",
    },
    {
      id: 'felin',
      tier: 1,
      type: 'text',
      kicker: 'Culture',
      title: "Jaguars, serpents et aigles",
      body:
        "L'art de Chavín mêle l'humain et l'animal : crocs de jaguar, serpents, aigles harpies, caïmans. On retrouve ce style sur des pierres, des tissus, des poteries et des objets en or, très loin du temple : c'est le premier grand style partagé dans les Andes.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Durée',
      title: 'Les grandes étapes',
      items: [
        { year: -900, label: 'Construction du Vieux Temple (date approximative)' },
        { year: -500, label: "Nouveau Temple et apogée de l'influence de Chavín (date approximative)" },
        { year: -200, label: 'Fin du centre religieux, après un déclin progressif (date approximative)' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Un déclin progressif',
      body:
        "Après son apogée vers 500 av. J.-C., le temple décline peu à peu et perd son prestige jusque vers 200 av. J.-C. (date approximative), quand des villageois s'installent dans ses places. On en ignore la cause exacte : crise religieuse, rivalités régionales… Des cultures comme Paracas puis Nazca prennent le relais.",
    },

    // ── Niveau 2 ──
    {
      id: 'tello',
      tier: 2,
      type: 'person',
      nom: 'Julio C. Tello',
      role: 'Archéologue péruvien',
      dates: '1880 – 1947',
      description: "Il étudie Chavín à partir de 1919. Il y voit la « culture mère » des civilisations andines, comme on a dit des Olmèques pour le Mexique. Aujourd'hui, on sait que des civilisations plus anciennes, comme Caral, existaient déjà.",
    },
    {
      id: 'pututus',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Les trompes en coquillage',
      body:
        "En 2001, une vingtaine de pututus, des trompes taillées dans de gros coquillages venus des mers chaudes de l'Équateur, sont découvertes dans une galerie. Décorées, elles produisaient un son puissant pendant les cérémonies.",
    },
    {
      id: 'tetes-clous',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les têtes-clous',
      body:
        "Sur les murs extérieurs étaient fixées des têtes de pierre, les « têtes-clous ». Certaines passent d'un visage humain à celui d'un félin. Les chercheurs y voient la transformation d'un prêtre, peut-être sous l'effet du cactus San Pedro, une plante qui provoque des visions.",
    },
    {
      id: 'unesco',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Un site fragile',
      body:
        "Le site est inscrit au patrimoine mondial de l'UNESCO en 1985. En 1945, une coulée de boue l'avait en partie enseveli. Des stèles sculptées, comme la stèle Raimondi et l'obélisque Tello, sont aujourd'hui conservées dans des musées du Pérou.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'temple', type: 'mcq', prompt: 'Dans quel pays actuel se trouve Chavín de Huántar ?', options: ['Le Pérou', 'La Colombie', 'La Bolivie', 'L’Équateur'], answer: 0 },
    { id: 'relief', carte: 'temple', type: 'mcq', prompt: 'Où le temple de Chavín est-il construit ?', options: ['Dans une vallée des Andes', 'Dans le désert de la côte', 'Dans la forêt amazonienne', 'Sur une île du lac Titicaca'], answer: 0 },
    { id: 'date', carte: 'chronologie', type: 'mcq', prompt: 'Vers quelle date le Vieux Temple de Chavín est-il construit ?', options: ['Vers 900 av. J.-C.', 'Vers 100 av. J.-C.', 'Vers 3000 av. J.-C.', 'Vers 500 apr. J.-C.'], answer: 0 },
    { id: 'role', carte: 'pelerinage', type: 'mcq', prompt: 'Quel est le rôle principal de Chavín de Huántar ?', options: ['Un centre de pèlerinage', 'Une nécropole de princes', 'Un grand marché aux lamas', 'Une résidence de rois'], answer: 0 },
    { id: 'armee', carte: 'pelerinage', type: 'tf', prompt: 'Chavín impose son influence grâce à une grande armée conquérante.', answer: false, explanation: 'Les archéologues n’ont pas trouvé de traces d’une armée conquérante.' },
    { id: 'lanzon', carte: 'lanzon', type: 'mcq', prompt: 'Comment s’appelle l’idole de granit cachée au cœur du temple de Chavín ?', options: ['Le Lanzón', 'Le Kukulcán', 'Le Colibri', 'Le Viracocha'], answer: 0 },
    { id: 'lanzon-place', carte: 'lanzon', type: 'tf', prompt: 'L’idole de granit cachée au cœur du temple de Chavín est toujours en place.', answer: true },
    { id: 'galeries', carte: 'galeries', type: 'mcq', prompt: 'Que trouve-t-on à l’intérieur du temple de Chavín ?', options: ['Des galeries obscures', 'Des archives d’argile', 'Des tombeaux de rois', 'Des fresques de batailles'], answer: 0 },
    { id: 'animal', carte: 'felin', type: 'mcq', prompt: 'Quel animal revient souvent dans l’art de Chavín ?', options: ['Le jaguar', 'Le renard', 'Le lama', 'La baleine'], answer: 0 },
    { id: 'pututus', carte: 'pututus', type: 'mcq', prompt: 'Que sont les pututus découverts en 2001 ?', options: ['Des trompes en coquillage', 'Des couronnes de plumes', 'Des vases en céramique', 'Des tambours en peau'], answer: 0 },
    { id: 'tetes', carte: 'tetes-clous', type: 'mcq', prompt: 'Que montrent certaines « têtes-clous » de Chavín ?', options: ['Un homme changé en animal', 'Un pêcheur dans sa barque', 'Un roi portant sa couronne', 'Un singe tenant un fruit'], answer: 0 },
    { id: 'san-pedro', carte: 'tetes-clous', type: 'mcq', prompt: 'Quelle plante, qui provoque des visions, était peut-être utilisée dans les rites de Chavín ?', options: ['Le cactus San Pedro', 'La gousse de vanille', 'La racine de manioc', 'La fève de cacao'], answer: 0 },
    { id: 'tello', carte: 'tello', type: 'mcq', prompt: 'Quel archéologue voit en Chavín une « culture mère » ?', options: ['Julio C. Tello', 'Ruth Shady', 'Hiram Bingham', 'Matthew Stirling'], answer: 0 },
    { id: 'mere', carte: 'tello', type: 'tf', prompt: 'La civilisation de Chavín est plus ancienne que celle de Caral.', answer: false, explanation: 'Caral existait déjà bien avant la construction du temple de Chavín.' },
    { id: 'unesco', carte: 'unesco', type: 'mcq', prompt: 'En quelle année Chavín est-il inscrit au patrimoine mondial de l’UNESCO ?', options: ['1985', '1978', '1997', '2009'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'unesco'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Construction du Vieux Temple', 'Déclin de Chavín', 'Coulée de boue sur le site', 'Inscription au patrimoine mondial'] },
    { id: 'relais', carte: 'fin', type: 'mcq', prompt: 'Quelles cultures prennent le relais après le déclin de Chavín ?', options: ['Paracas puis Nazca', 'Olmèque puis Maya', 'Inca puis Huari', 'Toltèque puis Aztèque'], answer: 0 },
  ],

  recap: [
    'Vers 900 av. J.-C. : grand temple de Chavín de Huántar, dans les Andes du Pérou',
    'Un centre de pèlerinage, pas un empire conquérant',
    'Galeries obscures, Lanzón, art du jaguar : le premier grand style partagé des Andes',
    'Apogée vers 500 av. J.-C., puis déclin progressif jusque vers 200 av. J.-C. ; relais pris par Paracas puis Nazca',
  ],
}
