/** Chapitre rédigé : Culture Nazca (≈ 100 av. J.-C. – 650 apr. J.-C.). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'desert',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Une culture du désert',
      body:
        "Vers 100 av. J.-C., dans les vallées du sud du Pérou, entre l'océan Pacifique et les Andes, se développe la culture Nazca. Elle succède à la culture Paracas, célèbre pour ses tissus. La région est l'une des plus sèches du monde : il n'y pleut presque jamais.",
      highlight: { value: '≈ 100 av. J.-C.', label: 'débuts de la culture Nazca' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Les vallées de Nazca',
      years: [-100, 300],
      caption: "Des oasis le long de petites rivières qui descendent des Andes, au milieu du désert côtier.",
    },
    {
      id: 'lignes',
      tier: 1,
      type: 'text',
      kicker: 'Culture',
      title: 'Les lignes de Nazca',
      body:
        "Sur un plateau désertique, les Nazcas tracent des lignes droites de plusieurs kilomètres, des formes géométriques et des figures géantes : colibri, singe, araignée, condor… Ces géoglyphes sont si grands qu'on les voit le mieux depuis les collines ou le ciel.",
    },
    {
      id: 'colibri',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Culture',
      value: '≈ 95 m',
      label: 'la longueur du célèbre colibri',
      caption: "Le singe mesure à peu près la même taille, l'araignée environ 45 m. Beaucoup de figures sont dessinées d'un seul trait continu.",
    },
    {
      id: 'technique',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Comment les tracer ?',
      body:
        "Le sol du désert est couvert de cailloux sombres. En les retirant, on découvre une terre plus claire : le dessin apparaît. Avec des piquets et des cordes, les Nazcas pouvaient agrandir un petit modèle. Comme il ne pleut presque pas, les traits se sont conservés pendant près de 2 000 ans.",
    },
    {
      id: 'pourquoi',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'À quoi servaient les lignes ?',
      body:
        "Les chercheurs pensent qu'elles avaient un rôle religieux : on marchait peut-être le long des tracés en procession, pour demander l'eau aux dieux. Il n'existe aucune preuve des théories farfelues sur des « pistes pour extraterrestres ».",
    },
    {
      id: 'cahuachi',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Cahuachi, centre sacré',
      body:
        "Les Nazcas ne forment pas un empire mais un ensemble de communautés de vallées, unies par une même religion. Leur grand centre, Cahuachi, compte des dizaines de pyramides en briques de terre crue (adobe). C'était un lieu de cérémonies et de pèlerinage plus qu'une vraie ville.",
    },
    {
      id: 'ceramique',
      tier: 1,
      type: 'text',
      kicker: 'Culture',
      title: 'Une céramique aux mille couleurs',
      body:
        "Les potiers nazcas peignent leurs vases avec une dizaine de couleurs ou plus, tirées de minéraux : rouge, orange, blanc, noir, gris… Ils y représentent des animaux, des plantes, des êtres mythiques et des guerriers.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'La fin de la culture Nazca',
      body:
        "Vers 400-500, Cahuachi perd son importance. La culture Nazca décline ensuite, puis la région passe vers 650 sous l'influence de l'Empire huari. Les causes proposées : sécheresses, inondations liées à El Niño, et peut-être la déforestation des arbres huarangos.",
    },

    // ── Niveau 2 ──
    {
      id: 'reiche',
      tier: 2,
      type: 'person',
      nom: 'Maria Reiche',
      role: 'Mathématicienne et archéologue allemande',
      dates: '1903 – 1998',
      description: "Installée au Pérou, elle consacre plus de cinquante ans à mesurer, dessiner et protéger les lignes de Nazca. Grâce à son combat, le site est inscrit au patrimoine mondial de l'UNESCO en 1994.",
    },
    {
      id: 'puquios',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: "Les puquios, galeries d'eau",
      body:
        "Pour cultiver le désert, on creuse des puquios : des galeries souterraines qui captent l'eau des nappes. Des puits en spirale permettent d'y descendre pour les nettoyer. Leur date fait débat, mais beaucoup les attribuent aux Nazcas. Certains servent encore aujourd'hui !",
    },
    {
      id: 'tetes',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les têtes-trophées',
      body:
        "Les archéologues ont retrouvé de nombreuses têtes humaines préparées, percées pour y passer une corde. On les appelle « têtes-trophées ». Prises sur des ennemis ou sur des ancêtres, elles servaient sans doute dans des rites liés à la fertilité.",
    },
    {
      id: 'decouvertes',
      tier: 2,
      type: 'dates',
      kicker: 'Connaissance',
      title: 'Des lignes redécouvertes',
      items: [
        { year: 1927, label: 'Premiers relevés des lignes par des archéologues péruviens' },
        { year: 1946, label: 'Maria Reiche commence ses mesures' },
        { year: 1994, label: "Inscription au patrimoine mondial de l'UNESCO" },
        { year: 2024, label: "Des centaines de nouveaux géoglyphes repérés grâce à l'intelligence artificielle" },
      ],
    },
  ],

  quiz: [
    { id: 'pays', carte: 'desert', type: 'mcq', prompt: 'Dans quel pays actuel vivaient les Nazcas ?', options: ['Le Pérou', 'Le Chili', 'La Colombie', 'L’Argentine'], answer: 0 },
    { id: 'milieu', carte: 'carte', type: 'mcq', prompt: 'Dans quel milieu vivent les Nazcas ?', options: ['Un désert côtier', 'Une forêt tropicale', 'Une savane herbeuse', 'Une haute montagne'], answer: 0 },
    { id: 'paracas', carte: 'desert', type: 'mcq', prompt: 'Quelle culture précède celle de Nazca dans la région ?', options: ['Paracas', 'Mochica', 'Chimú', 'Tiwanaku'], answer: 0 },
    { id: 'lignes', carte: 'lignes', type: 'mcq', prompt: 'Quel nom donne-t-on aux dessins géants tracés sur le sol par les Nazcas ?', options: ['Des géoglyphes', 'Des pétroglyphes', 'Des hiéroglyphes', 'Des mosaïques'], answer: 0 },
    { id: 'figures', carte: 'lignes', type: 'mcq', prompt: 'Laquelle de ces figures fait partie des lignes de Nazca ?', options: ['Le colibri', 'Le caribou', 'Le castor', 'Le raton laveur'], answer: 0 },
    { id: 'technique', carte: 'technique', type: 'mcq', prompt: 'Comment les lignes de Nazca sont-elles tracées ?', options: ['En retirant des cailloux', 'En empilant des briques', 'En semant des graines', 'En versant du sable clair'], answer: 0 },
    { id: 'conservation', carte: 'technique', type: 'mcq', prompt: 'Pourquoi les lignes de Nazca se sont-elles conservées si longtemps ?', options: ['Il ne pleut presque jamais', 'Le sable les a recouvertes', 'Les Incas les ont refaites', 'Elles sont gravées dans le roc'], answer: 0 },
    { id: 'extraterrestres', carte: 'pourquoi', type: 'tf', prompt: 'Les lignes de Nazca sont des pistes d’atterrissage pour extraterrestres.', answer: false, explanation: 'Aucune preuve : les chercheurs leur donnent surtout un rôle religieux.' },
    { id: 'empire', carte: 'cahuachi', type: 'tf', prompt: 'Les Nazcas forment un grand empire unifié dirigé par un empereur.', answer: false, explanation: 'Ce sont des communautés de vallées unies par une même religion.' },
    { id: 'cahuachi', carte: 'cahuachi', type: 'mcq', prompt: 'Quel est le grand centre religieux des Nazcas ?', options: ['Cahuachi', 'Tiwanaku', 'Sipán', 'Chan Chan'], answer: 0 },
    { id: 'adobe', carte: 'cahuachi', type: 'mcq', prompt: 'En quoi sont bâties les pyramides du grand centre sacré des Nazcas ?', options: ['En terre crue', 'En calcaire', 'En bois sculpté', 'En granit taillé'], answer: 0 },
    { id: 'ceramique', carte: 'ceramique', type: 'tf', prompt: 'La céramique nazca est peinte de nombreuses couleurs.', answer: true },
    { id: 'puquios', carte: 'puquios', type: 'mcq', prompt: 'Que sont les puquios ?', options: ['Des galeries pour l’eau', 'Des vases à deux anses', 'Des greniers cachés', 'Des chefs de vallée'], answer: 0 },
    { id: 'reiche', carte: 'reiche', type: 'mcq', prompt: 'Qui consacre plus de cinquante ans à étudier et à protéger les lignes de Nazca ?', options: ['Maria Reiche', 'Ruth Shady', 'Julio C. Tello', 'Hiram Bingham'], answer: 0 },
    { id: 'unesco', carte: 'reiche', type: 'mcq', prompt: 'En quelle année les lignes de Nazca sont-elles inscrites à l’UNESCO ?', options: ['1994', '1978', '1985', '2007'], answer: 0 },
    { id: 'huari', carte: 'fin', type: 'mcq', prompt: 'Sous l’influence de quel empire la région de Nazca passe-t-elle vers 650 ?', options: ['Huari', 'Inca', 'Chimú', 'Aztèque'], answer: 0 },
    { id: 'ordre', carte: ['desert', 'fin', 'decouvertes'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Débuts de la culture Nazca', 'Le grand centre sacré perd son importance', 'Premiers relevés des lignes par des archéologues', 'Inscription à l’UNESCO'] },
    { id: 'trait-continu', carte: 'colibri', type: 'tf', prompt: 'Beaucoup de figures de Nazca sont dessinées d’un seul trait continu.', answer: true },
  ],

  recap: [
    'Vers 100 av. J.-C. – 650 : la culture Nazca, dans le désert du sud du Pérou',
    'Lignes et figures géantes (colibri, singe…) tracées en retirant les cailloux',
    'Cahuachi, centre sacré en adobe ; puquios pour capter l’eau',
    'Déclin lié au climat ; Maria Reiche protège les lignes (UNESCO 1994)',
  ],
}
