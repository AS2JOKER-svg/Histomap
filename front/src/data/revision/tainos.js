/** Chapitre rédigé : Taïnos (vers 1000 – 1550). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'antilles',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des Grandes Antilles aux Bahamas',
      body:
        "Venus d'Amérique du Sud en pirogue au cours des siècles, les ancêtres des Taïnos peuplent les Grandes Antilles, comme Hispaniola, Cuba, Porto Rico et la Jamaïque, ainsi que l'archipel voisin des Bahamas. Leur culture s'affirme vers l'an 1000.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Les îles des Taïnos',
      years: [1100, 1492],
      caption: 'Les Taïnos occupent les Grandes Antilles et les Bahamas.',
    },
    {
      id: 'caciques',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Les caciques',
      body:
        "Les villages sont dirigés par des caciques, des chefs qui peuvent être des hommes ou des femmes. En 1492, l'île d'Hispaniola est partagée entre cinq grandes chefferies.",
    },
    {
      id: 'manioc',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le manioc et la cassave',
      body:
        "Les Taïnos cultivent le manioc sur des buttes de terre. Ils savent en retirer le poison pour en faire des galettes, la cassave, qui se conservent longtemps.",
    },
    {
      id: 'zemis',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les zemís',
      body:
        "Les Taïnos honorent des esprits des ancêtres et de la nature, les zemís, représentés par des statuettes de pierre, de bois ou de coton.",
    },
    {
      id: 'colomb',
      tier: 1,
      type: 'text',
      kicker: 'Contacts',
      title: 'L’arrivée de Christophe Colomb',
      body:
        "En 1492, les Taïnos sont le premier peuple des Amériques que rencontre Christophe Colomb. Plusieurs caciques l'accueillent d'abord pacifiquement.",
      highlight: { value: '1492', label: 'arrivée de Christophe Colomb' },
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Taïnos en dates',
      items: [
        { year: 1000, label: 'Affirmation de la culture taïno' },
        { year: 1492, label: 'Arrivée de Christophe Colomb' },
        { year: 1503, label: 'Massacre de Jaragua' },
        { year: 1512, label: 'Exécution de Hatuey' },
        { year: 1533, label: 'Paix d’Enriquillo' },
      ],
    },
    {
      id: 'conquete',
      tier: 1,
      type: 'war',
      nom: 'Conquête espagnole d’Hispaniola',
      annee: 1495,
      adversaires: ['Espagnols'],
      allies: ['Caciques taïnos'],
      vainqueur: 'Espagnols',
      consequences:
        "Les Espagnols imposent tributs et travail forcé dans les mines d'or. La violence, l'asservissement et les épidémies, dont le poids respectif reste débattu, font s'effondrer la population taïno en quelques décennies.",
    },
    {
      id: 'mots',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Des mots taïnos en français',
      body:
        "Hamac, ouragan, canoë, barbecue, maïs, savane : ces mots viennent de la langue des Taïnos. Et une partie des habitants des Antilles ont aujourd'hui des ancêtres taïnos.",
    },

    // ── Niveau 2 ──
    {
      id: 'anacaona',
      tier: 2,
      type: 'person',
      nom: 'Anacaona',
      role: 'Cacica de Jaragua',
      dates: 'vers 1474 – 1504',
      description: "Poétesse et cheffe d'une région d'Hispaniola, elle est arrêtée lors du massacre de Jaragua, puis pendue. Elle est aujourd'hui un symbole de résistance.",
    },
    {
      id: 'hatuey',
      tier: 2,
      type: 'person',
      nom: 'Hatuey',
      role: 'Cacique',
      dates: '? – 1512',
      description: "Il s'enfuit d'Hispaniola à Cuba pour prévenir les habitants et organise la résistance. Capturé, il est brûlé vif en 1512.",
    },
    {
      id: 'enriquillo',
      tier: 2,
      type: 'text',
      kicker: 'Résistance',
      title: 'La révolte d’Enriquillo',
      body:
        "De 1519 à 1533, le cacique Enriquillo résiste aux Espagnols dans les montagnes d'Hispaniola. Il obtient finalement la paix et la liberté pour ses compagnons.",
    },
    {
      id: 'lascasas',
      tier: 2,
      type: 'text',
      kicker: 'Sources',
      title: 'Bartolomé de las Casas',
      body:
        "Ancien colon devenu religieux, Bartolomé de las Casas dénonce les violences faites aux Taïnos. Ses écrits sont une source essentielle sur leur histoire.",
    },
    {
      id: 'batey',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Le jeu de balle',
      body:
        "Sur la place du village, le batey, on joue à un jeu de balle où il faut garder la balle en l'air sans utiliser les mains ni les pieds.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'antilles', type: 'mcq', prompt: 'Quelles îles les Taïnos peuplent-ils ?', options: ['Les Grandes Antilles', 'Les îles Galápagos', 'Les îles Aléoutiennes', 'Les Malouines'], answer: 0 },
    { id: 'origine', carte: 'antilles', type: 'mcq', prompt: 'D’où viennent les ancêtres des Taïnos ?', options: ['D’Amérique du Sud', 'Des îles Canaries', 'Des montagnes du Canada', 'De Polynésie'], answer: 0 },
    { id: 'cacique', carte: 'caciques', type: 'mcq', prompt: 'Comment s’appellent les chefs taïnos ?', options: ['Les caciques', 'Les lonkos', 'Les sachems', 'Les toquis'], answer: 0 },
    { id: 'femmes', carte: 'caciques', type: 'tf', prompt: 'Chez les Taïnos, seuls les hommes peuvent devenir chefs.', answer: false, explanation: 'Les chefs peuvent être des hommes ou des femmes.' },
    { id: 'manioc', carte: 'manioc', type: 'mcq', prompt: 'Quelle plante les Taïnos cultivent-ils sur des buttes de terre ?', options: ['Le manioc', 'La pomme de terre', 'Le quinoa', 'Le blé'], answer: 0 },
    { id: 'cassave', carte: 'manioc', type: 'mcq', prompt: 'Comment s’appelle la galette que les Taïnos peuvent conserver longtemps ?', options: ['La cassave', 'La tortilla', 'La polenta', 'L’injera'], answer: 0 },
    { id: 'zemi', carte: 'zemis', type: 'mcq', prompt: 'Qu’est-ce qu’un zemí pour les Taïnos ?', options: ['Un esprit de la nature', 'Une pirogue de guerre', 'Une place pour jouer à la balle', 'Un chef de village'], answer: 0 },
    { id: 'colomb', carte: 'colomb', type: 'mcq', prompt: 'Quel navigateur rencontre les Taïnos en 1492 ?', options: ['Christophe Colomb', 'Amerigo Vespucci', 'Fernand de Magellan', 'Vasco de Gama'], answer: 0 },
    { id: 'travail', carte: 'conquete', type: 'mcq', prompt: 'Quel métal les Espagnols forcent-ils les Taïnos à extraire dans des mines ?', options: ['L’or', 'Le fer', 'L’étain', 'L’argent'], answer: 0 },
    { id: 'epidemies', carte: 'conquete', type: 'mcq', prompt: 'En plus de la violence et du travail forcé, quelle grande cause explique la chute de la population taïno après 1492 ?', options: ['Les épidémies', 'Les ouragans', 'Les séismes', 'Les éruptions volcaniques'], answer: 0, explanation: 'Le peuple taïno n’a pas totalement disparu : une partie des habitants de ces îles a aujourd’hui des ancêtres taïnos.' },
    { id: 'anacaona', carte: 'anacaona', type: 'mcq', prompt: 'Quelle poétesse taïno est arrêtée lors du massacre de Jaragua, puis exécutée ?', options: ['Anacaona', 'Malinche', 'Sacagawea', 'Pocahontas'], answer: 0 },
    { id: 'hatuey', carte: 'hatuey', type: 'mcq', prompt: 'Dans quelle île Hatuey organise-t-il la résistance aux Espagnols ?', options: ['Cuba', 'Aruba', 'Tobago', 'Porto Rico'], answer: 0 },
    { id: 'enriquillo', carte: 'enriquillo', type: 'tf', prompt: 'Après une longue révolte, Enriquillo obtient la paix et la liberté pour ses compagnons.', answer: true },
    { id: 'mots', carte: 'mots', type: 'mcq', prompt: 'Lequel de ces mots vient de la langue des Taïnos ?', options: ['Hamac', 'Tomate', 'Lama', 'Chocolat'], answer: 0 },
    { id: 'lascasas', carte: 'lascasas', type: 'mcq', prompt: 'Quel religieux espagnol, ancien colon, dénonce les violences faites aux Taïnos ?', options: ['Bartolomé de las Casas', 'Juan Ginés de Sepúlveda', 'Ignace de Loyola', 'Diego de Landa'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Affirmation de la culture taïno', 'Arrivée des premiers Espagnols', 'Massacre de Jaragua', 'Exécution de Hatuey'] },
  ],

  recap: [
    'Les Taïnos, peuple des Grandes Antilles et des Bahamas venu d’Amérique du Sud',
    'Caciques, manioc et cassave, culte des zemís',
    '1492 : premier peuple rencontré par Colomb ; travail forcé et épidémies',
    'Résistance d’Anacaona, Hatuey, Enriquillo ; des mots et des descendants aujourd’hui',
  ],
}
